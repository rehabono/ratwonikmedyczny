import type { Metadata } from "next";
import { OPERATOR } from "@/lib/operator";

export const metadata: Metadata = { title: "Regulamin" };

export default function Regulamin() {
  return (
    <section className="pad"><div className="wrap prose">
      <h1>Regulamin serwisu</h1>
      <h2>1. Serwis</h2>
      <p>RatownikMedyczny.eu prowadzi {OPERATOR.nazwa}, {OPERATOR.adres}, NIP {OPERATOR.nip}. Serwis pomaga organizatorom zaplanować zabezpieczenie medyczne imprez i skontaktować się z firmami medycznymi. Serwis nie jest podmiotem leczniczym i nie wykonuje zabezpieczeń.</p>
      <h2>2. Planer zabezpieczenia</h2>
      <p>Planer pokazuje minimalny zakres zabezpieczenia wynikający z rozporządzenia Ministra Zdrowia z 6 lutego 2012 r. (Dz.U. 2012 poz. 181). Wynik ma charakter informacyjny. Za zakres zabezpieczenia odpowiada organizator, a właściwe organy mogą wymagać większego zakresu.</p>
      <h2>3. Zapytania do firm</h2>
      <p>Korzystanie z planera i wysyłanie zapytań jest bezpłatne dla organizatorów. Umowę o zabezpieczenie organizator zawiera bezpośrednio z wybraną firmą. Serwis nie jest stroną tej umowy.</p>
      <h2>4. Firmy medyczne</h2>
      <p>Firmy zgłaszają się przez formularz i przechodzą weryfikację. Opłaty za przekazane zapytania i abonament określa cennik na stronie „Dla firm medycznych” oraz odrębna umowa.</p>
      <h2>5. Reklamacje i kontakt</h2>
      <p>Uwagi i reklamacje prosimy kierować na {OPERATOR.email}. Odpowiadamy w ciągu 14 dni.</p>
    </div></section>
  );
}
