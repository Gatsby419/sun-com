import { PostgresConnectionOptions } from "typeorm/driver/postgres/PostgresConnectionOptions";

export function getDatabaseOptions(): PostgresConnectionOptions {
  const url = process.env.DATABASE_URL?.trim() || process.env.POSTGRES_URL?.trim();
  if (url) {
    return { type: "postgres", url };
  }

  const password = process.env.DATABASE_PASSWORD;
  if (!password) {
    throw new Error("Set DATABASE_URL or configure the DATABASE_* environment variables before starting the API.");
  }

  return {
    type: "postgres",
    host: process.env.DATABASE_HOST ?? "localhost",
    port: Number(process.env.DATABASE_PORT ?? 5432),
    username: process.env.DATABASE_USER ?? "suncom",
    password,
    database: process.env.DATABASE_NAME ?? "suncom",
    ssl: process.env.DATABASE_SSL === "true",
  };
}
