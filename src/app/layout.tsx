import type { Metadata, Viewport } from "next";
import "@fontsource/archivo/400";
import "@fontsource/archivo/600";
import "@fontsource/archivo/700";
import "@fontsource/big-shoulders-display/800";
import "@fontsource/big-shoulders-display/900";
import "./globals.css";
import { Naglowek } from "@/components/naglowek";
import { Stopka } from "@/components/stopka";

const base = process.env.APP_BASE_URL || "https://ratownikmedyczny.eu";

export const metadata: Metadata = {
  metadataBase: new URL(base),
  title: { default: "Zabezpieczenie medyczne imprez | RatownikMedyczny.eu", template: "%s | RatownikMedyczny.eu" },
  description:
    "Policz za darmo, ilu ratowników, patroli i karetek wymaga Twoja impreza (Dz.U. 2012 poz. 181), i wyślij jedno zapytanie do sprawdzonych firm medycznych z okolicy.",
  openGraph: { type: "website", locale: "pl_PL", siteName: "RatownikMedyczny.eu" },
};

export const viewport: Viewport = { themeColor: "#011448", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pl">
      <body>
        <a className="skip" href="#tresc">Przejdź do treści</a>
        <Naglowek />
        <main id="tresc">{children}</main>
        <Stopka />
      </body>
    </html>
  );
}
