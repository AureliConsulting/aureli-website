import { test } from "node:test";
import assert from "node:assert/strict";
import { randomBytes } from "node:crypto";
import { mkdtemp, readFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { local } from "../server/local.mjs";
import { validate, submit, drain } from "../server/intake.mjs";
import { intake } from "../server/http.mjs";
import {
  guarantee,
  meetingCosts,
  facts,
  plans,
  site,
  tally,
  version,
  actions,
  forms,
} from "../shared/offer.mjs";
import { published } from "../shared/editorial.mjs";
import { verifiedBooking } from "../server/booking.mjs";
test("calendar opens never establish a booking and retries count once", async () => {
  const queue = new Map();
  const deps = {
    verify: async (x) => x,
    claimAndQueue: (k, e) => {
      if (queue.has(k)) return false;
      queue.set(k, e);
      return true;
    },
  };
  const confirmation = {
    series: "synthetic",
    verified: true,
    measurementAllowed: true,
    state: "confirmed",
  };
  for (const change of [
    { verified: false },
    { measurementAllowed: false },
    { state: "open" },
  ])
    assert.equal(
      await verifiedBooking({ ...confirmation, ...change }, deps),
      false,
    );
  assert.equal(await verifiedBooking(confirmation, deps), true);
  assert.equal(await verifiedBooking(confirmation, deps), false);
  assert.deepEqual(
    [...queue.values()],
    [{ name: "booking_verified", journey: "audit" }],
  );
});
const token = () => randomBytes(32).toString("hex");
const demo = {
  receipt: token(),
  kind: "demo",
  name: "Test",
  company: "Example",
  email: "person@example.invalid",
  website: "https://example.invalid",
  version,
  channels: ["cake"],
};
test("attendance, cancellations and reschedules are separate", () => {
  const calls = Array.from({ length: 10 }, (_, id) => ({
    id: "call" + id,
    attended: id < 8,
    scheduled: true,
    decisionMaker: true,
    profile: true,
    interest: true,
  }));
  assert.deepEqual(
    tally([...calls, calls[0], { ...calls[1], id: "other", interest: false }]),
    { bookings: 10, fees: 8 },
  );
  assert.deepEqual(tally([calls[9], { ...calls[9], attended: true }]), {
    bookings: 1,
    fees: 1,
  });
  for (const flag of ["scheduled", "decisionMaker", "profile", "interest"])
    assert.equal(tally([{ ...calls[0], [flag]: false }]).bookings, 0);
});
test("List exclusions are optional, validated and saved when supplied", () => {
  const input = {
    ...demo,
    kind: "list",
    target: "wholesale",
    offer: "dock equipment",
    region: "Ohio",
    roles: "ops",
  };
  assert.deepEqual(validate(input).errors, {});
  assert.deepEqual(validate({ ...input, exclusions: "  " }).errors, {});
  assert.equal(
    validate({ ...input, exclusions: "Competitors" }).data.exclusions,
    "Competitors",
  );
  assert.ok(
    validate({ ...input, exclusions: "x".repeat(1001) }).errors.exclusions,
  );
  assert.ok(validate({ ...input, roles: "" }).errors.roles);
});
test("Three months at the minimum plus attended fees", () => {
  assert.equal(meetingCosts(8).total, "$5,000–$9,000");
  assert.equal(meetingCosts(0).variable, "$0");
  assert.equal(meetingCosts(10).total, "$5,500–$10,500");
});
test("only permission-dependent details accepted", () => {
  for (const channels of [
    [],
    ["video"],
    ["linkedin"],
    ["phone"],
    ["invalid"],
    ["email", "email"],
  ])
    assert.ok(Object.keys(validate({ ...demo, channels }).errors).length);
  assert.deepEqual(
    validate({ ...demo, channels: ["video"], delivery: "email" }).errors,
    {},
  );
  assert.ok(
    validate({ ...demo, channels: ["video"], delivery: "linkedin" }).errors
      .linkedin,
  );
  assert.ok(
    validate({ ...demo, channels: ["video"], delivery: "toString" }).errors
      .delivery,
  );
  assert.equal(
    validate({ ...demo, phone: "unused", newsletter: true }).data.phone,
    undefined,
  );
  for (const bad of [
    "not a url",
    "javascript:alert(1)",
    "https://name@example.com",
  ])
    assert.ok(validate({ ...demo, website: bad }).errors.website);
  for (const kind of ["demo", "list", "audit"])
    for (const key of forms[kind]) {
      const required = !(kind === "list" && key === "exclusions");
      assert.equal(
        Boolean(validate({ ...demo, kind, [key]: "" }).errors[key]),
        required,
        key,
      );
    }
});
test("stored, deduplicated, independently retried and withdrawn", async () => {
  const directory = await mkdtemp(tmpdir() + "/aureli-synthetic-");
  let db = await local(directory);
  try {
    const save = (b) => submit(db, b, "synthetic", "test");
    const result = await Promise.all([save(demo), save(demo)]);
    assert.deepEqual(result, [
      [200, { ok: true }],
      [200, { ok: true }],
    ]);
    assert.equal((await save({ ...demo, name: "Altered" }))[0], 409);
    await db.close();
    db = await local(directory);
    const records = await db.query("select * from requests");
    assert.equal(records.length, 1);
    assert.equal(records[0].permission.version, version);
    assert.ok(records[0].permission.foodConfirmationRequired);
    assert.ok(records[0].received_at);
    assert.ok(!JSON.stringify(records).includes(demo.receipt));
    await drain(db, async () => {
      throw Error("provider failure");
    });
    assert.equal(
      (await db.query("select attempts from notifications"))[0].attempts,
      1,
    );
    const inbox = [];
    await drain(db, async (item) => inbox.push(item));
    assert.equal(inbox.length, 0);
    await db.query("update notifications set available_at=now()");
    for (let i = 0; i < 2; i++)
      await drain(db, async (item) => inbox.push(item));
    assert.equal(inbox.length, 1);
    assert.deepEqual(Object.keys(inbox[0]), ["id", "request", "event", "kind"]);
    for (let i = 0; i < 2; i++)
      await save({ kind: "withdraw", receipt: token(), code: demo.receipt });
    assert.ok(
      (await db.query("select withdrawn_at from requests"))[0].withdrawn_at,
    );
    assert.equal((await db.query("select id from notifications")).length, 2);
    await db.query("ALTER TABLE notifications RENAME TO paused");
    await assert.rejects(save({ ...demo, receipt: token() }));
    assert.equal((await db.query("select * from requests")).length, 1);
    await db.query("ALTER TABLE paused RENAME TO notifications");
    for (let i = 0; i < 31; i++) await save(demo);
    assert.equal((await save(demo))[0], 429);
  } finally {
    await db.close();
  }
});
test("no false acknowledgement in outage, cross-site POST rejected", async () => {
  const req = {
    method: "POST",
    body: demo,
    headers: { origin: site, "content-type": "application/json" },
  };
  const res = {
    writeHead(code) {
      this.code = code;
    },
    end(s) {
      this.body = s;
    },
  };
  const config = {
    db: () => {
      throw Error("private outage details");
    },
    origin: site,
  };
  await intake(req, res, config);
  assert.equal(res.code, 503);
  assert.doesNotMatch(res.body, /private|person/);
  req.headers.origin = "https://example.invalid";
  await intake(req, res, config);
  assert.equal(res.code, 403);
});
const html = (path) =>
  readFile("dist" + (path === "/" ? "/index" : path) + ".html", "utf8");
test("public HTML contains approved pricing, evidence, calls and unique metadata", async () => {
  const home = await html("/"),
    price = await html("/pricing");
  for (const page of [price, await html("/faq"), await html("/terms")])
    assert.ok(page.includes(guarantee));
  for (const p of plans)
    assert.ok(price.includes(p.price) && price.includes(p.extra));
  assert.ok(!home.includes(guarantee));
  assert.match(home, /\$3,000 upfront/);
  assert.match(home, /href="\/pricing"/);
  assert.doesNotMatch(home, /class="fee-group"|class="pledge"|class="invoice"/);
  assert.equal(price.match(/class="fee-group"/g)?.length, 3);
  assert.equal(price.match(/class="rate"/g)?.length, 4);
  assert.match(price, /Questions about fees/);
  const services = await html("/services");
  for (const path of [
    "/services",
    "/services/managed-outbound",
    "/services/gtm-engineering",
  ]) {
    const service = await html(path);
    assert.doesNotMatch(
      service,
      /\$[0-9]|class="pledge"|When to hire, outsource or build/,
    );
    assert.match(service, /href="\/pricing/);
  }
  for (const name of [
    "Prospect research",
    "Buying signals",
    "Personalized outreach",
    "Follow-ups",
    "Pipeline management",
    "Qualified meetings",
  ])
    assert.ok(services.includes("<h2>" + name + "</h2>"));
  assert.match(services, /RemovedFast/);
  assert.match(services, /download="aureli-prospect-tracker.csv"/);
  assert.equal(services.match(/src="\/images\/stack\//g)?.length, 36);
  assert.doesNotMatch(await html("/services/gtm-engineering"), /class="rail"/);
  for (const [url] of Object.values(actions))
    assert.ok(home.includes('href="' + url + '"'));
  assert.match(price, /\$250–\$750/);
  assert.match(price, /\$3,000/);
  assert.match(price, /eight meeting fees/);
  const pages = Array.from(
    (await readFile("dist/sitemap.xml", "utf8")).matchAll(/<loc>(.*?)<\/loc>/g),
    (m) => m[1].slice(site.length),
  );
  const titles = new Set(),
    descriptions = new Set();
  const articles = pages.filter((path) => path.startsWith("/insights/"));
  assert.equal(pages.length - articles.length, 14);
  assert.ok(
    articles.includes("/insights/meeting-fees") &&
      articles.includes("/insights/choose-an-engagement"),
  );
  const feed = await readFile("dist/feed.xml", "utf8");
  assert.equal(feed.match(/<item>/g)?.length, articles.length);
  for (const path of articles)
    assert.ok(feed.includes("<link>" + site + path + "</link>"));
  assert.ok(!pages.includes("/studio"));
  assert.match(await html("/studio"), /noindex/);
  assert.ok(!pages.includes("/services/collaborative-implementation"));
  assert.ok(!pages.includes("/about"));
  assert.ok(!pages.includes("/withdraw"));
  for (const path of pages) {
    const page = await html(path);
    assert.equal(page.match(/<h1[ >]/g)?.length, 1);
    assert.ok(page.includes('rel="canonical" href="' + site + path + '"'));
    assert.ok(!page.includes("noindex"));
    titles.add(page.match(/<title>(.*?)<\/title>/)[1]);
    descriptions.add(page.match(/name="description" content="(.*?)"/)[1]);
    assert.ok(
      JSON.parse(page.match(/application\/ld\+json">(.*?)<\/script>/)[1])[
        "@graph"
      ].length,
    );
    assert.doesNotMatch(
      page,
      /Motogistics|100,000|management fee until we deliver|waha1|workflow\.png|form placeholder|<iframe/i,
    );
  }
  assert.equal(titles.size, pages.length);
  assert.equal(descriptions.size, pages.length);
  const privacy = await html("/privacy");
  for (const id of [
    "opt-out",
    "collection",
    "prospects",
    "tracking",
    "retention",
    "rights",
  ]) {
    assert.ok(privacy.includes('id="' + id + '"'));
  }
  assert.ok(home.includes('href="/privacy#opt-out"'));
  assert.match(privacy, /Global Privacy Control/);
  assert.match(privacy, /Do Not Track/);
  for (const path of [
    "/test-aureli",
    "/free-prospect-list",
    "/book",
    "/withdraw",
  ]) {
    const form = (await html(path)).split("<form ")[1];
    assert.match(form.split("<input")[0], /href="\/privacy#collection"/);
  }
  const results = await html("/case-studies");
  assert.ok(results.includes(facts.media));
  assert.ok(
    home.includes(facts.vegaExcerpt) && results.includes(facts.vegaQuote),
  );
  assert.ok(facts.vegaQuote.includes(facts.vegaExcerpt.slice(1)));
  assert.match(home, /id="proof"[\s\S]+id="why-aureli"[\s\S]+id="systems"/);
  for (const path of [
    "/",
    "/services",
    "/services/managed-outbound",
    "/free-prospect-list",
    "/case-studies",
    "/insights/choose-an-engagement",
  ]) {
    assert.doesNotMatch(
      await html(path),
      /Sam Rivera|Elm Crossing|dock equipment|Why email Sam|sample email and reply|Dock specifications/i,
    );
  }
  assert.match(
    await html("/services/managed-outbound"),
    /id="channels"[\s\S]+data-action="demo"/,
  );
  assert.doesNotMatch(home, /class="rail"|data-steps/);
  const worksheet = await html("/insights/choose-an-engagement");
  assert.match(worksheet, /download="aureli-conversation-review.csv"/);
  assert.doesNotMatch(worksheet, />\/book</);
  for (const page of [home, results]) {
    assert.doesNotMatch(
      page,
      /Core capabilities|Service paths|Steps per path|Moe describes|href="\/about"/i,
    );
  }
  assert.ok(results.includes(facts.moe));
  assert.ok(results.includes(facts.removed));
  assert.equal(published([{ ...published()[0], status: "review" }]).length, 0);
});
