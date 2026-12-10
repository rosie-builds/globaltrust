import Link from "next/link";
import { SERVICES, STATS, PERSONAL_ACCOUNTS } from "../lib/data";
import {
  IconUser, IconBuilding, IconHome, IconChart, IconShield, IconArrow,
  IconPercent, IconClock, IconShieldCheck, IconCheck,
} from "../components/Icons";

const ICONS = { user: IconUser, building: IconBuilding, home: IconHome, chart: IconChart, shield: IconShield };

export default function HomePage() {
  return (
    <>
      {/* ---------------- hero ---------------- */}
      <section className="hero">
        <div className="hero-bg" role="img" aria-label="A banking professional standing at a floor-to-ceiling window above the city skyline" />
        <div className="hero-shade" />
        <div className="hero-inner">
          <div className="hero-copy">
            <p className="eyebrow hero-eyebrow">Welcome to GlobalTrust Bank</p>
            <h1>
              A Stronger Tomorrow
              <br />
              Starts With You
            </h1>
            <p className="hero-lede">
              We provide modern banking solutions to help you achieve your financial goals — securely, easily, and with
              confidence.
            </p>
            <div className="hero-actions">
              <Link href="/open-account/" className="btn btn--primary">
                Open an Account <IconArrow />
              </Link>
              <Link href="/personal/" className="btn btn--ghost">
                Explore Our Services
              </Link>
            </div>
          </div>
          <p className="hero-note">
            <span>Better Banking.</span>
            <span>Brighter Futures.</span>
          </p>
        </div>
      </section>

      {/* ---------------- services strip ---------------- */}
      <section className="services">
        <div className="container-wide">
          <div className="services-grid">
            {SERVICES.map((s) => {
              const Icon = ICONS[s.icon];
              return (
                <Link className="service" href={s.href} key={s.title}>
                  <span className="service-icon">
                    <Icon size={24} />
                  </span>
                  <span className="service-body">
                    <h3>{s.title}</h3>
                    <p>{s.text}</p>
                    <span className="service-arrow">
                      <IconArrow size={16} />
                    </span>
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ---------------- about ---------------- */}
      <section className="about">
        <div className="container">
          <div className="about-grid">
            <img
              className="about-media"
              src="/globaltrust/images/tower.jpg"
              alt="The glass facade of the GlobalTrust headquarters building"
              width={840}
              height={764}
            />

            <div className="about-body">
              <p className="eyebrow">About Us</p>
              <h2>
                More Than a Bank,
                <br />
                We&apos;re Your Financial Partner
              </h2>
              <p>
                At GlobalTrust Bank, we believe in building lasting relationships. For over 50 years, we&apos;ve been
                helping individuals, families, and businesses turn their dreams into reality through trusted,
                innovative, and customer-focused banking solutions.
              </p>
              <div className="stats">
                {STATS.map((s) => (
                  <div className="stat" key={s.label}>
                    <b>{s.value}</b>
                    <span>{s.label}</span>
                  </div>
                ))}
              </div>
              <Link href="/about/" className="link-arrow">
                Learn More About Us <IconArrow size={16} />
              </Link>
            </div>

            <div className="loan-card">
              <div className="loan-top">
                <div className="loan-media" aria-hidden="true" />
                <div className="loan-copy">
                  <p className="eyebrow eyebrow--light">Personal Loans</p>
                  <h3>
                    Turn Your Dreams
                    <br />
                    Into Reality
                  </h3>
                  <p>Flexible loan options with competitive rates and simple application process.</p>
                  <Link href="/loans/" className="btn btn--white btn--sm">
                    Apply Now <IconArrow size={15} />
                  </Link>
                </div>
              </div>
              <div className="loan-features">
                <div className="loan-feature">
                  <i><IconPercent size={18} /></i>
                  <span>Competitive<br />Interest Rates</span>
                </div>
                <div className="loan-feature">
                  <i><IconClock size={18} /></i>
                  <span>Fast &amp; Easy<br />Application</span>
                </div>
                <div className="loan-feature">
                  <i><IconShieldCheck size={18} /></i>
                  <span>Secure &amp;<br />Transparent</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- why ---------------- */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Why GlobalTrust</p>
            <h2>Banking that keeps up with your life</h2>
            <p>
              Open an account in minutes, move money without surprises, and reach a person when it matters. Everything
              here is built around the way you actually use a bank.
            </p>
          </div>
          <div className="cards-3">
            <div className="card">
              <span className="icon-circle"><IconUser size={22} /></span>
              <h3>Open an account in minutes</h3>
              <p>Three short steps online, no branch visit, and your account details are ready the same day.</p>
              <Link href="/open-account/" className="card-link">Start an application <IconArrow size={14} /></Link>
            </div>
            <div className="card">
              <span className="icon-circle"><IconPercent size={22} /></span>
              <h3>Rates you can see up front</h3>
              <p>Every account, loan and card shows its rate and fee before you apply. No surprises at the end.</p>
              <Link href="/personal/#accounts" className="card-link">See sample rates <IconArrow size={14} /></Link>
            </div>
            <div className="card">
              <span className="icon-circle"><IconShieldCheck size={22} /></span>
              <h3>Talk to a real person</h3>
              <p>Advisors in branch and on the phone, seven days a week, with your account history in front of them.</p>
              <Link href="/about/#contact" className="card-link">Find a branch <IconArrow size={14} /></Link>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- rates ---------------- */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="section-head" style={{ maxWidth: 720 }}>
            <p className="eyebrow">Rates at a glance</p>
            <h2>Sample savings rates</h2>
            <p>
              A look at what the everyday accounts pay. These are sample figures for this demo build, not a live rate
              sheet.
            </p>
            <p style={{ marginTop: 14 }}>
              <span className="demo-flag">Demo data</span>
            </p>
          </div>
          <div className="table-wrap">
            <table className="rate-table">
              <thead>
                <tr>
                  <th>Account</th>
                  <th>Annual rate</th>
                  <th>Monthly fee</th>
                  <th>Access</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {PERSONAL_ACCOUNTS.map((a) => (
                  <tr key={a.name}>
                    <td>
                      <b>{a.name}</b>
                    </td>
                    <td>{a.rate}</td>
                    <td>{a.fee}</td>
                    <td>{a.rateLabel}</td>
                    <td style={{ textAlign: "right" }}>
                      <Link href="/personal/#accounts" className="link-arrow" style={{ borderBottom: "none", paddingBottom: 0 }}>
                        Details <IconArrow size={14} />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ---------------- cta ---------------- */}
      <section className="band-navy">
        <div className="container band-flex">
          <div>
            <h2>Ready when you are.</h2>
            <p>Open an account today, or talk to an advisor about a loan, a mortgage or a plan for the longer term.</p>
          </div>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <Link href="/open-account/" className="btn btn--white">
              Open an Account <IconArrow />
            </Link>
            <Link href="/about/#contact" className="btn" style={{ border: "1px solid rgba(255,255,255,.4)", color: "#fff" }}>
              Talk to an Advisor
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
