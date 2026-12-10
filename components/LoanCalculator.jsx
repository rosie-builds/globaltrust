"use client";
import { useMemo, useState } from "react";
import Link from "next/link";

const fmt = (n) =>
  n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

export default function LoanCalculator() {
  const [amount, setAmount] = useState(25000);
  const [years, setYears] = useState(5);
  const [rate, setRate] = useState(7.9);

  const { monthly, total, interest } = useMemo(() => {
    const r = rate / 100 / 12;
    const n = years * 12;
    const m = r === 0 ? amount / n : (amount * r) / (1 - Math.pow(1 + r, -n));
    return { monthly: m, total: m * n, interest: m * n - amount };
  }, [amount, years, rate]);

  return (
    <div className="calc">
      <div className="calc-panel">
        <div className="calc-row">
          <label htmlFor="amount">Loan amount</label>
          <b>{fmt(amount)}</b>
        </div>
        <input id="amount" type="range" min="1000" max="75000" step="500" value={amount} onChange={(e) => setAmount(Number(e.target.value))} />

        <div className="calc-row">
          <label htmlFor="years">Term</label>
          <b>{years} {years === 1 ? "year" : "years"}</b>
        </div>
        <input id="years" type="range" min="1" max="7" step="1" value={years} onChange={(e) => setYears(Number(e.target.value))} />

        <div className="calc-row">
          <label htmlFor="rate">Annual rate</label>
          <b>{rate.toFixed(1)}%</b>
        </div>
        <input id="rate" type="range" min="4" max="15" step="0.1" value={rate} onChange={(e) => setRate(Number(e.target.value))} />

        <p style={{ fontSize: 12.5, lineHeight: 1.6, color: "#78828f" }}>
          Sample rate for this demo. A real quote depends on your credit profile, term and security.
        </p>
      </div>

      <div className="calc-out">
        <p className="label">Estimated monthly payment</p>
        <p className="big">{fmt(monthly)}</p>
        <p className="sub">Principal and interest, {years * 12} payments</p>
        <dl>
          <div><dt>Amount borrowed</dt><dd>{fmt(amount)}</dd></div>
          <div><dt>Total interest</dt><dd>{fmt(interest)}</dd></div>
          <div><dt>Total repayable</dt><dd>{fmt(total)}</dd></div>
        </dl>
        <Link href="/open-account/" className="btn btn--white btn--sm" style={{ marginTop: 22, width: "100%", justifyContent: "center" }}>
          Start an application
        </Link>
      </div>
    </div>
  );
}
