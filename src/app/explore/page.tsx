"use client";

import { useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import Shell from "@/components/Shell";

/* ================================================================
   SANT RAVIDAS JI — EXPLORE PAGE
   ================================================================ */

const CARDS = [
  { href: "/biography", icon: "fa-solid fa-book-open", iconCls: "sr-card__icon--bio", title: "Biography", desc: "The sacred life journey of the great Bhakti saint." },
  { href: "/bhajans", icon: "fa-solid fa-music", iconCls: "sr-card__icon--bhajan", title: "Bhajans", desc: "Divine hymns and sacred shabads of devotion." },
  { href: "/wallpapers", icon: "fa-solid fa-image", iconCls: "sr-card__icon--wallpaper", title: "Wallpapers", desc: "Premium spiritual art for your screen." },
  { href: "/quotes", icon: "fa-solid fa-quote-left", iconCls: "sr-card__icon--quotes", title: "Quotes", desc: "Timeless wisdom from Guru Granth Sahib." },
  { href: "/events", icon: "fa-solid fa-calendar-days", iconCls: "sr-card__icon--events", title: "Events", desc: "Celebrations honouring the saint's legacy." },
  { href: "/status", icon: "fa-solid fa-film", iconCls: "sr-card__icon--bio", title: "Status", desc: "Devotional video clips to share." },
] as const;

export default function ExplorePage() {
  const fadeRefs = useRef<(HTMLElement | null)[]>([]);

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

  const ref = useCallback(
    (i: number) => (el: HTMLElement | null) => { fadeRefs.current[i] = el; },
    []
  );

  return (
    <Shell activePage="Explore">
      {/* ════════════════════════════════════════════════════
          PAGE HEADER
          ════════════════════════════════════════════════════ */}
      <section className="sr-explore-header" aria-labelledby="explore-heading">
        <div className="sr-hero__ornament">
          <span className="sr-hero__ornament-line" />
          <i className="fa-solid fa-compass sr-hero__ornament-icon" />
          <span className="sr-hero__ornament-line" />
        </div>
        <h1 id="explore-heading" className="sr-explore-header__title">
          Explore
        </h1>
        <p className="sr-explore-header__subtitle">
          Discover the profound legacy of Sant Ravidas Ji through
          sacred hymns, timeless wisdom, and divine celebrations.
        </p>
      </section>

      {/* ════════════════════════════════════════════════════
          5 PREMIUM CARDS
          ════════════════════════════════════════════════════ */}
      <section className="sr-explore-cards" aria-label="Categories">
        <div className="sr-explore-cards__grid">
          {CARDS.map((card, i) => (
            <Link
              key={card.href}
              href={card.href}
              className="sr-card sr-fade"
              ref={ref(i)}
              aria-label={card.title}
            >
              <div className={`sr-card__icon ${card.iconCls}`}>
                <i className={card.icon} />
              </div>
              <h2 className="sr-card__title">{card.title}</h2>
              <p className="sr-card__desc">{card.desc}</p>
              <span className="sr-card__arrow">
                <i className="fa-solid fa-arrow-right" />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </Shell>
  );
}