import Link from "next/link";
export default function NotFound() {
  return (
    <section className="pad"><div className="wrap">
      <h1>Nie ma takiej strony</h1>
      <p className="lead" style={{ margin: "16px 0 24px" }}>Mogła zostać przeniesiona. Zacznij od planera zabezpieczenia.</p>
      <Link className="btn red" href="/planer">Otwórz planer</Link>
    </div></section>
  );
}
