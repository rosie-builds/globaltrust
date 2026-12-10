import Link from "next/link";
import PageHero from "../../components/PageHero";
import { WEALTH_TIERS } from "../../lib/data";
import { IconArrow, IconChart, IconCheck, IconShieldCheck } from "../../components/Icons";

export const metadata = { title: "Wealth Management | GlobalTrust Bank" };

export default function WealthPage() {
  return (
    <>
      <PageHero
        crumb="Wealth Management"
        title="Build a stronger financial future"
        text="Advisor-led portfolios for money you will not need for years, managed against the plan you actually set."
      >
        <div style={{ display: "flex", gap: 12, marginTop: 24, flexWrap: "wrap" }}>
          <Link href="/about/#contact" className="btn btn--white">Book a review <IconArrow /></Link>
          <Link href="/open-account/" className="btn" style={{ border: "1px solid rgba(255,255,255,.4)", color: "#fff" }}>Open an account</Link>
        </div>
      </PageHero>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Portfolios</p>
            <h2>Three tiers, one approach</h2>
            <p>Each tier uses the same investment discipline: broad diversification, low turnover and a written plan.</p>
          </div>
          <p style={{ marginTop: 14 }}><span className="demo-flag">Demo data</span></p>
          <div className="tile-row">
            {WEALTH_TIERS.map((t) => (
              <div className="tile" key={t.name}>
                <h3>{t.name}</h3>
                <p>{t.text}</p>
                <p className="rate">{t.fee} <small>annual management fee</small></p>
                <p style={{ fontSize: 12.5, color: "#78828f", marginTop: 10 }}>From {t.min} invested</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="split">
            <img className="split-media" src="/globaltrust/images/tower.jpg" alt="GlobalTrust headquarters" width={900} height={1200} />
            <div>
              <p className="eyebrow">How we invest</p>
              <h2 style={{ fontSize: 30, lineHeight: 1.25, margin: "12px 0 14px" }}>A plan first, then a portfolio</h2>
              <p style={{ fontSize: 14.5, lineHeight: 1.65, color: "#5f6a77" }}>
                We start with what the money is for and when you need it. The portfolio follows from that, not the other
                way round. You get a written plan, a review schedule and one person to call.
              </p>
              <ul className="tick-list">
                <li><IconCheck size={15} /> Risk agreed in writing before anything is invested</li>
                <li><IconCheck size={15} /> Fees shown in cash terms on the first statement</li>
                <li><IconCheck size={15} /> Rebalance twice a year, or when the plan changes</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="band-navy">
        <div className="container band-flex">
          <div>
            <h2>Talk to an advisor</h2>
            <p>Thirty minutes, no cost, no product pitch. Bring the numbers and we will tell you what we would do.</p>
          </div>
          <Link href="/about/#contact" className="btn btn--white">Request a call <IconArrow /></Link>
        </div>
      </section>
    </>
  );
}
