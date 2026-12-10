"use client";
import { useState } from "react";
import { IconArrow, IconCheck } from "./Icons";

export default function ContactForm() {
  const [f, setF] = useState({ name: "", email: "", topic: "Personal banking", message: "" });
  const [sent, setSent] = useState(false);
  const [err, setErr] = useState({});

  const submit = (e) => {
    e.preventDefault();
    const next = {};
    if (!f.name.trim()) next.name = "Enter your name";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email)) next.email = "Enter a valid email address";
    if (f.message.trim().length < 10) next.message = "Tell us a little more (10 characters or more)";
    setErr(next);
    if (Object.keys(next).length === 0) setSent(true);
  };

  if (sent) {
    return (
      <div className="notice notice--ok" style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
        <IconCheck size={18} />
        <div>
          <strong>Thanks, {f.name.split(" ")[0]}.</strong> This is a demo build, so your message was not sent. A real
          request would reach the {f.topic.toLowerCase()} team and get a reply within one working day.
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate>
      <div className="form-grid">
        <div className="field">
          <label htmlFor="cname">Name</label>
          <input id="cname" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} />
          {err.name && <span className="err">{err.name}</span>}
        </div>
        <div className="field">
          <label htmlFor="cemail">Email</label>
          <input id="cemail" type="email" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} />
          {err.email && <span className="err">{err.email}</span>}
        </div>
        <div className="field field--full">
          <label htmlFor="ctopic">Topic</label>
          <select id="ctopic" value={f.topic} onChange={(e) => setF({ ...f, topic: e.target.value })}>
            {["Personal banking", "Business banking", "Loans", "Wealth management", "Something else"].map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </div>
        <div className="field field--full">
          <label htmlFor="cmsg">Message</label>
          <textarea id="cmsg" rows={4} value={f.message} onChange={(e) => setF({ ...f, message: e.target.value })} />
          {err.message && <span className="err">{err.message}</span>}
        </div>
      </div>
      <button type="submit" className="btn btn--primary" style={{ marginTop: 18 }}>
        Send message <IconArrow />
      </button>
    </form>
  );
}
