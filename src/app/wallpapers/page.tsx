"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import Shell from "@/components/Shell";

/* ================================================================
   SANT RAVIDAS JI — WALLPAPERS PAGE
   ================================================================ */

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

export default function WallpapersPage() {
  const [wpSearch, setWpSearch] = useState("");
  const [wpCat, setWpCat] = useState("All");
  const wpCardRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const els = wpCardRefs.current.filter(Boolean);
    if (!els.length) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) { e.target.classList.add("sr-wp-card--visible"); obs.unobserve(e.target); }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -20px 0px" }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [wpSearch, wpCat]);

  const collectWpRef = useCallback((i: number) => (el: HTMLElement | null) => { wpCardRefs.current[i] = el; }, []);

  const wpShown = WALLPAPERS.filter((w) => {
    if (wpCat !== "All" && w.category !== wpCat) return false;
    const q = wpSearch.toLowerCase().trim();
    if (!q) return true;
    return w.name.toLowerCase().includes(q) || w.category.toLowerCase().includes(q);
  });

  return (
    <Shell activePage="Wallpapers">
      <section className="sr-wp-section" aria-labelledby="wp-heading">
        <div className="sr-wp-section__header">
          <div className="sr-wp-section__title-wrap">
            <div className="sr-wp-section__icon"><i className="fa-solid fa-image" /></div>
            <h2 id="wp-heading" className="sr-wp-section__title">Wallpapers</h2>
          </div>
          <div className="sr-wp-section__search">
            <i className="fa-solid fa-magnifying-glass sr-wp-section__search-icon" />
            <input type="text" className="sr-wp-section__search-input" placeholder="Search wallpapers..." value={wpSearch} onChange={(e) => setWpSearch(e.target.value)} aria-label="Search wallpapers" />
            {wpSearch && <button className="sr-wp-section__search-clear sr-wp-section__search-clear--show" onClick={() => setWpSearch("")} aria-label="Clear search"><i className="fa-solid fa-xmark" /></button>}
          </div>
        </div>

        <div className="sr-wp-cats" role="tablist" aria-label="Filter wallpapers">
          {WP_CATS.map((cat) => (
            <button key={cat} className={`sr-wp-cats__pill ${wpCat === cat ? "sr-wp-cats__pill--active" : ""}`} onClick={() => setWpCat(cat)} role="tab" aria-selected={wpCat === cat}>{cat}</button>
          ))}
        </div>

        {wpShown.length > 0 ? (
          <div className="sr-wp-grid">
            {wpShown.map((w, i) => (
              <div key={w.id} className="sr-wp-card" ref={collectWpRef(i)}>
                <div className="sr-wp-card__img">
                  <div className={`sr-wp-card__img-bg sr-wp-bg sr-wp-bg--${w.bg}`} />
                  <div className="sr-wp-card__img-overlay" />
                  <div className="sr-wp-card__img-icon"><i className={w.icon} /></div>
                  <div className="sr-wp-card__res">{w.res}</div>
                </div>
                <div className="sr-wp-card__body">
                  <h3 className="sr-wp-card__name">{w.name}</h3>
                  <div className="sr-wp-card__cat">{w.category}</div>
                  <div className="sr-wp-card__actions">
                    <button className="sr-wp-card__btn sr-wp-card__btn--dl" aria-label={`Download ${w.name}`}><i className="fa-solid fa-download" /> Download</button>
                    <button className="sr-wp-card__btn sr-wp-card__btn--share" aria-label={`Share ${w.name}`}><i className="fa-solid fa-share-nodes" /> Share</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="sr-bhajans-empty">
            <div className="sr-bhajans-empty__icon"><i className="fa-solid fa-image" /></div>
            <h3 className="sr-bhajans-empty__title">No wallpapers found</h3>
            <p className="sr-bhajans-empty__text">Try a different search or category.</p>
          </div>
        )}
      </section>
    </Shell>
  );
}