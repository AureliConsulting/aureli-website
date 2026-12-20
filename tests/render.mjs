import { chromium } from "playwright-core";
import { writeFileSync, readFileSync, mkdirSync } from "node:fs";
import { createRequire } from "node:module";
import assert from "node:assert/strict";
import { site } from "../shared/offer.mjs";
import { redirects } from "../shared/redirects.mjs";
const require = createRequire(import.meta.url);
const base = "http://127.0.0.1:4180";
const routes = Array.from(
  readFileSync("dist/sitemap.xml", "utf8").matchAll(/<loc>(.*?)<\/loc>/g),
  (m) => m[1].slice(site.length),
);
const browser = await chromium.launch({
  channel: "chrome",
  headless: true,
  args: ["--mute-audio"],
});
mkdirSync("release/screens", { recursive: true });
const save = (file, data) =>
  writeFileSync("release/" + file + ".json", JSON.stringify(data, null, 2));
const metrics = [],
  checks = [],
  scans = [],
  broken = [];
const p = await browser.newPage();
await p.route("**/*", (r) =>
  new URL(r.request().url()).origin === base ? r.continue() : r.abort(),
);
p.on("pageerror", (e) => broken.push(e.message.slice(0, 120)));
const snap = async (name) =>
  p.screenshot({ path: "release/screens/" + name + ".jpg", quality: 85 });
try {
  for (const width of [1440, 390, 320, 375, 430, 768, 1024, 1280, 1920]) {
    await p.setViewportSize({ width, height: width < 500 ? 844 : 900 });
    await p.goto(base);
    await p.evaluate(() => document.fonts.ready);
    const m = await p.evaluate(() => ({
      width: innerWidth,
      height: document.documentElement.scrollHeight,
      body: document.documentElement.scrollWidth,
      h1: document.querySelector("h1").getBoundingClientRect().bottom,
      logos: document.querySelectorAll(".rail img").length,
      videoReady: document.querySelector("video").readyState,
      animation: document.getAnimations().map((a) => a.playState),
    }));
    metrics.push(m);
    await snap("hero-" + width);
    for (const [id, name] of [
      ["#plans", "pricing"],
      ["#why-aureli", "proof"],
      ["#bottlenecks", "offers"],
    ]) {
      if (
        width === 1440 ||
        width === 390 ||
        (id === "#plans" && width === 320)
      ) {
        await p.locator(id).evaluate((e) => e.scrollIntoView());
        await snap(name + "-" + width);
      }
    }
    save("layout", metrics);
  }
  for (const width of [390, 1440]) {
    await p.setViewportSize({ width, height: 900 });
    await p.goto(base + "/services");
    await p.evaluate(() => document.fonts.ready);
    await p.locator("#process").evaluate((e) => e.scrollIntoView());
    await snap("process-" + width);
    assert.equal(await p.locator(".rail img").count(), 36);
    await p.goto(base + "/services/gtm-engineering");
    assert.equal(await p.locator(".rail img").count(), 0);
  }
  for (const url of [
    ...routes,
    "/studio",
    "/feed.xml",
    "/withdraw",
    "/not-found",
    "/projects/no",
    ...Object.keys(redirects),
  ]) {
    const response = await p.request.get(base + url, { maxRedirects: 0 });
    const expected = redirects[url]
      ? 308
      : routes.includes(url) ||
          ["/withdraw", "/studio", "/feed.xml"].includes(url)
        ? 200
        : 404;
    checks.push({
      url,
      status: response.status(),
      expected,
      location: response.headers().location,
    });
    assert.equal(response.status(), expected);
    if (expected === 308)
      assert.equal(response.headers().location, redirects[url]);
  }
  save("http", checks);
  for (const width of [390, 1440]) {
    await p.setViewportSize({ width, height: 900 });
    for (const url of [...routes, "/withdraw", "/not-found"]) {
      await p.goto(base + url);
      await p.reload();
      await p.evaluate(() => document.fonts.ready);
      await p.addScriptTag({ path: require.resolve("axe-core/axe.min.js") });
      const result = await p.evaluate(async () => {
        const axe = await window.axe.run(document, {
          runOnly: {
            type: "tag",
            values: [
              "wcag2a",
              "wcag2aa",
              "wcag21a",
              "wcag21aa",
              "wcag22aa",
              "best-practice",
            ],
          },
        });
        return {
          title: document.title,
          w: document.documentElement.scrollWidth,
          passed: axe.passes.length,
          violations: axe.violations.map((v) => [
            v.id,
            v.nodes.map((n) => [n.target, n.failureSummary]).slice(0, 3),
          ]),
          links: [...document.querySelectorAll('a[href^="/"]')].map((a) =>
            a.getAttribute("href"),
          ),
        };
      });
      for (const link of result.links)
        if (
          !routes.includes(link.split("#")[0]) &&
          !link.startsWith("/withdraw") &&
          link !== "/feed.xml"
        )
          broken.push(link);
      delete result.links;
      scans.push({ width, url, ...result });
      if (result.violations.length || result.w !== width)
        console.log(
          url,
          width,
          result.w,
          result.violations.map((v) => v[0]),
        );
      save("axe", scans);
    }
  }
  save("errors", broken);
  assert.equal(broken.length, 0);
  assert.ok(
    scans.every((scan) => !scan.violations.length && scan.w === scan.width),
  );
  assert.ok(
    metrics.every(
      (m) => m.body === m.width && m.logos === 0 && m.h1 > 0 && m.h1 < 840,
    ),
  );
  console.log(
    metrics.map((m) => [m.width, m.height, m.body]),
    "issues",
    broken.length,
  );
} finally {
  await browser.close();
}
