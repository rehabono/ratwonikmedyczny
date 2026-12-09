"use client";
import { useActionState } from "react";
import { zglosFirme, type Wynik } from "@/lib/akcje";
import { WOJEWODZTWA } from "@/lib/wojewodztwa";
import { Blad, Komunikat, Pulapka, ZgodaRodo } from "./pola";

const USLUGI: [string, string][] = [
  ["imprezy", "Zabezpieczenia imprez (patrole)"],
  ["karetki", "Zespoły wyjazdowe (karetki)"],
  ["lekarz", "Lekarz na imprezie"],
  ["punkty", "Punkty pomocy medycznej"],
  ["koordynator", "Koordynator medyczny"],
  ["szkolenia", "Szkolenia z pierwszej pomocy"],
];

export function FormularzFirmy() {
  const [stan, akcja, wysylanie] = useActionState<Wynik | null, FormData>(zglosFirme, null);
  if (stan?.ok) return <div className="panel"><Komunikat stan={stan} /></div>;
  return (
    <form action={akcja} className="panel form" noValidate>
      <Komunikat stan={stan} />
      <Pulapka />
      <div className="grid2">
        <div className="field">
          <label htmlFor="nazwa">Nazwa firmy</label>
          <input id="nazwa" name="nazwa" type="text" required maxLength={200} autoComplete="organization" />
          <Blad stan={stan} pole="nazwa" />
        </div>
        <div className="field">
          <label htmlFor="nip">NIP</label>
          <input id="nip" name="nip" type="text" inputMode="numeric" required maxLength={13} />
          <Blad stan={stan} pole="nip" />
        </div>
        <div className="field">
          <label htmlFor="miejscowosc">Siedziba (miejscowość)</label>
          <input id="miejscowosc" name="miejscowosc" type="text" required maxLength={120} />
          <Blad stan={stan} pole="miejscowosc" />
        </div>
        <div className="field">
          <label htmlFor="www">Strona internetowa (opcjonalnie)</label>
          <input id="www" name="www" type="text" maxLength={200} placeholder="np. firma.pl" />
        </div>
      </div>
      <fieldset className="field">
        <legend>Województwa, w których pracujecie</legend>
        <div className="checks">
          {WOJEWODZTWA.map((w) => (
            <label key={w} className="choice"><input type="checkbox" name="wojewodztwa" value={w} /><span>{w}</span></label>
          ))}
        </div>
        <Blad stan={stan} pole="wojewodztwa" />
      </fieldset>
      <fieldset className="field">
        <legend>Usługi</legend>
        <div className="checks">
          {USLUGI.map(([v, l]) => (
            <label key={v} className="choice"><input type="checkbox" name="uslugi" value={v} /><span>{l}</span></label>
          ))}
        </div>
        <Blad stan={stan} pole="uslugi" />
      </fieldset>
      <div className="grid3">
        <div className="field">
          <label htmlFor="osoba">Osoba kontaktowa</label>
          <input id="osoba" name="osoba" type="text" required maxLength={120} autoComplete="name" />
          <Blad stan={stan} pole="osoba" />
        </div>
        <div className="field">
          <label htmlFor="email">E-mail do zapytań</label>
          <input id="email" name="email" type="email" required maxLength={200} autoComplete="email" />
          <Blad stan={stan} pole="email" />
        </div>
        <div className="field">
          <label htmlFor="telefon">Telefon</label>
          <input id="telefon" name="telefon" type="tel" required maxLength={20} autoComplete="tel" />
          <Blad stan={stan} pole="telefon" />
        </div>
      </div>
      <div className="field">
        <label htmlFor="opis">Kilka słów o firmie (opcjonalnie)</label>
        <textarea id="opis" name="opis" maxLength={1500} placeholder="Doświadczenie, flota, największe zabezpieczone imprezy" />
      </div>
      <ZgodaRodo stan={stan} />
      <div><button className="btn red" type="submit" disabled={wysylanie}>{wysylanie ? "Wysyłanie…" : "Zgłoś firmę"}</button></div>
    </form>
  );
}
