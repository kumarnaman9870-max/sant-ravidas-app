"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import Shell from "@/components/Shell";

/* ================================================================
   SANT RAVIDAS JI — QUOTES PAGE
   ================================================================ */

interface Quote {
  id: number;
  text: string;
  source: string;
}

export default function QuotesPage() {
  const [quotes, setQuotes] = useState<Quote[]>([]);
  const [copied, setCopied] = useState<number | null>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);

  /* ── Load quotes from JSON ─────────────────────────────── */
  useEffect(() => {
    fetch("/quotes/quotes.json")
      .then((r) => r.json())
      .then((data: Quote[]) => setQuotes(data))
      .catch(() => setQuotes([]));
  }, []);

  /* ── Fade-in observer ───────────────────────────────────── */
  useEffect(() => {
    const els = cardRefs.current.filter(Boolean);
    if (!els.length) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) { e.target.classList.add("sr-wp-card--visible"); obs.unobserve(e.target); }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -20px 0px" }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [quotes]);

  const collectRef = useCallback((i: number) => (el: HTMLElement | null) => { cardRefs.current[i] = el; }, []);

  /* ── Copy ───────────────────────────────────────────────── */
  const handleCopy = async (q: Quote) => {
    const text = `"${q.text}" — Sant Ravidas Ji · ${q.source}`;
    await navigator.clipboard.writeText(text);
    setCopied(q.id);
    setTimeout(() => setCopied(null), 2000);
  };

  /* ── Share ──────────────────────────────────────────────── */
  const handleShare = async (q: Quote) => {
    const text = `"${q.text}" — Sant Ravidas Ji · ${q.source}`;
    if (navigator.share) {
      await navigator.share({ title: "Sant Ravidas Ji Quote", text });
    } else {
      await navigator.clipboard.writeText(text);
      setCopied(q.id);
      setTimeout(() => setCopied(null), 2000);
    }
  };

  return (
    <Shell activePage="Quotes">
      <section className="sr-bhajans-hero" aria-labelledby="quotes-heading" style={{ paddingBottom: "2rem" }}>
        <div className="sr-bhajans-hero__badge"><i className="fa-solid fa-quote-left" /> Timeless Wisdom</div>
        <h1 id="quotes-heading" className="sr-bhajans-hero__heading">Sacred <em>Quotes</em></h1>
        <p className="sr-bhajans-hero__sub">The profound words of Sant Ravidas Ji — immortalised in the Guru Granth Sahib.</p>
      </section>

      <section className="sr-journey" style={{ maxWidth: 760, margin: "0 auto", padding: "2rem 1.5rem 5rem" }}>
        <div className="sr-journey__chapters" style={{ gap: "1.5rem" }}>
          {quotes.map((q, i) => (
            <div key={q.id} className="sr-chapter__quote-card sr-wp-card" ref={collectRef(i)} style={{ opacity: 1, transform: "none" }}>
              <blockquote>{q.text}</blockquote>
              <div className="sr-quote-card__footer">
                <cite>&mdash; Sant Ravidas Ji &middot; {q.source}</cite>
                <div className="sr-quote-card__actions">
                  <button
                    className="sr-wp-card__btn sr-wp-card__btn--dl"
                    onClick={() => handleCopy(q)}
                    aria-label="Copy quote"
                  >
                    <i className={copied === q.id ? "fa-solid fa-check" : "fa-solid fa-copy"} />
                    {copied === q.id ? "Copied" : "Copy"}
                  </button>
                  <button
                    className="sr-wp-card__btn sr-wp-card__btn--share"
                    onClick={() => handleShare(q)}
                    aria-label="Share quote"
                  >
                    <i className="fa-solid fa-share-nodes" /> Share
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </Shell>
  );
}