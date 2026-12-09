import type { Metadata } from "next";
import { OPERATOR } from "@/lib/operator";

export const metadata: Metadata = { title: "Polityka prywatności" };

export default function Polityka() {
  return (
    <section className="pad"><div className="wrap prose">
      <h1>Polityka prywatności</h1>
      <h2>Administrator danych</h2>
      <p>Administratorem danych jest {OPERATOR.nazwa}, {OPERATOR.adres}, NIP {OPERATOR.nip}. Kontakt: {OPERATOR.email}.</p>
      <h2>Jakie dane i po co</h2>
      <ul>
        <li><b>Planer zabezpieczenia</b> liczy wynik w Twojej przeglądarce. Nie zapisujemy wpisanych danych.</li>
        <li><b>Zapytanie do firm</b>: dane imprezy i dane kontaktowe przetwarzamy, aby przekazać zapytanie wybranym firmom medycznym i umożliwić im kontakt z Tobą (art. 6 ust. 1 lit. b i f RODO).</li>
        <li><b>Zgłoszenie firmy</b>: dane firmy i osoby kontaktowej przetwarzamy, aby zweryfikować firmę i przekazywać jej zapytania (art. 6 ust. 1 lit. b RODO).</li>
        <li><b>Lista oczekujących na giełdę dyżurów</b>: imię, e-mail i województwo, aby poinformować Cię o starcie usługi (art. 6 ust. 1 lit. a RODO). Zgodę możesz wycofać w każdej chwili.</li>
      </ul>
      <h2>Komu przekazujemy dane</h2>
      <p>Dane z zapytania otrzymują wyłącznie zweryfikowane firmy medyczne działające w województwie imprezy, po Twojej zgodzie. Korzystamy też z dostawców usług: serwera (UE) i wysyłki e-maili.</p>
      <h2>Jak długo</h2>
      <p>Zapytania przechowujemy do 24 miesięcy od daty imprezy, dane firm przez czas współpracy, listę oczekujących do startu usługi lub wycofania zgody.</p>
      <h2>Twoje prawa</h2>
      <p>Masz prawo dostępu do danych, ich sprostowania, usunięcia, ograniczenia przetwarzania, przeniesienia, sprzeciwu oraz skargi do Prezesa UODO. Napisz: {OPERATOR.email}.</p>
      <h2>Pliki cookie</h2>
      <p>Serwis nie używa cookie reklamowych ani analitycznych. Jedyne cookie służy do logowania do panelu obsługi.</p>
    </div></section>
  );
}
