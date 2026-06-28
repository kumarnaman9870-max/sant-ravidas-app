"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import Shell from "@/components/Shell";

/* ================================================================
   SANT RAVIDAS JI — WALLPAPERS PAGE
   ================================================================ */

const WALLPAPERS = Array.from({ length: 20 }, (_, i) => ({
  id: i + 1,
  src: `/SRJ/wallpaper${i + 1}.jpg`,
  name: `Wallpaper ${i + 1}`,
}));

export default function WallpapersPage() {
  const [wpSearch, setWpSearch] = useState("");
  const [preview, setPreview] = useState<typeof WALLPAPERS[0] | null>(null);
  const wpCardRefs = useRef<(HTMLElement | null)[]>([]);

  /* ── Fade-in observer ───────────────────────────────────── */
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
  }, [wpSearch]);

  const collectWpRef = useCallback((i: number) => (el: HTMLElement | null) => { wpCardRefs.current[i] = el; }, []);

  /* ── Filter ─────────────────────────────────────────────── */
  const q = wpSearch.toLowerCase().trim();
  const wpShown = WALLPAPERS.filter((w) => {
    if (!q) return true;
    return w.name.toLowerCase().includes(q);
  });

  /* ── Download ───────────────────────────────────────────── */
  const handleDownload = (wp: Wallpaper) => {
    const a = document.createElement("a");
    a.href = wp.src;
    a.download = wp.src.split("/").pop() || "wallpaper.jpg";
    a.click();
  };

  /* ── Share ──────────────────────────────────────────────── */
  const handleShare = async (wp: Wallpaper) => {
    if (navigator.share) {
      await navigator.share({ title: wp.name, url: wp.src });
    }
  };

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

        {wpShown.length > 0 ? (
          <div className="sr-wp-grid">
            {wpShown.map((w, i) => (
              <div key={w.id} className="sr-wp-card" ref={collectWpRef(i)}>
                <div className="sr-wp-card__img" onClick={() => setPreview(w)} role="button" tabIndex={0} aria-label={`Preview ${w.name}`} onKeyDown={(e) => { if (e.key === "Enter") setPreview(w); }}>
                    <img src={w.src} alt={w.name} className="sr-wp-card__img-el" loading="lazy" />
                  <div className="sr-wp-card__img-overlay" />
                </div>
                <div className="sr-wp-card__body">
                  <h3 className="sr-wp-card__name">{w.name}</h3>
                  <div className="sr-wp-card__actions">
                    <button className="sr-wp-card__btn sr-wp-card__btn--dl" onClick={() => handleDownload(w)} aria-label={`Download ${w.name}`}><i className="fa-solid fa-download" /> Download</button>
                    <button className="sr-wp-card__btn sr-wp-card__btn--share" onClick={() => handleShare(w)} aria-label={`Share ${w.name}`}><i className="fa-solid fa-share-nodes" /> Share</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="sr-bhajans-empty">
            <div className="sr-bhajans-empty__icon"><i className="fa-solid fa-image" /></div>
            <h3 className="sr-bhajans-empty__title">No wallpapers found</h3>
            <p className="sr-bhajans-empty__text">Try a different search.</p>
          </div>
        )}
      </section>

      {/* ── Full-screen preview overlay ─────────────────────── */}
      {preview && (
        <div className="sr-wp-preview" onClick={() => setPreview(null)} role="dialog" aria-modal="true" aria-label="Wallpaper preview">
          <div className="sr-wp-preview__inner" onClick={(e) => e.stopPropagation()}>
            <button className="sr-wp-preview__close" onClick={() => setPreview(null)} aria-label="Close preview"><i className="fa-solid fa-xmark" /></button>
            <img src={preview.src} alt={preview.name} className="sr-wp-preview__img" />
            <div className="sr-wp-preview__footer">
              <span className="sr-wp-preview__name">{preview.name}</span>
              <div className="sr-wp-preview__actions">
                <button className="sr-wp-card__btn sr-wp-card__btn--dl" onClick={() => handleDownload(preview)}><i className="fa-solid fa-download" /> Download</button>
                <button className="sr-wp-card__btn sr-wp-card__btn--share" onClick={() => handleShare(preview)}><i className="fa-solid fa-share-nodes" /> Share</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </Shell>
  );
}