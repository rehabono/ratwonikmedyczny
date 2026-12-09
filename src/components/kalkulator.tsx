"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { obliczWymogi, RODZAJE, MIEJSCA, type RodzajImprezy, type Miejsce } from "@/lib/wymogi";

const fmt = (n: number) => n.toLocaleString("pl-PL");

export function Kalkulator() {
  const [rodzaj, setRodzaj] = useState<RodzajImprezy>("artystyczna");
  const [miejsce, setMiejsce] = useState<Miejsce>("otwarty");
  const [liczba, setLiczba] = useState("3000");
  const [ryzyko, setRyzyko] = useState(false);

  const n = Number(liczba.replace(/\s/g, ""));
  const ok = Number.isInteger(n) && n >= 1 && n <= 1_000_000;
  const w = useMemo(() => (ok ? obliczWymogi({ rodzaj, miejsce, uczestnicy: n, podwyzszoneRyzyko: ryzyko }) : null), [ok, rodzaj, miejsce, n, ryzyko]);

  const zapytanie = new URLSearchParams({ rodzaj, miejsce, uczestnicy: ok ? String(n) : "", ryzyko: ryzyko ? "1" : "0" });

  return (
    <div className="calc">
      <form className="panel form" onSubmit={(e) => e.preventDefault()} aria-label="Dane imprezy">
        <fieldset className="field">
          <legend>Rodzaj imprezy</legend>
          <div className="choices">
            {(Object.keys(RODZAJE) as RodzajImprezy[]).map((k) => (
              <label key={k} className="choice">
                <input type="radio" name="rodzaj" value={k} checked={rodzaj === k} onChange={() => setRodzaj(k)} />
                <span>{RODZAJE[k]}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <fieldset className="field">
          <legend>Miejsce</legend>
          <div className="choices">
            {(Object.keys(MIEJSCA) as Miejsce[]).map((k) => (
              <label key={k} className="choice">
                <input type="radio" name="miejsce" value={k} checked={miejsce === k} onChange={() => setMiejsce(k)} />
                <span>{MIEJSCA[k]}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <div className="field">
          <label htmlFor="uczestnicy">Przewidywana liczba uczestników</label>
          <input id="uczestnicy" type="number" inputMode="numeric" min={1} max={1000000} step={1} value={liczba}
            onChange={(e) => setLiczba(e.target.value)} aria-describedby="uczestnicy-hint" />
          <span id="uczestnicy-hint" className="hint">Liczba osób, którym udostępniasz miejsca (bilety, wejściówki).</span>
          {!ok && <span className="err" role="alert">Wpisz liczbę od 1 do 1 000 000.</span>}
        </div>
        {rodzaj !== "mecz" && (
          <label className="choice">
            <input type="checkbox" checked={ryzyko} onChange={(e) => setRyzyko(e.target.checked)} />
            <span>
              <b>Impreza podwyższonego ryzyka</b>
              <br />
              <span className="small muted">Zaznacz, jeśli wojewoda, policja lub dotychczasowe doświadczenia wskazują na ryzyko przemocy lub agresji.</span>
            </span>
          </label>
        )}
      </form>

      <div className="result" aria-live="polite">
        {w ? (
          <>
            <h2>Minimum dla {fmt(n)} osób</h2>
            <p className="muted small" style={{ color: "var(--on-navy-muted)", marginTop: 8 }}>
              Tabela {w.tabela} rozporządzenia {w.tabela === "§ 3" ? "(podwyższone ryzyko lub mecz piłki nożnej)" : "(impreza artystyczna lub sportowa)"}
            </p>
            <div className="tiles">
              <Tile n={w.zespolyZLekarzem} t="Zespoły wyjazdowe z lekarzem" />
              <Tile n={w.zespolyBezLekarza} t="Zespoły wyjazdowe bez lekarza" />
              <Tile n={w.patrole} t="Patrole ratownicze (min. 2 osoby każdy)" />
              <Tile n={w.punkty} t="Punkty pomocy medycznej (z lekarzem)" />
            </div>
            <ul className="notes">
              {!w.masowa && (
                <li className="warn">
                  Przy {fmt(n)} miejscach to zwykle nie jest impreza masowa (próg: {fmt(w.prog)} miejsc). Rozporządzenie wtedy nie
                  obowiązuje, ale zabezpieczenie medyczne i tak warto zapewnić. Liczby obok pokazują najmniejszy wariant z tabeli.
                </li>
              )}
              {w.zespolyDowolne > 0 && <li>Dodatkowo {w.zespolyDowolne} {w.zespolyDowolne === 1 ? "zespół" : "zespoły"} z lekarzem lub bez lekarza (do wyboru).</li>}
              {w.koordynator && <li>Potrzebny koordynator medyczny imprezy: min. 5 lat w systemie ratownictwa i znajomość angielskiego (§ 9).</li>}
              <li>Co najmniej 30 dni przed imprezą powiadom najbliższy szpital o planowanym wydarzeniu (§ 8).</li>
              <li>Minimum na miejscu, bez załóg karetek: {w.minimumOsob} {w.minimumOsob === 1 ? "osoba" : "osób"} w patrolach i punktach.</li>
              <li>Personel w czerwonych kamizelkach z napisami po polsku i angielsku (§ 10).</li>
            </ul>
            <div className="cta">
              <Link className="btn red" href={`/zapytanie?${zapytanie}`}>Wyślij zapytanie do firm z tym wynikiem</Link>
            </div>
            <p className="src">
              Wynik ma charakter informacyjny i pokazuje minimum z przepisów. Opiniujące służby mogą wymagać więcej.
            </p>
          </>
        ) : (
          <p>Uzupełnij liczbę uczestników, żeby zobaczyć wynik.</p>
        )}
      </div>
    </div>
  );
}

function Tile({ n, t }: { n: number; t: string }) {
  return (
    <div className="tile">
      <div className={n === 0 ? "num zero" : "num"}>{n}</div>
      <p>{t}</p>
    </div>
  );
}
