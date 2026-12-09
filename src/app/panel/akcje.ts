"use server";
import { redirect } from "next/navigation";
import { hasloPoprawne, zaloguj, wyloguj, zalogowany } from "@/lib/sesja";
import { przekroczono } from "@/lib/limit";
import { headers } from "next/headers";
import { sql } from "@/lib/db";

export async function logowanie(_: string | null, form: FormData): Promise<string | null> {
  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() || "nieznany";
  if (przekroczono(`panel:${ip}`, 10)) return "Za dużo prób. Spróbuj za godzinę.";
  if (!hasloPoprawne(String(form.get("haslo") ?? ""))) return "Nieprawidłowe hasło.";
  await zaloguj();
  redirect("/panel");
}

export async function wylogowanie() {
  await wyloguj();
  redirect("/panel");
}

const STATUSY: Record<string, string[]> = {
  zapytania: ["nowe", "w_toku", "przekazane", "zamkniete", "spam"],
  firmy: ["zgloszona", "zweryfikowana", "odrzucona"],
};

export async function zmienStatus(form: FormData) {
  if (!(await zalogowany())) redirect("/panel");
  const tabela = String(form.get("tabela"));
  const status = String(form.get("status"));
  const id = Number(form.get("id"));
  if (!STATUSY[tabela]?.includes(status) || !Number.isInteger(id)) return;
  const db = await sql();
  if (tabela === "zapytania") await db`UPDATE zapytania SET status = ${status} WHERE id = ${id}`;
  else await db`UPDATE firmy SET status = ${status} WHERE id = ${id}`;
  redirect("/panel");
}
