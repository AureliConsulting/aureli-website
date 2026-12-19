import { build } from "vite";
import { mkdir, writeFile, readFile, cp, unlink } from "node:fs/promises";
import sharp from "sharp";
import { site } from "../shared/offer.mjs";
import { redirects } from "../shared/redirects.mjs";
const base = { configFile: false, publicDir: false, logLevel: "warn" };
await build({
  ...base,
  build: {
    ssr: "src/release/render.tsx",
    outDir: ".local/ssg",
    emptyOutDir: true,
    rollupOptions: { output: { entryFileNames: "render.mjs" } },
  },
});
const { generate } = await import("../.local/ssg/render.mjs");
const preview =
  process.env.VERCEL_ENV === "preview" ||
  process.env.VERCEL_ENV === "development";
const pages = generate(preview);
await build({
  ...base,
  build: {
    rollupOptions: { input: "src/release/entry.html" },
    outDir: "dist",
    emptyOutDir: true,
  },
});
const templatePath = "dist/src/release/entry.html";
const template = await readFile(templatePath, "utf8");
await unlink(templatePath);
if (!template.includes("<!--head-->") || !template.includes("<!--page-->"))
  throw Error("Missing template markers");
for (const dir of ["images/stack", "images/aureli-logo.png", "media"])
  await cp("public/" + dir, "dist/" + dir, { recursive: true });
await mkdir("dist/share", { recursive: true });
const brand = await sharp("public/images/aureli-logo.png")
  .resize(96, 96)
  .png()
  .toBuffer();
const escape = (s) =>
  s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
for (const page of pages) {
  const file = "dist" + (page.path === "/" ? "/index" : page.path) + ".html";
  await mkdir(file.slice(0, file.lastIndexOf("/")), { recursive: true });
  const html = template
    .replace("<!--head-->", () => page.head)
    .replace("<!--page-->", () => page.html)
    .replace("<body>", '<body data-page="' + page.path + '">');
  await writeFile(file, html);
  const lines = [""];
  for (const word of page.title.split(" ")) {
    if ((lines.at(-1) + word).length > 25) lines.push("");
    lines[lines.length - 1] += word + " ";
  }
  const svg =
    '<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><rect width="1200" height="630" fill="#faf8f2"/><g font-family="Arial" fill="#0c4939"><text x="205" y="135" font-size="44">Aureli Consulting</text>' +
    lines
      .map(
        (l, i) =>
          '<text x="80" y="' +
          (300 + i * 85) +
          '" font-size="68" fill="#22231f">' +
          escape(l) +
          "</text>",
      )
      .join("") +
    "</g></svg>";
  await sharp(Buffer.from(svg))
    .composite([{ input: brand, top: 70, left: 80 }])
    .png()
    .toFile("dist" + page.image);
}
const indexable = pages.filter((p) => !p.hidden && !preview);
await writeFile(
  "dist/sitemap.xml",
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
    indexable
      .map((p) => "<url><loc>" + site + p.path + "</loc></url>")
      .join("\n") +
    "</urlset>",
);
await writeFile(
  "dist/robots.txt",
  preview
    ? "User-agent: *\nDisallow: /\n"
    : "User-agent: *\nAllow: /\nDisallow: /api/\nSitemap: " +
        site +
        "/sitemap.xml\n",
);
const config = JSON.parse(await readFile("vercel.json", "utf8"));
if (
  JSON.stringify(config.redirects) !==
  JSON.stringify(
    Object.entries(redirects).map(([source, destination]) => ({
      source,
      destination,
      permanent: true,
    })),
  )
)
  throw Error("Redirect map differs from production");
console.log("Built", pages.length, "pages,", indexable.length, "indexed");
