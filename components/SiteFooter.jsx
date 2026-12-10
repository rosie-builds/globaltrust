import Link from "next/link";
import { FOOTER_LINKS } from "../lib/data";
import { Logo } from "./Icons";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="brand">
              <Logo />
              <span className="brand-text">
                <span className="brand-name" style={{ color: "#fff" }}>GlobalTrust Bank</span>
                <span className="brand-tag">YOUR TRUST. OUR PRIORITY.</span>
              </span>
            </div>
            <p className="footer-about">
              Modern banking for people and businesses: everyday accounts, lending, and long-term wealth planning, in branch
              and on your phone.
            </p>
            <div className="footer-socials">
              {["in", "X", "f", "ig", "yt"].map((s) => (
                <Link key={s} href="/about/#contact" aria-label={`GlobalTrust on ${s}`}>
                  <span style={{ fontSize: 11, fontWeight: 600 }}>{s}</span>
                </Link>
              ))}
            </div>
          </div>
          {FOOTER_LINKS.map((col) => (
            <div className="footer-col" key={col.title}>
              <h4>{col.title}</h4>
              <ul>
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href}>{l.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="footer-bottom">
          <span>© 2025 GlobalTrust Bank. All rights reserved.</span>
          <span>
            Demo site: GlobalTrust Bank is a fictional brand. Every rate, fee, branch and figure shown is sample data.
          </span>
        </div>
      </div>
    </footer>
  );
}
