import { chromium } from "playwright-core";
import assert from "node:assert/strict";
import { writeFileSync, mkdirSync } from "node:fs";
import { createHash } from "node:crypto";
import { actions } from "../shared/offer.mjs";
const base = "http://127.0.0.1:4180";
const browser = await chromium.launch({
  channel: "chrome",
  headless: true,
  args: ["--mute-audio"],
});
const log = {},
  outside = [];
mkdirSync("release/screens", { recursive: true });
try {
  const p = await browser.newPage({
    viewport: { width: 390, height: 844 },
    hasTouch: true,
  });
  p.setDefaultTimeout(6500);
  let stage = "initial";
  await p.route("**/*", (r) => {
    const u = new URL(r.request().url());
    if (u.origin === base) return r.continue();
    outside.push([stage, u.hostname]);
    return r.abort();
  });
  const endpoint = "https://formspree.io/f/xzegjbol";
  const cors = { "Access-Control-Allow-Origin": base };
  const posted = [];
  await p.route(endpoint, async (r) => {
    assert.equal(r.request().method(), "POST");
    assert.equal(r.request().headers().accept, "application/json");
    const payload = await new Response(r.request().postDataBuffer(), {
      headers: { "Content-Type": r.request().headers()["content-type"] },
    }).formData();
    posted.push(Object.fromEntries(payload));
    await r.fulfill({ status: 200, headers: cors, json: { ok: true } });
  });
  await p.addInitScript(() => {
    window.audit = [];
    document.addEventListener("aureli:test", (e) =>
      window.audit.push(e.detail),
    );
  });
  const go = async (path) => {
    await p.goto(base + path);
    await p.evaluate(() => document.fonts.ready);
  };
  const click = (s) => p.locator(s).first().click();
  const snap = async (name) =>
    p.screenshot({ path: "release/screens/" + name + ".jpg", quality: 86 });
  const events = () => p.evaluate(() => window.audit);
  const preferences = async (value) => {
    await click("#preferences");
    await click("dialog button[value=" + value + "]");
  };
  await go("/?utm_source=test&email=private");
  assert.equal((await events()).length, 0);
  await p.keyboard.press("Tab");
  assert.equal(
    await p.evaluate(() => document.activeElement.className),
    "skip",
  );
  await p.keyboard.press("Enter");
  assert.equal(await p.evaluate(() => document.activeElement.id), "main");
  await p.locator(".toggle").tap();
  await snap("menu");
  await p.keyboard.press("Escape");
  assert.equal(
    await p.locator(".toggle").getAttribute("aria-expanded"),
    "false",
  );
  for (const [id, [href]] of Object.entries(actions)) {
    await go("/");
    await p.locator(".toggle").tap();
    const target =
      id === "demo"
        ? "#links .mobile"
        : id === "list"
          ? '#links a[href="/free-prospect-list"]'
          : ".bar .btn";
    await p.locator(target).tap();
    await p.waitForURL(base + href);
  }
  log.navigation =
    "skip, touch, Escape and all three navigation destinations passed";
  await go("/services");
  await click('[data-path="1"]');
  await p.locator('[data-steps="1"] summary').nth(2).focus();
  await p.keyboard.press("Enter");
  assert.equal(
    await p
      .locator('[data-steps="1"] details[open] summary')
      .innerText()
      .then((t) => t.includes("Integration")),
    true,
  );
  await click('[data-steps="1"] a');
  await p.waitForURL(base + "/services/gtm-engineering");
  await click('a[href="/services#tools"]');
  await p.waitForURL(base + "/services#tools");
  await p.locator(".tools").scrollIntoViewIfNeeded();
  await p.waitForSelector(".tools.moving");
  await click("#pause");
  assert.equal(await p.locator(".tools.static").count(), 1);
  await click("#pause");
  await p.evaluate(() => scrollTo(0, 0));
  await p.waitForSelector(".tools:not(.moving)");
  await p.emulateMedia({ reducedMotion: "reduce" });
  assert.equal(await p.evaluate(() => document.getAnimations().length), 0);
  log.motion =
    "keyboard process, manual pause, offscreen suspension and reduced motion passed";
  await go("/services");
  const tracker = p.waitForEvent("download");
  await click(".resource a[download]");
  assert.equal(
    (await tracker).suggestedFilename(),
    "aureli-prospect-tracker.csv",
  );
  await click(".services .end a");
  await p.waitForURL(base + "/pricing");
  await click('a[href="#example-invoice"]');
  await p.waitForURL(base + "/pricing#example-invoice");
  const subtotal = p.locator("#subtotal");
  assert.equal(await subtotal.innerText(), "$5,000–$9,000");
  await p.selectOption("#attended", "0");
  assert.equal(await subtotal.innerText(), "$3,000");
  await p.selectOption("#attended", "10");
  assert.equal(await subtotal.innerText(), "$5,500–$10,500");
  await go("/insights/choose-an-engagement");
  const download = p.waitForEvent("download");
  await click(".worksheet a[download]");
  assert.equal(
    (await download).suggestedFilename(),
    "aureli-conversation-review.csv",
  );
  await go("/");
  stage = "refused";
  await preferences("reject");
  await go("/");
  assert.equal((await events()).length, 0);
  stage = "accepted";
  await preferences("accept");
  await go("/?private=do-not-record");
  const walkthrough = p.locator(".player video");
  assert.equal(
    await walkthrough.getAttribute("poster"),
    "/media/aureli-outbound-poster.webp",
  );
  assert.ok(await walkthrough.evaluate((video) => video.controls));
  for (const v of await p.locator("video").all()) {
    await v.evaluate(async (video) => {
      video.muted = true;
      video.textTracks[0].mode = "showing";
      await video.play();
    });
    await p.waitForTimeout(800);
    assert.ok(
      await v.evaluate(
        (video) =>
          video.muted &&
          video.currentTime > 0 &&
          video.textTracks[0].cues?.length > 2,
      ),
    );
    await v.evaluate((video) => video.pause());
  }
  assert.equal(
    (await events()).filter((e) => e.name === "video_start").length,
    2,
  );
  assert.ok(!JSON.stringify(await events()).includes("private"));
  await click("a[data-action=demo]");
  await p.waitForURL(base + "/test-aureli");
  await snap("demo");
  const fill = async (name) =>
    p.locator("#" + name).fill(
      {
        email: "synthetic@example.invalid",
        website: "https://example.invalid",
        linkedin: "https://linkedin.com/in/test",
        phone: "+1 202 555 0100",
      }[name] || "Synthetic QA",
    );
  const submit = async () => {
    await click("button[type=submit]");
    await p.waitForFunction(
      () =>
        document.querySelector("#intake").getAttribute("aria-busy") !==
          "true" && document.querySelector("#status").textContent.length > 0,
    );
  };
  for (const n of ["name", "email", "company", "website"]) await fill(n);
  await submit();
  assert.ok(await p.locator("#error-channels").innerText());
  assert.equal(await p.locator("[name=channels]:checked").count(), 0);
  assert.equal(posted.length, 0);
  await click("[value=phone]");
  await fill("phone");
  await click("[value=phone]");
  assert.equal(await p.locator("#phone").isDisabled(), true);
  await click("[value=video]");
  await p.selectOption("#delivery", "linkedin");
  await fill("linkedin");
  await click("[value=cake]");
  await p.route(
    endpoint,
    (r) =>
      r.fulfill({
        status: 422,
        headers: cors,
        json: { errors: [{ field: "email", message: "Check this email" }] },
      }),
    { times: 1 },
  );
  await submit();
  assert.equal(await p.locator("#error-email").innerText(), "Check this email");
  assert.equal(await p.locator("#email").getAttribute("aria-invalid"), "true");
  await p.route(
    endpoint,
    (r) =>
      r.fulfill({
        status: 503,
        headers: cors,
        json: { error: "Temporary test failure" },
      }),
    { times: 1 },
  );
  await submit();
  assert.ok((await p.locator("#status").innerText()).includes("failure"));
  await submit();
  const receipt = await p.locator("#status code").innerText();
  assert.equal(receipt.length, 64);
  assert.equal(posted[0].kind, "demo");
  assert.equal(posted[0].channels, "Personalized video, Cake");
  assert.equal(posted[0].delivery, "linkedin");
  assert.equal(posted[0].phone, undefined);
  assert.equal(
    posted[0].withdrawal_reference,
    createHash("sha256").update(receipt).digest("hex"),
  );
  assert.ok(!JSON.stringify(posted[0]).includes(receipt));
  await p.evaluate(() => {
    Object.defineProperty(navigator, "clipboard", {
      value: {
        writeText: async (text) => {
          if (text !== document.querySelector("#status code").textContent)
            throw Error("Wrong code");
        },
      },
    });
  });
  await click("#status button");
  assert.match(await p.locator("#status").innerText(), /Code copied/);
  const trace = await events();
  assert.equal(trace.filter((e) => e.name === "form_start").length, 1);
  assert.equal(trace.filter((e) => e.name === "request_saved").length, 1);
  assert.ok(!/Synthetic|example.invalid|private/.test(JSON.stringify(trace)));
  await go("/withdraw");
  await p.fill("#code", receipt);
  await submit();
  assert.match(
    await p.locator("#status").innerText(),
    /Withdrawal request received/,
  );
  assert.equal(posted[1].kind, "withdraw");
  assert.equal(posted[1].withdrawal_reference, posted[0].withdrawal_reference);
  assert.ok(!JSON.stringify(posted[1]).includes(receipt));
  stage = "withdrawn";
  await preferences("reject");
  for (const url of ["/free-prospect-list", "/book"]) {
    await go(url);
    for (const item of await p
      .locator("form input:not([hidden]),textarea[required]")
      .all())
      await fill(await item.getAttribute("name"));
    await submit();
    assert.match(await p.locator("#status").innerText(), /saved/);
    assert.equal((await events()).length, 0);
  }
  assert.deepEqual(
    posted.map((payload) => payload.kind),
    ["demo", "withdraw", "list", "audit"],
  );
  log.forms =
    "demo consent, conditional validation, 503 recovery, private withdrawal, list and audit after rejection passed";
  await p.addInitScript(() =>
    Object.defineProperty(navigator, "globalPrivacyControl", { value: true }),
  );
  await go("/");
  await click("#preferences");
  assert.equal(await p.locator("[value=accept]").isDisabled(), true);
  await p.keyboard.press("Escape");
  assert.equal(
    await p.evaluate(() => document.activeElement.id),
    "preferences",
  );
  assert.deepEqual(outside, []);
  log.privacy = {
    outside,
    stages: ["default", "refused", "accepted", "withdrawn", "GPC"],
    eventNames: trace.map((e) => e.name),
  };
  log.resize = [];
  for (const url of [
    "/",
    "/pricing",
    "/book",
    "/services",
    "/test-aureli",
    "/free-prospect-list",
    "/case-studies",
  ]) {
    await p.setViewportSize({ width: 320, height: 720 });
    await go(url);
    const before = await p.evaluate(() => document.documentElement.scrollWidth);
    await p.evaluate(() => (document.documentElement.style.fontSize = "200%"));
    const resized = await p.evaluate(
      () => document.documentElement.scrollWidth,
    );
    log.resize.push({ url, before, resized });
    if (url === "/") await snap("large-text");
  }
  console.log(log);
  writeFileSync("release/journeys.json", JSON.stringify(log, null, 2));
  assert.ok(
    log.resize.every((item) => item.before === 320 && item.resized === 320),
  );
} finally {
  await browser.close();
}
