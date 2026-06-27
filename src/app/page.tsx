"use client";

import { useEffect, useRef, useState, useCallback } from "react";

/* ================================================================
   SANT RAVIDAS JI — BHAJANS PAGE (UI ONLY)
   ================================================================ */

/* ── Static dummy data ─────────────────────────────────────── */
const BHAJANS = [
  {
    id: 1,
    title: "Begampura",
    hindi: "वह बेगमपुरा सहर को नामु",
    category: "Guru Granth Sahib",
    duration: "9:32",
    views: "4.2M views",
    desc: "A visionary shabad describing Begampura — a city without sorrow, pain, or fear where all beings live in harmony.",
    bg: 1,
  },
  {
    id: 2,
    title: "Man Jithe Jag Jite",
    hindi: "मन जीते जग जीते जीव जीते",
    category: "Devotional",
    duration: "7:15",
    views: "5.1M views",
    desc: "Conquer your mind and you conquer the world. A powerful meditation on inner mastery and self-realization.",
    bg: 2,
  },
  {
    id: 3,
    title: "Prabhu Ji Tum Chandan",
    hindi: "प्रभु जी तुम चंदन हम पानी",
    category: "Devotional",
    duration: "10:08",
    views: "2.7M views",
    desc: "The Lord is like sandalwood, the devotee like water — when they merge, fragrance permeates everything.",
    bg: 3,
  },
  {
    id: 4,
    title: "Woh Kya Jagah Hai",
    hindi: "वो क्या जगाह है जहाँ जाते अनंद सोई",
    category: "Guru Granth Sahib",
    duration: "8:24",
    views: "3.8M views",
    desc: "A profound composition describing the divine realm where there is no fear, no suffering — only eternal bliss.",
    bg: 4,
  },
  {
    id: 5,
    title: "Koi Kaho Ravidas Ham Naahi",
    hindi: "कोई कहो रविदास हम नाहीं",
    category: "Guru Granth Sahib",
    duration: "9:12",
    views: "3.3M views",
    desc: "Let no one say Ravidas is unworthy — a revolutionary shabad asserting equality before God and the supremacy of devotion.",
    bg: 1,
  },
  {
    id: 6,
    title: "Prem Pyala",
    hindi: "प्रेम प्याला पिया सब मैं छोड़ दिया",
    category: "Philosophical",
    duration: "11:05",
    views: "1.8M views",
    desc: "The divine cup of love — drinking from it dissolves ego and attachment, transforming the seeker completely.",
    bg: 2,
  },
];

const CATEGORIES = ["All", "Guru Granth Sahib", "Devotional", "Philosophical"];

/* ── Wallpaper dummy data ──────────────────────────────────── */
const WALLPAPERS = [
  { id: 1, name: "Divine Radiance", category: "Spiritual Art", res: "4K", bg: 1, icon: "fa-solid fa-sun" },
  { id: 2, name: "Golden Temple Glow", category: "Temple", res: "2K", bg: 2, icon: "fa-solid fa-place-of-worship" },
  { id: 3, name: "Om in Gold Leaf", category: "Calligraphy", res: "4K", bg: 3, icon: "fa-solid fa-om" },
  { id: 4, name: "Crimson Devotion", category: "Spiritual Art", res: "1080p", bg: 4, icon: "fa-solid fa-heart" },
  { id: 5, name: "Saffron Dawn", category: "Abstract", res: "4K", bg: 5, icon: "fa-solid fa-palette" },
  { id: 6, name: "Sacred Ganges", category: "Temple", res: "2K", bg: 6, icon: "fa-solid fa-water" },
  { id: 7, name: "Eternal Flame", category: "Spiritual Art", res: "4K", bg: 7, icon: "fa-solid fa-fire" },
  { id: 8, name: "Maroon Reverie", category: "Abstract", res: "1080p", bg: 8, icon: "fa-solid fa-moon" },
];

const WP_CATS = ["All", "Spiritual Art", "Temple", "Calligraphy", "Abstract"];

/* ── Component ─────────────────────────────────────────────── */
export default function BhajansPage() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [activeCat, setActiveCat] = useState("All");

  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const wpCardRefs = useRef<(HTMLElement | null)[]>([]);
  const [wpSearch, setWpSearch] = useState("");
  const [wpCat, setWpCat] = useState("All");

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

  /* ── Scroll-triggered card fade-in ───────────────────────── */
  useEffect(() => {
    const els = cardRefs.current.filter(Boolean);
    if (!els.length) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("sr-bhajan-card--visible");
            obs.unobserve(e.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -20px 0px" }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [search, activeCat]);

  const collectCardRef = useCallback(
    (i: number) => (el: HTMLElement | null) => { cardRefs.current[i] = el; },
    []
  );
  const collectWpRef = useCallback(
    (i: number) => (el: HTMLElement | null) => { wpCardRefs.current[i] = el; },
    []
  );

  /* ── Wallpaper card observer ────────────────────────────── */
  useEffect(() => {
    const els = wpCardRefs.current.filter(Boolean);
    if (!els.length) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("sr-wp-card--visible");
            obs.unobserve(e.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -20px 0px" }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [wpSearch, wpCat]);

  const wpShown = WALLPAPERS.filter((w) => {
    if (wpCat !== "All" && w.category !== wpCat) return false;
    const q = wpSearch.toLowerCase().trim();
    if (!q) return true;
    return w.name.toLowerCase().includes(q) || w.category.toLowerCase().includes(q);
  });

  /* ── Simple static filter ────────────────────────────────── */
  const q = search.toLowerCase().trim();
  const shown = BHAJANS.filter((b) => {
    if (activeCat !== "All" && b.category !== activeCat) return false;
    if (!q) return true;
    return (
      b.title.toLowerCase().includes(q) ||
      b.hindi.includes(q) ||
      b.desc.toLowerCase().includes(q)
    );
  });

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
          <a href="#" className="sr-logo" aria-label="Sant Ravidas Ji Home">
            <div className="sr-logo__icon"><i className="fa-solid fa-om" /></div>
            <div className="sr-logo__text">Sant <span>Ravidas</span> Ji</div>
          </a>

          <ul className="sr-nav-links">
            <li><a href="#">Home</a></li>
            <li><a href="#">Biography</a></li>
            <li><a href="#" className="active">Bhajans</a></li>
            <li><a href="#">Quotes</a></li>
            <li><a href="#">Wallpapers</a></li>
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
        onClick={() => setMenuOpen(false)}
      >
        {["Home", "Biography", "Bhajans", "Quotes", "Wallpapers"].map((l) => (
          <a
            key={l}
            href="#"
            onClick={(e) => { e.stopPropagation(); setMenuOpen(false); }}
            className={l === "Bhajans" ? "active" : ""}
          >
            {l}
          </a>
        ))}
      </div>

      <main>
        {/* ════════════════════════════════════════════════════
            HERO
            ════════════════════════════════════════════════════ */}
        <section className="sr-bhajans-hero" aria-labelledby="bhajans-heading">
          <div className="sr-bhajans-hero__badge">
            <i className="fa-solid fa-music" />
            Sacred Hymns
          </div>
          <h1 id="bhajans-heading" className="sr-bhajans-hero__heading">
            Divine <em>Bhajans</em> & Shabads
          </h1>
          <p className="sr-bhajans-hero__sub">
            Immerse yourself in the sacred hymns composed by Sant Ravidas Ji —
            eternal verses of devotion, wisdom, and love.
          </p>
        </section>

        {/* ════════════════════════════════════════════════════
            SEARCH + CATEGORIES
            ════════════════════════════════════════════════════ */}
        <div className="sr-bhajans-toolbar">
          <div className="sr-bhajans-search">
            <i className="fa-solid fa-magnifying-glass sr-bhajans-search__icon" />
            <input
              type="text"
              className="sr-bhajans-search__input"
              placeholder="Search bhajans..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              aria-label="Search bhajans"
            />
            {search && (
              <button
                className="sr-bhajans-search__clear sr-bhajans-search__clear--visible"
                onClick={() => setSearch("")}
                aria-label="Clear search"
              >
                <i className="fa-solid fa-xmark" />
              </button>
            )}
          </div>

          <div className="sr-bhajans-cats" role="tablist" aria-label="Filter by category">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                className={`sr-bhajans-cats__pill ${activeCat === cat ? "sr-bhajans-cats__pill--active" : ""}`}
                onClick={() => setActiveCat(cat)}
                role="tab"
                aria-selected={activeCat === cat}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* ════════════════════════════════════════════════════
            BHAJAN CARDS GRID
            ════════════════════════════════════════════════════ */}
        {shown.length > 0 ? (
          <div className="sr-bhajans-grid">
            {shown.map((b, i) => (
              <div key={b.id} className="sr-bhajan-card" ref={collectCardRef(i)}>
                {/* Thumbnail placeholder */}
                <div className="sr-bhajan-card__video">
                  <div className={`sr-bhajan-card__video-bg sr-vid-bg sr-vid-bg--${b.bg}`} />
                  <div className="sr-bhajan-card__video-overlay" />
                  <div className="sr-bhajan-card__play" role="button" aria-label={`Play ${b.title}`}>
                    <i className="fa-solid fa-play" />
                  </div>
                  <div className="sr-bhajan-card__duration">{b.duration}</div>
                </div>

                {/* Info */}
                <div className="sr-bhajan-card__body">
                  <div className="sr-bhajan-card__meta">
                    <span className="sr-bhajan-card__cat">{b.category}</span>
                    <span className="sr-bhajan-card__views">
                      <i className="fa-solid fa-eye" /> {b.views}
                    </span>
                  </div>
                  <h3 className="sr-bhajan-card__title">{b.title}</h3>
                  <p className="sr-bhajan-card__hindi">{b.hindi}</p>
                  <p className="sr-bhajan-card__desc">{b.desc}</p>
                  <div className="sr-bhajan-card__footer">
                    <span className="sr-bhajan-card__listen">
                      Listen Now <i className="fa-solid fa-arrow-right" />
                    </span>
                    <button className="sr-bhajan-card__share" aria-label={`Share ${b.title}`}>
                      <i className="fa-solid fa-share-nodes" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="sr-bhajans-empty">
            <div className="sr-bhajans-empty__icon">
              <i className="fa-solid fa-magnifying-glass" />
            </div>
            <h3 className="sr-bhajans-empty__title">No bhajans found</h3>
            <p className="sr-bhajans-empty__text">
              Try adjusting your search or select a different category.
            </p>
          </div>
        )}
        {/* ── Divider ────────────────────────────────── */}
        <div className="sr-wp-divider" aria-hidden="true">
          <div className="sr-wp-divider__line" />
        </div>

        {/* ════════════════════════════════════════════════════
            WALLPAPERS SECTION
            ════════════════════════════════════════════════════ */}
        <section className="sr-wp-section" aria-labelledby="wp-heading">
          {/* Heading + Search */}
          <div className="sr-wp-section__header">
            <div className="sr-wp-section__title-wrap">
              <div className="sr-wp-section__icon">
                <i className="fa-solid fa-image" />
              </div>
              <h2 id="wp-heading" className="sr-wp-section__title">Wallpapers</h2>
            </div>
            <div className="sr-wp-section__search">
              <i className="fa-solid fa-magnifying-glass sr-wp-section__search-icon" />
              <input
                type="text"
                className="sr-wp-section__search-input"
                placeholder="Search wallpapers..."
                value={wpSearch}
                onChange={(e) => setWpSearch(e.target.value)}
                aria-label="Search wallpapers"
              />
              {wpSearch && (
                <button
                  className="sr-wp-section__search-clear sr-wp-section__search-clear--show"
                  onClick={() => setWpSearch("")}
                  aria-label="Clear search"
                >
                  <i className="fa-solid fa-xmark" />
                </button>
              )}
            </div>
          </div>

          {/* Categories */}
          <div className="sr-wp-cats" role="tablist" aria-label="Filter wallpapers">
            {WP_CATS.map((cat) => (
              <button
                key={cat}
                className={`sr-wp-cats__pill ${wpCat === cat ? "sr-wp-cats__pill--active" : ""}`}
                onClick={() => setWpCat(cat)}
                role="tab"
                aria-selected={wpCat === cat}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Gallery Grid */}
          {wpShown.length > 0 ? (
            <div className="sr-wp-grid">
              {wpShown.map((w, i) => (
                <div key={w.id} className="sr-wp-card" ref={collectWpRef(i)}>
                  <div className="sr-wp-card__img">
                    <div className={`sr-wp-card__img-bg sr-wp-bg sr-wp-bg--${w.bg}`} />
                    <div className="sr-wp-card__img-overlay" />
                    <div className="sr-wp-card__img-icon">
                      <i className={w.icon} />
                    </div>
                    <div className="sr-wp-card__res">{w.res}</div>
                  </div>
                  <div className="sr-wp-card__body">
                    <h3 className="sr-wp-card__name">{w.name}</h3>
                    <div className="sr-wp-card__cat">{w.category}</div>
                    <div className="sr-wp-card__actions">
                      <button className="sr-wp-card__btn sr-wp-card__btn--dl" aria-label={`Download ${w.name}`}>
                        <i className="fa-solid fa-download" />
                        Download
                      </button>
                      <button className="sr-wp-card__btn sr-wp-card__btn--share" aria-label={`Share ${w.name}`}>
                        <i className="fa-solid fa-share-nodes" />
                        Share
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="sr-bhajans-empty">
              <div className="sr-bhajans-empty__icon">
                <i className="fa-solid fa-image" />
              </div>
              <h3 className="sr-bhajans-empty__title">No wallpapers found</h3>
              <p className="sr-bhajans-empty__text">
                Try a different search or category.
              </p>
            </div>
          )}
        </section>
      </main>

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