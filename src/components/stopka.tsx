import Link from "next/link";
import { Logo } from "./naglowek";

export function Stopka() {
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="cols">
          <div>
            <Link href="/" className="logo"><Logo /></Link>
            <p className="small" style={{ marginTop: 14, maxWidth: "40ch" }}>
              Niezależny serwis, który pomaga organizatorom zaplanować zabezpieczenie medyczne i znaleźć wykonawcę.
              Nie jesteśmy instytucją publiczną ani samorządem zawodowym.
            </p>
            <div className="emerg" aria-label="Numery alarmowe"><span>112</span><span>999</span></div>
          </div>
          <div>
            <h3>Organizatorzy</h3>
            <ul>
              <li><Link href="/planer">Planer zabezpieczenia</Link></li>
              <li><Link href="/zapytanie">Zapytanie do firm</Link></li>
              <li><Link href="/#pytania">Częste pytania</Link></li>
            </ul>
          </div>
          <div>
            <h3>Firmy i ratownicy</h3>
            <ul>
              <li><Link href="/dla-firm">Dołącz jako firma</Link></li>
              <li><Link href="/dyzury">Giełda dyżurów</Link></li>
              <li><Link href="/polityka-prywatnosci">Polityka prywatności</Link></li>
              <li><Link href="/regulamin">Regulamin</Link></li>
            </ul>
          </div>
        </div>
        <div className="legal">
          <span>© {new Date().getFullYear()} RatownikMedyczny.eu</span>
          <span>Wyniki planera mają charakter informacyjny. Ostateczny zakres zabezpieczenia ustala organizator z wykonawcą i właściwymi organami.</span>
        </div>
      </div>
    </footer>
  );
}
