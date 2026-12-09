import type { Metadata } from "next";
import { zalogowany } from "@/lib/sesja";
import { sql, maBaze } from "@/lib/db";
import { Logowanie } from "./logowanie";
import { wylogowanie, zmienStatus } from "./akcje";

export const metadata: Metadata = { title: "Panel obsługi", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

const d = (v: Date | string) => new Date(v).toLocaleString("pl-PL", { timeZone: "Europe/Warsaw", dateStyle: "short", timeStyle: "short" });

function Status({ tabela, id, status, opcje }: { tabela: string; id: number; status: string; opcje: string[] }) {
  return (
    <form action={zmienStatus} style={{ display: "flex", gap: 6 }}>
      <input type="hidden" name="tabela" value={tabela} />
      <input type="hidden" name="id" value={id} />
      <select name="status" defaultValue={status} aria-label="Status" style={{ padding: ".3rem .5rem" }}>
        {opcje.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
      <button className="btn" type="submit" style={{ padding: ".3rem .7rem", fontSize: ".85rem" }}>Zapisz</button>
    </form>
  );
}

export default async function Panel() {
  let ok = false;
  try { ok = await zalogowany(); } catch { ok = false; }
  if (!ok) {
    return (
      <section className="pad"><div className="wrap"><h1 style={{ marginBottom: 24 }}>Panel obsługi</h1><Logowanie /></div></section>
    );
  }
  if (!maBaze()) return <section className="pad"><div className="wrap"><p>Brak połączenia z bazą (DATABASE_URL).</p></div></section>;
  const db = await sql();
  const [zap, firmy, lista] = await Promise.all([
    db`SELECT * FROM zapytania ORDER BY utworzono DESC LIMIT 200`,
    db`SELECT * FROM firmy ORDER BY utworzono DESC LIMIT 200`,
    db`SELECT rola, wojewodztwo, count(*)::int AS n FROM lista_dyzurow GROUP BY 1, 2 ORDER BY 1, 3 DESC`,
  ]);
  return (
    <section className="pad">
      <div className="wrap" style={{ display: "grid", gap: 40 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16, flexWrap: "wrap" }}>
          <h1>Panel obsługi</h1>
          <form action={wylogowanie}><button className="btn" type="submit">Wyloguj</button></form>
        </div>

        <div>
          <h2 style={{ fontSize: "2rem", marginBottom: 12 }}>Zapytania organizatorów ({zap.length})</h2>
          <div className="tbl-wrap"><table className="tbl">
            <thead><tr><th>#</th><th>Wpłynęło</th><th>Impreza</th><th>Termin i miejsce</th><th>Kontakt</th><th>Minimum</th><th>Status</th></tr></thead>
            <tbody>
              {zap.map((z) => (
                <tr key={z.id}>
                  <td>{z.id}</td>
                  <td>{d(z.utworzono)}</td>
                  <td><b>{z.nazwa_imprezy}</b><br />{z.rodzaj}, {z.miejsce}, {z.uczestnicy} os.{z.podwyzszone_ryzyko ? ", ryzyko" : ""}{z.uwagi ? <><br /><span className="muted small">{z.uwagi}</span></> : null}</td>
                  <td>{String(z.data_od).slice(0, 10)}{z.godziny ? `, ${z.godziny}` : ""}<br />{z.miejscowosc}, {z.wojewodztwo}</td>
                  <td>{z.organizator}<br />{z.osoba}<br /><a href={`mailto:${z.email}`}>{z.email}</a><br />{z.telefon}</td>
                  <td className="small">Z lek. {z.wymogi.zespolyZLekarzem}, bez {z.wymogi.zespolyBezLekarza}<br />Patrole {z.wymogi.patrole}, punkty {z.wymogi.punkty}</td>
                  <td><Status tabela="zapytania" id={z.id} status={z.status} opcje={["nowe", "w_toku", "przekazane", "zamkniete", "spam"]} /></td>
                </tr>
              ))}
            </tbody>
          </table></div>
        </div>

        <div>
          <h2 style={{ fontSize: "2rem", marginBottom: 12 }}>Firmy ({firmy.length})</h2>
          <div className="tbl-wrap"><table className="tbl">
            <thead><tr><th>#</th><th>Wpłynęło</th><th>Firma</th><th>Zasięg i usługi</th><th>Kontakt</th><th>Status</th></tr></thead>
            <tbody>
              {firmy.map((f) => (
                <tr key={f.id}>
                  <td>{f.id}</td>
                  <td>{d(f.utworzono)}</td>
                  <td><b>{f.nazwa}</b><br />NIP {f.nip}<br />{f.miejscowosc}{f.www ? <><br />{f.www}</> : null}</td>
                  <td className="small">{f.wojewodztwa.join(", ")}<br /><span className="muted">{f.uslugi.join(", ")}</span></td>
                  <td>{f.osoba}<br /><a href={`mailto:${f.email}`}>{f.email}</a><br />{f.telefon}</td>
                  <td><Status tabela="firmy" id={f.id} status={f.status} opcje={["zgloszona", "zweryfikowana", "odrzucona"]} /></td>
                </tr>
              ))}
            </tbody>
          </table></div>
        </div>

        <div>
          <h2 style={{ fontSize: "2rem", marginBottom: 12 }}>Lista oczekujących na giełdę dyżurów</h2>
          <div className="tbl-wrap"><table className="tbl">
            <thead><tr><th>Kto</th><th>Województwo</th><th>Liczba</th></tr></thead>
            <tbody>{lista.map((l) => <tr key={`${l.rola}${l.wojewodztwo}`}><td>{l.rola}</td><td>{l.wojewodztwo}</td><td>{l.n}</td></tr>)}</tbody>
          </table></div>
        </div>
      </div>
    </section>
  );
}
