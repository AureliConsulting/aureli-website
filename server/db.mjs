import postgres from "postgres";
let active;
export function database() {
  if (!process.env.DATABASE_URL || process.env.VERCEL_ENV !== "production")
    throw Error("Production database disabled");
  const connection = (active ??= postgres(process.env.DATABASE_URL, {
    ssl: "verify-full",
    prepare: false,
    max: 2,
    idle_timeout: 10,
    connect_timeout: 5,
    onnotice: () => {},
  }));
  const wrap =
    (sql) =>
    (statement, params = []) =>
      sql.unsafe(statement, params);
  return {
    query: wrap(connection),
    transaction: (work) => connection.begin((sql) => work(wrap(sql))),
  };
}
