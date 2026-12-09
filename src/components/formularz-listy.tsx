"use client";
import { useActionState } from "react";
import { zapiszNaListe, type Wynik } from "@/lib/akcje";
import { Blad, Komunikat, Pulapka, WyborWojewodztwa, ZgodaRodo } from "./pola";

export function FormularzListy() {
  const [stan, akcja, wysylanie] = useActionState<Wynik | null, FormData>(zapiszNaListe, null);
  if (stan?.ok) return <div className="panel"><Komunikat stan={stan} /></div>;
  return (
    <form action={akcja} className="panel form" noValidate>
      <Komunikat stan={stan} />
      <Pulapka />
      <fieldset className="field">
        <legend>Jestem</legend>
        <div className="grid2">
          <label className="choice"><input type="radio" name="rola" value="ratownik" defaultChecked /><span>Ratownikiem / ratowniczką</span></label>
          <label className="choice"><input type="radio" name="rola" value="firma" /><span>Firmą, która szuka ludzi</span></label>
        </div>
      </fieldset>
      <div className="grid3">
        <div className="field">
          <label htmlFor="imie">Imię lub nazwa firmy</label>
          <input id="imie" name="imie" type="text" required maxLength={120} />
          <Blad stan={stan} pole="imie" />
        </div>
        <div className="field">
          <label htmlFor="email">E-mail</label>
          <input id="email" name="email" type="email" required maxLength={200} autoComplete="email" />
          <Blad stan={stan} pole="email" />
        </div>
        <div className="field">
          <label htmlFor="wojewodztwo">Województwo</label>
          <WyborWojewodztwa />
          <Blad stan={stan} pole="wojewodztwo" />
        </div>
      </div>
      <ZgodaRodo stan={stan} />
      <div><button className="btn red" type="submit" disabled={wysylanie}>{wysylanie ? "Zapisywanie…" : "Zapisz mnie"}</button></div>
    </form>
  );
}
