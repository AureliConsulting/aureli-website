import { database } from "../server/db.mjs";
import { intake } from "../server/http.mjs";
import { site } from "../shared/offer.mjs";
export default function handler(req, res) {
  return intake(req, res, {
    origin: site,
    db: database,
    ip: String(
      req.headers["x-vercel-forwarded-for"] ||
        req.headers["x-real-ip"] ||
        "unknown",
    ).split(",")[0],
    key: process.env.INTAKE_SECRET,
  });
}
