import fs from "node:fs";
import cp from "node:child_process";
const save = (n, x) =>
  fs.writeFileSync("release/" + n + ".json", JSON.stringify(x, null, 2));
const base = "http://127.0.0.1:4180";
const __dirname = process.cwd();

const dir = __dirname + "/node_modules/lighthouse/cli/index.js";
const runs = [];
for (let i = 1; i <= 3; i++)
  for (const device of ["mobile", "desktop"]) {
    const file = __dirname + "/.local/" + device + Date.now() + i + ".json";
    const r = cp.spawnSync(
      process.execPath,
      [
        dir,
        base + "/",
        ...(device === "desktop" ? ["--preset=desktop"] : []),
        "--only-categories=performance",
        "--quiet",
        "--output=json",
        "--output-path=" + file,
        "--chrome-flags=--headless --mute-audio --disable-extensions --no-first-run",
        "--blocked-url-patterns=*cal.com/*",
        "--blocked-url-patterns=*cal.eu/*",
      ],
      { timeout: 115000, windowsHide: true, encoding: "utf8" },
    );
    if (!fs.existsSync(file)) {
      console.log(r.status, r.error, r.stderr?.slice(-600));
      break;
    }
    const l = JSON.parse(fs.readFileSync(file)),
      a = l.audits;
    if (l.runtimeError) {
      console.log(l.runtimeError);
      break;
    }
    const metrics = Object.fromEntries(
      [
        "first-contentful-paint",
        "largest-contentful-paint",
        "cumulative-layout-shift",
        "total-blocking-time",
        "speed-index",
        "server-response-time",
        "total-byte-weight",
        "bootup-time",
        "mainthread-work-breakdown",
        "interactive",
        "max-potential-fid",
      ].map((k) => [k, a[k]?.numericValue]),
    );
    let info = {
      device,
      run: i,
      score: l.categories.performance.score * 100,
      ...metrics,
    };
    console.log(device, i, info.score, metrics["largest-contentful-paint"]);
    save("lh-" + device + "-" + i, {
      ...info,
      version: l.lighthouseVersion,
      fetchTime: l.fetchTime,
      userAgent: l.userAgent,
      environment: l.environment,
      settings: l.configSettings,
      warnings: l.runWarnings,
      audits: Object.fromEntries(
        Object.entries(a).filter(([key]) =>
          [
            "metrics",
            "network-requests",
            "resource-summary",
            "mainthread-work-breakdown",
            "bootup-time",
            "lcp-breakdown-insight",
            "lcp-discovery-insight",
            "render-blocking-insight",
            "unused-javascript",
            "unused-css-rules",
            "third-parties-insight",
            "layout-shifts",
            "document-latency-insight",
            "server-response-time",
            "image-delivery-insight",
            "diagnostics",
          ].includes(key),
        ),
      ),
    });
    runs.push(info);
    save("lighthouse", runs);
  }
