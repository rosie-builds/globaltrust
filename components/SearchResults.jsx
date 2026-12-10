"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { SEARCH_INDEX } from "../lib/data";
import { IconArrow, IconSearch } from "./Icons";

export default function SearchResults() {
  const [q, setQ] = useState("");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setQ(params.get("q") || "");
    setReady(true);
  }, []);

  const term = q.trim().toLowerCase();
  const results = term
    ? SEARCH_INDEX.filter(
        (i) =>
          i.title.toLowerCase().includes(term) ||
          i.text.toLowerCase().includes(term) ||
          i.kind.toLowerCase().includes(term)
      )
    : [];

  return (
    <div>
      <form
        onSubmit={(e) => e.preventDefault()}
        className="search-field"
        style={{ border: "1px solid #e4e8ef", borderRadius: 10, maxWidth: 560 }}
      >
        <IconSearch />
        <input
          value={q}
          onChange={(e) => {
            setQ(e.target.value);
            const url = new URL(window.location.href);
            if (e.target.value) url.searchParams.set("q", e.target.value);
            else url.searchParams.delete("q");
            window.history.replaceState({}, "", url);
          }}
          placeholder="Search accounts, loans, branches..."
          aria-label="Search"
        />
      </form>

      {ready && !term && <p className="search-empty">Type something above. Try “savings”, “home loan” or “branches”.</p>}
      {ready && term && (
        <p style={{ margin: "22px 0 6px", fontSize: 13.5, color: "#78828f" }}>
          {results.length} {results.length === 1 ? "result" : "results"} for “{q}”
        </p>
      )}
      <div style={{ display: "grid", gap: 10, marginTop: 14, maxWidth: 760 }}>
        {results.map((r) => (
          <Link key={r.href + r.title} href={r.href} className="card" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16, padding: "18px 20px" }}>
            <span>
              <strong style={{ display: "block", fontFamily: "var(--font-head)", fontSize: 15, color: "#0b2c4f" }}>{r.title}</strong>
              <span style={{ fontSize: 13, color: "#67707c" }}>{r.text}</span>
            </span>
            <IconArrow size={16} />
          </Link>
        ))}
      </div>
    </div>
  );
}
