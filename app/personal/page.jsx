import Link from "next/link";
import PageHero from "../../components/PageHero";
import { PERSONAL_ACCOUNTS, FAQS } from "../../lib/data";
import { IconArrow, IconCheck, IconUser, IconShieldCheck, IconClock, IconPhone } from "../../components/Icons";

export const metadata = { title: "Personal Banking | GlobalTrust Bank" };

export default function PersonalPage() {
  return (
    <>
      <PageHero
        crumb="Personal Banking"
        title="Everyday banking made simple and secure"
        text="One place for your current account, savings and cards, with the branch and the app working from the same balance."
      >
        <div style={{ display: "flex", gap: 12, marginTop: 24, flexWrap: "wrap" }}>
          <Link href="/open-account/" className="btn btn--white">Open an Account <IconArrow /></Link>
          <Link href="/login/" className="btn" style={{ border: "1px solid rgba(255,255,255,.4)", color: "#fff" }}>Sign in</Link>
        </div>
      </PageHero>

      <section className="section" id="accounts">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Accounts</p>
            <h2>Three accounts, no small print</h2>
            <p>Pick the one that matches how you use money. You can move between them at any time.</p>
          </div>
          <p style={{ marginTop: 14 }}><span className="demo-flag">Demo data</span></p>
          <div className="tile-row">
            {PERSONAL_ACCOUNTS.map((a) => (
              <div className="tile" key={a.name}>
                <h3>{a.name}</h3>
                <p>{a.text}</p>
                <p className="rate">{a.rate} <small>{a.rateLabel}</small></p>
                <p style={{ fontSize: 12.5, color: "#78828f", marginTop: 10 }}>{a.fee}</p>
                <Link href="/open-account/" className="card-link">Open this account <IconArrow size={14} /></Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="cards" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Cards</p>
            <h2>Spend at home and abroad</h2>
          </div>
          <div className="cards-3">
            <div className="card">
              <span className="icon-circle"><IconUser size={22} /></span>
              <h3>Everyday Debit</h3>
              <p>Contactless payments, no foreign transaction fee on the first $2,000 a month, and instant freeze in the app.</p>
            </div>
            <div className="card">
              <span className="icon-circle"><IconClock size={22} /></span>
              <h3>Cashback Credit</h3>
              <p>1% back on everyday spending, paid monthly, with a 45-day interest-free period on purchases.</p>
            </div>
            <div className="card">
              <span className="icon-circle"><IconShieldCheck size={22} /></span>
              <h3>Travel Credit</h3>
              <p>No currency conversion fee, airport lounge access and travel insurance on tickets bought with the card.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="digital" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="split">
            <img className="split-media" src="/globaltrust/images/advisor.jpg" alt="A GlobalTrust advisor going through an account with a client in branch" width={1200} height={900} />
            <div>
              <p className="eyebrow">Digital Banking</p>
              <h2 style={{ fontSize: 30, lineHeight: 1.25, margin: "12px 0 14px" }}>Bank anytime, anywhere</h2>
              <p style={{ fontSize: 14.5, lineHeight: 1.65, color: "#5f6a77" }}>
                The app carries the whole account: balances, transfers, standing orders, card controls and statements. The
                same details work in branch, so you never repeat yourself.
              </p>
              <ul className="tick-list">
                <li><IconCheck size={15} /> Freeze a card, set a limit or change your PIN from the app</li>
                <li><IconCheck size={15} /> Send money to a saved payee in two taps, with a receipt</li>
                <li><IconCheck size={15} /> Statement and tax summary export as PDF or CSV</li>
                <li><IconCheck size={15} /> Sign in with a passcode and device confirmation</li>
              </ul>
              <div style={{ display: "flex", gap: 12, marginTop: 24, flexWrap: "wrap" }}>
                <Link href="/open-account/" className="btn btn--primary">Get the app <IconArrow /></Link>
                <Link href="/about/#contact" className="btn btn--ghost"><IconPhone size={16} /> Talk to support</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Questions</p>
            <h2>Personal banking, answered</h2>
          </div>
          <div style={{ display: "grid", gap: 14, marginTop: 28, maxWidth: 820 }}>
            {FAQS.map((f) => (
              <div className="card" key={f.q}>
                <h3 style={{ fontSize: 15 }}>{f.q}</h3>
                <p style={{ marginTop: 8 }}>{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
