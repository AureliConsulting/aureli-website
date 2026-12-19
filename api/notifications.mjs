import { database } from "../server/db.mjs";
import { reply } from "../server/http.mjs";
import { drain } from "../server/intake.mjs";
export default async function handler(req, res) {
  const { CRON_SECRET, NOTIFY_URL, NOTIFY_TOKEN } = process.env;
  if (!CRON_SECRET || req.headers.authorization !== "Bearer " + CRON_SECRET)
    return reply(res, 401, {});
  if (!NOTIFY_TOKEN || !NOTIFY_URL?.startsWith("https://"))
    return reply(res, 503, {});
  try {
    const count = await drain(database(), async (message) => {
      const response = await fetch(NOTIFY_URL, {
        method: "POST",
        redirect: "error",
        signal: AbortSignal.timeout(4000),
        headers: {
          Authorization: "Bearer " + NOTIFY_TOKEN,
          "Content-Type": "application/json",
          "Idempotency-Key": message.id,
        },
        body: JSON.stringify(message),
      });
      if (!response.ok) throw Error("retry");
    });
    return reply(res, 200, { processed: count });
  } catch {
    return reply(res, 503, {});
  }
}
