"use client";

import { useEffect, useRef, useState, useCallback, useMemo } from "react";

/* ================================================================
   SANT RAVIDAS JI — BHAJANS PAGE
   Sacred hymns & shabads with search, categories, and video cards.
   ================================================================ */

/* ── Data ─────────────────────────────────────────────────── */
type Category = "all" | "guru-granth-sahib" | "devotional" | "philosophical";

interface Bhajan {
  id: number;
  title: string;
  hindi: string;
  category: Category;
  categoryLabel: string;
  duration: string;
  views: string;
  description: string;
  lyrics?: string;
  videoBg: number; // 1–4
  featured?: boolean;
}

const BHAJANS: Bhajan[] = [
  {
    id: 1,
    title: "Begampura — The City Without Sorrow",
    hindi: "वह बेगमपुरा सहर को नामु",
    category: "guru-granth-sahib",
    categoryLabel: "Guru Granth Sahib",
    duration: "9:32",
    views: "4.2M views",
    description:
      "A visionary shabad describing Begampura — a city without sorrow, pain, or fear. Sant Ravidas Ji paints an ideal society of equality, peace, and divine abundance where all beings live in harmony.",
    lyrics:
      "वह बेगमपुरा सहर को नामु ॥ खोजत हैं सुख पाएनि ॥ अंग का बाल न तन छुहावै ॥ रहत सब समाज उपजावै ॥",
    videoBg: 1,
    featured: true,
  },
  {
    id: 2,
    title: "Woh Kya Jagah Hai",
    hindi: "वो क्या जगाह है जहाँ जाते अनंद सोई",
    category: "guru-granth-sahib",
    categoryLabel: "Guru Granth Sahib",
    duration: "8:24",
    views: "3.8M views",
    description:
      "A profound composition describing the divine realm where there is no fear, no suffering — only eternal bliss and the luminous presence of the Supreme Lord.",
    videoBg: 2,
  },
  {
    id: 3,
    title: "Man Jithe Jag Jite",
    hindi: "मन जीते जग जीते जीव जीते",
    category: "devotional",
    categoryLabel: "Devotional",
    duration: "7:15",
    views: "5.1M views",
    description:
      "One of the most celebrated verses of Sant Ravidas Ji — conquer your mind and you conquer the world. A powerful meditation on inner mastery and self-realization.",
    videoBg: 3,
  },
  {
    id: 4,
    title: "Prabhu Ji Tum Chandan Hum Pani",
    hindi: "प्रभु जी तुम चंदन हम पानी",
    category: "devotional",
    categoryLabel: "Devotional",
    duration: "10:08",
    views: "2.7M views",
    description:
      "A deeply intimate shabad expressing divine union — the Lord is like sandalwood, and the devotee is like water. When they merge, fragrance permeates everything.",
    videoBg: 4,
  },
  {
    id: 5,
    title: "Dhan Dhan Ram Dhan Dhan",
    hindi: "धन्य धन्य राम धन्य धन्य जी",
    category: "guru-granth-sahib",
    categoryLabel: "Guru Granth Sahib",
    duration: "6:45",
    views: "1.9M views",
    description:
      "An ecstatic hymn of gratitude and praise, glorifying the Divine Name of Ram. Sant Ravidas Ji celebrates the transformative power of chanting the Lord's name.",
    videoBg: 1,
  },
  {
    id: 6,
    title: "Ab Main Jaan Ki Pritam Pyara",
    hindi: "अब मैं जान की प्रीतम प्यारा",
    category: "devotional",
    categoryLabel: "Devotional",
    duration: "8:50",
    views: "1.5M views",
    description:
      "A soulful declaration of love and surrender to the Divine Beloved. Now I know, O Lord, that You alone are dear to my soul — the ultimate expression of bhakti.",
    videoBg: 2,
  },
  {
    id: 7,
    title: "Jaisi Karo Vaisi Pau",
    hindi: "जैसी करों वैसी पाऊं",
    category: "philosophical",
    categoryLabel: "Philosophical",
    duration: "7:38",
    views: "2.1M views",
    description:
      "A profound karmic teaching — as you sow, so shall you reap. Sant Ravidas Ji explains the universal law of cause and effect through simple yet powerful verse.",
    videoBg: 3,
  },
  {
    id: 8,
    title: "Koi Kaho Ravidas Ham Naahi",
    hindi: "कोई कहो रविदास हम नाहीं",
    category: "guru-granth-sahib",
    categoryLabel: "Guru Granth Sahib",
    duration: "9:12",
    views: "3.3M views",
    description:
      "A bold assertion of equality before God — let no one say Ravidas is unworthy. This revolutionary shabad challenges caste-based discrimination and asserts the supremacy of devotion.",
    lyrics:
      "कोई कहो रविदास हम नाहीं ॥ हम हैं तेरे दासन के दास ॥ जो तू दयाल सुखखानी ॥ तिस रविदास प्रभ अति प्रसन्न ॥",
    videoBg: 4,
  },
  {
    id: 9,
    title: "Prem Pyala — The Cup of Love",
    hindi: "प्रेम प्याला पिया सब मैं छोड़ दिया",
    category: "philosophical",
    categoryLabel: "Philosophical",
    duration: "11:05",
    views: "1.8M views",
    description:
      "A beautiful metaphor of the divine cup of love. Sant Ravidas Ji describes how drinking from the cup of divine love transforms the seeker, dissolving ego and attachment.",
    videoBg: 1,
  },
  {
    id: 10,
    title: "Chetana Na Aai",
    hindi: "चेतना न आई दिन रात",
    category: "philosophical",
    categoryLabel: "Philosophical",
    duration: "8:30",
    views: "1.4M views",
    description:
      "A poignant reminder of the fleeting nature of life without spiritual awakening. Days and nights pass in vain without the wisdom that frees the soul from the cycle of existence.",
    videoBg: 2,
  },
  {
    id: 11,
    title: "Guru Mera Sant Satguru",
    hindi: "गुरु मेरा संत सतगुरु पूरा",
    category: "devotional",
    categoryLabel: "Devotional",
    duration: "7:55",
    views: "2.4M views",
    description:
      "A hymn of reverence for the true spiritual teacher. Sant Ravidas Ji expresses deep gratitude to his Guru, acknowledging that the grace of a true Satguru leads to liberation.",
    videoBg: 3,
  },
  {
    id: 12,
    title: "Ram Ji Ki Nikki Nikki Aavan",
    hindi: "राम जी की निक्की निक्की आवन",
    category: "devotional",
    categoryLabel: "Devotional",
    duration: "6:20",
    views: "1.1M views",
    description:
      "A tender bhajan celebrating the humble, beautiful arrival of the Divine Lord. The repetition of 'nikki nikki' conveys the sweetness and intimacy of the Lord's presence in the devotee's heart.",
    videoBg: 4,
  },
];

const CATEGORIES: { key: Category; label: string }[] = [
  { key: "all", label: "All Bhajans" },
  { key: "guru-granth-sahib", label: "Guru Granth Sahib" },
  { key: "devotional", label: "Devotional" },
  { key: "philosophical", label: "Philosophical" },
];

/* ── Component ────────────────────────────────────────────── */
export default function BhajansPage() {
  /* ── State ──────────────────────────────────────────────── */
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [activeCat, setActiveCat] = useState<Category>("all");

  /* ── Refs for Intersection Observer ─────────────────────── */
  const fadeRefs = useRef<(HTMLElement | null)[]>([]);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);

  /* ── Lock body scroll when mobile menu is open ──────────── */
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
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
    const cards = cardRefs.current.filter(Boolean);
    const all = [...els, ...cards];
    if (!all.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("sr-fade--visible");
            entry.target.classList.add("sr-bhajan-card--visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -30px 0px" }
    );

    all.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [search, activeCat]);

  /* ── Ref callback collectors ─────────────────────────────── */
  const collectRef = useCallback(
    (index: number) => (el: HTMLElement | null) => {
      fadeRefs.current[index] = el;
    },
    []
  );

  const collectCardRef = useCallback(
    (index: number) => (el: HTMLElement | null) => {
      cardRefs.current[index] = el;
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

  /* ── Toggle / close mobile menu ──────────────────────────── */
  const toggleMenu = () => setMenuOpen((prev) => !prev);
  const closeMenu = () => setMenuOpen(false);

  /* ── Filter bhajans ─────────────────────────────────────── */
  const filteredBhajans = useMemo(() => {
    const query = search.toLowerCase().trim();
    return BHAJANS.filter((b) => {
      if (b.featured && activeCat === "all" && !query) return false; // hide featured from grid when showing it above
      const matchesCat = activeCat === "all" || b.category === activeCat;
      const matchesSearch =
        !query ||
        b.title.toLowerCase().includes(query) ||
        b.hindi.includes(query) ||
        b.description.toLowerCase().includes(query) ||
        b.categoryLabel.toLowerCase().includes(query);
      return matchesCat && matchesSearch;
    });
  }, [search, activeCat]);

  const featuredBhajan = useMemo(() => {
    const query = search.toLowerCase().trim();
    if (query || activeCat !== "all") return null;
    return BHAJANS.find((b) => b.featured) ?? null;
  }, [search, activeCat]);

  const totalResults = filteredBhajans.length + (featuredBhajan ? 1 : 0);

  /* ── Reset card refs when filter changes ────────────────── */
  useEffect(() => {
    cardRefs.current = [];
  }, [search, activeCat]);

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
      <nav
        className={`sr-navbar ${scrolled ? "sr-navbar--scrolled" : ""}`}
      >
        <div className="sr-navbar__inner">
          <a href="#" className="sr-logo" aria-label="Sant Ravidas Ji Home">
            <div className="sr-logo__icon">
              <i className="fa-solid fa-om" />
            </div>
            <div className="sr-logo__text">
              Sant <span>Ravidas</span> Ji
            </div>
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
        <a href="#" onClick={(e) => { e.stopPropagation(); closeMenu(); }}>Biography</a>
        <a href="#" onClick={(e) => { e.stopPropagation(); closeMenu(); }} className="active">Bhajans</a>
        <a href="#" onClick={(e) => { e.stopPropagation(); closeMenu(); }}>Quotes</a>
        <a href="#" onClick={(e) => { e.stopPropagation(); closeMenu(); }}>Wallpapers</a>
      </div>

      <main>
        {/* ════════════════════════════════════════════════════
            HERO SECTION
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
            eternal verses of devotion, wisdom, and love that resonate across centuries.
          </p>
        </section>

        {/* ════════════════════════════════════════════════════
            TOOLBAR — Search + Categories
            ════════════════════════════════════════════════════ */}
        <div className="sr-bhajans-toolbar">
          {/* Search */}
          <div className="sr-bhajans-search">
            <i className="fa-solid fa-magnifying-glass sr-bhajans-search__icon" />
            <input
              type="text"
              className="sr-bhajans-search__input"
              placeholder="Search bhajans, lyrics, or keywords..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              aria-label="Search bhajans"
            />
            {search && (
              <button
                className={`sr-bhajans-search__clear ${search ? "sr-bhajans-search__clear--visible" : ""}`}
                onClick={() => setSearch("")}
                aria-label="Clear search"
              >
                <i className="fa-solid fa-xmark" />
              </button>
            )}
          </div>

          {/* Categories */}
          <div className="sr-bhajans-cats" role="tablist" aria-label="Filter by category">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.key}
                className={`sr-bhajans-cats__pill ${activeCat === cat.key ? "sr-bhajans-cats__pill--active" : ""}`}
                onClick={() => setActiveCat(cat.key)}
                role="tab"
                aria-selected={activeCat === cat.key}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* ── Results count ──────────────────────────────── */}
        <div className="sr-bhajans-info">
          <p className="sr-bhajans-info__count">
            Showing <span>{totalResults}</span> of {BHAJANS.length} bhajans
          </p>
        </div>

        {/* ════════════════════════════════════════════════════
            FEATURED BHAJAN
            ════════════════════════════════════════════════════ */}
        {featuredBhajan && (
          <div className="sr-bhajans-featured sr-fade" ref={collectRef(0)}>
            <div className="sr-bhajan-featured">
              {/* Video area */}
              <div className="sr-bhajan-featured__video">
                <div className={`sr-bhajan-featured__video-bg sr-vid-bg sr-vid-bg--${featuredBhajan.videoBg}`} />
                <div className="sr-bhajan-featured__video-gradient" />
                <div className="sr-bhajan-featured__video-label">
                  <i className="fa-solid fa-star" />
                  Featured
                </div>
                <div className="sr-bhajan-featured__play" role="button" aria-label="Play bhajan">
                  <i className="fa-solid fa-play" />
                </div>
                <div className="sr-bhajan-featured__video-bottom">
                  <div className="sr-bhajan-featured__video-title">
                    {featuredBhajan.title}
                  </div>
                  <div className="sr-bhajan-featured__video-hindi">
                    {featuredBhajan.hindi}
                  </div>
                </div>
              </div>

              {/* Body */}
              <div className="sr-bhajan-featured__body">
                <div className="sr-bhajan-featured__badge">
                  <i className="fa-solid fa-book-open" style={{ marginRight: 4 }} />
                  {featuredBhajan.categoryLabel} &middot; {featuredBhajan.duration}
                </div>
                <p className="sr-bhajan-featured__desc">
                  {featuredBhajan.description}
                </p>
                {featuredBhajan.lyrics && (
                  <div className="sr-bhajan-featured__lyrics">
                    <p>{featuredBhajan.lyrics}</p>
                  </div>
                )}
                <div className="sr-bhajan-featured__actions">
                  <button className="sr-bhajan-featured__btn sr-bhajan-featured__btn--primary">
                    <i className="fa-solid fa-play" />
                    Listen Now
                  </button>
                  <button className="sr-bhajan-featured__btn sr-bhajan-featured__btn--ghost">
                    <i className="fa-brands fa-youtube" />
                    Watch on YouTube
                  </button>
                  <button className="sr-bhajan-featured__btn sr-bhajan-featured__btn--ghost">
                    <i className="fa-solid fa-share-nodes" />
                    Share
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ════════════════════════════════════════════════════
            BHAJANS GRID
            ════════════════════════════════════════════════════ */}
        {filteredBhajans.length > 0 ? (
          <div className="sr-bhajans-grid">
            {filteredBhajans.map((bhajan, index) => (
              <div
                key={bhajan.id}
                className="sr-bhajan-card"
                ref={collectCardRef(index)}
              >
                {/* Video placeholder */}
                <div className="sr-bhajan-card__video">
                  <div
                    className={`sr-bhajan-card__video-bg sr-vid-bg sr-vid-bg--${bhajan.videoBg}`}
                  />
                  <div className="sr-bhajan-card__video-overlay" />
                  <div className="sr-bhajan-card__play" role="button" aria-label={`Play ${bhajan.title}`}>
                    <i className="fa-solid fa-play" />
                  </div>
                  <div className="sr-bhajan-card__duration">
                    {bhajan.duration}
                  </div>
                </div>

                {/* Card body */}
                <div className="sr-bhajan-card__body">
                  <div className="sr-bhajan-card__meta">
                    <span className="sr-bhajan-card__cat">
                      {bhajan.categoryLabel}
                    </span>
                    <span className="sr-bhajan-card__views">
                      <i className="fa-solid fa-eye" />
                      {bhajan.views}
                    </span>
                  </div>

                  <h3 className="sr-bhajan-card__title">{bhajan.title}</h3>
                  <p className="sr-bhajan-card__hindi">{bhajan.hindi}</p>
                  <p className="sr-bhajan-card__desc">{bhajan.description}</p>

                  <div className="sr-bhajan-card__footer">
                    <span className="sr-bhajan-card__listen">
                      Listen Now
                      <i className="fa-solid fa-arrow-right" />
                    </span>
                    <button
                      className="sr-bhajan-card__share"
                      aria-label={`Share ${bhajan.title}`}
                    >
                      <i className="fa-solid fa-share-nodes" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* ── Empty state ──────────────────────────────────── */
          <div className="sr-bhajans-empty">
            <div className="sr-bhajans-empty__icon">
              <i className="fa-solid fa-magnifying-glass" />
            </div>
            <h3 className="sr-bhajans-empty__title">No bhajans found</h3>
            <p className="sr-bhajans-empty__text">
              Try adjusting your search or select a different category
              to discover the sacred hymns of Sant Ravidas Ji.
            </p>
          </div>
        )}
      </main>

      {/* ══════════════════════════════════════════════════════
          FOOTER
          ══════════════════════════════════════════════════════ */}
      <footer className="sr-footer">
        <div className="sr-footer__inner">
          <div className="sr-footer__brand">
            <div className="sr-footer__brand-icon">
              <i className="fa-solid fa-om" />
            </div>
            <div className="sr-footer__brand-text">
              Sant <span>Ravidas</span> Ji
            </div>
          </div>

          <p className="sr-footer__copy">
            &copy; {new Date().getFullYear()} Sant Ravidas Ji. Built with devotion.
          </p>

          <div className="sr-footer__socials">
            <a href="#" className="sr-footer__social-link" aria-label="YouTube">
              <i className="fa-brands fa-youtube" />
            </a>
            <a href="#" className="sr-footer__social-link" aria-label="Instagram">
              <i className="fa-brands fa-instagram" />
            </a>
            <a href="#" className="sr-footer__social-link" aria-label="Facebook">
              <i className="fa-brands fa-facebook-f" />
            </a>
            <a href="#" className="sr-footer__social-link" aria-label="Twitter / X">
              <i className="fa-brands fa-x-twitter" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}