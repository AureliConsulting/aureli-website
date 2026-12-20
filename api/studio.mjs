import { database, stagingStudio } from "../server/db.mjs";
import { editorialRequest } from "../server/studio-http.mjs";
import { site } from "../shared/offer.mjs";
export default function handler(req, res) {
  const staging = process.env.VERCEL_ENV === "preview";
  const origin = staging ? process.env.CMS_STAGING_ORIGIN : site;
  if (!origin?.startsWith("https://") || (staging && origin === site)) {
    res.writeHead(403);
    return res.end();
  }
  return editorialRequest(req, res, {
    origin,
    db: staging ? stagingStudio : database,
    setup: staging
      ? process.env.CMS_STAGING_SETUP_TOKEN
      : process.env.CMS_SETUP_TOKEN,
    hermes: staging
      ? process.env.CMS_STAGING_HERMES_TOKEN
      : process.env.HERMES_SEO_TOKEN,
    ip: String(req.headers["x-vercel-forwarded-for"] || "unknown").split(
      ",",
    )[0],
  });
}
