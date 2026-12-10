import Link from "next/link";
import PageHero from "../../components/PageHero";
import LoanCalculator from "../../components/LoanCalculator";
import { LOAN_PRODUCTS } from "../../lib/data";
import { IconArrow, IconHome, IconUser, IconPercent, IconBuilding } from "../../components/Icons";

export const metadata = { title: "Loans | GlobalTrust Bank" };

export default function LoansPage() {
  return (
    <>
      <PageHero
        crumb="Loans"
        title="Turn your dreams into reality"
        text="Flexible loan options with competitive rates and a simple application process. Work out the payment first, then apply."
      >
        <div style={{ display: "flex", gap: 12, marginTop: 24, flexWrap: "wrap" }}>
          <Link href="/open-account/" className="btn btn--white">Apply now <IconArrow /></Link>
          <Link href="#calculator" className="btn" style={{ border: "1px solid rgba(255,255,255,.4)", color: "#fff" }}>Try the calculator</Link>
        </div>
      </PageHero>

      <section className="section" id="calculator">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Repayment calculator</p>
            <h2>See the monthly payment before you apply</h2>
            <p>Move the sliders to see how the amount, the term and the rate change what you pay each month.</p>
          </div>
          <div style={{ marginTop: 32 }}>
            <LoanCalculator />
          </div>
        </div>
      </section>

      <section className="section" id="products" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Loan products</p>
            <h2>Four ways to borrow</h2>
            <p><span className="demo-flag">Demo data</span></p>
          </div>
          <div className="cards-4">
            {LOAN_PRODUCTS.map((p, i) => {
              const Icon = [IconUser, IconHome, IconPercent, IconBuilding][i % 4];
              return (
                <div className="card" key={p.name}>
                  <span className="icon-circle"><Icon size={22} /></span>
                  <h3>{p.name}</h3>
                  <p>{p.text}</p>
                  <div style={{ marginTop: 14, display: "grid", gap: 6, fontSize: 12.5, color: "#67707c" }}>
                    <span><b style={{ color: "#0b2c4f" }}>{p.rate}</b> representative APR</span>
                    <span>{p.amount}</span>
                    <span>{p.term}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">How it works</p>
            <h2>Three steps to a decision</h2>
          </div>
          <div className="cards-3">
            {[
              ["Check the payment", "Use the calculator to find an amount and term that fits your month."],
              ["Apply online", "Tell us about you and your income. A soft check does not affect your credit score."],
              ["Get the money", "Once approved and signed, funds land in your account the same working day."],
            ].map(([t, d], i) => (
              <div className="card" key={t}>
                <span className="icon-circle" style={{ fontFamily: "var(--font-head)", fontWeight: 700, fontSize: 15 }}>{i + 1}</span>
                <h3>{t}</h3>
                <p>{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
