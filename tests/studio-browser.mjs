// Tests use a disposable, in-memory database. No credentials or drafts enter the local preview.
import { chromium } from "playwright-core";
import { randomBytes } from "node:crypto";
import { createServer } from "node:http";
import { once } from "node:events";
import assert from "node:assert/strict";
import { local } from "../server/local.mjs";
import { editorialRequest } from "../server/studio-http.mjs";
import { snapshot } from "../server/studio.mjs";
import { readFile } from "node:fs/promises";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const db = await local();
const setup = randomBytes(32).toString("hex");
const config = { setup, db: () => db, local: true, ip: "localhost" };
const server = createServer((req, res) => editorialRequest(req, res, config));
server.listen(0, "127.0.0.1");
await once(server, "listening");
const origin = (config.origin = "http://127.0.0.1:" + server.address().port);
let browser;
try {
  const denied = await fetch(origin + "/api/studio", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Origin: "https://example.invalid",
    },
    body: '{"action":"state"}',
  });
  assert.equal(denied.status, 403);
  browser = await chromium.launch({ channel: "chrome", headless: true });
  const problems = [];
  const p = await browser.newPage({ viewport: { width: 1380, height: 920 } });
  p.setDefaultTimeout(6500);
  p.on("pageerror", (e) => problems.push(e.message));
  p.on("dialog", (d) => d.accept());
  await p.route("**/*", async (route) => {
    const u = new URL(route.request().url());
    if (u.origin !== origin) return route.abort();
    if (u.pathname === "/api/studio") return route.continue();
    const file = u.pathname.includes(".") ? u.pathname : u.pathname + ".html";
    if (
      !/^\/(assets|images)\/[a-zA-Z0-9_.-]+$/.test(file) &&
      ![
        "/studio.html",
        "/insights.html",
        "/insights/meeting-fees.html",
      ].includes(file)
    )
      return route.abort();
    return route.fulfill({ path: "dist" + file });
  });
  const button = (name) => p.getByRole("button", { name, exact: true });
  const fill = (name, value) => p.getByLabel(name, { exact: true }).fill(value);
  const click = async (name) => {
    await button(name).first().click();
    await p.locator("[inert]").waitFor({ state: "detached" });
    if (await p.locator("[role=alert]").count())
      throw Error(await p.locator("[role=alert]").innerText());
  };
  const shoot = async (name) => {
    await p.evaluate(() => document.fonts.ready);
    assert.equal(
      await p.evaluate(() => document.documentElement.scrollWidth),
      p.viewportSize().width,
      name + " overflows",
    );
    await p.screenshot({
      path: ".local/design/screens/" + name + ".jpg",
      quality: 88,
    });
    if (!(await p.evaluate(() => !!window.axe)))
      await p.addScriptTag({
        content: await readFile(require.resolve("axe-core/axe.min.js"), "utf8"),
      });
    const issues = await p.evaluate(async () =>
      (
        await window.axe.run({
          runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21aa"] },
        })
      ).violations.map((v) => [v.id, v.nodes[0].target]),
    );
    if (issues.length) problems.push({ name, issues });
  };
  await p.goto(origin + "/insights");
  await shoot("blog-wide");
  await p.goto(origin + "/insights/meeting-fees");
  await shoot("read-wide");
  await p.setViewportSize({ width: 320, height: 840 });
  await p.goto(origin + "/insights");
  await shoot("blog-narrow");
  await p.goto(origin + "/studio");
  await p.locator("form").waitFor();
  await shoot("setup-mobile");
  await p.setViewportSize({ width: 1380, height: 920 });
  await shoot("setup-wide");
  const password = randomBytes(24).toString("hex");
  await fill("Your name", "Test Owner");
  await fill("Email", "owner@example.invalid");
  await fill("Owner setup code", setup);
  await fill("Choose a password · 12 characters minimum", password);
  await click("Create owner account");
  await p.locator(".postrow strong").first().waitFor();
  await shoot("desk");
  await click("Team");
  await shoot("team");
  await fill("Name", "Reviewer");
  await fill("Email", "reviewer@example.invalid");
  await p.locator(".invitation select").selectOption("reviewer");
  await click("Create invitation");
  const code = await p.locator(".invitecode code").innerText();
  await click("Articles");
  await click("+ New article");
  await fill("Headline", "A buyer called back");
  await fill("Introduction", "Who picks up the phone?");
  await p
    .locator(".copy")
    .fill("A first paragraph.\n\n## A heading\n\nA closer look.");
  await click("Save draft");
  await shoot("write");
  await click("Submit for review");
  await click("Sign out");
  await click("I have an invitation code");
  await fill("Email", "reviewer@example.invalid");
  await fill("Invitation code", code);
  await fill("Choose a password · 12 characters minimum", password);
  await click("Activate account");
  assert.equal(await button("Team").count(), 0);
  await p.getByText("A buyer called back", { exact: true }).click();
  await click("Approve article");
  await p.getByText(/Waiting for the owner/).waitFor();
  assert.equal(await button("Release locally").count(), 0);
  await click("Sign out");
  await fill("Email", "owner@example.invalid");
  await fill("Password", password);
  await click("Sign in");
  await p.getByText("A buyer called back", { exact: true }).click();
  await click("Release locally");
  assert.ok((await snapshot(db)).some((a) => a.slug === "a-buyer-called-back"));
  await click("Articles");
  await p.getByText("Who opens the mail at your best prospect?").click();
  await shoot("proofread");
  await p.setViewportSize({ width: 320, height: 840 });
  await shoot("mobile-proof");
  await click("Search");
  await shoot("mobile-search");
  await click("Articles");
  await shoot("mobile-desk");
  await click("Team");
  await shoot("mobile-people");
  assert.deepEqual(problems, []);
  console.log(
    "Studio review and release, mobile layout, accessibility and team invitation passed.",
  );
} finally {
  await browser?.close();
  server.close();
  await db.close();
}
