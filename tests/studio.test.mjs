import test from "node:test";
import assert from "node:assert/strict";
import { randomBytes } from "node:crypto";
import { local } from "../server/local.mjs";
import { studio, hermes, snapshot } from "../server/studio.mjs";
import { entries } from "../shared/editorial.mjs";
import { initialDrafts } from "../server/starter-articles.mjs";
import { readyIssues } from "../shared/writing.mjs";
import { rss } from "../scripts/blog.mjs";
const secret = () => randomBytes(32).toString("hex");
test("Team review, release snapshots and SEO proposals are permissioned and revision-specific", async (t) => {
  const db = await local();
  t.after(() => db.close());
  const setup = secret(),
    password = secret(),
    key = secret();
  const as =
    (session) =>
    (action, args = {}) =>
      studio(db, { action, ...args }, { setup, ip: "test", session });
  const anon = as(null);
  assert.deepEqual(await anon("state"), { setup: true });
  const registration = {
    name: "Owner",
    email: "owner@example.invalid",
    code: setup,
    password,
  };
  const owner = as((await anon("setup", registration)).session);
  await assert.rejects(anon("setup", registration), { status: 409 });
  assert.deepEqual(await anon("state"), { setup: false });
  await assert.rejects(anon("create"), { status: 401 });
  const activate = async (role) => {
    const email = role + "@example.invalid";
    const { code } = await owner("invite", { name: role, email, role });
    const data = { email, code, password };
    const { session } = await anon("activate", data);
    await assert.rejects(anon("activate", data), { status: 401 });
    return as(session);
  };
  const editor = await activate("editor"),
    reviewer = await activate("reviewer");
  const { posts, people } = await owner("state");
  assert.equal(people.length, 3);
  assert.equal((await editor("state")).people.length, 0);
  assert.ok(!JSON.stringify(people).includes(password));
  assert.equal(
    new Set(
      (await db.query("SELECT password FROM cms_users")).map((r) => r.password),
    ).size,
    3,
  );
  assert.equal(
    posts.filter((p) => p.stage === "review").length,
    initialDrafts.length,
  );
  for (const article of initialDrafts)
    assert.deepEqual(readyIssues(article), []);
  const initial = await snapshot(db);
  assert.equal(initial.length, entries.length);
  for (const article of initialDrafts)
    assert.ok(!rss(initial).includes(article.slug));
  await assert.rejects(editor("invite"), { status: 403 });
  await assert.rejects(reviewer("role"), { status: 403 });
  const content = {
    ...initialDrafts[0],
    title: "A & B <sales>",
    slug: "separate-draft",
  };
  const { id } = await editor("create", { content });
  const rev = (revision) => ({ id, revision });
  await assert.rejects(owner("release", rev(1)), { status: 403 });
  await editor("submit", rev(1));
  await assert.rejects(editor("approve", rev(2)), { status: 403 });
  await reviewer("return", {
    ...rev(2),
    note: "Double check the costs.\nClarify the price.",
  });
  await editor("save", { ...rev(3), content });
  await assert.rejects(editor("save", { ...rev(3), content }), { status: 409 });
  await editor("submit", rev(4));
  await reviewer("approve", rev(5));
  await assert.rejects(reviewer("release", rev(6)), { status: 403 });
  assert.deepEqual(await snapshot(db), initial);
  await editor("save", { ...rev(6), content });
  await assert.rejects(owner("release", rev(7)), { status: 403 });
  await editor("submit", rev(7));
  await owner("approve", rev(8));
  await owner("release", rev(9));
  const live = await snapshot(db);
  assert.equal(live.length, initial.length + 1);
  assert.match(rss(live), /A &amp; B &lt;sales&gt;/);
  const agent = (action, data = {}) =>
    hermes(db, { action, ...data }, key, "Bearer " + key);
  await assert.rejects(
    hermes(db, { action: "catalog" }, null, "Bearer " + key),
    { status: 403 },
  );
  await assert.rejects(agent("release", rev(10)), { status: 403 });
  const suggestion = {
    ...rev(10),
    seoTitle: "Lower costs",
    description: "A guide",
    reason: "Shorter title",
  };
  await assert.rejects(agent("suggest", { ...suggestion, stage: "approved" }), {
    status: 400,
  });
  assert.equal((await agent("catalog")).posts.length, live.length);
  const { proposal } = await agent("suggest", suggestion);
  await editor("apply", { proposal, ...rev(10) });
  const updated = (await editor("state")).posts.find((p) => p.id === id);
  assert.equal(updated.content.seoTitle, suggestion.seoTitle);
  assert.equal(updated.stage, "draft");
  await assert.rejects(agent("suggest", suggestion), { status: 409 });
  assert.ok(!(await agent("catalog")).posts.some((p) => p.id === id));
  await editor("restore", { ...rev(11), from: 2 });
  assert.deepEqual(await snapshot(db), live);
  const history = (await owner("history", { id })).events;
  assert.equal(history.length, 12);
  assert.match(history.find((e) => e.revision === 3).note, /Double check/);
  const staff = people.find((u) => u.role === "editor");
  await owner("role", { id: staff.id, role: "reviewer" });
  await assert.rejects(editor("history", { id }), { status: 401 });
  const promoted = as(
    (await anon("login", { email: staff.email, password })).session,
  );
  assert.equal((await promoted("state")).user.role, "reviewer");
  await owner("disable", { id: staff.id });
  await assert.rejects(promoted("history", { id }), { status: 401 });
  await assert.rejects(anon("login", { email: staff.email, password }), {
    status: 401,
  });
  await owner("logout");
  await assert.rejects(owner("history", { id }), { status: 401 });
});
