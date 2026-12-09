import type { Metadata } from "next";
import { FormularzListy } from "@/components/formularz-listy";

export const metadata: Metadata = {
  title: "Giełda dyżurów na zabezpieczeniach imprez",
  description: "Wolne dyżury dla ratowników medycznych na zabezpieczeniach imprez. Zapisz się na start giełdy.",
};

export default function Dyzury() {
  return (
    <>
      <section className="navy-block page-head">
        <div className="wrap">
          <span className="eyebrow">Wkrótce</span>
          <h1>Giełda dyżurów na zabezpieczeniach</h1>
          <p className="lead">Firmy publikują wolne dyżury, ratownicy zgłaszają się jednym kliknięciem. Dla ratowników zawsze bezpłatnie.</p>
        </div>
      </section>
      <section className="pad light">
        <div className="wrap split">
          <div>
            <span className="eyebrow">Jak będzie działać</span>
            <h2>Mniej telefonów, szybciej pełna obsada</h2>
            <ul className="list">
              <li>Dyżury z Twojego województwa z terminem, godzinami i stawką</li>
              <li>Zgłaszasz się, firma potwierdza, dyżur trafia do Twojego grafiku</li>
              <li>Firma płaci 15 zł za obsadzony dyżur, bez abonamentu</li>
              <li>Grafik i potwierdzenia na silniku idPlanera</li>
            </ul>
          </div>
          <div>
            <h2 style={{ fontSize: "2rem", marginBottom: 16 }}>Zapisz się na start</h2>
            <FormularzListy />
          </div>
        </div>
      </section>
    </>
  );
}
