"use client";

import Link from "next/link";
import Shell from "@/components/Shell";

/* ================================================================
   SANT RAVIDAS JI — HOME PAGE
   ================================================================ */

export default function HomePage() {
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

          {/* Heading */}
          <h1 id="hero-heading" className="sr-hero__heading">
            The Eternal Wisdom of <em>Sant Ravidas Ji</em>
          </h1>

          {/* Portrait */}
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

          {/* Quote */}
          <blockquote className="sr-hero__quote">
            If people worship Me with love and devotion, they
            shall reach Me, O Arjuna; even those who are of
            evil birth, women, and lower castes.
            <cite className="sr-hero__quote-attr">
              &mdash; Sant Ravidas Ji
            </cite>
          </blockquote>

          {/* Introduction */}
          <p className="sr-hero__intro">
            Sant Ravidas Ji was a 15th-century mystic poet and saint whose
            divine hymns are enshrined in the Guru Granth Sahib. This app
            celebrates his timeless teachings of equality, devotion, and love.
          </p>

          {/* Explore button → navigates to /explore */}
          <Link
            href="/explore"
            className="sr-btn sr-btn--primary sr-hero__explore-btn"
          >
            Explore
            <i className="fa-solid fa-arrow-right" />
          </Link>
        </div>
      </section>
    </Shell>
  );
}