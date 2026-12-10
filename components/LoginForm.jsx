"use client";
import { useState } from "react";
import Link from "next/link";
import { IconArrow, IconCheck } from "./Icons";

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [err, setErr] = useState({});
  const [done, setDone] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    const next = {};
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) next.email = "Enter a valid email address";
    if (pw.length < 6) next.pw = "Password must be at least 6 characters";
    setErr(next);
    if (Object.keys(next).length === 0) setDone(true);
  };

  if (done) {
    return (
      <div className="form-card">
        <div className="notice notice--ok" style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
          <IconCheck size={18} />
          <div>
            <strong>You are signed in (demo).</strong> This is a sample session, no real account was accessed.
          </div>
        </div>
        <h2 style={{ fontSize: 20, margin: "22px 0 12px" }}>Your accounts</h2>
        <div style={{ display: "grid", gap: 12 }}>
          {[
            ["Everyday Current", "•••• 4471", "$4,820.55"],
            ["Savings Plus", "•••• 9082", "$18,240.00"],
          ].map(([name, num, bal]) => (
            <div key={num} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", border: "1px solid #e4e8ef", borderRadius: 10, padding: "14px 16px" }}>
              <div>
                <strong style={{ display: "block", fontFamily: "var(--font-head)", fontSize: 14, color: "#0b2c4f" }}>{name}</strong>
                <span style={{ fontSize: 12.5, color: "#8a94a3" }}>{num}</span>
              </div>
              <b style={{ fontFamily: "var(--font-head)", color: "#0b2c4f", fontSize: 16 }}>{bal}</b>
            </div>
          ))}
        </div>
        <p style={{ marginTop: 16 }}><span className="demo-flag">Demo data</span></p>
        <button className="btn btn--ghost" style={{ marginTop: 20 }} onClick={() => setDone(false)}>
          Sign out
        </button>
      </div>
    );
  }

  return (
    <form className="form-card" onSubmit={submit} noValidate>
      <h2 style={{ fontSize: 20, marginBottom: 6 }}>Sign in to online banking</h2>
      <p style={{ fontSize: 13, marginBottom: 20, color: "#78828f" }}>
        Demo build: any email and a password of six characters or more will open a sample session.
      </p>
      <div className="field" style={{ marginBottom: 14 }}>
        <label htmlFor="email">Email</label>
        <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" autoComplete="username" />
        {err.email && <span className="err">{err.email}</span>}
      </div>
      <div className="field" style={{ marginBottom: 8 }}>
        <label htmlFor="pw">Password</label>
        <input id="pw" type="password" value={pw} onChange={(e) => setPw(e.target.value)} placeholder="••••••••" autoComplete="current-password" />
        {err.pw && <span className="err">{err.pw}</span>}
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", margin: "14px 0 20px", fontSize: 12.5 }}>
        <label className="checkbox-row">
          <input type="checkbox" defaultChecked /> <span>Keep me signed in</span>
        </label>
        <Link href="/about/#contact" style={{ color: "#3e7bc4", fontWeight: 500 }}>Forgot password?</Link>
      </div>
      <button type="submit" className="btn btn--primary" style={{ width: "100%", justifyContent: "center" }}>
        Sign in <IconArrow />
      </button>
      <p style={{ fontSize: 12.5, marginTop: 18, textAlign: "center", color: "#78828f" }}>
        New to GlobalTrust? <Link href="/open-account/" style={{ color: "#3e7bc4", fontWeight: 600 }}>Open an account</Link>
      </p>
    </form>
  );
}
