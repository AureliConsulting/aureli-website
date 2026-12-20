import postgres from "postgres";
let active;
export function database() {
  if (!process.env.DATABASE_URL || process.env.VERCEL_ENV !== "production")
    throw Error("Production database disabled");
  return connect(process.env.DATABASE_URL);
}
export function stagingStudio() {
  if (
    process.env.VERCEL_ENV !== "preview" ||
    !process.env.CMS_STAGING_DATABASE_URL ||
    process.env.CMS_STAGING_DATABASE_URL === process.env.DATABASE_URL
  )
    throw Error("Staging studio disabled");
  return connect(process.env.CMS_STAGING_DATABASE_URL);
}
function connect(url) {
  const connection = (active ??= postgres(url, {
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
