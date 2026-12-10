import Link from "next/link";
import { IconArrow } from "../components/Icons";

export default function NotFound() {
  return (
    <section className="section">
      <div className="container" style={{ paddingTop: 40, paddingBottom: 40 }}>
        <p className="eyebrow">404</p>
        <h1 style={{ fontSize: 38, margin: "12px 0 10px" }}>We can&apos;t find that page</h1>
        <p style={{ fontSize: 14.5, color: "#5f6a77", maxWidth: 460 }}>
          The link may be old, or the page may have moved. The main sections are below.
        </p>
        <div style={{ display: "flex", gap: 12, marginTop: 24, flexWrap: "wrap" }}>
          <Link href="/" className="btn btn--primary">Back to home <IconArrow /></Link>
          <Link href="/personal/" className="btn btn--ghost">Personal banking</Link>
          <Link href="/about/#contact" className="btn btn--ghost">Contact us</Link>
        </div>
      </div>
    </section>
  );
}
