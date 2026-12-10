"use client";
import { useState } from "react";
import { IconArrow, IconCheck } from "./Icons";

const PRODUCTS = [
  { id: "everyday", name: "Everyday Current", text: "Day-to-day spending, a contactless card and instant transfers.", fee: "$0 monthly" },
  { id: "savings", name: "Savings Plus", text: "4.25% sample variable rate with instant access.", fee: "$0 monthly" },
  { id: "deposit", name: "Fixed Term Deposit", text: "5.10% sample annual rate over 12 months.", fee: "From $1,000" },
];

const COUNTRIES = ["Egypt", "United Arab Emirates", "United Kingdom", "Saudi Arabia", "Jordan", "Other"];

const empty = {
  product: "everyday",
  forWhom: "myself",
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  dob: "",
  country: "Egypt",
  city: "",
  address: "",
  agree: false,
};

export default function OpenAccountForm() {
  const [step, setStep] = useState(1);
  const [data, setData] = useState(empty);
  const [errors, setErrors] = useState({});
  const [ref, setRef] = useState(null);

  const set = (k, v) => {
    setData((d) => ({ ...d, [k]: v }));
    setErrors((e) => ({ ...e, [k]: undefined }));
  };

  const validateDetails = () => {
    const e = {};
    if (!data.firstName.trim()) e.firstName = "Enter your first name";
    if (!data.lastName.trim()) e.lastName = "Enter your last name";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(data.email)) e.email = "Enter a valid email address";
    if (data.phone.replace(/[^\d]/g, "").length < 7) e.phone = "Enter a valid phone number";
    if (!data.dob) e.dob = "Enter your date of birth";
    if (!data.city.trim()) e.city = "Enter your city";
    if (!data.address.trim()) e.address = "Enter your address";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = () => {
    if (!data.agree) {
      setErrors({ agree: "Please confirm you understand this is a demo" });
      return;
    }
    setRef("GT-" + Math.random().toString(36).slice(2, 8).toUpperCase());
  };

  if (ref) {
    return (
      <div className="form-card">
        <div className="notice notice--ok" style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
          <IconCheck size={18} />
          <div>
            <strong>Application received.</strong> Your reference is <b>{ref}</b>.
          </div>
        </div>
        <h2 style={{ fontSize: 24, margin: "22px 0 10px" }}>What happens next</h2>
        <ul className="tick-list">
          <li><IconCheck size={15} /> We email {data.email} with a checklist of the documents we would need.</li>
          <li><IconCheck size={15} /> An advisor calls within one working day to confirm your details.</li>
          <li><IconCheck size={15} /> Your card and account details arrive by post in three to five days.</li>
        </ul>
        <div className="notice notice--warn" style={{ marginTop: 22 }}>
          Demo build: no application was sent anywhere and nothing was saved. GlobalTrust Bank is a fictional brand.
        </div>
      </div>
    );
  }

  return (
    <div className="form-card">
      <div className="steps">
        <span className={`step-pill ${step === 1 ? "is-active" : step > 1 ? "is-done" : ""}`}>
          <b>{step > 1 ? <IconCheck size={11} /> : 1}</b> Product
        </span>
        <span className="step-line" />
        <span className={`step-pill ${step === 2 ? "is-active" : step > 2 ? "is-done" : ""}`}>
          <b>{step > 2 ? <IconCheck size={11} /> : 2}</b> Your details
        </span>
        <span className="step-line" />
        <span className={`step-pill ${step === 3 ? "is-active" : ""}`}>
          <b>3</b> Review
        </span>
      </div>

      {step === 1 && (
        <>
          <h2 style={{ fontSize: 20, marginBottom: 16 }}>What would you like to open?</h2>
          <div style={{ display: "grid", gap: 12 }}>
            {PRODUCTS.map((p) => (
              <label
                key={p.id}
                style={{
                  display: "flex", gap: 12, alignItems: "flex-start",
                  border: `1px solid ${data.product === p.id ? "#0b2c4f" : "#e4e8ef"}`,
                  background: data.product === p.id ? "#f4f7fc" : "#fff",
                  borderRadius: 10, padding: "14px 16px", cursor: "pointer",
                }}
              >
                <input type="radio" name="product" checked={data.product === p.id} onChange={() => set("product", p.id)} style={{ marginTop: 3 }} />
                <span>
                  <strong style={{ display: "block", fontFamily: "var(--font-head)", fontSize: 14.5, color: "#0b2c4f" }}>{p.name}</strong>
                  <span style={{ fontSize: 12.5, color: "#67707c" }}>{p.text}</span>
                </span>
                <span style={{ marginLeft: "auto", fontSize: 12.5, color: "#0b2c4f", fontWeight: 600, whiteSpace: "nowrap" }}>{p.fee}</span>
              </label>
            ))}
          </div>
          <div className="field" style={{ marginTop: 20 }}>
            <label>Who is the account for?</label>
            <div style={{ display: "flex", gap: 10 }}>
              {["myself", "my business"].map((v) => (
                <button
                  key={v}
                  type="button"
                  className={`pill ${data.forWhom === v ? "is-on" : ""}`}
                  onClick={() => set("forWhom", v)}
                  style={{ textTransform: "capitalize" }}
                >
                  {v}
                </button>
              ))}
            </div>
          </div>
          <button className="btn btn--primary" style={{ marginTop: 24 }} onClick={() => setStep(2)}>
            Continue <IconArrow />
          </button>
        </>
      )}

      {step === 2 && (
        <>
          <h2 style={{ fontSize: 20, marginBottom: 16 }}>Your details</h2>
          <div className="form-grid">
            <div className="field">
              <label htmlFor="firstName">First name</label>
              <input id="firstName" value={data.firstName} onChange={(e) => set("firstName", e.target.value)} autoComplete="given-name" />
              {errors.firstName && <span className="err">{errors.firstName}</span>}
            </div>
            <div className="field">
              <label htmlFor="lastName">Last name</label>
              <input id="lastName" value={data.lastName} onChange={(e) => set("lastName", e.target.value)} autoComplete="family-name" />
              {errors.lastName && <span className="err">{errors.lastName}</span>}
            </div>
            <div className="field">
              <label htmlFor="email">Email</label>
              <input id="email" type="email" value={data.email} onChange={(e) => set("email", e.target.value)} autoComplete="email" placeholder="you@example.com" />
              {errors.email && <span className="err">{errors.email}</span>}
            </div>
            <div className="field">
              <label htmlFor="phone">Phone</label>
              <input id="phone" value={data.phone} onChange={(e) => set("phone", e.target.value)} autoComplete="tel" placeholder="+20 100 000 0000" />
              {errors.phone && <span className="err">{errors.phone}</span>}
            </div>
            <div className="field">
              <label htmlFor="dob">Date of birth</label>
              <input id="dob" type="date" value={data.dob} onChange={(e) => set("dob", e.target.value)} />
              {errors.dob && <span className="err">{errors.dob}</span>}
            </div>
            <div className="field">
              <label htmlFor="country">Country</label>
              <select id="country" value={data.country} onChange={(e) => set("country", e.target.value)}>
                {COUNTRIES.map((c) => (<option key={c}>{c}</option>))}
              </select>
            </div>
            <div className="field">
              <label htmlFor="city">City</label>
              <input id="city" value={data.city} onChange={(e) => set("city", e.target.value)} autoComplete="address-level2" />
              {errors.city && <span className="err">{errors.city}</span>}
            </div>
            <div className="field">
              <label htmlFor="address">Address</label>
              <input id="address" value={data.address} onChange={(e) => set("address", e.target.value)} autoComplete="street-address" />
              {errors.address && <span className="err">{errors.address}</span>}
            </div>
          </div>
          <div style={{ display: "flex", gap: 12, marginTop: 24, flexWrap: "wrap" }}>
            <button className="btn btn--ghost" onClick={() => setStep(1)}>Back</button>
            <button className="btn btn--primary" onClick={() => { if (validateDetails()) setStep(3); }}>
              Review application <IconArrow />
            </button>
          </div>
        </>
      )}

      {step === 3 && (
        <>
          <h2 style={{ fontSize: 20, marginBottom: 16 }}>Check and confirm</h2>
          <div style={{ display: "grid", gap: 10, fontSize: 13.5 }}>
            {[
              ["Product", PRODUCTS.find((p) => p.id === data.product)?.name],
              ["Account for", data.forWhom],
              ["Name", `${data.firstName} ${data.lastName}`.trim()],
              ["Email", data.email],
              ["Phone", data.phone],
              ["Date of birth", data.dob],
              ["Address", `${data.address}, ${data.city}, ${data.country}`],
            ].map(([k, v]) => (
              <div key={k} style={{ display: "flex", justifyContent: "space-between", gap: 20, borderBottom: "1px solid #eef1f6", paddingBottom: 9 }}>
                <span style={{ color: "#8a94a3" }}>{k}</span>
                <span style={{ color: "#0b2c4f", fontWeight: 500, textAlign: "right" }}>{v}</span>
              </div>
            ))}
          </div>
          <label className="checkbox-row" style={{ marginTop: 20 }}>
            <input type="checkbox" checked={data.agree} onChange={(e) => set("agree", e.target.checked)} />
            <span>
              I understand this is a demo build for a fictional bank: nothing is submitted, no documents are uploaded and
              no account is opened.
            </span>
          </label>
          {errors.agree && <p style={{ fontSize: 11.5, color: "#c0392b", marginTop: 6 }}>{errors.agree}</p>}
          <div style={{ display: "flex", gap: 12, marginTop: 22, flexWrap: "wrap" }}>
            <button className="btn btn--ghost" onClick={() => setStep(2)}>Back</button>
            <button className="btn btn--primary" onClick={submit}>
              Submit application <IconArrow />
            </button>
          </div>
        </>
      )}
    </div>
  );
}
