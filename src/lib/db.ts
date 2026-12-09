import postgres from "postgres";
import { readFileSync } from "node:fs";
import path from "node:path";

let client: postgres.Sql | null = null;
let ready: Promise<void> | null = null;

export function maBaze(): boolean {
  return Boolean(process.env.DATABASE_URL);
}

export async function sql(): Promise<postgres.Sql> {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("Brak DATABASE_URL");
  if (!client) {
    client = postgres(url, {
      max: 5,
      ssl: process.env.DATABASE_SSL === "disable" ? false : "prefer",
      onnotice: () => {},
    });
  }
  if (!ready) {
    // Schemat jest idempotentny (CREATE ... IF NOT EXISTS), więc można go nakładać przy każdym starcie.
    const schema = readFileSync(path.join(process.cwd(), "db", "schema.sql"), "utf8");
    ready = client.unsafe(schema).then(() => undefined).catch((e) => { ready = null; throw e; });
  }
  await ready;
  return client;
}
