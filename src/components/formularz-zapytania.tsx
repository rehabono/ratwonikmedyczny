"use client";
import { useActionState } from "react";
import { wyslijZapytanie, type Wynik } from "@/lib/akcje";
import { Blad, Komunikat, Pulapka, WyborWojewodztwa, ZgodaRodo } from "./pola";

type Start = { rodzaj?: string; miejsce?: string; uczestnicy?: string; ryzyko?: string };

export function FormularzZapytania({ start }: { start: Start }) {
  const [stan, akcja, wysylanie] = useActionState<Wynik | null, FormData>(wyslijZapytanie, null);
  if (stan?.ok) return <div className="panel"><Komunikat stan={stan} /></div>;
  const dzis = new Date().toISOString().slice(0, 10);
  return (
    <form action={akcja} className="panel form" noValidate>
      <Komunikat stan={stan} />
      <Pulapka />
      <h2 style={{ fontSize: "2rem" }}>Impreza</h2>
      <div className="field">
        <label htmlFor="nazwa_imprezy">Nazwa imprezy</label>
        <input id="nazwa_imprezy" name="nazwa_imprezy" type="text" required maxLength={160} placeholder="np. Dni Miasta 2027" />
        <Blad stan={stan} pole="nazwa_imprezy" />
      </div>
      <div className="grid3">
        <div className="field">
          <label htmlFor="rodzaj">Rodzaj</label>
          <select id="rodzaj" name="rodzaj" defaultValue={start.rodzaj ?? "artystyczna"}>
            <option value="artystyczna">Koncert, festiwal, festyn</option>
            <option value="sportowa">Zawody sportowe</option>
            <option value="mecz">Mecz piłki nożnej</option>
            <option value="inna">Inna (wesele, impreza firmowa…)</option>
          </select>
        </div>
        <div className="field">
          <label htmlFor="miejsce">Miejsce</label>
          <select id="miejsce" name="miejsce" defaultValue={start.miejsce ?? "otwarty"}>
            <option value="otwarty">Plener lub stadion</option>
            <option value="budynek">Hala lub budynek</option>
          </select>
        </div>
        <div className="field">
          <label htmlFor="uczestnicy">Liczba uczestników</label>
          <input id="uczestnicy" name="uczestnicy" type="number" min={1} max={1000000} required defaultValue={start.uczestnicy} />
          <Blad stan={stan} pole="uczestnicy" />
        </div>
      </div>
      <label className="consent">
        <input type="checkbox" name="ryzyko" defaultChecked={start.ryzyko === "1"} />
        <span>Impreza podwyższonego ryzyka</span>
      </label>
      <div className="grid3">
        <div className="field">
          <label htmlFor="data_od">Data rozpoczęcia</label>
          <input id="data_od" name="data_od" type="date" min={dzis} required />
          <Blad stan={stan} pole="data_od" />
        </div>
        <div className="field">
          <label htmlFor="data_do">Data zakończenia</label>
          <input id="data_do" name="data_do" type="date" min={dzis} required />
          <Blad stan={stan} pole="data_do" />
        </div>
        <div className="field">
          <label htmlFor="godziny">Godziny (opcjonalnie)</label>
          <input id="godziny" name="godziny" type="text" maxLength={80} placeholder="np. 14:00–23:00" />
        </div>
      </div>
      <div className="grid2">
        <div className="field">
          <label htmlFor="miejscowosc">Miejscowość</label>
          <input id="miejscowosc" name="miejscowosc" type="text" required maxLength={120} />
          <Blad stan={stan} pole="miejscowosc" />
        </div>
        <div className="field">
          <label htmlFor="wojewodztwo">Województwo</label>
          <WyborWojewodztwa />
          <Blad stan={stan} pole="wojewodztwo" />
        </div>
      </div>
      <div className="field">
        <label htmlFor="uwagi">Dodatkowe informacje (opcjonalnie)</label>
        <textarea id="uwagi" name="uwagi" maxLength={2000} placeholder="np. scena, dojazd dla karetki, inne służby na miejscu, oczekiwany budżet" />
      </div>

      <h2 style={{ fontSize: "2rem", marginTop: 12 }}>Kontakt</h2>
      <div className="grid2">
        <div className="field">
          <label htmlFor="organizator">Organizator (firma, instytucja, stowarzyszenie)</label>
          <input id="organizator" name="organizator" type="text" required maxLength={160} autoComplete="organization" />
          <Blad stan={stan} pole="organizator" />
        </div>
        <div className="field">
          <label htmlFor="osoba">Imię i nazwisko</label>
          <input id="osoba" name="osoba" type="text" required maxLength={120} autoComplete="name" />
          <Blad stan={stan} pole="osoba" />
        </div>
        <div className="field">
          <label htmlFor="email">E-mail</label>
          <input id="email" name="email" type="email" required maxLength={200} autoComplete="email" />
          <Blad stan={stan} pole="email" />
        </div>
        <div className="field">
          <label htmlFor="telefon">Telefon (opcjonalnie)</label>
          <input id="telefon" name="telefon" type="tel" maxLength={20} autoComplete="tel" />
          <Blad stan={stan} pole="telefon" />
        </div>
      </div>
      <label className="consent">
        <input type="checkbox" name="zgoda_przekazania" required />
        <span>Zgadzam się na przekazanie treści zapytania i moich danych kontaktowych sprawdzonym firmom medycznym z wybranego województwa, aby mogły przygotować ofertę.</span>
      </label>
      <Blad stan={stan} pole="zgoda_przekazania" />
      <ZgodaRodo stan={stan} />
      <div><button className="btn red" type="submit" disabled={wysylanie}>{wysylanie ? "Wysyłanie…" : "Wyślij zapytanie"}</button></div>
    </form>
  );
}
