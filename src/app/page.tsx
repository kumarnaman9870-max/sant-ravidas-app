"use client";

import { useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import Shell from "@/components/Shell";

/* ================================================================
   SANT RAVIDAS JI — HOME PAGE
   ================================================================ */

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

  return (
    <Shell activePage="Home">
      {/* ════════════════════════════════════════════════════
          HERO SECTION
          ════════════════════════════════════════════════════ */}
      <section className="sr-hero" aria-labelledby="hero-heading">
        <div className="sr-hero__content">
          <div className="sr-hero__ornament">
            <span className="sr-hero__ornament-line" />
            <i className="fa-solid fa-sun sr-hero__ornament-icon" />
            <span className="sr-hero__ornament-line" />
          </div>

          <h1 id="hero-heading" className="sr-hero__heading">
            The Eternal Wisdom of <em>Sant Ravidas Ji</em>
          </h1>

          <blockquote className="sr-hero__quote">
            If people worship Me with love and devotion, they
            shall reach Me, O Arjuna; even those who are of
            evil birth, women, and lower castes.
            <cite className="sr-hero__quote-attr">
              &mdash; Sant Ravidas Ji
            </cite>
          </blockquote>
        </div>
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
      </section>

      {/* ════════════════════════════════════════════════════
          PREVIEW CARDS — One card per category
          ════════════════════════════════════════════════════ */}
      <section className="sr-features" id="features" aria-labelledby="features-heading">
        <div className="sr-section-label sr-fade" ref={ref(0)}>
          <div className="sr-section-label__tag">Explore</div>
          <h2 id="features-heading" className="sr-section-label__title">
            A Journey Through Devotion
          </h2>
          <p className="sr-section-label__subtitle">
            Discover the profound legacy of Sant Ravidas Ji through
            sacred hymns, timeless wisdom, and divine celebrations.
          </p>
        </div>

        <div className="sr-features__grid">
          {/* Biography */}
          <Link href="/biography" className="sr-card sr-fade" ref={ref(1)} aria-label="Explore the Biography of Sant Ravidas Ji">
            <div className="sr-card__icon sr-card__icon--bio"><i className="fa-solid fa-book-open" /></div>
            <h3 className="sr-card__title">Biography</h3>
            <p className="sr-card__desc">
              Journey through the sacred life of Sant Ravidas Ji —
              from the lanes of Varanasi to the hearts of millions,
              his story of devotion transcends centuries.
            </p>
            <span className="sr-card__view-all">
              View All <i className="fa-solid fa-arrow-right" />
            </span>
          </Link>

          {/* Bhajans */}
          <Link href="/bhajans" className="sr-card sr-fade" ref={ref(2)} aria-label="Listen to sacred Bhajans">
            <div className="sr-card__icon sr-card__icon--bhajan"><i className="fa-solid fa-music" /></div>
            <h3 className="sr-card__title">Bhajans</h3>
            <p className="sr-card__desc">
              Immerse yourself in the divine hymns and sacred
              shabads composed by the great saint. Audio with
              lyrics, translations, and soulful renditions.
            </p>
            <span className="sr-card__view-all">
              View All <i className="fa-solid fa-arrow-right" />
            </span>
          </Link>

          {/* Wallpapers */}
          <Link href="/wallpapers" className="sr-card sr-fade" ref={ref(3)} aria-label="Download beautiful Wallpapers">
            <div className="sr-card__icon sr-card__icon--wallpaper"><i className="fa-solid fa-image" /></div>
            <h3 className="sr-card__title">Wallpapers</h3>
            <p className="sr-card__desc">
              Adorn your screen with beautifully crafted spiritual
              wallpapers. Premium artwork inspired by the
              teachings and legacy of Sant Ravidas Ji.
            </p>
            <span className="sr-card__view-all">
              View All <i className="fa-solid fa-arrow-right" />
            </span>
          </Link>

          {/* Quotes */}
          <Link href="/quotes" className="sr-card sr-fade" ref={ref(4)} aria-label="Read inspiring Quotes">
            <div className="sr-card__icon sr-card__icon--quotes"><i className="fa-solid fa-quote-left" /></div>
            <h3 className="sr-card__title">Quotes</h3>
            <p className="sr-card__desc">
              Discover the timeless wisdom of Sant Ravidas Ji
              through his most powerful sayings. Words that
              illuminate the path of righteousness and love.
            </p>
            <span className="sr-card__view-all">
              View All <i className="fa-solid fa-arrow-right" />
            </span>
          </Link>

          {/* Events */}
          <Link href="/events" className="sr-card sr-fade" ref={ref(5)} aria-label="View Upcoming Events">
            <div className="sr-card__icon sr-card__icon--events"><i className="fa-solid fa-calendar-days" /></div>
            <h3 className="sr-card__title">Events</h3>
            <p className="sr-card__desc">
              Join the celebrations honouring the legacy of
              Sant Ravidas Ji — from sacred processions to
              community feasts and Jayanti programmes.
            </p>
            <span className="sr-card__view-all">
              View All <i className="fa-solid fa-arrow-right" />
            </span>
          </Link>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════
          DAILY QUOTE SECTION
          ════════════════════════════════════════════════════ */}
      <section className="sr-daily-quote sr-fade" id="daily-quote" ref={ref(6)} aria-labelledby="daily-quote-heading">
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
    </Shell>
  );
}