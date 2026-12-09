import type { MetadataRoute } from "next";
export const dynamic = "force-dynamic";
export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.APP_BASE_URL || "https://ratownikmedyczny.eu";
  return ["", "/planer", "/zapytanie", "/dla-firm", "/dyzury", "/regulamin", "/polityka-prywatnosci"].map((p) => ({ url: `${base}${p}` }));
}
