"use server";
import { headers } from "next/headers";
import { z } from "zod";
import { sql, maBaze } from "./db";
import { powiadomZespol, wyslij } from "./mail";
import { przekroczono } from "./limit";
import { obliczWymogi } from "./wymogi";
import { WOJEWODZTWA } from "./wojewodztwa";

export type Wynik = { ok: boolean; komunikat: string; bledy?: Record<string, string> };

const tekst = (max: number) => z.string().trim().min(1, "To pole jest wymagane.").max(max, `Maksymalnie ${max} znaków.`);
const opcjonalny = (max: number) => z.string().trim().max(max, `Maksymalnie ${max} znaków.`).optional().transform((v) => v || null);
const email = z.string().trim().toLowerCase().email("Podaj poprawny adres e-mail.").max(200);
const telefon = z.string().trim().regex(/^[+0-9 ()-]{9,20}$/, "Podaj poprawny numer telefonu.");
const woj = z.enum(WOJEWODZTWA, { message: "Wybierz województwo." });
const zgoda = z.literal("on", { message: "Ta zgoda jest wymagana." });

async function ip(): Promise<string> {
  const h = await headers();
  return h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || "nieznany";
}

function bledy(e: z.ZodError): Wynik {
  const b: Record<string, string> = {};
  for (const i of e.issues) {
    const k = String(i.path[0] ?? "formularz");
    if (!b[k]) b[k] = i.message;
  }
  return { ok: false, komunikat: "Popraw zaznaczone pola.", bledy: b };
}

async function wstep(form: FormData): Promise<Wynik | null> {
  if (form.get("strona_www")) return { ok: true, komunikat: "Dziękujemy." }; // pułapka na boty
  if (przekroczono(await ip())) return { ok: false, komunikat: "Za dużo zgłoszeń z tego adresu. Spróbuj za godzinę." };
  if (!maBaze()) return { ok: false, komunikat: "Formularz chwilowo nie działa. Napisz do nas: kontakt@ratownikmedyczny.eu" };
  return null;
}

const ZapytanieSchema = z
  .object({
    nazwa_imprezy: tekst(160),
    rodzaj: z.enum(["artystyczna", "sportowa", "mecz", "inna"], { message: "Wybierz rodzaj imprezy." }),
    miejsce: z.enum(["otwarty", "budynek"], { message: "Wybierz miejsce." }),
    uczestnicy: z.coerce.number({ message: "Podaj liczbę." }).int("Podaj liczbę całkowitą.").min(1, "Co najmniej 1.").max(1_000_000),
    ryzyko: z.string().optional().transform((v) => v === "on"),
    data_od: z.iso.date("Podaj datę."),
    data_do: z.iso.date("Podaj datę."),
    godziny: opcjonalny(80),
    miejscowosc: tekst(120),
    wojewodztwo: woj,
    organizator: tekst(160),
    osoba: tekst(120),
    email,
    telefon: z.string().trim().max(20).optional().transform((v) => v || null).pipe(telefon.nullable()),
    uwagi: opcjonalny(2000),
    zgoda_przekazania: zgoda,
    zgoda_rodo: zgoda,
  })
  .refine((d) => d.data_do >= d.data_od, { path: ["data_do"], message: "Data końca nie może być przed datą początku." })
  .refine((d) => d.data_od >= new Date().toISOString().slice(0, 10), { path: ["data_od"], message: "Data nie może być z przeszłości." });

export async function wyslijZapytanie(_: Wynik | null, form: FormData): Promise<Wynik> {
  const stop = await wstep(form);
  if (stop) return stop;
  const p = ZapytanieSchema.safeParse(Object.fromEntries(form));
  if (!p.success) return bledy(p.error);
  const d = p.data;
  const wymogi = obliczWymogi({
    rodzaj: d.rodzaj === "inna" ? "artystyczna" : d.rodzaj,
    miejsce: d.miejsce,
    uczestnicy: d.uczestnicy,
    podwyzszoneRyzyko: d.ryzyko,
  });
  try {
    const db = await sql();
    const [row] = await db`
      INSERT INTO zapytania (nazwa_imprezy, rodzaj, miejsce, uczestnicy, podwyzszone_ryzyko, data_od, data_do, godziny,
        miejscowosc, wojewodztwo, organizator, osoba, email, telefon, uwagi, wymogi, zgoda_przekazania)
      VALUES (${d.nazwa_imprezy}, ${d.rodzaj}, ${d.miejsce}, ${d.uczestnicy}, ${d.ryzyko}, ${d.data_od}, ${d.data_do}, ${d.godziny},
        ${d.miejscowosc}, ${d.wojewodztwo}, ${d.organizator}, ${d.osoba}, ${d.email}, ${d.telefon}, ${d.uwagi}, ${db.json(wymogi)}, true)
      RETURNING id`;
    const opis = [
      `Impreza: ${d.nazwa_imprezy} (${d.rodzaj}, ${d.miejsce === "budynek" ? "budynek" : "plener/stadion"})`,
      `Termin: ${d.data_od}${d.data_do !== d.data_od ? ` – ${d.data_do}` : ""}${d.godziny ? `, ${d.godziny}` : ""}`,
      `Miejsce: ${d.miejscowosc}, woj. ${d.wojewodztwo}`,
      `Uczestnicy: ${d.uczestnicy}${d.ryzyko ? " (podwyższone ryzyko)" : ""}`,
      `Minimum: zespoły z lekarzem ${wymogi.zespolyZLekarzem}, bez lekarza ${wymogi.zespolyBezLekarza}, dowolne ${wymogi.zespolyDowolne}, patrole ${wymogi.patrole}, punkty ${wymogi.punkty}`,
    ].join("\n");
    await powiadomZespol(
      `Nowe zapytanie #${row.id}: ${d.nazwa_imprezy}, ${d.wojewodztwo}`,
      `${opis}\n\nOrganizator: ${d.organizator}\nOsoba: ${d.osoba}\nE-mail: ${d.email}\nTelefon: ${d.telefon ?? "-"}\n\nUwagi:\n${d.uwagi ?? "-"}`,
      d.email,
    );
    await wyslij({
      to: d.email,
      subject: `Otrzymaliśmy Twoje zapytanie: ${d.nazwa_imprezy}`,
      text: `Dzień dobry,\n\ndziękujemy za zapytanie o zabezpieczenie medyczne. Przekażemy je sprawdzonym firmom z województwa ${d.wojewodztwo}. Oferty otrzymasz bezpośrednio od firm.\n\n${opis}\n\nWynik planera ma charakter informacyjny.\n\nZespół RatownikMedyczny.eu`,
    });
    return { ok: true, komunikat: `Dziękujemy! Zapytanie nr ${row.id} zostało przyjęte. Potwierdzenie wysłaliśmy na ${d.email}.` };
  } catch (e) {
    console.error("[zapytanie]", e instanceof Error ? e.message : e);
    return { ok: false, komunikat: "Nie udało się zapisać zapytania. Spróbuj ponownie za chwilę." };
  }
}

const USLUGI = ["imprezy", "karetki", "lekarz", "punkty", "koordynator", "szkolenia"] as const;

const FirmaSchema = z.object({
  nazwa: tekst(200),
  nip: z.string().trim().transform((v) => v.replace(/[^0-9]/g, "")).pipe(z.string().length(10, "NIP ma 10 cyfr.")),
  miejscowosc: tekst(120),
  wojewodztwa: z.array(woj).min(1, "Zaznacz co najmniej jedno województwo."),
  uslugi: z.array(z.enum(USLUGI)).min(1, "Zaznacz co najmniej jedną usługę."),
  osoba: tekst(120),
  email,
  telefon,
  www: z.string().trim().max(200).optional().transform((v) => v || null),
  opis: opcjonalny(1500),
  zgoda_rodo: zgoda,
});

export async function zglosFirme(_: Wynik | null, form: FormData): Promise<Wynik> {
  const stop = await wstep(form);
  if (stop) return stop;
  const p = FirmaSchema.safeParse({ ...Object.fromEntries(form), wojewodztwa: form.getAll("wojewodztwa"), uslugi: form.getAll("uslugi") });
  if (!p.success) return bledy(p.error);
  const d = p.data;
  try {
    const db = await sql();
    const [row] = await db`
      INSERT INTO firmy (nazwa, nip, miejscowosc, wojewodztwa, uslugi, osoba, email, telefon, www, opis)
      VALUES (${d.nazwa}, ${d.nip}, ${d.miejscowosc}, ${d.wojewodztwa}, ${d.uslugi}, ${d.osoba}, ${d.email}, ${d.telefon}, ${d.www}, ${d.opis})
      RETURNING id`;
    await powiadomZespol(
      `Nowa firma #${row.id}: ${d.nazwa}`,
      `Firma: ${d.nazwa}\nNIP: ${d.nip}\nMiejscowość: ${d.miejscowosc}\nWojewództwa: ${d.wojewodztwa.join(", ")}\nUsługi: ${d.uslugi.join(", ")}\nOsoba: ${d.osoba}\nE-mail: ${d.email}\nTelefon: ${d.telefon}\nWWW: ${d.www ?? "-"}\n\n${d.opis ?? ""}`,
      d.email,
    );
    await wyslij({
      to: d.email,
      subject: "Zgłoszenie firmy w RatownikMedyczny.eu",
      text: `Dzień dobry,\n\ndziękujemy za zgłoszenie firmy ${d.nazwa}. Sprawdzimy dane i odezwiemy się w ciągu 2 dni roboczych.\n\nZespół RatownikMedyczny.eu`,
    });
    return { ok: true, komunikat: "Dziękujemy! Sprawdzimy dane firmy i odezwiemy się w ciągu 2 dni roboczych." };
  } catch (e) {
    console.error("[firma]", e instanceof Error ? e.message : e);
    return { ok: false, komunikat: "Nie udało się zapisać zgłoszenia. Spróbuj ponownie za chwilę." };
  }
}

const ListaSchema = z.object({
  rola: z.enum(["ratownik", "firma"], { message: "Wybierz, kim jesteś." }),
  imie: tekst(120),
  email,
  wojewodztwo: woj,
  zgoda_rodo: zgoda,
});

export async function zapiszNaListe(_: Wynik | null, form: FormData): Promise<Wynik> {
  const stop = await wstep(form);
  if (stop) return stop;
  const p = ListaSchema.safeParse(Object.fromEntries(form));
  if (!p.success) return bledy(p.error);
  const d = p.data;
  try {
    const db = await sql();
    await db`
      INSERT INTO lista_dyzurow (rola, imie, email, wojewodztwo) VALUES (${d.rola}, ${d.imie}, ${d.email}, ${d.wojewodztwo})
      ON CONFLICT (email, rola) DO UPDATE SET imie = EXCLUDED.imie, wojewodztwo = EXCLUDED.wojewodztwo`;
    return { ok: true, komunikat: "Zapisane! Napiszemy, gdy giełda dyżurów wystartuje w Twoim województwie." };
  } catch (e) {
    console.error("[lista]", e instanceof Error ? e.message : e);
    return { ok: false, komunikat: "Nie udało się zapisać. Spróbuj ponownie za chwilę." };
  }
}
