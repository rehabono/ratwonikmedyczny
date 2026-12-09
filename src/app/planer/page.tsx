import type { Metadata } from "next";
import { Kalkulator } from "@/components/kalkulator";

export const metadata: Metadata = {
  title: "Planer zabezpieczenia medycznego imprezy",
  description: "Kalkulator minimalnego zabezpieczenia medycznego imprezy masowej według rozporządzenia Dz.U. 2012 poz. 181: zespoły, patrole, punkty pomocy, koordynator.",
};

export default function Planer() {
  return (
    <>
      <section className="navy-block page-head">
        <div className="wrap">
          <span className="eyebrow">Bezpłatny planer</span>
          <h1>Ile zabezpieczenia potrzebuje Twoja impreza?</h1>
          <p className="lead">Wynik liczymy według rozporządzenia Ministra Zdrowia z 6 lutego 2012 r. (Dz.U. 2012 poz. 181).</p>
        </div>
      </section>
      <section className="pad" style={{ paddingTop: 40 }}>
        <div className="wrap"><Kalkulator /></div>
      </section>
    </>
  );
}
