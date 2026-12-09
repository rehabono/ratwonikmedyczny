"use client";
import Link from "next/link";
import type { Wynik } from "@/lib/akcje";
import { WOJEWODZTWA } from "@/lib/wojewodztwa";

export function Blad({ stan, pole }: { stan: Wynik | null; pole: string }) {
  const b = stan?.bledy?.[pole];
  return b ? <span className="err" id={`${pole}-blad`}>{b}</span> : null;
}

export function Komunikat({ stan }: { stan: Wynik | null }) {
  if (!stan) return null;
  return <div className={`alert ${stan.ok ? "ok" : "bad"}`} role={stan.ok ? "status" : "alert"}>{stan.komunikat}</div>;
}

export function Pulapka() {
  return (
    <div className="hp" aria-hidden="true">
      <label>Strona www<input type="text" name="strona_www" tabIndex={-1} autoComplete="off" /></label>
    </div>
  );
}

export function WyborWojewodztwa({ name = "wojewodztwo", defaultValue = "" }: { name?: string; defaultValue?: string }) {
  return (
    <select id={name} name={name} required defaultValue={defaultValue}>
      <option value="" disabled>Wybierz…</option>
      {WOJEWODZTWA.map((w) => <option key={w} value={w}>{w}</option>)}
    </select>
  );
}

export function ZgodaRodo({ stan }: { stan: Wynik | null }) {
  return (
    <>
      <label className="consent">
        <input type="checkbox" name="zgoda_rodo" required />
        <span>
          Zapoznałem(-am) się z <Link href="/polityka-prywatnosci" target="_blank">polityką prywatności</Link> i{" "}
          <Link href="/regulamin" target="_blank">regulaminem</Link>.
        </span>
      </label>
      <Blad stan={stan} pole="zgoda_rodo" />
    </>
  );
}
