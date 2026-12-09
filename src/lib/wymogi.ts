// Minimalne zabezpieczenie medyczne imprezy masowej.
// Podstawa: rozporządzenie Ministra Zdrowia z 6 lutego 2012 r. (Dz.U. 2012 poz. 181)
// oraz progi imprezy masowej z art. 3 ustawy o bezpieczeństwie imprez masowych.

export type RodzajImprezy = "artystyczna" | "sportowa" | "mecz";
export type Miejsce = "otwarty" | "budynek";

export type DaneImprezy = {
  rodzaj: RodzajImprezy;
  miejsce: Miejsce;
  uczestnicy: number;
  podwyzszoneRyzyko: boolean;
};

export type Wymogi = {
  masowa: boolean;
  prog: number;
  tabela: "§ 2" | "§ 3";
  zespolyZLekarzem: number;
  zespolyBezLekarza: number;
  zespolyDowolne: number;
  patrole: number;
  punkty: number;
  koordynator: boolean;
  minimumOsob: number;
};

const zaczete = (x: number) => Math.max(0, Math.ceil(x));

/** Najmniejsza liczba miejsc, od której wydarzenie jest imprezą masową (art. 3 pkt 2 i 3). */
export function progImprezyMasowej(rodzaj: RodzajImprezy, miejsce: Miejsce): number {
  if (miejsce === "budynek") return rodzaj === "artystyczna" ? 500 : 300;
  return 1000;
}

export function obliczWymogi(dane: DaneImprezy): Wymogi {
  const n = Math.floor(dane.uczestnicy);
  if (!Number.isFinite(n) || n < 1) throw new Error("Liczba uczestników musi być większa od zera.");
  const prog = progImprezyMasowej(dane.rodzaj, dane.miejsce);
  const tabela = dane.rodzaj === "mecz" || dane.podwyzszoneRyzyko ? "§ 3" : "§ 2";
  let zL = 0, zBL = 0, dowolne = 0, patrole: number, punkty: number;

  if (tabela === "§ 2") {
    if (n <= 5000) zBL = 1;
    else if (n <= 25000) { zL = 1; zBL = 1; }
    else { zL = 1; zBL = 2; if (n > 65000) dowolne = zaczete((n - 65000) / 120000); }
    patrole = n <= 5000 ? 1 : n <= 65000 ? 1 + zaczete((n - 5000) / 10000) : 7 + zaczete((n - 65000) / 15000);
    punkty = n <= 110000 ? zaczete((n - 10000) / 50000) : 2 + zaczete((n - 110000) / 100000);
  } else {
    if (n <= 5000) zL = 1;
    else if (n <= 25000) { zL = 1; zBL = 1; }
    else if (n <= 45000) { zL = 1; zBL = 2; }
    else { zL = 2; zBL = 2; if (n > 65000) dowolne = zaczete((n - 65000) / 100000); }
    patrole = n <= 65000 ? zaczete(n / 5000) : 13 + zaczete((n - 65000) / 10000);
    punkty = n <= 100000 ? zaczete((n - 10000) / 30000) : 3 + zaczete((n - 100000) / 50000);
  }

  return {
    masowa: n >= prog,
    prog,
    tabela,
    zespolyZLekarzem: zL,
    zespolyBezLekarza: zBL,
    zespolyDowolne: dowolne,
    patrole,
    punkty,
    koordynator: n > 10000,
    // Patrol: min. 2 osoby (§ 1 ust. 4). Punkt: min. 2 osoby, w tym lekarz (§ 1 ust. 5). Bez załóg karetek.
    minimumOsob: 2 * patrole + 2 * punkty,
  };
}

export const RODZAJE: Record<RodzajImprezy, string> = {
  artystyczna: "Koncert, festiwal, impreza artystyczno-rozrywkowa",
  sportowa: "Zawody sportowe (bez meczów piłki nożnej)",
  mecz: "Mecz piłki nożnej",
};

export const MIEJSCA: Record<Miejsce, string> = {
  otwarty: "Stadion, plener lub teren otwarty",
  budynek: "Hala sportowa lub inny budynek",
};
