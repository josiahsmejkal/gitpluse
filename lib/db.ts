import postgres from "postgres";

let sql: ReturnType<typeof postgres> | undefined;

export function getDatabaseUrl() {
  return process.env.POSTGRES_URL ??
    process.env.POSTGRES_PRISMA_URL ??
    process.env.DATABASE_URL ??
    process.env.SUPABASE_DATABASE_URL;
}

export function getDb() {
  const databaseUrl = getDatabaseUrl();
  if (!databaseUrl) {
    throw new Error("A PostgreSQL database URL is not configured.");
  }
  if (!sql) {
    sql = postgres(databaseUrl, {
      ssl: "require",
      prepare: false,
      max: 10,
      idle_timeout: 20,
      connect_timeout: 10,
    });
  }
  return sql;
}
