import type { Metadata } from "next";
import { FormularzFirmy } from "@/components/formularz-firmy";

export const metadata: Metadata = {
  title: "Dla firm medycznych: zapytania o zabezpieczenia imprez",
  description: "Otrzymuj zapytania od organizatorów imprez z Twojego regionu. Płacisz za zapytanie albo abonament Pro.",
};

export default function DlaFirm() {
  return (
    <>
      <section className="navy-block page-head">
        <div className="wrap">
          <span className="eyebrow">Dla firm medycznych</span>
          <h1>Nowe zlecenia na zabezpieczenia imprez</h1>
          <p className="lead">Organizatorzy liczą u nas wymogi i wysyłają zapytania. Ty dostajesz te z regionów, które obsługujesz, z kompletem danych do wyceny.</p>
        </div>
      </section>

      <section className="pad light">
        <div className="wrap">
          <span className="eyebrow">Cennik</span>
          <h2>Płacisz tylko za to, co dostajesz</h2>
          <p className="muted" style={{ marginTop: 12, maxWidth: "60ch" }}>
            Rejestracja i profil firmy są bezpłatne. Na start pierwsze zapytania przekazujemy bez opłat, żebyś mógł ocenić ich jakość.
            Ceny netto.
          </p>
          <div className="prices">
            <div className="price">
              <h3>Zapytanie standard</h3>
              <div className="amount">69 zł <small>/ zapytanie</small></div>
              <p className="muted">Imprezy do 5 000 uczestników: festyny, biegi, imprezy firmowe, mniejsze koncerty.</p>
            </div>
            <div className="price">
              <h3>Zapytanie duże</h3>
              <div className="amount">149 zł <small>/ zapytanie</small></div>
              <p className="muted">Imprezy powyżej 5 000 uczestników oraz imprezy podwyższonego ryzyka i mecze.</p>
            </div>
            <div className="price feat">
              <h3>Pro</h3>
              <div className="amount">299 zł <small style={{ color: "var(--on-navy-muted)" }}>/ miesiąc</small></div>
              <p className="muted">Wszystkie zapytania z Twoich województw, wyróżniony profil i pierwszeństwo przy giełdzie dyżurów.</p>
            </div>
          </div>
          <p className="muted small" style={{ marginTop: 16 }}>
            Giełda dyżurów (wkrótce): 15 zł za każdy obsadzony dyżur. Ratownicy korzystają bezpłatnie.
          </p>
        </div>
      </section>

      <section className="pad" style={{ paddingTop: 0 }}>
        <div className="wrap" style={{ maxWidth: 900 }}>
          <h2 style={{ marginBottom: 20 }}>Zgłoś firmę</h2>
          <FormularzFirmy />
        </div>
      </section>
    </>
  );
}
