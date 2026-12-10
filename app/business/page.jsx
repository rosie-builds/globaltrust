import Link from "next/link";
import PageHero from "../../components/PageHero";
import { BUSINESS_PRODUCTS } from "../../lib/data";
import { IconArrow, IconBuilding, IconChart, IconShieldCheck, IconPercent, IconCheck } from "../../components/Icons";

export const metadata = { title: "Business Banking | GlobalTrust Bank" };

export default function BusinessPage() {
  return (
    <>
      <PageHero
        crumb="Business Banking"
        title="Solutions that help your business grow"
        text="Accounts, payments and credit for companies of every size, with a relationship manager who knows your numbers."
      >
        <div style={{ display: "flex", gap: 12, marginTop: 24, flexWrap: "wrap" }}>
          <Link href="/open-account/" className="btn btn--white">Open a business account <IconArrow /></Link>
          <Link href="/about/#contact" className="btn" style={{ border: "1px solid rgba(255,255,255,.4)", color: "#fff" }}>Talk to us</Link>
        </div>
      </PageHero>

      <section className="section" id="products">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">What we offer</p>
            <h2>Everything the business needs from a bank</h2>
            <p>Start with a current account and add payments, trade finance or credit as you grow.</p>
          </div>
          <div className="cards-4">
            {BUSINESS_PRODUCTS.map((p, i) => {
              const Icon = [IconBuilding, IconPercent, IconChart, IconShieldCheck][i % 4];
              return (
                <div className="card" key={p.name}>
                  <span className="icon-circle"><Icon size={22} /></span>
                  <h3>{p.name}</h3>
                  <p>{p.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="split">
            <div>
              <p className="eyebrow">Merchant payments</p>
              <h2 style={{ fontSize: 30, lineHeight: 1.25, margin: "12px 0 14px" }}>Take payments without the paperwork</h2>
              <p style={{ fontSize: 14.5, lineHeight: 1.65, color: "#5f6a77" }}>
                Card terminals for the counter and a hosted checkout for the website, settling into the same account as
                your invoices. Reconciliation is one export.
              </p>
              <ul className="tick-list">
                <li><IconCheck size={15} /> Next-day settlement on card takings (sample terms)</li>
                <li><IconCheck size={15} /> Refunds and chargebacks handled in the same dashboard</li>
                <li><IconCheck size={15} /> Export to your accounting software as CSV</li>
              </ul>
            </div>
            <img className="split-media" src="/globaltrust/images/advisor.jpg" alt="A business advisor reviewing figures with a client" width={1200} height={900} />
          </div>
        </div>
      </section>

      <section className="band-navy">
        <div className="container band-flex">
          <div>
            <h2>Bring your business banking over</h2>
            <p>We move standing orders, payees and Direct Debits for you, and keep the old account open until everything clears.</p>
          </div>
          <Link href="/open-account/" className="btn btn--white">Start the switch <IconArrow /></Link>
        </div>
      </section>
    </>
  );
}
