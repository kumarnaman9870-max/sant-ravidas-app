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

  /* ── Event card observer (sr-ev-card → sr-ev-card--visible) ── */
  const evCardRef = useRef<(HTMLElement | null)[]>([]);
  useEffect(() => {
    const els = evCardRef.current.filter(Boolean);
    if (!els.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, idx) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              entry.target.classList.add("sr-ev-card--visible");
            }, idx * 80);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -30px 0px" }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const evRef = useCallback(
    (i: number) => (el: HTMLElement | null) => { evCardRef.current[i] = el; },
    []
  );

  /* ── Static Events Data ──────────────────────────────────── */
  const EVENTS = [
    {
      date: "12", month: "Feb", type: "Celebration",
      name: "Nagar Kirtan Procession",
      desc: "Grand procession through the city with devotional singing and community participation.",
      location: "Varanasi, UP", time: "6:00 AM",
    },
    {
      date: "11", month: "Feb", type: "Kirtan",
      name: "Shabad Kirtan Night",
      desc: "An evening of sacred shabad recitations by renowned ragis and devotional singers.",
      location: "Sant Ravidas Temple", time: "7:00 PM",
    },
    {
      date: "13", month: "Feb", type: "Community",
      name: "Bhandara — Community Feast",
      desc: "Free community meal (langar) served to thousands of devotees and visitors.",
      location: "Janam Sthan Mandir", time: "11:00 AM",
    },
    {
      date: "14", month: "Feb", type: "Discourse",
      name: "Spiritual Discourse & Pravachan",
      desc: "Scholars and saints deliver teachings on the philosophy of Sant Ravidas Ji.",
      location: "Main Stage, Varanasi", time: "9:00 AM",
    },
    {
      date: "15", month: "Mar", type: "Festival",
      name: "Guru Granth Sahib Prakash Utsav",
      desc: "Celebration of the sacred scripture with continuous recitation and devotional gatherings.",
      location: "Gurdwara, Varanasi", time: "5:00 AM",
    },
    {
      date: "20", month: "Mar", type: "Cultural",
      name: "Ravidas Jayanti Cultural Evening",
      desc: "Poetry, music, and dance performances celebrating the life and teachings of the saint.",
      location: "Town Hall, Varanasi", time: "6:30 PM",
    },
  ];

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

          <div className="sr-hero__buttons">
            <Link href="/biography" className="sr-btn sr-btn--primary">
              <i className="fa-solid fa-compass" />
              Explore
            </Link>
            <Link href="/bhajans" className="sr-btn sr-btn--outline">
              <i className="fa-solid fa-music" />
              Bhajans
            </Link>
          </div>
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
          FEATURES SECTION
          ════════════════════════════════════════════════════ */}
      <section className="sr-features" id="features" aria-labelledby="features-heading">
        <div className="sr-section-label sr-fade" ref={ref(0)}>
          <div className="sr-section-label__tag">Discover</div>
          <h2 id="features-heading" className="sr-section-label__title">
            A Journey Through Devotion
          </h2>
          <p className="sr-section-label__subtitle">
            Explore the profound legacy of Sant Ravidas Ji through
            sacred hymns, timeless wisdom, and divine artistry.
          </p>
        </div>

        <div className="sr-features__grid">
          <Link href="/biography" className="sr-card sr-fade" ref={ref(1)} aria-label="Explore the Biography of Sant Ravidas Ji">
            <div className="sr-card__icon sr-card__icon--bio"><i className="fa-solid fa-book-open" /></div>
            <h3 className="sr-card__title">Biography</h3>
            <p className="sr-card__desc">
              Journey through the sacred life of Sant Ravidas Ji —
              from the lanes of Varanasi to the hearts of millions,
              his story of devotion transcends centuries.
            </p>
            <div className="sr-card__arrow">Read More <i className="fa-solid fa-arrow-right" /></div>
          </Link>

          <Link href="/bhajans" className="sr-card sr-fade" ref={ref(2)} aria-label="Listen to sacred Bhajans">
            <div className="sr-card__icon sr-card__icon--bhajan"><i className="fa-solid fa-music" /></div>
            <h3 className="sr-card__title">Bhajans</h3>
            <p className="sr-card__desc">
              Immerse yourself in the divine hymns and sacred
              shabads composed by the great saint. Audio with
              lyrics, translations, and soulful renditions.
            </p>
            <div className="sr-card__arrow">Listen Now <i className="fa-solid fa-arrow-right" /></div>
          </Link>

          <Link href="/wallpapers" className="sr-card sr-fade" ref={ref(3)} aria-label="Download beautiful Wallpapers">
            <div className="sr-card__icon sr-card__icon--wallpaper"><i className="fa-solid fa-image" /></div>
            <h3 className="sr-card__title">Wallpapers</h3>
            <p className="sr-card__desc">
              Adorn your screen with beautifully crafted spiritual
              wallpapers. Premium artwork inspired by the
              teachings and legacy of Sant Ravidas Ji.
            </p>
            <div className="sr-card__arrow">Browse Gallery <i className="fa-solid fa-arrow-right" /></div>
          </Link>

          <Link href="/quotes" className="sr-card sr-fade" ref={ref(4)} aria-label="Read inspiring Quotes">
            <div className="sr-card__icon sr-card__icon--quotes"><i className="fa-solid fa-quote-left" /></div>
            <h3 className="sr-card__title">Quotes</h3>
            <p className="sr-card__desc">
              Discover the timeless wisdom of Sant Ravidas Ji
              through his most powerful sayings. Words that
              illuminate the path of righteousness and love.
            </p>
            <div className="sr-card__arrow">Explore <i className="fa-solid fa-arrow-right" /></div>
          </Link>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════
          DAILY QUOTE SECTION
          ════════════════════════════════════════════════════ */}
      <section className="sr-daily-quote sr-fade" id="daily-quote" ref={ref(5)} aria-labelledby="daily-quote-heading">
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
    {/* ════════════════════════════════════════════════════
          EVENTS SECTION
          ════════════════════════════════════════════════════ */}
      <section className="sr-events" id="events" aria-labelledby="events-heading">
        <div className="sr-events__divider" aria-hidden="true" />

        {/* Section Label */}
        <div className="sr-section-label sr-fade" ref={ref(6)}>
          <div className="sr-section-label__tag">Celebrate</div>
          <h2 id="events-heading" className="sr-section-label__title">
            Upcoming Events
          </h2>
          <p className="sr-section-label__subtitle">
            Join the celebrations honouring the legacy of
            Sant Ravidas Ji — from sacred processions to community feasts.
          </p>
        </div>

        {/* Jayanti Featured Card */}
        <div className="sr-events-jayanti sr-fade" ref={ref(7)}>
          <div className="sr-events-jayanti__bg" />
          <div className="sr-events-jayanti__content">
            <div className="sr-events-jayanti__badge">
              <i className="fa-solid fa-star" />
              Featured Event
            </div>
            <h3 className="sr-events-jayanti__title">
              Sant Ravidas Jayanti 2025
            </h3>
            <p className="sr-events-jayanti__subtitle">
              Magh Purnima — The Sacred Birth Celebration
            </p>
            <p className="sr-events-jayanti__desc">
              Join millions of devotees worldwide in celebrating the
              birth anniversary of the great Bhakti saint. A grand
              festival of devotion, equality, and divine love at his
              birthplace in Varanasi.
            </p>
            <div className="sr-events-jayanti__details">
              <div className="sr-events-jayanti__detail">
                <i className="fa-solid fa-calendar" />
                12 February 2025
              </div>
              <div className="sr-events-jayanti__detail">
                <i className="fa-solid fa-location-dot" />
                Varanasi, Uttar Pradesh
              </div>
              <div className="sr-events-jayanti__detail">
                <i className="fa-solid fa-clock" />
                Full Day Programme
              </div>
            </div>
            <button className="sr-events-jayanti__cta">
              <i className="fa-solid fa-bell" />
              Set Reminder
            </button>
          </div>
          <div className="sr-events-jayanti__decor">
            <div className="sr-events-jayanti__decor-ring" />
            <div className="sr-events-jayanti__decor-ring sr-events-jayanti__decor-ring--2" />
            <div className="sr-events-jayanti__decor-icon">
              <i className="fa-solid fa-om" />
            </div>
          </div>
        </div>

        {/* Calendar + Timeline Grid */}
        <div className="sr-events-layout">
          {/* Calendar */}
          <div className="sr-events-cal sr-fade" ref={ref(8)}>
            <div className="sr-events-cal__header">
              <div>
                <div className="sr-events-cal__month">February 2025</div>
                <div className="sr-events-cal__year">Magh — Phalguna</div>
              </div>
              <div className="sr-events-cal__legend">
                <span className="sr-events-cal__legend-dot" />
                Events
              </div>
            </div>
            <div className="sr-events-cal__weekdays">
              <span className="sr-events-cal__wd">Sun</span>
              <span className="sr-events-cal__wd">Mon</span>
              <span className="sr-events-cal__wd">Tue</span>
              <span className="sr-events-cal__wd">Wed</span>
              <span className="sr-events-cal__wd">Thu</span>
              <span className="sr-events-cal__wd">Fri</span>
              <span className="sr-events-cal__wd">Sat</span>
            </div>
            <div className="sr-events-cal__days">
              {/* Row 1: Feb 2025 starts on Saturday */}
              <span className="sr-events-cal__day sr-events-cal__day--empty" />
              <span className="sr-events-cal__day sr-events-cal__day--empty" />
              <span className="sr-events-cal__day sr-events-cal__day--empty" />
              <span className="sr-events-cal__day sr-events-cal__day--empty" />
              <span className="sr-events-cal__day sr-events-cal__day--empty" />
              <span className="sr-events-cal__day sr-events-cal__day--empty" />
              <span className="sr-events-cal__day">1</span>
              {/* Row 2 */}
              <span className="sr-events-cal__day">2</span>
              <span className="sr-events-cal__day">3</span>
              <span className="sr-events-cal__day">4</span>
              <span className="sr-events-cal__day">5</span>
              <span className="sr-events-cal__day">6</span>
              <span className="sr-events-cal__day">7</span>
              <span className="sr-events-cal__day">8</span>
              {/* Row 3 */}
              <span className="sr-events-cal__day">9</span>
              <span className="sr-events-cal__day">10</span>
              <span className="sr-events-cal__day sr-events-cal__day--event">11</span>
              <span className="sr-events-cal__day sr-events-cal__day--today">12</span>
              <span className="sr-events-cal__day sr-events-cal__day--event">13</span>
              <span className="sr-events-cal__day sr-events-cal__day--event">14</span>
              <span className="sr-events-cal__day">15</span>
              {/* Row 4 */}
              <span className="sr-events-cal__day">16</span>
              <span className="sr-events-cal__day">17</span>
              <span className="sr-events-cal__day">18</span>
              <span className="sr-events-cal__day">19</span>
              <span className="sr-events-cal__day">20</span>
              <span className="sr-events-cal__day">21</span>
              <span className="sr-events-cal__day">22</span>
              {/* Row 5 */}
              <span className="sr-events-cal__day">23</span>
              <span className="sr-events-cal__day">24</span>
              <span className="sr-events-cal__day">25</span>
              <span className="sr-events-cal__day">26</span>
              <span className="sr-events-cal__day">27</span>
              <span className="sr-events-cal__day">28</span>
              <span className="sr-events-cal__day sr-events-cal__day--empty" />
            </div>
          </div>

          {/* Timeline */}
          <div className="sr-events-tl sr-fade" ref={ref(9)}>
            <div className="sr-events-tl__header">
              <div className="sr-events-tl__header-icon">
                <i className="fa-solid fa-timeline" />
              </div>
              <h3 className="sr-events-tl__header-title">Programme Schedule</h3>
            </div>
            <div className="sr-events-tl__list">
              <div className="sr-events-tl__item">
                <div className="sr-events-tl__dot sr-events-tl__dot--primary" />
                <div className="sr-events-tl__date">11 Feb — Evening</div>
                <div className="sr-events-tl__name">Shabad Kirtan Night</div>
                <div className="sr-events-tl__desc">Sacred hymn recitations by renowned ragis at the main temple.</div>
                <div className="sr-events-tl__time"><i className="fa-regular fa-clock" /> 7:00 PM onwards</div>
              </div>
              <div className="sr-events-tl__item">
                <div className="sr-events-tl__dot sr-events-tl__dot--primary" />
                <div className="sr-events-tl__date">12 Feb — Morning</div>
                <div className="sr-events-tl__name">Nagar Kirtan Procession</div>
                <div className="sr-events-tl__desc">Grand procession from Janam Sthan Mandir through the city streets.</div>
                <div className="sr-events-tl__time"><i className="fa-regular fa-clock" /> 6:00 AM</div>
              </div>
              <div className="sr-events-tl__item">
                <div className="sr-events-tl__dot" />
                <div className="sr-events-tl__date">12 Feb — Afternoon</div>
                <div className="sr-events-tl__name">Jayanti Ceremony</div>
                <div className="sr-events-tl__desc">Official birth anniversary programme with floral tributes and prayers.</div>
                <div className="sr-events-tl__time"><i className="fa-regular fa-clock" /> 11:00 AM</div>
              </div>
              <div className="sr-events-tl__item">
                <div className="sr-events-tl__dot" />
                <div className="sr-events-tl__date">13 Feb — Full Day</div>
                <div className="sr-events-tl__name">Bhandara — Community Feast</div>
                <div className="sr-events-tl__desc">Grand langar (community meal) for all devotees and visitors.</div>
                <div className="sr-events-tl__time"><i className="fa-regular fa-clock" /> 10:00 AM – 8:00 PM</div>
              </div>
              <div className="sr-events-tl__item">
                <div className="sr-events-tl__dot" />
                <div className="sr-events-tl__date">14 Feb — Morning</div>
                <div className="sr-events-tl__name">Spiritual Discourse</div>
                <div className="sr-events-tl__desc">Pravachan by eminent scholars on Sant Ravidas Ji&rsquo;s philosophy.</div>
                <div className="sr-events-tl__time"><i className="fa-regular fa-clock" /> 9:00 AM</div>
              </div>
            </div>
          </div>
        </div>

        {/* Event Cards Grid */}
        <div className="sr-events-cards-label sr-fade" ref={ref(10)}>
          <div className="sr-events-cards-label__icon">
            <i className="fa-solid fa-calendar-days" />
          </div>
          <h3 className="sr-events-cards-label__title">All Events</h3>
        </div>
        <div className="sr-events-grid">
          {EVENTS.map((ev, i) => (
            <div className="sr-ev-card" key={i} ref={evRef(i)}>
              <div className="sr-ev-card__accent" />
              <div className="sr-ev-card__body">
                <div className="sr-ev-card__top">
                  <div className="sr-ev-card__date-box">
                    <span className="sr-ev-card__date-num">{ev.date}</span>
                    <span className="sr-ev-card__date-mon">{ev.month}</span>
                  </div>
                  <div className="sr-ev-card__info">
                    <span className="sr-ev-card__type">{ev.type}</span>
                    <h4 className="sr-ev-card__name">{ev.name}</h4>
                    <p className="sr-ev-card__desc">{ev.desc}</p>
                  </div>
                </div>
                <div className="sr-ev-card__footer">
                  <div className="sr-ev-card__meta">
                    <span className="sr-ev-card__loc">
                      <i className="fa-solid fa-location-dot" />
                      {ev.location}
                    </span>
                    <span className="sr-ev-card__time">
                      <i className="fa-regular fa-clock" />
                      {ev.time}
                    </span>
                  </div>
                  <button className="sr-ev-card__rsvp">
                    <i className="fa-solid fa-hand" />
                    RSVP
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