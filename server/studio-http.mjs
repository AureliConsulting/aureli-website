import { studio, hermes, StudioError } from "./studio.mjs";
import { reply } from "./http.mjs";

export async function editorialRequest(req, res, config) {
  const fail = (code, error) => reply(res, code, { error });
  try {
    if (req.method !== "POST") return fail(405, "POST required.");
    if (!/^application\/json(?:;|$)/i.test(req.headers["content-type"] || ""))
      return fail(415, "JSON required.");
    const agent = !!req.headers.authorization;
    if (
      !agent &&
      (req.headers.origin !== config.origin ||
        req.headers.host !== new URL(config.origin).host)
    )
      return fail(403, "Use the studio on this site.");
    if (Number(req.headers["content-length"]) > 100000)
      return fail(413, "Article too long.");
    let data = req.body;
    if (data === undefined) {
      const chunks = [];
      let bytes = 0;
      for await (const chunk of req) {
        bytes += chunk.length;
        if (bytes > 100000) return fail(413, "Article too long.");
        chunks.push(chunk);
      }
      data = JSON.parse(Buffer.concat(chunks).toString());
    }
    if (
      !data ||
      typeof data !== "object" ||
      JSON.stringify(data).length > 100000
    )
      return fail(400, "Invalid request.");
    const db = config.db();
    if (agent)
      return reply(
        res,
        200,
        await hermes(db, data, config.hermes, req.headers.authorization),
      );
    const name = config.local ? "aureli_local" : "__Host-aureli_studio";
    const session = (req.headers.cookie || "")
      .split(";")
      .map((v) => v.trim())
      .find((v) => v.startsWith(name + "="))
      ?.slice(name.length + 1);
    const result = await studio(db, data, { ...config, session });
    if (result.session !== undefined) {
      res.setHeader(
        "Set-Cookie",
        name +
          "=" +
          result.session +
          "; Path=/; HttpOnly; SameSite=Strict; Max-Age=" +
          (result.session ? 43200 : 0) +
          (config.local ? "" : "; Secure"),
      );
      delete result.session;
    }
    if (result.refresh && config.refresh) {
      try {
        await config.refresh();
      } catch {
        result.warning =
          "Release saved. Local rebuild failed. Run npm run build after checking the preview log.";
      }
    }
    return reply(res, 200, result);
  } catch (e) {
    if (e instanceof StudioError) return fail(e.status, e.message);
    if (e instanceof SyntaxError) return fail(400, "Invalid JSON.");
    if (e.code === "23505")
      return fail(409, "That URL or account is already in use.");
    return fail(
      503,
      "The studio is unavailable. Check the database setup and try again.",
    );
  }
}
