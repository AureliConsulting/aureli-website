import { createServer } from "node:http";
import { createReadStream, statSync, mkdirSync } from "node:fs";
import { resolve, sep } from "node:path";
import { randomUUID } from "node:crypto";
import { local, sandbox } from "../server/local.mjs";
import { intake } from "../server/http.mjs";
import { drain } from "../server/intake.mjs";
import { editorialRequest } from "../server/studio-http.mjs";
import { previewStudio } from "../server/preview-studio.mjs";
import { redirects } from "../shared/redirects.mjs";
mkdirSync(".local", { recursive: true });
const db = await local(".local/review-db");
const origin = "http://127.0.0.1:" + Number(process.env.PORT || 4180);
const studio = await previewStudio(db, origin);
const key = randomUUID();
const types = {
  html: "text/html; charset=utf-8",
  css: "text/css",
  js: "text/javascript",
  png: "image/png",
  svg: "image/svg+xml",
  webp: "image/webp",
  jpg: "image/jpeg",
  woff2: "font/woff2",
  mp4: "video/mp4",
  vtt: "text/vtt",
  txt: "text/plain",
  xml: "application/xml",
};
const tick = () =>
  drain(db, sandbox).catch(() =>
    console.error("Check local notification queue"),
  );
setInterval(tick, 10000).unref();
createServer(async (req, res) => {
  const url = new URL(req.url, origin),
    path = url.pathname;
  res.setHeader("X-Robots-Tag", "noindex");
  if (path === "/api/studio") return editorialRequest(req, res, studio);
  if (path === "/api/intake") {
    await intake(req, res, { origin, ip: "loopback", key, db: () => db });
    return tick();
  }
  if (!["GET", "HEAD"].includes(req.method)) {
    res.writeHead(405);
    return res.end();
  }
  const clean =
    path
      .replace(/\/index\.html$/, "/")
      .replace(/\.html$/, "")
      .replace(/\/+$/, "") || "/";
  if (Object.hasOwn(redirects, clean) || clean !== path) {
    res.writeHead(308, { Location: (redirects[clean] || clean) + url.search });
    return res.end();
  }
  let file = resolve(
    "dist",
    "." +
      (clean === "/" ? "/index" : clean) +
      (clean.includes(".") ? "" : ".html"),
  );
  let status = 200;
  if (
    !file.startsWith(resolve("dist") + sep) ||
    !statSync(file, { throwIfNoEntry: false })?.isFile() ||
    clean === "/404"
  ) {
    file = "dist/404.html";
    status = 404;
  }
  const { size } = statSync(file);
  let start = 0,
    end = size - 1;
  const range = req.headers.range?.match(/^bytes=(\d+)-(\d*)$/);
  if (range) {
    start = Number(range[1]);
    if (range[2]) end = Math.min(end, Number(range[2]));
    if (start > end) {
      res.writeHead(416);
      return res.end();
    }
    res.setHeader("Content-Range", `bytes ${start}-${end}/${size}`);
    status = 206;
  }
  res.writeHead(status, {
    "Content-Type": types[file.split(".").pop()] || "application/octet-stream",
    "Content-Length": end - start + 1,
    "Accept-Ranges": "bytes",
    "Referrer-Policy": "no-referrer",
  });
  if (req.method === "HEAD") return res.end();
  const stream = createReadStream(file, { start, end });
  res.on("close", () => stream.destroy());
  stream.pipe(res);
}).listen(Number(new URL(origin).port), "127.0.0.1", () => console.log(origin));
