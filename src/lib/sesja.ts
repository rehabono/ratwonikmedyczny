import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

const NAZWA = "rm_panel";
const WAZNOSC_S = 12 * 60 * 60;

function sekret(): string {
  const s = process.env.SESSION_SECRET ?? "";
  if (s.length < 32) throw new Error("SESSION_SECRET musi mieć co najmniej 32 znaki");
  return s;
}

function podpis(wartosc: string): string {
  return createHmac("sha256", sekret()).update(wartosc).digest("base64url");
}

export function rowneStale(a: string, b: string): boolean {
  const x = Buffer.from(a), y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
}

export function hasloPoprawne(haslo: string): boolean {
  const wzor = process.env.PANEL_PASSWORD ?? "";
  if (wzor.length < 16) return false;
  return rowneStale(podpis(haslo), podpis(wzor));
}

export async function zaloguj() {
  const wygasa = String(Math.floor(Date.now() / 1000) + WAZNOSC_S);
  (await cookies()).set(NAZWA, `${wygasa}.${podpis(wygasa)}`, {
    httpOnly: true, sameSite: "strict", secure: process.env.NODE_ENV === "production", path: "/panel", maxAge: WAZNOSC_S,
  });
}

export async function wyloguj() {
  (await cookies()).delete({ name: NAZWA, path: "/panel" });
}

export async function zalogowany(): Promise<boolean> {
  const v = (await cookies()).get(NAZWA)?.value;
  if (!v) return false;
  const [wygasa, sig] = v.split(".");
  if (!wygasa || !sig) return false;
  try {
    if (!rowneStale(sig, podpis(wygasa))) return false;
  } catch {
    return false;
  }
  return Number(wygasa) > Date.now() / 1000;
}
