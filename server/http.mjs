import { submit } from "./intake.mjs";
export function reply(res, status, data) {
  res.writeHead(status, {
    "Content-Type": "application/json",
    "Cache-Control": "no-store",
    "X-Robots-Tag": "noindex",
  });
  res.end(JSON.stringify(data));
}
export async function intake(req, res, config) {
  try {
    if (req.method !== "POST") return reply(res, 405, {});
    if (
      req.headers.origin !== config.origin ||
      !/^application\/json(?:;|$)/i.test(req.headers["content-type"] || "")
    )
      return reply(res, 403, {});
    if (Number(req.headers["content-length"]) > 16000)
      return reply(res, 413, {});
    let body;
    try {
      if (req.body !== undefined) body = req.body;
      else {
        const chunks = [];
        let size = 0;
        for await (const chunk of req) {
          size += chunk.length;
          if (size > 16000) return reply(res, 413, {});
          chunks.push(chunk);
        }
        body = JSON.parse(Buffer.concat(chunks).toString());
      }
      if (
        !body ||
        typeof body !== "object" ||
        JSON.stringify(body).length > 16000
      )
        return reply(res, 400, {});
    } catch {
      return reply(res, 400, {});
    }
    const [status, result] = await submit(
      config.db(),
      body,
      config.ip,
      config.key,
    );
    return reply(res, status, result);
  } catch {
    return reply(res, 503, {
      error:
        "We could not save this request. Please retry or contact us directly.",
    });
  }
}
