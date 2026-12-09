import type { MetadataRoute } from "next";
export const dynamic = "force-dynamic";
export default function robots(): MetadataRoute.Robots {
  const base = process.env.APP_BASE_URL || "https://ratownikmedyczny.eu";
  // Wersja robocza (inny adres niż docelowy) nie jest indeksowana.
  const docelowy = base === "https://ratownikmedyczny.eu";
  return { rules: docelowy ? { userAgent: "*", allow: "/", disallow: ["/panel", "/api/"] } : { userAgent: "*", disallow: "/" }, sitemap: `${base}/sitemap.xml` };
}
