"use client";
import { useActionState } from "react";
import { logowanie } from "./akcje";

export function Logowanie() {
  const [blad, akcja, trwa] = useActionState<string | null, FormData>(logowanie, null);
  return (
    <form action={akcja} className="panel form" style={{ maxWidth: 420 }}>
      <div className="field">
        <label htmlFor="haslo">Hasło do panelu</label>
        <input id="haslo" name="haslo" type="password" required autoComplete="current-password" />
      </div>
      {blad && <div className="alert bad" role="alert">{blad}</div>}
      <div><button className="btn navy" type="submit" disabled={trwa}>Zaloguj</button></div>
    </form>
  );
}
