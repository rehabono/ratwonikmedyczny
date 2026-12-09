import type { Metadata } from "next";
import { FormularzZapytania } from "@/components/formularz-zapytania";

export const metadata: Metadata = {
  title: "Zapytanie o zabezpieczenie medyczne imprezy",
  description: "Jedno zapytanie do sprawdzonych firm medycznych z Twojego województwa. Bezpłatnie dla organizatorów.",
};

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };
const jeden = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);

export default async function Zapytanie({ searchParams }: Props) {
  const sp = await searchParams;
  return (
    <>
      <section className="navy-block page-head">
        <div className="wrap">
          <span className="eyebrow">Bezpłatnie dla organizatorów</span>
          <h1>Znajdź firmę do zabezpieczenia imprezy</h1>
          <p className="lead">Opisz wydarzenie raz. Przekażemy zapytanie sprawdzonym firmom z Twojego województwa, a one odpowiedzą Ci bezpośrednio.</p>
        </div>
      </section>
      <section className="pad" style={{ paddingTop: 40 }}>
        <div className="wrap" style={{ maxWidth: 900 }}>
          <FormularzZapytania start={{ rodzaj: jeden(sp.rodzaj), miejsce: jeden(sp.miejsce), uczestnicy: jeden(sp.uczestnicy), ryzyko: jeden(sp.ryzyko) }} />
        </div>
      </section>
    </>
  );
}
