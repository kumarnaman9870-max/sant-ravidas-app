"use client";

import { useEffect, useState, ReactNode } from "react";
import Link from "next/link";

/* ================================================================
   Shared shell — navbar, mobile menu, orbs, footer.
   Used by every page so nav state is co-located.
   ================================================================ */

const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "Explore", href: "/explore" },
  { label: "Biography", href: "/biography" },
  { label: "Bhajans", href: "/bhajans" },
  { label: "Quotes", href: "/quotes" },
  { label: "Wallpapers", href: "/wallpapers" },
  { label: "Events", href: "/events" },
  { label: "Status", href: "/status" },
] as const;

export default function Shell({
  activePage,
  children,
}: {
  activePage: string;
  children: ReactNode;
}) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  /* ── Body scroll lock ───────────────────────────────────── */
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  /* ── Navbar scroll ───────────────────────────────────────── */
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  /* ── Escape closes menu ──────────────────────────────────── */
  useEffect(() => {
    if (!menuOpen) return;
    const fn = (e: KeyboardEvent) => { if (e.key === "Escape") setMenuOpen(false); };
    document.addEventListener("keydown", fn);
    return () => document.removeEventListener("keydown", fn);
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="sr-page">
      {/* ── Orbs ──────────────────────────────────────────── */}
      <div className="sr-bg-orb sr-bg-orb--1" aria-hidden="true" />
      <div className="sr-bg-orb sr-bg-orb--2" aria-hidden="true" />
      <div className="sr-bg-orb sr-bg-orb--3" aria-hidden="true" />

      {/* ══════════════════════════════════════════════════════
          NAVBAR
          ══════════════════════════════════════════════════════ */}
      <nav className={`sr-navbar ${scrolled ? "sr-navbar--scrolled" : ""}`}>
        <div className="sr-navbar__inner">
          <Link href="/" className="sr-logo" aria-label="Sant Ravidas Ji Home">
            <div className="sr-logo__icon"><span style={{ fontFamily: '"Noto Sans Gurmukhi", sans-serif', fontSize: '0.82rem', lineHeight: 1 }}>ਹਰੀ</span></div>
            <div className="sr-logo__text">Sant <span>Ravidas</span> Ji</div>
          </Link>

          <ul className="sr-nav-links">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={activePage === item.label ? "active" : ""}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <button
            className={`sr-hamburger ${menuOpen ? "sr-hamburger--open" : ""}`}
            onClick={() => setMenuOpen((p) => !p)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            <span /><span /><span />
          </button>
        </div>
      </nav>

      {/* ── Mobile menu ───────────────────────────────────── */}
      <div
        className={`sr-mobile-menu ${menuOpen ? "sr-mobile-menu--open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
        onClick={closeMenu}
      >
        {NAV_ITEMS.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            onClick={(e) => { e.stopPropagation(); closeMenu(); }}
            className={activePage === item.label ? "active" : ""}
          >
            {item.label}
          </Link>
        ))}
      </div>

      <main>{children}</main>

      {/* ══════════════════════════════════════════════════════
          FOOTER
          ══════════════════════════════════════════════════════ */}
      <footer className="sr-footer">
        <div className="sr-footer__inner">
          <div className="sr-footer__brand">
            <div className="sr-footer__brand-icon"><i className="fa-solid fa-om" /></div>
            <div className="sr-footer__brand-text">Sant <span>Ravidas</span> Ji</div>
          </div>
          <p className="sr-footer__copy">
            &copy; {new Date().getFullYear()} Sant Ravidas Ji. Built with devotion.
          </p>
          <div className="sr-footer__socials">
            <a href="#" className="sr-footer__social-link" aria-label="YouTube"><i className="fa-brands fa-youtube" /></a>
            <a href="#" className="sr-footer__social-link" aria-label="Instagram"><i className="fa-brands fa-instagram" /></a>
            <a href="#" className="sr-footer__social-link" aria-label="Facebook"><i className="fa-brands fa-facebook-f" /></a>
            <a href="#" className="sr-footer__social-link" aria-label="Twitter / X"><i className="fa-brands fa-x-twitter" /></a>
          </div>
        </div>
      </footer>
    </div>
  );
}