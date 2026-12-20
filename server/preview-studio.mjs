import { randomBytes } from "node:crypto";
import { writeFile, readFile, rename } from "node:fs/promises";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { snapshot } from "./studio.mjs";

export async function previewStudio(db, origin) {
  const filename = ".local/owner-setup.txt";
  const setupNeeded = !(await db.query("SELECT id FROM cms_users LIMIT 1"))
    .length;
  if (setupNeeded) {
    try {
      await writeFile(filename, randomBytes(32).toString("hex"), {
        flag: "wx",
        mode: 0o600,
      });
    } catch (e) {
      if (e.code !== "EEXIST") throw e;
    }
  }
  const setup = setupNeeded
    ? (await readFile(filename, "utf8")).trim()
    : undefined;
  let pending = Promise.resolve();
  const save = async () => {
    const data = await snapshot(db);
    if (!data.length) return;
    await writeFile(".local/released.tmp", JSON.stringify(data));
    await rename(".local/released.tmp", ".local/released.json");
  };
  const refresh = () => {
    pending = pending
      .catch(() => {})
      .then(async () => {
        await save();
        await promisify(execFile)(process.execPath, ["scripts/build.mjs"], {
          windowsHide: true,
        }).catch((e) => {
          console.error("Local blog build failed", e.message);
          throw e;
        });
      });
    return pending;
  };
  await save();
  return {
    origin,
    db: () => db,
    ip: "loopback",
    local: true,
    setup,
    hermes: process.env.HERMES_SEO_TOKEN,
    refresh,
  };
}
