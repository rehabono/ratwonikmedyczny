import { readFileSync } from "node:fs";
import path from "node:path";
import { sql, maBaze } from "@/lib/db";

export const dynamic = "force-dynamic";

function wersja(): { commit: string | null } {
  try { return JSON.parse(readFileSync(path.join(process.cwd(), "release.json"), "utf8")); } catch { return { commit: null }; }
}

export async function GET() {
  let baza = false;
  if (maBaze()) {
    try { const db = await sql(); await db`SELECT 1`; baza = true; } catch { baza = false; }
  }
  return Response.json({ ok: baza, baza, commit: wersja().commit }, { status: baza ? 200 : 503 });
}
