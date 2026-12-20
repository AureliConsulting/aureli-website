import { useState, useEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
import { BrandLogo } from "../components/BrandLogo";
import { Story } from "../release/story";
import {
  emptyPost,
  readyIssues,
  relatedRoutes,
  topics,
  toSections,
  readingTime,
} from "../../shared/writing.mjs";
import "../release/style.css";
import "../release/blog.css";
import "./studio.css";

const stages = {
  draft: "Draft",
  review: "In review",
  approved: "Approved",
  released: "Released",
  archived: "Archived",
};
const stamp = (s) =>
  new Date(s).toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
async function api(action, data = {}) {
  const r = await fetch("/api/studio", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...data, action }),
  });
  const result = await r.json();
  if (!r.ok) throw Error(result.error || "Please try again.");
  return result;
}
function Field({ label, area = false, ...props }) {
  const Control = area ? "textarea" : "input";
  return (
    <label>
      {label}
      <Control {...props} />
    </label>
  );
}
function Button({ children, quiet = false, ...props }) {
  return (
    <button type="button" className={quiet ? "btn soft" : "btn"} {...props}>
      {children}
    </button>
  );
}
function Login({ run, setup }) {
  const [mode, set] = useState(setup ? "setup" : "login");
  const activating = mode !== "login";
  return (
    <main className="login">
      <span className="eyebrow">Private access</span>
      <h1>
        {setup
          ? "Set up the studio"
          : mode === "activate"
            ? "Accept invitation"
            : "Welcome back"}
      </h1>
      {setup && (
        <p>
          Use your one-time owner code to create the first account.{" "}
          {location.hostname === "127.0.0.1" && (
            <>
              On this computer, the code is in{" "}
              <code>.local/owner-setup.txt</code>.
            </>
          )}
        </p>
      )}
      <a href="/privacy#editorial" target="_blank" rel="noreferrer">
        How we use account information ↗
      </a>
      <form
        key={mode}
        onSubmit={(e) => {
          e.preventDefault();
          run(mode, Object.fromEntries(new FormData(e.currentTarget)));
        }}
      >
        {setup && (
          <Field
            label="Your name"
            name="name"
            autoComplete="name"
            required
            maxLength={90}
          />
        )}
        <Field
          label="Email"
          name="email"
          type="email"
          autoComplete="username"
          required
        />
        {activating && (
          <Field
            label={setup ? "Owner setup code" : "Invitation code"}
            name="code"
            autoComplete="off"
            type="password"
            required
          />
        )}
        <Field
          label={
            activating
              ? "Choose a password · 12 characters minimum"
              : "Password"
          }
          name="password"
          type="password"
          autoComplete={activating ? "new-password" : "current-password"}
          minLength={activating ? 12 : 1}
          required
        />
        <Button type="submit">
          {setup
            ? "Create owner account"
            : activating
              ? "Activate account"
              : "Sign in"}
        </Button>
      </form>
      {!setup && (
        <button
          className="textlink"
          onClick={() => set(activating ? "login" : "activate")}
        >
          {activating ? "Back to sign in" : "I have an invitation code"}
        </button>
      )}
    </main>
  );
}
function Team({ people, run }) {
  const [invite, setInvite] = useState(null);
  async function send(action, args) {
    setInvite(null);
    const res = await run(action, args);
    if (res?.code) setInvite(res);
  }
  return (
    <main className="desk">
      <h1>Team access</h1>
      <p>
        Editors write and submit. Reviewers can also approve or return articles.
        Only you can release them.
      </p>
      <form
        className="invitation"
        onSubmit={(e) => {
          e.preventDefault();
          send("invite", Object.fromEntries(new FormData(e.currentTarget)));
        }}
      >
        <Field label="Name" name="name" required maxLength={90} />
        <Field label="Email" name="email" type="email" required />
        <label>
          Role
          <select name="role">
            <option value="editor">Editor</option>
            <option value="reviewer">Reviewer</option>
          </select>
        </label>
        <Button type="submit">Create invitation</Button>
      </form>
      {invite && (
        <div className="invitecode">
          <strong>One-time code for {invite.email}</strong>
          <p>
            Share it privately. It expires in 48 hours. They’ll use “I have an
            invitation code” at {location.origin}/studio. No email has been
            sent.
          </p>
          <code>{invite.code}</code>
          <button className="textlink" onClick={() => setInvite(null)}>
            Hide code
          </button>
        </div>
      )}
      {people.map((u) => (
        <div className="person" key={u.id}>
          <div>
            <strong>{u.name}</strong>
            <small>{u.email}</small>
          </div>
          <span>
            {u.disabled
              ? "Disabled"
              : u.pending
                ? "Invited"
                : u.role === "owner"
                  ? "Owner"
                  : "Active"}
          </span>
          {u.role !== "owner" && (
            <>
              <select
                aria-label={"Role for " + u.name}
                value={u.role}
                disabled={u.disabled}
                onChange={(e) => {
                  if (
                    confirm("Change permissions and end this user’s sessions?")
                  )
                    run("role", { id: u.id, role: e.target.value });
                }}
              >
                <option value="editor">Editor</option>
                <option value="reviewer">Reviewer</option>
              </select>
              <button
                className="textlink"
                onClick={() => {
                  if (
                    confirm(
                      "Revoke current access and issue a new activation code?",
                    )
                  )
                    send("reset", { id: u.id });
                }}
              >
                Reinvite
              </button>
              {!u.disabled && (
                <button
                  className="textlink"
                  onClick={() => {
                    if (
                      confirm("Disable this account and end all its sessions?")
                    )
                      run("disable", { id: u.id });
                  }}
                >
                  Disable
                </button>
              )}
            </>
          )}
        </div>
      ))}
    </main>
  );
}
function Badge({ stage }) {
  return <span className={"badge " + stage}>{stages[stage]}</span>;
}
function Library({
  posts,
  open,
  filter,
  setFilter,
  suggestions,
  query,
  setQuery,
}) {
  const filtered = posts.filter(
    (p) =>
      (filter ? filter === p.stage : p.stage !== "archived") &&
      [p.content.title, p.content.topic, p.content.author, p.content.slug]
        .join(" ")
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  );
  return (
    <main className="desk">
      <div className="between">
        <h1>Articles</h1>
        <Button onClick={() => open("new")}>+ New article</Button>
      </div>
      <div className="filters">
        {[["", "All"], ...Object.entries(stages)].map(([s, label]) => (
          <button
            key={s}
            aria-pressed={filter === s}
            onClick={() => setFilter(s)}
          >
            {label}{" "}
            <small>
              {
                posts.filter((p) =>
                  s ? p.stage === s : p.stage !== "archived",
                ).length
              }
            </small>
          </button>
        ))}
        <input
          type="search"
          aria-label="Find articles"
          placeholder="Search articles"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>
      <div className="postrow labels">
        <span>Article</span>
        <span>Stage</span>
        <span>Last change</span>
        <span />
      </div>
      {filtered.map((p) => (
        <button key={p.id} className="postrow" onClick={() => open(p.id)}>
          <div>
            <strong>{p.content.title}</strong>
            <small>
              {p.content.topic} · {p.content.author}
              {p.published && p.stage !== "released"
                ? " · Earlier version released"
                : ""}
              {suggestions.some((s) => s.post_id === p.id)
                ? " · SEO suggestion"
                : ""}
            </small>
          </div>
          <Badge stage={p.stage} />
          <span className="stamp">{stamp(p.updated)}</span>
          <span aria-hidden="true">→</span>
        </button>
      ))}
      {!filtered.length && <p>No matching articles.</p>}
    </main>
  );
}
function History({ id, revision, run, locked }) {
  const [items, setItems] = useState([]);
  const [error, setError] = useState("");
  useEffect(() => {
    api("history", { id })
      .then((r) => setItems(r.events))
      .catch((e) => setError(e.message));
  }, [id, revision]);
  return (
    <div>
      {error && <p>{error}</p>}
      {items.map((e) => (
        <details key={e.revision} open={e.revision === revision}>
          <summary>
            v{e.revision} · {e.action} · {stamp(e.created)}
          </summary>
          <p>{e.actor}</p>
          {e.note && <p className="note">{e.note}</p>}
          <strong>{e.content.title}</strong>
          <p>{e.content.summary}</p>
          <p className="pre">{e.content.text}</p>
          <p>
            SEO title · {e.content.seoTitle || e.content.title}
            <br />
            Description · {e.content.description || e.content.summary}
          </p>
          {e.revision !== revision && (
            <Button
              quiet
              disabled={locked}
              onClick={() => {
                if (
                  confirm(
                    "Restore as a draft? Your current revision will remain in history.",
                  )
                )
                  run("restore", { from: e.revision });
              }}
            >
              Restore as draft
            </Button>
          )}
        </details>
      ))}
    </div>
  );
}
function Editor({ post, run, open, user, local, suggestions, dirty }) {
  const [doc, setDoc] = useState(post?.content || emptyPost);
  const [tab, changeTab] = useState(
    post?.stage === "review" || post?.stage === "approved"
      ? "Preview"
      : "Write",
  );
  const [note, setNote] = useState("");
  const [slugEdited, setSlugEdited] = useState(!!post);
  const [feedback, setFeedback] = useState("");
  const stage = post?.stage || "draft";
  const existing = !!post;
  const id = post?.id,
    revision = post?.revision;
  const changed =
    JSON.stringify(doc) !== JSON.stringify(post?.content || emptyPost);
  const issues = readyIssues(doc);
  const canReview = user.role !== "editor";
  const owner = user.role === "owner";
  const sections = toSections(doc.text);
  useEffect(() => {
    dirty.current = changed || !!note;
    return () => {
      dirty.current = false;
    };
  }, [dirty, changed, note]);
  useEffect(() => {
    if (id && stage === "draft")
      api("history", { id })
        .then((r) =>
          setFeedback(
            r.events.find((e) => ["return", "submit"].includes(e.action))
              ?.note || "",
          ),
        )
        .catch(() => {});
  }, [id, revision, stage]);
  const update = (key, value) => {
    const updated = { ...doc, [key]: value };
    if (key === "title" && !slugEdited)
      updated.slug = value
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .slice(0, 90)
        .replace(/^-|-$/g, "");
    if (key === "slug") setSlugEdited(true);
    setDoc(updated);
  };
  const field = (name, label, more = {}) => (
    <Field
      label={label}
      value={doc[name]}
      onChange={(e) => update(name, e.target.value)}
      {...more}
    />
  );
  const act = (action, extra = {}) =>
    run(action, { id, revision, note, ...extra });
  const save = () => {
    if (
      stage === "approved" &&
      !confirm("This edit needs a fresh review. Save as a draft?")
    )
      return;
    act(existing ? "save" : "create", { content: doc });
  };
  const tabs = existing
    ? ["Write", "Preview", "Search", "History"]
    : ["Write", "Preview", "Search"];
  const proposals = suggestions.filter((s) => s.post_id === id);
  return (
    <main className="desk editor">
      <div className="between">
        <button className="textlink" onClick={() => open("library")}>
          ← All articles
        </button>
        <div className="row">
          <Badge stage={stage} />
          <small>
            {changed
              ? "Unsaved edits"
              : existing
                ? "Revision " + revision
                : "New article"}
          </small>
          {changed && <Button onClick={save}>Save draft</Button>}
        </div>
      </div>
      {post?.published && (
        <p className="small">
          The released copy stays in the blog until the owner releases a
          replacement.
        </p>
      )}
      <div className="filters">
        {tabs.map((t) => (
          <button key={t} aria-pressed={t === tab} onClick={() => changeTab(t)}>
            {t}
            {t === "Search" && proposals.length
              ? " (" + proposals.length + ")"
              : ""}
          </button>
        ))}
      </div>
      <div className="workspace">
        <div>
          {tab === "Write" && (
            <>
              {field("title", "Headline", {
                className: "headline",
                placeholder: "What would you tell a customer?",
                maxLength: 140,
              })}
              {field("summary", "Introduction", {
                area: true,
                rows: 3,
                maxLength: 360,
              })}
              {field(
                "text",
                "Article · use ## for a section heading and a blank line between paragraphs",
                {
                  area: true,
                  rows: 20,
                  maxLength: 60000,
                  className: "copy",
                  placeholder: "Start writing…",
                },
              )}
              <div className="pair">
                {field("author", "Byline", { maxLength: 90 })}
                <label>
                  Topic
                  <select
                    value={doc.topic}
                    onChange={(e) => update("topic", e.target.value)}
                  >
                    {topics.map((t) => (
                      <option key={t}>{t}</option>
                    ))}
                  </select>
                </label>
              </div>
              {field("slug", "URL · /insights/", {
                disabled: !!post?.published,
                maxLength: 90,
              })}
              <details>
                <summary>Related pages ({doc.links.length})</summary>
                {Object.entries(relatedRoutes).map(([key, label]) => (
                  <label key={key}>
                    <input
                      type="checkbox"
                      checked={doc.links.includes(key)}
                      onChange={(e) =>
                        update(
                          "links",
                          e.target.checked
                            ? [...doc.links, key]
                            : doc.links.filter((u) => u !== key),
                        )
                      }
                    />
                    {label}
                  </label>
                ))}
              </details>
              {changed && <Button onClick={save}>Save draft</Button>}
            </>
          )}
          {tab === "Preview" && (
            <div
              className="proofsheet"
              onClick={(e) => {
                const a = e.target.closest("a");
                if (a && !a.download) a.target = "_blank";
              }}
            >
              <Story
                article={{
                  ...doc,
                  date: post?.published || "",
                  paragraphs: sections,
                  sources: [],
                  related: doc.links,
                }}
              />
            </div>
          )}
          {tab === "Search" && (
            <>
              <h2>Search preview</h2>
              <div className="snippet">
                <small>aureliconsulting.com / insights / {doc.slug}</small>
                <h3>{doc.seoTitle || doc.title + " | Aureli Consulting"}</h3>
                <p>{doc.description || doc.summary}</p>
              </div>
              {field(
                "seoTitle",
                "Page title · " +
                  (doc.seoTitle || doc.title + " | Aureli Consulting").length +
                  " characters",
                {
                  maxLength: 100,
                  placeholder: "Use the headline and Aureli Consulting",
                },
              )}
              {field(
                "description",
                "Meta description · " +
                  (doc.description || doc.summary).length +
                  " characters",
                {
                  area: true,
                  rows: 4,
                  maxLength: 250,
                  placeholder: "Use the introduction",
                },
              )}
              <p>
                Leave a field blank to use the default above. Search engines may
                display different text.
              </p>
              <h3>Hermes suggestions</h3>
              {!proposals.length && <p>No suggestions for this article.</p>}
              {proposals.map((proposal) => (
                <div className="snippet" key={proposal.id}>
                  <strong>{proposal.suggestion.seoTitle}</strong>
                  <p>{proposal.suggestion.description}</p>
                  <small>{proposal.suggestion.reason}</small>
                  {proposal.revision !== revision ? (
                    <p>Based on a previous version.</p>
                  ) : (
                    <Button
                      disabled={changed}
                      onClick={() => act("apply", { proposal: proposal.id })}
                    >
                      Apply as draft
                    </Button>
                  )}
                  <button
                    className="textlink"
                    disabled={changed}
                    onClick={() => act("dismiss", { proposal: proposal.id })}
                  >
                    Dismiss
                  </button>
                </div>
              ))}
            </>
          )}
          {tab === "History" && (
            <History id={id} revision={revision} run={act} locked={changed} />
          )}
        </div>
        <aside>
          <h3>Review</h3>
          <small>
            {doc.text.trim() ? doc.text.trim().split(/\s+/).length : 0} words ·{" "}
            {readingTime(sections)} min read
          </small>
          {feedback && <p className="note">{feedback}</p>}
          {changed ? (
            <p>Save your edits before moving this article forward.</p>
          ) : (
            <>
              {stage === "draft" && (
                <>
                  <p>
                    Check the byline, figures and permission to name any
                    clients.
                  </p>
                  {issues.length > 0 && (
                    <ul>
                      {issues.map((t) => (
                        <li key={t}>{t}</li>
                      ))}
                    </ul>
                  )}
                  <Button
                    disabled={!existing || !!issues.length}
                    onClick={() => act("submit")}
                  >
                    Submit for review
                  </Button>
                </>
              )}
              {stage === "review" &&
                (!canReview ? (
                  <p>A reviewer or the owner can approve this revision.</p>
                ) : (
                  <>
                    {tab !== "Preview" ? (
                      <Button onClick={() => changeTab("Preview")}>
                        Read before approval
                      </Button>
                    ) : (
                      <>
                        <p>
                          Approval applies to this revision only. The owner
                          still chooses when to release it.
                        </p>
                        <Button onClick={() => act("approve")}>
                          Approve article
                        </Button>
                      </>
                    )}
                  </>
                ))}
              {stage === "approved" &&
                (!owner ? (
                  <p>Waiting for the owner to release this revision.</p>
                ) : (
                  <>
                    <p>
                      {local
                        ? "Update the local blog. No production deployment will run."
                        : "Include this revision in the next website build. This does not deploy the site."}
                    </p>
                    <Button
                      onClick={() => {
                        if (
                          confirm(
                            local
                              ? "Release this version to the local blog?"
                              : "Queue this approved version for the next public build?",
                          )
                        )
                          act("release");
                      }}
                    >
                      {local ? "Release locally" : "Queue for release"}
                    </Button>
                  </>
                ))}
              {canReview && ["review", "approved"].includes(stage) && (
                <>
                  <Field
                    label="Review note"
                    area
                    rows={4}
                    maxLength={1000}
                    placeholder="What should change?"
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                  />
                  <Button
                    quiet
                    disabled={!note.trim()}
                    onClick={() => act("return")}
                  >
                    Request changes
                  </Button>
                </>
              )}
              {stage === "released" && (
                <p>
                  This revision has been released. Edits start a separate draft.
                </p>
              )}
              {stage === "archived" && (
                <Button onClick={() => act("restore", { from: revision })}>
                  Reopen draft
                </Button>
              )}
              {owner && existing && !post.published && stage !== "archived" && (
                <button
                  className="textlink"
                  onClick={() => {
                    if (confirm("Archive this article?")) act("archive");
                  }}
                >
                  Archive
                </button>
              )}
            </>
          )}
          {post?.published && (
            <a href={"/insights/" + doc.slug} target="_blank" rel="noreferrer">
              Open blog version ↗
            </a>
          )}
        </aside>
      </div>
    </main>
  );
}
function App() {
  const [state, set] = useState(null),
    [view, setView] = useState("library"),
    [busy, setBusy] = useState(false),
    [error, setError] = useState(""),
    [notice, setNotice] = useState(""),
    [inviteTab, setInviteTab] = useState(false);
  const [filter, setFilter] = useState(""),
    [query, setQuery] = useState("");
  const dirty = useRef(false);
  const allow = () => !dirty.current || confirm("Discard unsaved changes?");
  function open(id) {
    if (!allow()) return;
    setError("");
    setNotice("");
    setView(id);
    setInviteTab(false);
    window.scrollTo(0, 0);
    if (id === "library") run("state");
  }
  async function run(action, data = {}) {
    if (busy) return;
    setBusy(true);
    setError("");
    setNotice("");
    try {
      const result = await api(action, data);
      const next = action === "state" ? result : await api("state");
      set(next);
      if (result.id) {
        setView(result.id);
        setNotice(
          result.warning ||
            (result.refresh
              ? next.local
                ? "Local blog rebuilt."
                : "Queued for the next build."
              : "Saved."),
        );
        window.scrollTo(0, 0);
      }
      if (!next.user) {
        setView("library");
        setInviteTab(false);
        setFilter("");
        setQuery("");
      }
      return result;
    } catch (e) {
      setError(e.message);
      window.scrollTo(0, 0);
    } finally {
      setBusy(false);
    }
  }
  useEffect(() => {
    run("state");
    function warn(e) {
      if (dirty.current) {
        e.preventDefault();
        e.returnValue = true;
      }
    }
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, []);
  const me = state?.user,
    post = state?.posts?.find((p) => p.id === view);
  return (
    <div className="studio">
      <header>
        <div className="bar">
          <BrandLogo />
          <span className="studio-title">Editorial studio</span>
          {me && (
            <nav>
              <button
                aria-current={!inviteTab ? "page" : undefined}
                onClick={() => open("library")}
              >
                Articles
              </button>
              {me.role === "owner" && (
                <button
                  aria-current={inviteTab ? "page" : undefined}
                  onClick={() => {
                    if (allow()) {
                      setView("library");
                      setInviteTab(true);
                      setError("");
                      setNotice("");
                      run("state");
                    }
                  }}
                >
                  Team
                </button>
              )}
              <a href="/insights" target="_blank" rel="noreferrer">
                Blog ↗
              </a>
              <span>
                {me.name} · {me.role}
              </span>
              <button
                onClick={() => {
                  if (allow()) run("logout");
                }}
              >
                Sign out
              </button>
            </nav>
          )}
        </div>
      </header>
      {error && (
        <div className="banner problem" role="alert">
          {error}{" "}
          {!state && <button onClick={() => run("state")}>Retry</button>}
        </div>
      )}
      {(busy || notice) && (
        <div className="banner" role="status">
          {busy ? "Working…" : notice}
        </div>
      )}
      <div inert={busy}>
        {state &&
          (!me ? (
            <Login run={run} setup={state.setup} />
          ) : inviteTab ? (
            <Team people={state.people} run={run} />
          ) : view === "library" ? (
            <Library
              {...{ filter, setFilter, query, setQuery, open }}
              {...state}
            />
          ) : (
            <Editor
              key={view + "-" + (post?.revision || 0)}
              {...state}
              {...{ run, open, post, dirty }}
            />
          ))}
      </div>
    </div>
  );
}
createRoot(document.getElementById("root")).render(<App />);
