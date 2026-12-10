"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { NAV, SEARCH_INDEX } from "../lib/data";
import { Logo, IconSearch, IconUser, IconMenu, IconClose, IconArrow } from "./Icons";

export default function SiteHeader() {
  const pathname = usePathname() || "/";
  const router = useRouter();
  const [drawer, setDrawer] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [q, setQ] = useState("");
  const inputRef = useRef(null);

  const norm = (p) => (p.endsWith("/") ? p : p + "/");
  const isActive = (href) => norm(pathname) === norm(href);

  useEffect(() => {
    setDrawer(false);
    setSearchOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = drawer || searchOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [drawer, searchOpen]);

  useEffect(() => {
    if (searchOpen && inputRef.current) inputRef.current.focus();
    const onKey = (e) => {
      if (e.key === "Escape") {
        setSearchOpen(false);
        setDrawer(false);
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [searchOpen]);

  const results = useMemo(() => {
    const term = q.trim().toLowerCase();
    if (!term) return SEARCH_INDEX.slice(0, 6);
    return SEARCH_INDEX.filter(
      (item) =>
        item.title.toLowerCase().includes(term) ||
        item.text.toLowerCase().includes(term) ||
        item.kind.toLowerCase().includes(term)
    ).slice(0, 8);
  }, [q]);

  const submit = (e) => {
    e.preventDefault();
    const term = q.trim();
    if (!term) return;
    setSearchOpen(false);
    router.push(`/search/?q=${encodeURIComponent(term)}`);
  };

  return (
    <>
      <header className="site-header">
        <div className="container header-inner">
          <Link href="/" className="brand" aria-label="GlobalTrust Bank home">
            <Logo />
            <span className="brand-text">
              <span className="brand-name">GlobalTrust Bank</span>
              <span className="brand-tag">YOUR TRUST. OUR PRIORITY.</span>
            </span>
          </Link>

          <nav className="nav" aria-label="Main">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={isActive(item.href) ? "is-active" : ""}
                aria-current={isActive(item.href) ? "page" : undefined}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="header-right">
            <button className="icon-btn" aria-label="Search" onClick={() => setSearchOpen(true)}>
              <IconSearch />
            </button>
            <Link href="/login/" className="btn-login">
              <IconUser size={17} /> Login
            </Link>
            <Link href="/open-account/" className="btn-open">
              Open Account
            </Link>
            <button
              className="icon-btn menu-toggle"
              aria-label={drawer ? "Close menu" : "Open menu"}
              aria-expanded={drawer}
              onClick={() => setDrawer((v) => !v)}
            >
              {drawer ? <IconClose /> : <IconMenu />}
            </button>
          </div>
        </div>
      </header>

      <div className={`drawer ${drawer ? "is-open" : ""}`} aria-hidden={!drawer}>
        {NAV.map((item) => (
          <Link key={item.href} href={item.href} className="drawer-link">
            {item.label}
          </Link>
        ))}
        <div className="drawer-actions">
          <Link href="/login/" className="btn btn--ghost">
            <IconUser size={16} /> Login
          </Link>
          <Link href="/open-account/" className="btn btn--primary">
            Open Account
          </Link>
        </div>
        <button
          className="btn btn--ghost"
          style={{ marginTop: 14, width: "100%", justifyContent: "center" }}
          onClick={() => {
            setDrawer(false);
            setSearchOpen(true);
          }}
        >
          <IconSearch size={17} /> Search the site
        </button>
      </div>

      {searchOpen && (
        <div className="search-overlay" onClick={() => setSearchOpen(false)} role="dialog" aria-modal="true" aria-label="Search">
          <div className="search-panel" onClick={(e) => e.stopPropagation()}>
            <form className="search-field" onSubmit={submit}>
              <IconSearch />
              <input
                ref={inputRef}
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search accounts, loans, branches..."
                aria-label="Search"
              />
              <button type="button" className="icon-btn" style={{ color: "#8a94a3" }} aria-label="Close search" onClick={() => setSearchOpen(false)}>
                <IconClose size={19} />
              </button>
            </form>
            <div className="search-results">
              {results.length === 0 && <p className="search-empty">No matches for “{q}”. Try “loans”, “savings” or “branches”.</p>}
              {results.map((r) => (
                <Link key={r.href + r.title} href={r.href} className="search-result" onClick={() => setSearchOpen(false)}>
                  <strong>{r.title}</strong>
                  <span>
                    {r.kind} · {r.text}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
