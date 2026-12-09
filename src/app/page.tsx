import Link from "next/link";
import { obliczWymogi } from "@/lib/wymogi";

const przyklad = obliczWymogi({ rodzaj: "artystyczna", miejsce: "otwarty", uczestnicy: 12000, podwyzszoneRyzyko: false });

const PYTANIA = [
  {
    q: "Kiedy moja impreza musi mieć zabezpieczenie medyczne według rozporządzenia?",
    a: "Gdy jest imprezą masową: co najmniej 1000 miejsc na stadionie lub w plenerze, 500 miejsc w hali lub budynku przy imprezie artystycznej, 300 miejsc w hali przy imprezie sportowej. Planer sprawdza to za Ciebie.",
  },
  {
    q: "Ile kosztuje korzystanie z planera i wysłanie zapytania?",
    a: "Nic. Organizatorzy korzystają bezpłatnie. Serwis utrzymują firmy medyczne, które płacą za otrzymane zapytania.",
  },
  {
    q: "Komu przekazujecie moje zapytanie?",
    a: "Tylko firmom, które sprawdziliśmy (dane rejestrowe, zakres usług) i które działają w Twoim województwie. Każda firma odpowiada Ci bezpośrednio ze swoją ofertą.",
  },
  {
    q: "Czy wynik planera zastępuje uzgodnienia z urzędem lub policją?",
    a: "Nie. To minimum z przepisów, które pomaga przygotować dokumenty i zapytanie. Ostateczny zakres zabezpieczenia może być większy, np. przy szczególnym ryzyku albo na wniosek opiniujących służb.",
  },
  {
    q: "Moja impreza jest mniejsza niż impreza masowa. Czy też mogę wysłać zapytanie?",
    a: "Tak. Firmy zabezpieczają także festyny, biegi, wesela czy imprezy firmowe. Opisz wydarzenie w formularzu, a firmy zaproponują rozsądny zakres.",
  },
];

export default function Strona() {
  return (
    <>
      <section className="navy-block hero">
        <div className="wrap">
          <div>
            <span className="eyebrow">Dla organizatorów imprez</span>
            <h1>Zabezpieczenie medyczne imprezy <em>bez zgadywania</em></h1>
            <p className="lead">
              Policz w minutę, ilu ratowników, patroli i karetek wymagają przepisy, a potem jednym zapytaniem dotrzyj do
              sprawdzonych firm medycznych z okolicy. Bezpłatnie.
            </p>
            <div className="cta">
              <Link href="/planer" className="btn red">Policz wymogi imprezy</Link>
              <Link href="/zapytanie" className="btn ghost-light">Wyślij zapytanie do firm</Link>
            </div>
          </div>
          <div className="hero-card" aria-label="Przykładowy wynik planera">
            <div>
              <h3>Przykład: koncert w plenerze, 12 000 osób</h3>
              <p className="muted small">Minimum według Dz.U. 2012 poz. 181, § 2</p>
            </div>
            <div className="row"><span>Zespoły z lekarzem</span><span className="num">{przyklad.zespolyZLekarzem}</span></div>
            <div className="row"><span>Zespoły bez lekarza</span><span className="num">{przyklad.zespolyBezLekarza}</span></div>
            <div className="row"><span>Patrole ratownicze</span><span className="num">{przyklad.patrole}</span></div>
            <div className="row"><span>Punkty pomocy medycznej</span><span className="num">{przyklad.punkty}</span></div>
            <div className="row"><span>Koordynator medyczny</span><span className="num">{przyklad.koordynator ? "TAK" : "NIE"}</span></div>
          </div>
        </div>
      </section>

      <section className="pad light">
        <div className="wrap">
          <span className="eyebrow">Jak to działa</span>
          <h2>Trzy kroki od pomysłu do podpisanej umowy</h2>
          <div className="steps">
            <div>
              <div className="n">1</div>
              <h3>Policz minimum</h3>
              <p className="muted">Podaj rodzaj imprezy, miejsce i liczbę uczestników. Planer pokaże wymogi z rozporządzenia i terminy.</p>
            </div>
            <div>
              <div className="n">2</div>
              <h3>Wyślij jedno zapytanie</h3>
              <p className="muted">Wynik planera trafia do formularza. Dopisujesz termin i miejsce, bez dzwonienia do kilku firm.</p>
            </div>
            <div>
              <div className="n">3</div>
              <h3>Porównaj oferty</h3>
              <p className="muted">Sprawdzone firmy z Twojego województwa odpowiadają bezpośrednio. Ty wybierasz.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="pad navy-block">
        <div className="wrap split">
          <div>
            <span className="eyebrow">Dla firm medycznych</span>
            <h2>Zapytania od organizatorów, którzy wiedzą, czego potrzebują</h2>
            <p className="lead muted" style={{ marginTop: 18 }}>
              Każde zapytanie zawiera liczbę uczestników, rodzaj imprezy, termin i policzone minimum. Płacisz za konkretne
              zapytania z Twojego regionu albo stały abonament.
            </p>
            <div style={{ marginTop: 28 }}><Link href="/dla-firm" className="btn red">Dołącz jako firma</Link></div>
          </div>
          <ul className="list">
            <li>Zapytania tylko z województw, które obsługujesz</li>
            <li>Profil firmy widoczny dla organizatorów z okolicy</li>
            <li>Bez umów na wyłączność i bez prowizji od kontraktu</li>
            <li>Wkrótce: giełda dyżurów, czyli szybkie obsadzenie zabezpieczenia ratownikami</li>
          </ul>
        </div>
      </section>

      <section className="pad light">
        <div className="wrap split">
          <div>
            <span className="eyebrow">Dla ratowników</span>
            <h2>Giełda dyżurów na zabezpieczeniach</h2>
            <p className="lead muted" style={{ marginTop: 18 }}>
              Wolne dyżury na imprezach w Twojej okolicy, w jednym miejscu. Dla ratowników bezpłatnie. Ruszamy niedługo,
              zapisz się, a damy znać jako pierwszy.
            </p>
            <div style={{ marginTop: 28 }}><Link href="/dyzury" className="btn navy">Zapisz się na start giełdy</Link></div>
          </div>
          <ul className="list">
            <li>Dyżury filtrowane po województwie i terminie</li>
            <li>Jasne stawki i godziny przed zgłoszeniem</li>
            <li>Grafik połączony z idPlanerem</li>
          </ul>
        </div>
      </section>

      <section className="pad" id="pytania" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <span className="eyebrow" style={{ color: "var(--red)" }}>Częste pytania</span>
          <h2>Zanim zaczniesz</h2>
          <div className="faq">
            {PYTANIA.map((p) => (
              <details key={p.q}>
                <summary>{p.q}</summary>
                <p>{p.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <h2>Organizujesz imprezę? Zacznij od planu.</h2>
          <Link href="/planer" className="btn">Otwórz planer</Link>
        </div>
      </section>
    </>
  );
}
