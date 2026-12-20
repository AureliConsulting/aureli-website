import {
  randomBytes,
  randomUUID,
  createHash,
  scrypt,
  timingSafeEqual,
} from "node:crypto";
import { promisify } from "node:util";
import { published } from "../shared/editorial.mjs";
import {
  topics,
  relatedRoutes,
  slugPattern,
  draftFrom,
  readyIssues,
  toSections,
} from "../shared/writing.mjs";
import { initialDrafts } from "./starter-articles.mjs";

const token = () => randomBytes(32).toString("hex");
const hash = (value) => createHash("sha256").update(value).digest("hex");
const same = (a, b) =>
  timingSafeEqual(Buffer.from(hash(a), "hex"), Buffer.from(hash(b), "hex"));
const derive = async (password, salt) =>
  (
    await promisify(scrypt)(password, salt, 64, {
      N: 131072,
      r: 8,
      p: 1,
      maxmem: 192 * 1024 * 1024,
    })
  ).toString("hex");
export class StudioError extends Error {
  constructor(message, status = 400) {
    super(message);
    this.status = status;
  }
}
function check(ok, message = "Invalid request.", status = 400) {
  if (!ok) throw new StudioError(message, status);
}
function line(value, max = 180) {
  check(
    typeof value === "string" &&
      value.length <= max &&
      !/[\u0000-\u001f]/.test(value),
    "Check field length and remove line breaks.",
  );
  return value.trim();
}
function uuid(id) {
  check(typeof id === "string" && /^[0-9a-f-]{36}$/.test(id));
  return id;
}
function metadata(input) {
  return {
    seoTitle: line(input.seoTitle, 100),
    description: line(input.description, 250),
  };
}
function cleanPost(p) {
  check(
    p &&
      typeof p.text === "string" &&
      p.text.length <= 60000 &&
      !p.text.includes("\0"),
    "Article text is missing or too long.",
  );
  const title = line(p.title, 140),
    slug = line(p.slug, 90);
  check(title, "Add a headline to save.");
  check(slugPattern.test(slug), "Use a lowercase URL with hyphens.");
  check(topics.includes(p.topic), "Choose a topic.");
  check(
    Array.isArray(p.links) &&
      p.links.every(
        (l) => typeof l === "string" && Object.hasOwn(relatedRoutes, l),
      ),
    "Choose valid related links.",
  );
  return {
    title,
    slug,
    summary: line(p.summary, 360),
    author: line(p.author, 90),
    topic: p.topic,
    links: [...new Set(p.links)],
    text: p.text.trim(),
    ...metadata(p),
  };
}
async function history(q, row, actor, action, note = "") {
  await q(
    "INSERT INTO cms_history(post_id,revision,actor,action,note,content) VALUES ($1,$2,$3,$4,$5,$6::text::jsonb)",
    [row.id, row.revision, actor, action, note, JSON.stringify(row.content)],
  );
}
async function insert(q, input, actor, stage = "draft", released = null) {
  const content = cleanPost(input);
  const [row] = await q(
    "INSERT INTO cms_posts (id,slug,stage,content,released) VALUES ($1,$2,$3,$4::text::jsonb,$5::text::jsonb) RETURNING *",
    [
      randomUUID(),
      content.slug,
      stage,
      JSON.stringify(content),
      released ? JSON.stringify(released) : null,
    ],
  );
  await history(
    q,
    row,
    actor,
    stage === "released" ? "Imported existing guide" : "Created " + stage,
  );
  return row;
}
async function seed(q) {
  for (const article of published())
    await insert(
      q,
      draftFrom(article),
      "Aureli Consulting",
      "released",
      article,
    );
  for (const article of initialDrafts)
    await insert(q, article, "Editorial draft", "review");
}
export async function snapshot(db) {
  return (
    await db.query(
      "SELECT article FROM cms_public ORDER BY article->>'date' DESC,article->>'slug'",
    )
  ).map((row) => row.article);
}
const profile =
  "id,email,name,role,disabled,(password IS NULL) AS pending,expires";
async function access(db, session, lock = false) {
  if (!session) return null;
  const [user] = await db.query(
    "SELECT u.id,u.name,u.role,u.email FROM cms_users u JOIN cms_sessions s ON s.user_id=u.id WHERE s.digest=$1 AND s.expires>now() AND NOT u.disabled" +
      (lock ? " FOR UPDATE OF u" : ""),
    [hash(session)],
  );
  return user;
}
async function throttle(db, ip) {
  await db.query("DELETE FROM cms_limits WHERE expires<=now()");
  const [limit] = await db.query(
    "INSERT INTO cms_limits VALUES ($1,1,now()+interval '10 minutes') ON CONFLICT (id) DO UPDATE SET hits=cms_limits.hits+1 RETURNING hits",
    [hash(ip)],
  );
  check(limit.hits <= 25, "Too many attempts. Please try again later.", 429);
}
async function signIn(db, p, config) {
  await throttle(db, config.ip);
  const email = line(p.email, 254).toLowerCase();
  check(
    /^\S+@\S+\.\S+$/.test(email) &&
      typeof p.password === "string" &&
      p.password.length <= 256,
    "Enter a valid email and password.",
  );
  const session = token();
  const [existing] = await db.query(
    "SELECT password FROM cms_users WHERE email=$1",
    [email],
  );
  let password;
  if (p.action === "login") {
    const [salt, expected] = existing?.password?.split(".") || [
      token(),
      token(),
    ];
    const candidate = await derive(p.password, salt);
    check(same(candidate, expected), "Incorrect email or password.", 401);
    password = existing.password;
  } else {
    check(
      p.password.length >= 12,
      "Choose a password of at least 12 characters.",
    );
    check(
      typeof p.code === "string" && p.code.length >= 32 && p.code.length <= 200,
      "Enter the activation code.",
    );
    if (p.action === "setup") {
      check(
        config.setup && config.setup.length >= 32 && same(p.code, config.setup),
        "Invalid setup code.",
        403,
      );
      check(
        !(await db.query("SELECT id FROM cms_users LIMIT 1")).length,
        "Owner setup is complete.",
        409,
      );
    }
    const salt = token();
    password = salt + "." + (await derive(p.password, salt));
  }
  return db.transaction(async (q) => {
    let user;
    if (p.action === "setup") {
      const name = line(p.name, 90);
      check(name, "Enter your name.");
      [user] = await q(
        "INSERT INTO cms_users(id,email,name,role,password) VALUES ($1,$2,$3,'owner',$4) RETURNING id",
        [randomUUID(), email, name, password],
      );
      await seed(q);
    } else if (p.action === "activate") {
      [user] = await q(
        "UPDATE cms_users SET password=$1,invite=NULL,expires=NULL WHERE email=$2 AND invite=$3 AND expires>now() AND NOT disabled RETURNING id",
        [password, email, hash(p.code)],
      );
    } else {
      [user] = await q(
        "SELECT id FROM cms_users WHERE email=$1 AND password=$2 AND NOT disabled FOR UPDATE",
        [email, password],
      );
    }
    check(user, "Login or invitation is invalid or expired.", 401);
    await q("DELETE FROM cms_sessions WHERE expires<=now()");
    await q(
      "INSERT INTO cms_sessions VALUES ($1,$2,now()+interval '12 hours')",
      [hash(session), user.id],
    );
    return { session };
  });
}
async function team(q, p, actor) {
  check(actor.role === "owner", "Only the owner can manage access.", 403);
  const code = token();
  if (p.action === "invite") {
    const email = line(p.email, 254).toLowerCase(),
      name = line(p.name, 90);
    check(
      name &&
        /^\S+@\S+\.\S+$/.test(email) &&
        ["reviewer", "editor"].includes(p.role),
      "Check the invitation details.",
    );
    await q(
      "INSERT INTO cms_users(id,email,name,role,invite,expires) VALUES($1,$2,$3,$4,$5,now()+interval '48 hours')",
      [randomUUID(), email, name, p.role, hash(code)],
    );
    return { code, email };
  }
  const [account] = await q(
    "SELECT id,email FROM cms_users WHERE id=$1 AND role<>'owner' FOR UPDATE",
    [uuid(p.id)],
  );
  check(account, "Choose an editor or reviewer.");
  await q("DELETE FROM cms_sessions WHERE user_id=$1", [p.id]);
  if (p.action === "reset") {
    await q(
      "UPDATE cms_users SET disabled=false,password=NULL,invite=$1,expires=now()+interval '48 hours' WHERE id=$2",
      [hash(code), p.id],
    );
    return { code, email: account.email };
  }
  if (p.action === "disable")
    await q(
      "UPDATE cms_users SET disabled=true,invite=NULL,expires=NULL WHERE id=$1",
      [p.id],
    );
  else {
    check(["reviewer", "editor"].includes(p.role));
    await q("UPDATE cms_users SET role=$1 WHERE id=$2", [p.role, p.id]);
  }
  return {};
}
function release(content, previous) {
  const today = new Date().toISOString().slice(0, 10);
  const { text, links, ...publicFields } = content;
  return {
    ...publicFields,
    status: "published",
    type: "insights",
    date: previous?.date || today,
    modified: today,
    paragraphs: toSections(text),
    sources: [],
    related: links,
  };
}
async function change(q, p, user) {
  if (["invite", "reset", "disable", "role"].includes(p.action))
    return team(q, p, user);
  const actor = user.name + " <" + user.email + ">";
  if (p.action === "create")
    return { id: (await insert(q, p.content, actor)).id };
  const [post] = await q("SELECT * FROM cms_posts WHERE id=$1 FOR UPDATE", [
    uuid(p.id),
  ]);
  check(post, "Article not found.", 404);
  check(
    post.revision === p.revision,
    "Someone changed this article. Copy your edits before reopening it from Articles.",
    409,
  );
  let { stage, content, released } = post;
  let action = p.action;
  const note = action === "return" ? p.note?.trim?.() : "";
  check(
    typeof note === "string" && note.length <= 1000 && !note.includes("\0"),
    "Add a review note up to 1,000 characters.",
  );
  const reviewer = user.role !== "editor";
  switch (action) {
    case "save":
      content = cleanPost(p.content);
      check(
        !released || content.slug === released.slug,
        "Keep the URL of a released article.",
      );
      stage = "draft";
      break;
    case "submit":
      check(stage === "draft", "Only drafts can be submitted.");
      check(!readyIssues(content).length, readyIssues(content).join(" "));
      stage = "review";
      break;
    case "return":
      check(
        reviewer && ["review", "approved"].includes(stage),
        "A reviewer must return this article.",
        403,
      );
      check(note, "Tell the editor what needs changing.");
      stage = "draft";
      break;
    case "approve":
      check(
        reviewer && stage === "review",
        "Only reviewers and the owner can approve a submitted article.",
        403,
      );
      check(
        !readyIssues(content).length,
        "Check the article before approving.",
      );
      stage = "approved";
      break;
    case "release":
      check(
        user.role === "owner" && stage === "approved",
        "Only the owner can release an approved revision.",
        403,
      );
      released = release(content, released);
      stage = "released";
      break;
    case "archive":
      check(
        user.role === "owner" && !released,
        "Only the owner can archive unpublished articles.",
        403,
      );
      stage = "archived";
      break;
    case "restore": {
      const [old] = await q(
        "SELECT content FROM cms_history WHERE post_id=$1 AND revision=$2",
        [post.id, p.from],
      );
      check(old, "Revision not found.");
      content = cleanPost({
        ...old.content,
        slug: released?.slug || old.content.slug,
      });
      stage = "draft";
      break;
    }
    case "apply":
    case "dismiss": {
      const [proposal] = await q(
        "UPDATE cms_proposals SET resolved=true WHERE post_id=$1 AND id=$2 AND NOT resolved RETURNING *",
        [post.id, uuid(p.proposal)],
      );
      check(proposal, "Suggestion already handled.");
      if (action === "dismiss") return { id: post.id };
      check(
        proposal.revision === post.revision,
        "This suggestion refers to an older revision. Request a new one.",
        409,
      );
      content = { ...content, ...metadata(proposal.suggestion) };
      stage = "draft";
      action = "Applied Hermes SEO suggestion";
      break;
    }
    default:
      throw new StudioError("Unknown action.");
  }
  const [result] = await q(
    "UPDATE cms_posts SET slug=$1,content=$2::text::jsonb,stage=$3,released=$4::text::jsonb,revision=revision+1,updated=now() WHERE id=$5 RETURNING *",
    [
      content.slug,
      JSON.stringify(content),
      stage,
      released ? JSON.stringify(released) : null,
      post.id,
    ],
  );
  await history(q, result, actor, action, note);
  return { id: post.id, refresh: action === "release" };
}
export async function studio(db, p, config) {
  check(p && typeof p.action === "string");
  if (["login", "activate", "setup"].includes(p.action))
    return signIn(db, p, config);
  if (p.action === "logout") {
    await db.query("DELETE FROM cms_sessions WHERE digest=$1", [
      hash(config.session || ""),
    ]);
    return { session: "" };
  }
  const user = await access(db, config.session);
  if (p.action === "state") {
    if (!user)
      return {
        setup: !(await db.query("SELECT id FROM cms_users LIMIT 1")).length,
      };
    const posts = await db.query(
      "SELECT id,stage,revision,content,updated,released->>'date' AS published FROM cms_posts ORDER BY updated DESC,content->>'title'",
    );
    const people =
      user.role === "owner"
        ? await db.query("SELECT " + profile + " FROM cms_users ORDER BY name")
        : [];
    const suggestions = await db.query(
      "SELECT id,post_id,revision,suggestion FROM cms_proposals WHERE NOT resolved ORDER BY created DESC",
    );
    return { user, posts, people, suggestions, local: config.local === true };
  }
  check(user, "Sign in again.", 401);
  if (p.action === "history")
    return {
      events: await db.query(
        "SELECT revision,actor,action,note,content,created FROM cms_history WHERE post_id=$1 ORDER BY revision DESC",
        [uuid(p.id)],
      ),
    };
  return db.transaction(async (q) => {
    const active = await access({ query: q }, config.session, true);
    check(active, "Sign in again.", 401);
    return change(q, p, active);
  });
}
export async function hermes(db, p, key, provided) {
  check(
    key && key.length >= 32 && same(provided, "Bearer " + key),
    "Hermes access is disabled or unauthorized.",
    403,
  );
  if (p.action === "catalog") {
    const posts = await db.query(
      "SELECT id,revision,released FROM cms_posts WHERE released IS NOT NULL AND stage='released' ORDER BY slug",
    );
    return { posts };
  }
  check(p.action === "suggest", "Hermes may only submit SEO suggestions.", 403);
  check(
    Object.keys(p).every((k) =>
      [
        "id",
        "revision",
        "action",
        "seoTitle",
        "description",
        "reason",
      ].includes(k),
    ),
    "Unexpected suggestion field.",
  );
  const suggestion = { ...metadata(p), reason: line(p.reason, 500) };
  check(
    suggestion.reason && suggestion.seoTitle && suggestion.description,
    "Add a reason and both metadata fields.",
  );
  const [row] = await db.query(
    "INSERT INTO cms_proposals(id,post_id,revision,suggestion) SELECT $1,id,revision,$2::text::jsonb FROM cms_posts WHERE id=$3 AND revision=$4 AND stage='released' AND released IS NOT NULL RETURNING id",
    [randomUUID(), JSON.stringify(suggestion), uuid(p.id), p.revision],
  );
  check(row, "No matching released revision.", 409);
  return { proposal: row.id };
}
