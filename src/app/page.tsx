"use client";

import { useEffect, useRef, useState, useCallback } from "react";

/* ================================================================
   SANT RAVIDAS JI — Premium Landing Page
   Single-page component with all interactivity self-contained.
   ================================================================ */

export default function Home() {
  /* ── State ──────────────────────────────────────────────── */
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  /* ── Refs for Intersection Observer ─────────────────────── */
  const fadeRefs = useRef<(HTMLElement | null)[]>([]);

  /* ── Lock body scroll when mobile menu is open ──────────── */
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  /* ── Navbar scroll effect ───────────────────────────────── */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* ── Scroll-triggered fade-in via Intersection Observer ── */
  useEffect(() => {
    const els = fadeRefs.current.filter(Boolean);
    if (!els.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("sr-fade--visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  /* ── Ref callback collector ─────────────────────────────── */
  const collectRef = useCallback(
    (index: number) => (el: HTMLElement | null) => {
      fadeRefs.current[index] = el;
    },
    []
  );

  /* ── Escape key closes mobile menu ─────────────────────── */
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  /* ── Toggle mobile menu ─────────────────────────────────── */
  const toggleMenu = () => setMenuOpen((prev) => !prev);

  /* ── Close menu on link click (mobile) ──────────────────── */
  const closeMenu = () => setMenuOpen(false);

  /* ================================================================
     RENDER
     ================================================================ */
  return (
    <div className="sr-page">
      {/* ── Background orbs (animated gradient blobs) ──────── */}
      <div className="sr-bg-orb sr-bg-orb--1" aria-hidden="true" />
      <div className="sr-bg-orb sr-bg-orb--2" aria-hidden="true" />
      <div className="sr-bg-orb sr-bg-orb--3" aria-hidden="true" />

      {/* ══════════════════════════════════════════════════════
          NAVBAR
          ══════════════════════════════════════════════════════ */}
      <nav className={`sr-navbar ${scrolled ? "sr-navbar--scrolled" : ""}`}>
        <div className="sr-navbar__inner">
          {/* Logo */}
          <a href="#" className="sr-logo" aria-label="Sant Ravidas Ji Home">
            <div className="sr-logo__icon">
              <i className="fa-solid fa-om" />
            </div>
            <div className="sr-logo__text">
              Sant <span>Ravidas</span> Ji
            </div>
          </a>

          {/* Desktop nav links */}
          <ul className="sr-nav-links">
            <li><a href="#" className="active">Home</a></li>
            <li><a href="/biography">Biography</a></li>
            <li><a href="#features">Bhajans</a></li>
            <li><a href="#daily-quote">Quotes</a></li>
            <li><a href="#features">Wallpapers</a></li>
          </ul>

          {/* Mobile hamburger */}
          <button
            className={`sr-hamburger ${menuOpen ? "sr-hamburger--open" : ""}`}
            onClick={toggleMenu}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </nav>

      {/* ── Mobile menu overlay ──────────────────────────── */}
      <div
        className={`sr-mobile-menu ${menuOpen ? "sr-mobile-menu--open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
        onClick={closeMenu}
      >
        <a href="#" onClick={(e) => { e.stopPropagation(); closeMenu(); }}>Home</a>
        <a href="/biography" onClick={(e) => { e.stopPropagation(); closeMenu(); }}>Biography</a>
        <a href="#features" onClick={(e) => { e.stopPropagation(); closeMenu(); }}>Bhajans</a>
        <a href="#daily-quote" onClick={(e) => { e.stopPropagation(); closeMenu(); }}>Quotes</a>
        <a href="#features" onClick={(e) => { e.stopPropagation(); closeMenu(); }}>Wallpapers</a>
      </div>

      <main>
        {/* ════════════════════════════════════════════════════
            HERO SECTION
            ════════════════════════════════════════════════════ */}
        <section className="sr-hero" aria-labelledby="hero-heading">
          <div className="sr-hero__content">
            {/* Ornamental divider */}
            <div className="sr-hero__ornament">
              <span className="sr-hero__ornament-line" />
              <i className="fa-solid fa-sun sr-hero__ornament-icon" />
              <span className="sr-hero__ornament-line" />
            </div>

            {/* Main heading */}
            <h1 id="hero-heading" className="sr-hero__heading">
              The Eternal Wisdom of{" "}
              <em>Sant Ravidas Ji</em>
            </h1>

            {/* Inspiring quote */}
            <blockquote className="sr-hero__quote">
              If people worship Me with love and devotion, they
              shall reach Me, O Arjuna; even those who are of
              evil birth, women, and lower castes.
              <cite className="sr-hero__quote-attr">
                &mdash; Sant Ravidas Ji
              </cite>
            </blockquote>

            {/* CTA buttons */}
            <div className="sr-hero__buttons">
              <a href="#features" className="sr-btn sr-btn--primary">
                <i className="fa-solid fa-compass" />
                Explore
              </a>
              <a href="#features" className="sr-btn sr-btn--outline">
                <i className="fa-solid fa-music" />
                Bhajans
              </a>
            </div>
          </div>
        </section>

        {/* ════════════════════════════════════════════════════
            FEATURES SECTION
            ════════════════════════════════════════════════════ */}
        <section
          className="sr-features"
          id="features"
          aria-labelledby="features-heading"
        >
          {/* Section header */}
          <div className="sr-section-label sr-fade" ref={collectRef(0)}>
            <div className="sr-section-label__tag">Discover</div>
            <h2
              id="features-heading"
              className="sr-section-label__title"
            >
              A Journey Through Devotion
            </h2>
            <p className="sr-section-label__subtitle">
              Explore the profound legacy of Sant Ravidas Ji through
              sacred hymns, timeless wisdom, and divine artistry.
            </p>
          </div>

          {/* Cards grid */}
          <div className="sr-features__grid">
            {/* ── Card 1: Biography ───────────────────────── */}
            <a
              href="#"
              className="sr-card sr-fade"
              ref={collectRef(1)}
              aria-label="Explore the Biography of Sant Ravidas Ji"
            >
              <div className="sr-card__icon sr-card__icon--bio">
                <i className="fa-solid fa-book-open" />
              </div>
              <h3 className="sr-card__title">Biography</h3>
              <p className="sr-card__desc">
                Journey through the sacred life of Sant Ravidas Ji —
                from the lanes of Varanasi to the hearts of millions,
                his story of devotion transcends centuries.
              </p>
              <div className="sr-card__arrow">
                Read More <i className="fa-solid fa-arrow-right" />
              </div>
            </a>

            {/* ── Card 2: Bhajans ────────────────────────── */}
            <a
              href="#"
              className="sr-card sr-fade"
              ref={collectRef(2)}
              aria-label="Listen to sacred Bhajans"
            >
              <div className="sr-card__icon sr-card__icon--bhajan">
                <i className="fa-solid fa-music" />
              </div>
              <h3 className="sr-card__title">Bhajans</h3>
              <p className="sr-card__desc">
                Immerse yourself in the divine hymns and sacred
                shabads composed by the great saint. Audio with
                lyrics, translations, and soulful renditions.
              </p>
              <div className="sr-card__arrow">
                Listen Now <i className="fa-solid fa-arrow-right" />
              </div>
            </a>

            {/* ── Card 3: Wallpapers ──────────────────────── */}
            <a
              href="#"
              className="sr-card sr-fade"
              ref={collectRef(3)}
              aria-label="Download beautiful Wallpapers"
            >
              <div className="sr-card__icon sr-card__icon--wallpaper">
                <i className="fa-solid fa-image" />
              </div>
              <h3 className="sr-card__title">Wallpapers</h3>
              <p className="sr-card__desc">
                Adorn your screen with beautifully crafted spiritual
                wallpapers. Premium artwork inspired by the
                teachings and legacy of Sant Ravidas Ji.
              </p>
              <div className="sr-card__arrow">
                Browse Gallery <i className="fa-solid fa-arrow-right" />
              </div>
            </a>

            {/* ── Card 4: Quotes ──────────────────────────── */}
            <a
              href="#daily-quote"
              className="sr-card sr-fade"
              ref={collectRef(4)}
              aria-label="Read inspiring Quotes"
            >
              <div className="sr-card__icon sr-card__icon--quotes">
                <i className="fa-solid fa-quote-left" />
              </div>
              <h3 className="sr-card__title">Quotes</h3>
              <p className="sr-card__desc">
                Discover the timeless wisdom of Sant Ravidas Ji
                through his most powerful sayings. Words that
                illuminate the path of righteousness and love.
              </p>
              <div className="sr-card__arrow">
                Explore <i className="fa-solid fa-arrow-right" />
              </div>
            </a>
          </div>
        </section>

        {/* ════════════════════════════════════════════════════
            DAILY QUOTE SECTION
            ════════════════════════════════════════════════════ */}
        <section
          className="sr-daily-quote sr-fade"
          id="daily-quote"
          ref={collectRef(5)}
          aria-labelledby="daily-quote-heading"
        >
          <div className="sr-daily-quote__card">
            <div className="sr-daily-quote__label">
              <i className="fa-solid fa-sparkles" />
              Daily Inspiration
            </div>
            <blockquote className="sr-daily-quote__text" id="daily-quote-heading">
              Man is bound by his actions, and by no other
              bond. O Ravidas, the whole world is entangled
              in the web of maya; only the Name of the Lord
              can set it free.
            </blockquote>
            <p className="sr-daily-quote__source">
              &mdash; Sant Ravidas Ji &middot; Guru Granth Sahib
            </p>
            <div className="sr-daily-quote__divider" aria-hidden="true" />
          </div>
        </section>
      </main>

      {/* ══════════════════════════════════════════════════════
          FOOTER
          ══════════════════════════════════════════════════════ */}
      <footer className="sr-footer">
        <div className="sr-footer__inner">
          {/* Brand */}
          <div className="sr-footer__brand">
            <div className="sr-footer__brand-icon">
              <i className="fa-solid fa-om" />
            </div>
            <div className="sr-footer__brand-text">
              Sant <span>Ravidas</span> Ji
            </div>
          </div>

          {/* Copyright */}
          <p className="sr-footer__copy">
            &copy; {new Date().getFullYear()} Sant Ravidas Ji. Built with devotion.
          </p>

          {/* Social links */}
          <div className="sr-footer__socials">
            <a
              href="#"
              className="sr-footer__social-link"
              aria-label="YouTube"
            >
              <i className="fa-brands fa-youtube" />
            </a>
            <a
              href="#"
              className="sr-footer__social-link"
              aria-label="Instagram"
            >
              <i className="fa-brands fa-instagram" />
            </a>
            <a
              href="#"
              className="sr-footer__social-link"
              aria-label="Facebook"
            >
              <i className="fa-brands fa-facebook-f" />
            </a>
            <a
              href="#"
              className="sr-footer__social-link"
              aria-label="Twitter / X"
            >
              <i className="fa-brands fa-x-twitter" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}