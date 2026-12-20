import { readFile } from "node:fs/promises";
import { published, entries } from "../shared/editorial.mjs";
import { site } from "../shared/offer.mjs";
import { relatedRoutes } from "../shared/writing.mjs";
import postgres from "postgres";

export async function releases() {
  let rows = [];
  const env = process.env.VERCEL_ENV;
  const url =
    env === "preview"
      ? process.env.CMS_STAGING_PUBLIC_DATABASE_URL
      : process.env.CMS_PUBLIC_DATABASE_URL;
  if (
    ((env === "production" && process.env.DATABASE_URL) ||
      (env === "preview" && process.env.CMS_STAGING_DATABASE_URL)) &&
    !url
  )
    throw Error("Configure the CMS read-only database for this build");
  if (url) {
    if (
      url === process.env.DATABASE_URL ||
      url === process.env.CMS_STAGING_DATABASE_URL
    )
      throw Error("Use a separate read-only CMS connection");
    const sql = postgres(url, {
      max: 1,
      ssl: "verify-full",
      prepare: false,
      connect_timeout: 10,
    });
    try {
      rows = (await sql.unsafe("SELECT article FROM cms_public")).map(
        (row) => row.article,
      );
    } finally {
      await sql.end();
    }
  } else if (
    !process.env.VERCEL &&
    !process.env.VERCEL_ENV &&
    !process.env.CI
  ) {
    try {
      rows = JSON.parse(await readFile(".local/released.json", "utf8"));
    } catch (e) {
      if (e.code !== "ENOENT") throw e;
    }
  }
  const articles = rows.length ? published(rows) : published();
  if (
    rows.length &&
    (rows.length !== articles.length ||
      entries.some((a) => !articles.find((b) => a.slug === b.slug)))
  )
    throw Error("Incomplete publication snapshot");
  if (new Set(articles.map((a) => a.slug)).size !== articles.length)
    throw Error("Duplicate URL");
  for (const item of articles) {
    if (
      ![...item.sources, ...item.related].every((url) =>
        Object.hasOwn(relatedRoutes, url),
      )
    )
      throw Error("Unknown article link");
  }
  return articles.sort(
    (a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug),
  );
}

const xml = (s) =>
  s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
export function rss(articles) {
  return (
    '<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>Aureli Consulting</title><link>' +
    site +
    "/insights</link><description>Notes on prospecting, sales operations and pricing.</description>" +
    articles
      .map((a) => {
        const link = site + "/" + a.type + "/" + a.slug;
        return (
          "<item><title>" +
          xml(a.title) +
          "</title><link>" +
          link +
          "</link><guid>" +
          link +
          "</guid><description>" +
          xml(a.summary) +
          "</description><pubDate>" +
          new Date(a.date + "T00:00:00Z").toUTCString() +
          "</pubDate></item>"
        );
      })
      .join("") +
    "</channel></rss>"
  );
}
