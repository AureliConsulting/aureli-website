import { PGlite } from "@electric-sql/pglite";
import { readFile, mkdir, writeFile } from "node:fs/promises";
export async function local(path) {
  const db = new PGlite(path);
  await db.exec(await readFile(new URL("./001.sql", import.meta.url), "utf8"));
  await db.exec(await readFile(new URL("./002.sql", import.meta.url), "utf8"));
  const wrap =
    (tx) =>
    async (sql, params = []) =>
      (await tx.query(sql, params)).rows;
  return {
    query: wrap(db),
    transaction: (work) => db.transaction((tx) => work(wrap(tx))),
    close: () => db.close(),
  };
}
export async function sandbox(message) {
  await mkdir(".local/inbox", { recursive: true });
  await writeFile(
    ".local/inbox/" + message.id + ".json",
    JSON.stringify(message),
    { mode: 0o600 },
  );
}
