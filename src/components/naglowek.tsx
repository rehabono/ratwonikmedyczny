"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";

const MENU = [
  { href: "/planer", label: "Planer imprezy" },
  { href: "/zapytanie", label: "Znajdź firmę" },
  { href: "/dla-firm", label: "Dla firm medycznych" },
  { href: "/dyzury", label: "Giełda dyżurów" },
];

export function Logo() {
  return (
    <>
      <b>Ratownik<span>Medyczny</span>.eu</b>
      <small>Zabezpieczenia medyczne imprez i dyżury</small>
    </>
  );
}

export function Naglowek() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [path]);
  return (
    <header className="top">
      <div className="wrap" style={{ position: "relative" }}>
        <Link href="/" className="logo" aria-label="RatownikMedyczny.eu, strona główna"><Logo /></Link>
        <nav className="nav" aria-label="Główne menu">
          <ul id="menu" className={open ? "open" : undefined}>
            {MENU.map((m) => (
              <li key={m.href}>
                <Link href={m.href} aria-current={path === m.href ? "page" : undefined}>{m.label}</Link>
              </li>
            ))}
          </ul>
          <Link href="/planer" className="btn red">Policz wymogi</Link>
          <button type="button" className="btn menu-btn" aria-expanded={open} aria-controls="menu" onClick={() => setOpen((o) => !o)}>
            Menu
          </button>
        </nav>
      </div>
      <div className="lightbar" aria-hidden="true" />
    </header>
  );
}
