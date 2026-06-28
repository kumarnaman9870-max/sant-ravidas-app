"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import Shell from "@/components/Shell";

/* ================================================================
   SANT RAVIDAS JI — STATUS PAGE
   ================================================================ */

const STATUSES = [
  { id: 1, src: "/videos/status/status1.mp4", creator: "Sant Ravidas Ji Devotional" },
  { id: 2, src: "/videos/status/status2.mp4", creator: "Guru Ravidas Satsang" },
  { id: 3, src: "/videos/status/status3.mp4", creator: "Bhakti Sangeet Studio" },
];

export default function StatusPage() {
  const [playing, setPlaying] = useState<number | null>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const els = cardRefs.current.filter(Boolean);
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
  }, []);

  const collectRef = useCallback((i: number) => (el: HTMLElement | null) => { cardRefs.current[i] = el; }, []);

  const handleShare = async (s: typeof STATUSES[0]) => {
    if (navigator.share) {
      await navigator.share({ title: s.creator, url: s.src });
    }
  };

  return (
    <Shell activePage="Status">
      {/* ── Page header (reuses bhajans-hero pattern) ──────── */}
      <section className="sr-bhajans-hero" aria-labelledby="status-heading" style={{ paddingBottom: "2rem" }}>
        <div className="sr-bhajans-hero__badge"><i className="fa-solid fa-film" /> Devotional Videos</div>
        <h1 id="status-heading" className="sr-bhajans-hero__heading">Status <em>Videos</em></h1>
        <p className="sr-bhajans-hero__sub">Short devotional clips to share with loved ones.</p>
      </section>

      {/* ── Vertical video cards ───────────────────────────── */}
      <section className="sr-status-section">
        <div className="sr-status-grid">
          {STATUSES.map((s, i) => (
            <div key={s.id} className="sr-status-card sr-wp-card" ref={collectRef(i)}>
              <div className="sr-status-card__video">
                <video
                  src={s.src}
                  className="sr-status-card__video-el"
                  playsInline
                  loop
                  muted
                  onClick={() => setPlaying(playing === s.id ? null : s.id)}
                  onPlay={() => setPlaying(s.id)}
                  onPause={() => setPlaying(null)}
                />
                {playing !== s.id && (
                  <button
                    className="sr-status-card__play"
                    onClick={() => {
                      const vid = document.getElementById(`status-vid-${s.id}`) as HTMLVideoElement | null;
                      if (vid) { vid.muted = true; vid.play(); }
                    }}
                    aria-label={`Play ${s.creator}`}
                  >
                    <i className="fa-solid fa-play" />
                  </button>
                )}
              </div>
              <div className="sr-status-card__body">
                <div className="sr-status-card__creator">
                  <i className="fa-solid fa-user-circle" />
                  {s.creator}
                </div>
                <div className="sr-status-card__actions">
                  <button className="sr-wp-card__btn sr-wp-card__btn--share" onClick={() => handleShare(s)} aria-label={`Share ${s.creator}`}><i className="fa-solid fa-share-nodes" /> Share</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </Shell>
  );
}