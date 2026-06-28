"use client";

import { useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import Shell from "@/components/Shell";

/* ================================================================
   SANT RAVIDAS JI — HOME PAGE
   ================================================================ */

const EXPLORE_CARDS = [
  { href: "/biography", icon: "fa-solid fa-book-open", iconCls: "sr-card__icon--bio", title: "Biography", desc: "The sacred life journey of the great Bhakti saint." },
  { href: "/bhajans", icon: "fa-solid fa-music", iconCls: "sr-card__icon--bhajan", title: "Bhajans", desc: "Divine hymns and sacred shabads of devotion." },
  { href: "/wallpapers", icon: "fa-solid fa-image", iconCls: "sr-card__icon--wallpaper", title: "Wallpapers", desc: "Premium spiritual art for your screen." },
  { href: "/quotes", icon: "fa-solid fa-quote-left", iconCls: "sr-card__icon--quotes", title: "Quotes", desc: "Timeless wisdom from Guru Granth Sahib." },
  { href: "/events", icon: "fa-solid fa-calendar-days", iconCls: "sr-card__icon--events", title: "Events", desc: "Celebrations honouring the saint's legacy." },
] as const;

export default function HomePage() {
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

  const handleExplore = () => {
    document.getElementById("explore")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <Shell activePage="Home">
      {/* ════════════════════════════════════════════════════
          HERO SECTION — Centered vertical layout
          ════════════════════════════════════════════════════ */}
      <section className="sr-hero sr-hero--centered" aria-labelledby="hero-heading">
        <div className="sr-hero__content">
          {/* Ornament */}
          <div className="sr-hero__ornament">
            <span className="sr-hero__ornament-line" />
            <i className="fa-solid fa-sun sr-hero__ornament-icon" />
            <span className="sr-hero__ornament-line" />
          </div>

          {/* Heading — top */}
          <h1 id="hero-heading" className="sr-hero__heading">
            The Eternal Wisdom of <em>Sant Ravidas Ji</em>
          </h1>

          {/* Large portrait — centered below heading */}
          <div className="sr-hero__image-wrap" aria-hidden="true">
            <div className="sr-hero__image-glow" />
            <img
              src="/hero.png"
              alt="Sant Ravidas Ji"
              className="sr-hero__img"
              width={420}
              height={560}
              fetchPriority="high"
            />
          </div>

          {/* Inspirational quote — below image */}
          <blockquote className="sr-hero__quote">
            If people worship Me with love and devotion, they
            shall reach Me, O Arjuna; even those who are of
            evil birth, women, and lower castes.
            <cite className="sr-hero__quote-attr">
              &mdash; Sant Ravidas Ji
            </cite>
          </blockquote>

          {/* Short introduction */}
          <p className="sr-hero__intro">
            Sant Ravidas Ji was a 15th-century mystic poet and saint whose
            divine hymns are enshrined in the Guru Granth Sahib. This app
            celebrates his timeless teachings of equality, devotion, and love.
          </p>

          {/* Explore button */}
          <button
            className="sr-btn sr-btn--primary sr-hero__explore-btn"
            onClick={handleExplore}
          >
            Explore
            <i className="fa-solid fa-arrow-down" />
          </button>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════
          EXPLORE SECTION — 5 premium preview cards
          ════════════════════════════════════════════════════ */}
      <section className="sr-features" id="explore" aria-labelledby="features-heading">
        <div className="sr-section-label sr-fade" ref={ref(0)}>
          <div className="sr-section-label__tag">Explore</div>
          <h2 id="features-heading" className="sr-section-label__title">
            A Journey Through Devotion
          </h2>
          <p className="sr-section-label__subtitle">
            Discover the profound legacy through sacred hymns,
            timeless wisdom, and divine celebrations.
          </p>
        </div>

        <div className="sr-features__grid">
          {EXPLORE_CARDS.map((card, i) => (
            <Link
              key={card.href}
              href={card.href}
              className="sr-card sr-fade"
              ref={ref(i + 1)}
              aria-label={`Explore ${card.title}`}
            >
              <div className={`sr-card__icon ${card.iconCls}`}>
                <i className={card.icon} />
              </div>
              <h3 className="sr-card__title">{card.title}</h3>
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