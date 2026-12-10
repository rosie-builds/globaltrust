import Link from "next/link";
import PageHero from "../../components/PageHero";
import ContactForm from "../../components/ContactForm";
import { BRANCHES, STATS } from "../../lib/data";
import { IconArrow, IconCheck, IconPin, IconPhone, IconMail, IconShieldCheck, IconUser, IconChart } from "../../components/Icons";

export const metadata = { title: "About Us | GlobalTrust Bank" };

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumb="About Us"
        title="More than a bank, we're your financial partner"
        text="For over 50 years we have helped individuals, families and businesses turn their plans into something concrete."
      />

      <section className="section">
        <div className="container">
          <div className="split">
            <div>
              <p className="eyebrow">Our story</p>
              <h2 style={{ fontSize: 30, lineHeight: 1.25, margin: "12px 0 14px" }}>Built around the relationship</h2>
              <p style={{ fontSize: 14.5, lineHeight: 1.7, color: "#5f6a77" }}>
                GlobalTrust began as a single branch serving local businesses, and grew because those businesses told
                other people about it. The products have changed; the habit of knowing the customer has not. Every
                account has a named person who can see the whole relationship, not just one product.
              </p>
              <p style={{ fontSize: 14.5, lineHeight: 1.7, color: "#5f6a77", marginTop: 14 }}>
                Today that means a branch network, a phone line that answers, and an app that does the ordinary work so
                the people can do the rest.
              </p>
              <div className="stats" style={{ marginTop: 26 }}>
                {STATS.map((s) => (
                  <div className="stat" key={s.label}>
                    <b>{s.value}</b>
                    <span>{s.label}</span>
                  </div>
                ))}
              </div>
              <p style={{ marginTop: 6 }}><span className="demo-flag">Demo data</span></p>
            </div>
            <img className="split-media" src="/globaltrust/images/tower.jpg" alt="The GlobalTrust headquarters" width={900} height={1200} />
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">What we stand for</p>
            <h2>Three promises we can keep</h2>
          </div>
          <div className="cards-3">
            <div className="card">
              <span className="icon-circle"><IconShieldCheck size={22} /></span>
              <h3>Plain terms</h3>
              <p>Rates, fees and exit costs are on the page before you apply, in the same type size as the headline.</p>
            </div>
            <div className="card">
              <span className="icon-circle"><IconUser size={22} /></span>
              <h3>One named contact</h3>
              <p>Your advisor stays with the relationship, so you are never re-explaining your situation to a queue.</p>
            </div>
            <div className="card">
              <span className="icon-circle"><IconChart size={22} /></span>
              <h3>Advice that fits</h3>
              <p>We recommend what the plan needs, and we say so when the answer is to borrow less or wait.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="branches" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Branches</p>
            <h2>Come in and talk</h2>
            <p><span className="demo-flag">Demo data</span></p>
          </div>
          <div className="cards-4">
            {BRANCHES.map((b) => (
              <div className="card" key={b.city + b.area}>
                <span className="icon-circle"><IconPin size={20} /></span>
                <h3>{b.city}</h3>
                <p>{b.area}</p>
                <p style={{ marginTop: 8, fontSize: 12.5, color: "#8a94a3" }}>{b.hours}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="contact" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="contact-grid">
            <div>
              <p className="eyebrow">Contact</p>
              <h2 style={{ fontSize: 30, lineHeight: 1.25, margin: "12px 0 14px" }}>Ask us anything</h2>
              <p style={{ fontSize: 14.5, lineHeight: 1.7, color: "#5f6a77" }}>
                Send a message and the right team picks it up. For anything urgent, call the number below and we will
                find your file.
              </p>
              <div style={{ display: "grid", gap: 14, marginTop: 24 }}>
                <p style={{ display: "flex", gap: 10, alignItems: "center", fontSize: 13.5, color: "#4d5a68" }}>
                  <IconPhone size={17} /> +20 100 000 0000 · Sun-Thu, 8:30am - 6:00pm
                </p>
                <p style={{ display: "flex", gap: 10, alignItems: "center", fontSize: 13.5, color: "#4d5a68" }}>
                  <IconMail size={17} /> hello@globaltrust.example
                </p>
                <p style={{ display: "flex", gap: 10, alignItems: "center", fontSize: 13.5, color: "#4d5a68" }}>
                  <IconPin size={17} /> 12 Corniche Road, Garden City, Cairo
                </p>
              </div>
              <p style={{ marginTop: 18 }}><span className="demo-flag">Demo data</span></p>
            </div>
            <div className="form-card">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="careers" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="band-navy" style={{ borderRadius: 14, padding: "44px 44px" }}>
            <div className="band-flex">
              <div>
                <h2 style={{ fontSize: 26 }}>Careers at GlobalTrust</h2>
                <p>We hire advisors, engineers and operations people who like getting the details right. Three roles are open in this demo.</p>
              </div>
              <Link href="/about/#contact" className="btn btn--white">See open roles <IconArrow /></Link>
            </div>
            <div style={{ display: "grid", gap: 10, marginTop: 24 }}>
              {[
                ["Relationship Advisor", "Cairo · Full time"],
                ["Payments Engineer", "Remote · Full time"],
                ["Operations Analyst", "Alexandria · Full time"],
              ].map(([role, meta]) => (
                <div key={role} style={{ display: "flex", justifyContent: "space-between", gap: 16, padding: "14px 0", borderTop: "1px solid rgba(255,255,255,.16)", color: "#fff", fontSize: 13.5 }}>
                  <span style={{ fontWeight: 600, fontFamily: "var(--font-head)" }}>{role}</span>
                  <span style={{ color: "rgba(255,255,255,.7)" }}>{meta}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
