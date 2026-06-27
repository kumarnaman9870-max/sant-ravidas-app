"use client";

import { useEffect, useRef, useState, useCallback } from "react";

/* ================================================================
   SANT RAVIDAS JI — Biography Page
   Full life story, timeline, teachings, and important events.
   ================================================================ */

export default function BiographyPage() {
  /* ── State ──────────────────────────────────────────────── */
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const chapterRefs = useRef<(HTMLElement | null)[]>([]);
  const tlCardRefs = useRef<(HTMLElement | null)[]>([]);
  const teachRefs = useRef<(HTMLElement | null)[]>([]);
  const eventRefs = useRef<(HTMLElement | null)[]>([]);

  /* ── Body scroll lock ───────────────────────────────────── */
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  /* ── Navbar scroll ──────────────────────────────────────── */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* ── Escape closes menu ─────────────────────────────────── */
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  /* ── Intersection Observer — generic factory ────────────── */
  useEffect(() => {
    const allRefs = [
      ...chapterRefs.current,
      ...tlCardRefs.current,
      ...teachRefs.current,
      ...eventRefs.current,
    ].filter(Boolean);

    if (!allRefs.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("sr-chapter--visible");
            entry.target.classList.add("sr-tl__card--visible");
            entry.target.classList.add("sr-teach-card--visible");
            entry.target.classList.add("sr-event-card--visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );

    allRefs.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  /* ── Ref collectors ─────────────────────────────────────── */
  const chRef = useCallback(
    (i: number) => (el: HTMLElement | null) => { chapterRefs.current[i] = el; },
    []
  );
  const tlRef = useCallback(
    (i: number) => (el: HTMLElement | null) => { tlCardRefs.current[i] = el; },
    []
  );
  const tcRef = useCallback(
    (i: number) => (el: HTMLElement | null) => { teachRefs.current[i] = el; },
    []
  );
  const evRef = useCallback(
    (i: number) => (el: HTMLElement | null) => { eventRefs.current[i] = el; },
    []
  );

  const closeMenu = () => setMenuOpen(false);

  /* ================================================================
     RENDER
     ================================================================ */
  return (
    <div className="sr-page">
      {/* Background orbs */}
      <div className="sr-bg-orb sr-bg-orb--1" aria-hidden="true" />
      <div className="sr-bg-orb sr-bg-orb--2" aria-hidden="true" />
      <div className="sr-bg-orb sr-bg-orb--3" aria-hidden="true" />

      {/* ══════════════════════════════════════════════════════
          NAVBAR
          ══════════════════════════════════════════════════════ */}
      <nav className={`sr-navbar ${scrolled ? "sr-navbar--scrolled" : ""}`}>
        <div className="sr-navbar__inner">
          <a href="/" className="sr-logo" aria-label="Sant Ravidas Ji Home">
            <div className="sr-logo__icon"><i className="fa-solid fa-om" /></div>
            <div className="sr-logo__text">Sant <span>Ravidas</span> Ji</div>
          </a>
          <ul className="sr-nav-links">
            <li><a href="/">Home</a></li>
            <li><a href="/biography" className="active">Biography</a></li>
            <li><a href="/">Bhajans</a></li>
            <li><a href="/">Quotes</a></li>
            <li><a href="/">Wallpapers</a></li>
          </ul>
          <button
            className={`sr-hamburger ${menuOpen ? "sr-hamburger--open" : ""}`}
            onClick={() => setMenuOpen((p) => !p)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            <span /><span /><span />
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        className={`sr-mobile-menu ${menuOpen ? "sr-mobile-menu--open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
        onClick={closeMenu}
      >
        <a href="/" onClick={(e) => { e.stopPropagation(); closeMenu(); }}>Home</a>
        <a href="/biography" onClick={(e) => { e.stopPropagation(); closeMenu(); }}>Biography</a>
        <a href="/" onClick={(e) => { e.stopPropagation(); closeMenu(); }}>Bhajans</a>
        <a href="/" onClick={(e) => { e.stopPropagation(); closeMenu(); }}>Quotes</a>
        <a href="/" onClick={(e) => { e.stopPropagation(); closeMenu(); }}>Wallpapers</a>
      </div>

      <main>
        {/* ════════════════════════════════════════════════════
            BIOGRAPHY HERO
            ════════════════════════════════════════════════════ */}
        <section className="sr-bio-hero" aria-labelledby="bio-heading">
          <div className="sr-bio-hero__badge">
            <i className="fa-solid fa-scroll" />
            Sacred Biography
          </div>
          <h1 id="bio-heading" className="sr-bio-hero__heading">
            The Life of <em>Sant Ravidas Ji</em>
          </h1>
          <div className="sr-bio-hero__meta">
            <span className="sr-bio-hero__meta-item">
              <i className="fa-solid fa-calendar" /> Born &asymp; 1377 CE
            </span>
            <span className="sr-bio-hero__meta-item">
              <i className="fa-solid fa-location-dot" /> Varanasi, India
            </span>
            <span className="sr-bio-hero__meta-item">
              <i className="fa-solid fa-feather-pointed" /> Bhakti Saint &amp; Poet
            </span>
          </div>
          <div className="sr-bio-hero__divider" aria-hidden="true" />
        </section>

        {/* ════════════════════════════════════════════════════
            LIFE JOURNEY
            ════════════════════════════════════════════════════ */}
        <section className="sr-journey" aria-labelledby="journey-heading">
          <p className="sr-journey__intro">
            Born in the sacred city of <strong>Varanasi</strong> during the
            fourteenth century, Sant Ravidas Ji rose from the margins of
            society to become one of the most revered saints of the
            <strong> Bhakti movement</strong>. His life is a testament to the
            truth that devotion knows no caste, no creed, and no boundary.
          </p>

          <div className="sr-journey__chapters">
            {/* ── Chapter 1 ──────────────────────────────── */}
            <article className="sr-chapter" ref={chRef(0)}>
              <div className="sr-chapter__label">
                <i className="fa-solid fa-circle" /> Origins
              </div>
              <h2 className="sr-chapter__heading">
                Birth in Seer Govardhanpur
              </h2>
              <div className="sr-chapter__text">
                <p>
                  Sant Ravidas Ji was born in <strong>Seer Govardhanpur</strong>,
                  a locality on the southern outskirts of Varanasi (Kashi),
                  in the household of <strong>Santokh Das</strong> and
                  <strong> Kalsa Devi</strong>. The family belonged to the
                  Chamar community, traditionally engaged in leatherwork and
                  shoe-making. In the rigid social hierarchy of medieval
                  India, this placed them among the lowest rungs of the
                  caste system, considered &ldquo;untouchable&rdquo; by the
                  orthodox establishment.
                </p>
                <p>
                  Yet from his earliest years, young Ravidas displayed an
                  extraordinary spiritual inclination. While other children
                  played, he would sit in contemplation, drawn irresistibly
                  towards the divine. His parents, though poor in material
                  wealth, recognised the sacred fire that burned within their
                  son and supported his spiritual pursuits. The lanes of
                  Varanasi, ringing with temple bells and Vedic chants,
                  became his first school of devotion.
                </p>
              </div>
              <div className="sr-chapter__quote-card">
                <blockquote>
                  &ldquo;I was born in a low caste, but the Lord does not
                  look at caste. He looks at devotion alone.&rdquo;
                  <cite>&mdash; Sant Ravidas Ji</cite>
                </blockquote>
              </div>
            </article>

            {/* ── Chapter 2 ──────────────────────────────── */}
            <article className="sr-chapter" ref={chRef(1)}>
              <div className="sr-chapter__label">
                <i className="fa-solid fa-circle" /> Spiritual Awakening
              </div>
              <h2 className="sr-chapter__heading">
                The Path of Nam Simran
              </h2>
              <div className="sr-chapter__text">
                <p>
                  As Ravidas grew, he embraced the path of
                  <strong> Nam Simran</strong> &mdash; the constant
                  remembrance of God&apos;s name. While continuing
                  his family&apos;s trade of leatherwork (which he considered
                  honest labour, not a source of shame), he spent every
                  available moment in meditation, composing hymns, and
                  singing the praises of the formless divine.
                </p>
                <p>
                  He became a disciple of the great sage
                  <strong> Ramananda</strong>, who was known for accepting
                  disciples regardless of caste. Under Ramananda&apos;s
                  guidance, Ravidas deepened his understanding of
                  <strong> Nirguna Bhakti</strong> &mdash; devotion to a
                  formless, omnipresent God rather than to deity
                  idols. This philosophy became the cornerstone of
                  his teachings: that the divine is within every
                  being, and that liberation is attained through
                  love, not through rituals or birthright.
                </p>
              </div>
            </article>

            {/* ── Chapter 3 ──────────────────────────────── */}
            <article className="sr-chapter" ref={chRef(2)}>
              <div className="sr-chapter__label">
                <i className="fa-solid fa-circle" /> defiance &amp; courage
              </div>
              <h2 className="sr-chapter__heading">
                Challenging the Caste Order
              </h2>
              <div className="sr-chapter__text">
                <p>
                  Sant Ravidas Ji&apos;s growing influence drew the ire of
                  the Brahmin orthodoxy of Kashi. They could not accept that
                  a person born &ldquo;untouchable&rdquo; was attracting
                  devoted followers from all communities, including Brahmins
                  and Kshatriyas. The establishment made several attempts to
                  humiliate, silence, or eliminate him.
                </p>
                <p>
                  In one famous episode, a Brahmin priest invited Ravidas
                  to a feast but served him food in a separate earthen
                  vessel &mdash; a deliberate insult. When Ravidas sat
                  down to eat, the food in every other guest&apos;s plate
                  mysteriously transformed, while his own simple meal
                  remained untouched. The Brahmin, realising the
                  saint&apos;s spiritual power, fell at his feet and
                  begged forgiveness.
                </p>
                <p>
                  In another instance, the priests complained to the King
                  of Kashi that Ravidas&apos;s hymns were disturbing
                  the social order. When summoned to the royal court,
                  Ravidas answered every challenge with such wisdom
                  and grace that even the King became his admirer.
                  These confrontations were not merely personal
                  victories &mdash; they were blows against the
                  very foundations of caste-based oppression.
                </p>
              </div>
              <div className="sr-chapter__quote-card">
                <blockquote>
                  &ldquo;If God resides only in the high castes, then
                  let the Brahmins explain why He chose to appear in
                  the home of a cowherd (Krishna) and a
                  carpenter&apos;s son (Jesus).&rdquo;
                  <cite>&mdash; Sant Ravidas Ji</cite>
                </blockquote>
              </div>
            </article>

            {/* ── Chapter 4 ──────────────────────────────── */}
            <article className="sr-chapter" ref={chRef(3)}>
              <div className="sr-chapter__label">
                <i className="fa-solid fa-circle" /> Royal Devotees
              </div>
              <h2 className="sr-chapter__heading">
                The Devotion of Queen Jhali
              </h2>
              <div className="sr-chapter__text">
                <p>
                  One of the most remarkable chapters in Sant Ravidas Ji&apos;s
                  life is his relationship with <strong>Queen Jhali</strong>,
                  the Rajput queen of Chittor (and mother-in-law of the
                  legendary Mirabai). Drawn by the purity of his teachings,
                  Queen Jhali became a devoted disciple. She would
                  travel from Chittor to Varanasi to listen to his
                  discourses and seek his blessings.
                </p>
                <p>
                  When the King of Chittor discovered that his queen
                  had accepted a person of &ldquo;lower&rdquo; caste
                  as her spiritual guide, he was enraged. He sent
                  his soldiers to arrest Ravidas and bring him to
                  Chittor in chains. But when Ravidas arrived,
                  his radiant presence and the depth of his
                  wisdom so moved the King that he too became a
                  devotee. The queen built a temple in his honour
                  at Chittor, which stands to this day as a
                  testament to his transcendent influence across
                  all strata of society.
                </p>
              </div>
            </article>

            {/* ── Chapter 5 ──────────────────────────────── */}
            <article className="sr-chapter" ref={chRef(4)}>
              <div className="sr-chapter__label">
                <i className="fa-solid fa-circle" /> Literary Legacy
              </div>
              <h2 className="sr-chapter__heading">
                The Poet of the People
              </h2>
              <div className="sr-chapter__text">
                <p>
                  Sant Ravidas Ji composed his hymns in
                  <strong> Sadhukkari</strong>, a vernacular literary
                  language that blended elements of Hindi, Braj,
                  Rajasthani, and Punjabi. This was a deliberate
                  choice &mdash; he wrote in the language of the
                  common people, not the Sanskrit of the elite.
                  His poetry was meant to be sung, not merely read,
                  and it flowed from direct mystical experience
                  rather than scholarly abstraction.
                </p>
                <p>
                  His collected works are preserved in the
                  <strong> Panch Vani</strong> (Five Discourses):
                  <em> Sundar Sringar</em>, <em>Dan Parchai</em>,
                  <em> Prem Parchai</em>, <em> Shabdi</em>, and
                  <em> Hathi Parchai</em>. Most significantly,
                  <strong> forty of his hymns</strong> were
                  included by Guru Arjan Dev Ji in the
                  <strong> Guru Granth Sahib</strong>, the eternal
                  scripture of Sikhism &mdash; an extraordinary
                  honour that places him among the most exalted
                  voices in the Sikh canon, alongside Kabir,
                  Namdev, and the Sikh Gurus themselves.
                </p>
              </div>
            </article>

            {/* ── Chapter 6 ──────────────────────────────── */}
            <article className="sr-chapter" ref={chRef(5)}>
              <div className="sr-chapter__label">
                <i className="fa-solid fa-circle" /> Final Years
              </div>
              <h2 className="sr-chapter__heading">
                Mahasamadhi and Eternal Presence
              </h2>
              <div className="sr-chapter__text">
                <p>
                  Sant Ravidas Ji spent his final decades in Varanasi,
                  continuing his simple life of work, worship, and
                  teaching. He never sought wealth, power, or
                  institutional authority. Disciples &mdash; from
                  weavers and potters to queens and kings &mdash;
                  gathered around him, drawn not by any miracle
                  but by the transformative power of his words.
                </p>
                <p>
                  He attained <strong>Mahasamadhi</strong> (the
                  conscious departure from the body) around
                  <strong> 1520&ndash;1528 CE</strong> in his
                  beloved Varanasi. His samadhi shrine at
                  <strong> Seer Govardhanpur</strong> has since
                  become one of the most important pilgrimage
                  sites for millions of devotees worldwide.
                  Every year on <strong>Guru Ravidas Jayanti</strong>
                  (his birth anniversary), devotees gather in
                  massive processions, and his birthplace is
                  decorated with lights and flowers in an
                  outpouring of love that transcends every
                  division of caste, class, and nation.
                </p>
              </div>
            </article>
          </div>
        </section>

        {/* ════════════════════════════════════════════════════
            TIMELINE
            ════════════════════════════════════════════════════ */}
        <section className="sr-timeline" aria-labelledby="timeline-heading">
          <div className="sr-section-label sr-fade" ref={chRef(6)}>
            <div className="sr-section-label__tag">Timeline</div>
            <h2 id="timeline-heading" className="sr-section-label__title">
              Key Milestones
            </h2>
            <p className="sr-section-label__subtitle">
              A chronological journey through the life of the great saint.
            </p>
          </div>

          <div className="sr-timeline__line" aria-hidden="true" />
          <div className="sr-timeline__items">
            {/* Left items */}
            <div className="sr-tl sr-tl--left">
              <div className="sr-tl__dot" />
              <div className="sr-tl__card" ref={tlRef(0)}>
                <span className="sr-tl__year">Circa 1377 CE</span>
                <h3 className="sr-tl__title">Birth in Varanasi</h3>
                <p className="sr-tl__desc">
                  Born in Seer Govardhanpur, Varanasi, to Santokh Das and
                  Kalsa Devi of the Chamar community.
                </p>
              </div>
            </div>

            <div className="sr-tl sr-tl--right">
              <div className="sr-tl__dot" />
              <div className="sr-tl__card" ref={tlRef(1)}>
                <span className="sr-tl__year">Circa 1390 CE</span>
                <h3 className="sr-tl__title">Spiritual Awakening</h3>
                <p className="sr-tl__desc">
                  Begins deep meditation and Nam Simran. Shows
                  extraordinary devotion from childhood, drawing the
                  attention of local sages.
                </p>
              </div>
            </div>

            <div className="sr-tl sr-tl--left">
              <div className="sr-tl__dot" />
              <div className="sr-tl__card" ref={tlRef(2)}>
                <span className="sr-tl__year">Circa 1400 CE</span>
                <h3 className="sr-tl__title">Disciple of Ramananda</h3>
                <p className="sr-tl__desc">
                  Accepts Sage Ramananda as his Guru. Embraces Nirguna
                  Bhakti &mdash; devotion to the formless, omnipresent
                  God.
                </p>
              </div>
            </div>

            <div className="sr-tl sr-tl--right">
              <div className="sr-tl__dot" />
              <div className="sr-tl__card" ref={tlRef(3)}>
                <span className="sr-tl__year">Circa 1420 CE</span>
                <h3 className="sr-tl__title">Composing Sacred Hymns</h3>
                <p className="sr-tl__desc">
                  Begins composing shabads and padas in Sadhukkari. His
                  hymns spread rapidly across North India through
                  wandering devotees.
                </p>
              </div>
            </div>

            <div className="sr-tl sr-tl--left">
              <div className="sr-tl__dot" />
              <div className="sr-tl__card" ref={tlRef(4)}>
                <span className="sr-tl__year">Circa 1440 CE</span>
                <h3 className="sr-tl__title">Queen Jhali Becomes a Disciple</h3>
                <p className="sr-tl__desc">
                  The Rajput Queen of Chittor accepts Ravidas Ji as her
                  spiritual guide, sending shockwaves through the
                  Rajput royalty.
                </p>
              </div>
            </div>

            <div className="sr-tl sr-tl--right">
              <div className="sr-tl__dot" />
              <div className="sr-tl__card" ref={tlRef(5)}>
                <span className="sr-tl__year">Circa 1460 CE</span>
                <h3 className="sr-tl__title">Summoned to Royal Court</h3>
                <p className="sr-tl__desc">
                  Called before the King of Kashi by jealous Brahmin
                  priests. His wisdom converts even the King into an
                  admirer.
                </p>
              </div>
            </div>

            <div className="sr-tl sr-tl--left">
              <div className="sr-tl__dot" />
              <div className="sr-tl__card" ref={tlRef(6)}>
                <span className="sr-tl__year">Circa 1480 CE</span>
                <h3 className="sr-tl__title">Influence on Guru Nanak</h3>
                <p className="sr-tl__desc">
                  His philosophy deeply influences the early Sikh Gurus.
                  Guru Nanak is believed to have met or studied his
                  works during his travels.
                </p>
              </div>
            </div>

            <div className="sr-tl sr-tl--right">
              <div className="sr-tl__dot" />
              <div className="sr-tl__card" ref={tlRef(7)}>
                <span className="sr-tl__year">Circa 1500 CE</span>
                <h3 className="sr-tl__title">Panch Vani Compiled</h3>
                <p className="sr-tl__desc">
                  His five major works are compiled as the Panch Vani:
                  Sundar Sringar, Dan Parchai, Prem Parchai, Shabdi,
                  and Hathi Parchai.
                </p>
              </div>
            </div>

            <div className="sr-tl sr-tl--left">
              <div className="sr-tl__dot" />
              <div className="sr-tl__card" ref={tlRef(8)}>
                <span className="sr-tl__year">1604 CE</span>
                <h3 className="sr-tl__title">Enshrined in Guru Granth Sahib</h3>
                <p className="sr-tl__desc">
                  Guru Arjan Dev Ji includes 40 of Ravidas Ji&apos;s
                  hymns in the Adi Granth, granting him eternal
                  presence in Sikh scripture.
                </p>
              </div>
            </div>

            <div className="sr-tl sr-tl--right">
              <div className="sr-tl__dot" />
              <div className="sr-tl__card" ref={tlRef(9)}>
                <span className="sr-tl__year">Circa 1520&ndash;28 CE</span>
                <h3 className="sr-tl__title">Mahasamadhi</h3>
                <p className="sr-tl__desc">
                  Attains conscious departure from the body in Varanasi.
                  His samadhi at Seer Govardhanpur becomes an
                  eternal pilgrimage site.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ════════════════════════════════════════════════════
            TEACHINGS
            ════════════════════════════════════════════════════ */}
        <section className="sr-teachings" aria-labelledby="teachings-heading">
          <div className="sr-section-label sr-fade" ref={chRef(7)}>
            <div className="sr-section-label__tag">Philosophy</div>
            <h2 id="teachings-heading" className="sr-section-label__title">
              Core Teachings
            </h2>
            <p className="sr-section-label__subtitle">
              The revolutionary spiritual philosophy that transformed millions.
            </p>
          </div>

          <div className="sr-teachings__grid">
            {/* Teaching 1 */}
            <div className="sr-teach-card" ref={tcRef(0)}>
              <div className="sr-teach-card__icon">
                <i className="fa-solid fa-equals" />
              </div>
              <h3 className="sr-teach-card__title">Equality of All Beings</h3>
              <p className="sr-teach-card__text">
                Sant Ravidas Ji declared that every human being, regardless
                of caste, gender, or birth, has equal access to the divine.
                He condemned the caste system as a human invention that
                has no place in God&apos;s creation.
              </p>
              <div className="sr-teach-card__quote">
                &ldquo;God created all men alike. It is man who has
                created these distinctions.&rdquo;
              </div>
            </div>

            {/* Teaching 2 */}
            <div className="sr-teach-card" ref={tcRef(1)}>
              <div className="sr-teach-card__icon">
                <i className="fa-solid fa-hand-holding-heart" />
              </div>
              <h3 className="sr-teach-card__title">Nam Simran</h3>
              <p className="sr-teach-card__text">
                The constant remembrance of God&apos;s name was the
                central practice Ravidas Ji prescribed. Not as a
                mechanical chant, but as an immersive, loving
                absorption in the divine presence that
                transforms the practitioner from within.
              </p>
              <div className="sr-teach-card__quote">
                &ldquo;Repeat the Name of the Lord with every
                breath, and your heart shall become His
                abode.&rdquo;
              </div>
            </div>

            {/* Teaching 3 */}
            <div className="sr-teach-card" ref={tcRef(2)}>
              <div className="sr-teach-card__icon">
                <i className="fa-solid fa-infinity" />
              </div>
              <h3 className="sr-teach-card__title">Nirguna Bhakti</h3>
              <p className="sr-teach-card__text">
                He worshipped the formless, limitless God &mdash;
                not stone idols or ritual objects. His God is
                Satguru, the eternal truth that pervades all
                creation and resides within every heart,
                beyond the reach of rituals and dogma.
              </p>
              <div className="sr-teach-card__quote">
                &ldquo;I worship not the stone idol, for my
                Lord is beyond all form and
                description.&rdquo;
              </div>
            </div>

            {/* Teaching 4 */}
            <div className="sr-teach-card" ref={tcRef(3)}>
              <div className="sr-teach-card__icon">
                <i className="fa-solid fa-scale-balanced" />
              </div>
              <h3 className="sr-teach-card__title">Social Justice</h3>
              <p className="sr-teach-card__text">
                Ravidas Ji was one of history&apos;s earliest advocates
                for social justice. He opposed the exploitation of
                the poor by the powerful, challenged the monopoly
                of Brahmins on spiritual knowledge, and demanded
                dignity and respect for all labour.
              </p>
              <div className="sr-teach-card__quote">
                &ldquo;One who considers himself superior to
                others is far from God.&rdquo;
              </div>
            </div>

            {/* Teaching 5 */}
            <div className="sr-teach-card" ref={tcRef(4)}>
              <div className="sr-teach-card__icon">
                <i className="fa-solid fa-spa" />
              </div>
              <h3 className="sr-teach-card__title">Inner Purity</h3>
              <p className="sr-teach-card__text">
                He taught that true purity comes from within &mdash;
                from a heart filled with love, compassion, and
                devotion &mdash; not from external rituals,
                bathing in holy rivers, or wearing sacred
                threads. The soul&apos;s cleanliness is the
                only purity that matters.
              </p>
              <div className="sr-teach-card__quote">
                &ldquo;If the heart is impure, no amount of
                bathing in the Ganges will cleanse it.&rdquo;
              </div>
            </div>

            {/* Teaching 6 */}
            <div className="sr-teach-card" ref={tcRef(5)}>
              <div className="sr-teach-card__icon">
                <i className="fa-solid fa-city" />
              </div>
              <h3 className="sr-teach-card__title">Begampura &mdash; The City Without Sorrow</h3>
              <p className="sr-teach-card__text">
                In one of his most celebrated compositions, Ravidas Ji
                envisioned <em>Begampura</em> &mdash; a utopian city
                where there is no suffering, no taxation, no
                fear, no caste, and no sorrow. It is a city of
                divine love that exists within the heart of
                every true devotee.
              </p>
              <div className="sr-teach-card__quote">
                &ldquo;Begampura &mdash; the city without sorrow.
                There is no pain or anxiety there, and no
                one holds authority over another.&rdquo;
              </div>
            </div>
          </div>
        </section>

        {/* ════════════════════════════════════════════════════
            IMPORTANT EVENTS
            ════════════════════════════════════════════════════ */}
        <section className="sr-events" aria-labelledby="events-heading">
          <div className="sr-section-label sr-fade" ref={chRef(8)}>
            <div className="sr-section-label__tag">Landmark Moments</div>
            <h2 id="events-heading" className="sr-section-label__title">
              Important Events
            </h2>
            <p className="sr-section-label__subtitle">
              Pivotal moments that defined the legacy of Sant Ravidas Ji.
            </p>
          </div>

          <div className="sr-events__grid">
            <div className="sr-event-card" ref={evRef(0)}>
              <div className="sr-event-card__num">1</div>
              <div className="sr-event-card__content">
                <h3 className="sr-event-card__title">
                  The Miraculous Feast of Kashi
                </h3>
                <p className="sr-event-card__desc">
                  A Brahmin priest invited Ravidas Ji to a feast but
                  served him in a separate vessel. When Ravidas sat
                  to eat, every other guest&apos;s food turned
                  to inedible substance, while his simple meal
                  remained pure &mdash; revealing that God
                  honours devotion, not caste.
                </p>
              </div>
            </div>

            <div className="sr-event-card" ref={evRef(1)}>
              <div className="sr-event-card__num">2</div>
              <div className="sr-event-card__content">
                <h3 className="sr-event-card__title">
                  Queen Jhali&apos;s Pilgrimage to Kashi
                </h3>
                <p className="sr-event-card__desc">
                  The Rajput Queen of Chittor travelled from her
                  kingdom to Varanasi to accept Sant Ravidas Ji
                  as her spiritual preceptor. Her public devotion
                  to a saint from a so-called lower caste sent
                  shockwaves through medieval Indian society
                  and challenged the foundations of the
                  caste hierarchy.
                </p>
              </div>
            </div>

            <div className="sr-event-card" ref={evRef(2)}>
              <div className="sr-event-card__num">3</div>
              <div className="sr-event-card__content">
                <h3 className="sr-event-card__title">
                  Summoned to the Court of Sikandar Lodi
                </h3>
                <p className="sr-event-card__desc">
                  Jealous Brahmin priests complained to the
                  ruler about Ravidas Ji&apos;s growing
                  influence. When summoned to the court,
                  he answered every accusation with such
                  profound wisdom that the Sultan himself
                  became a listener. The attempt to
                  suppress him became his greatest
                  triumph of public validation.
                </p>
              </div>
            </div>

            <div className="sr-event-card" ref={evRef(3)}>
              <div className="sr-event-card__num">4</div>
              <div className="sr-event-card__content">
                <h3 className="sr-event-card__title">
                  The Divine Garment for Queen Jhali
                </h3>
                <p className="sr-event-card__desc">
                  When Queen Jhali requested a sacred
                  garment (a &ldquo;chadar&rdquo;) from her
                  Guru, Ravidas Ji sent one from Benares.
                  The legend says that when the King
                  attempted to touch it, his hand
                  burned, but the Queen could wear it
                  with bliss &mdash; a sign that the
                  saint&apos;s blessings were beyond
                  mortal authority.
                </p>
              </div>
            </div>

            <div className="sr-event-card" ref={evRef(4)}>
              <div className="sr-event-card__num">5</div>
              <div className="sr-event-card__content">
                <h3 className="sr-event-card__title">
                  Enshrinement in the Guru Granth Sahib
                </h3>
                <p className="sr-event-card__desc">
                  In 1604 CE, Guru Arjan Dev Ji compiled the
                  Adi Granth and included 40 hymns composed
                  by Sant Ravidas Ji alongside the works of
                  the Sikh Gurus, Kabir, Namdev, and other
                  Bhakti saints. This unprecedented honour
                  cemented his place in the eternal
                  spiritual canon of Sikhism, ensuring
                  his words would be sung in gurdwaras
                  worldwide for centuries to come.
                </p>
              </div>
            </div>

            <div className="sr-event-card" ref={evRef(5)}>
              <div className="sr-event-card__num">6</div>
              <div className="sr-event-card__content">
                <h3 className="sr-event-card__title">
                  The Construction of Janam Asthan Mandir
                </h3>
                <p className="sr-event-card__desc">
                  The Guru Ravidas Janam Asthan Mandir was
                  built at his birthplace in Seer
                  Govardhanpur, Varanasi. Today it is one
                  of the most visited pilgrimage sites in
                  North India. Every year, millions of
                  devotees celebrate Guru Ravidas
                  Jayanti here with grand processions,
                  devotional singing, and community
                  feasts.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ════════════════════════════════════════════════════
            LEGACY CLOSING
            ════════════════════════════════════════════════════ */}
        <section className="sr-legacy sr-fade" ref={chRef(9)}>
          <div className="sr-legacy__card">
            <h2 className="sr-legacy__heading">
              A Legacy That Transcends Time
            </h2>
            <p className="sr-legacy__text">
              Sant Ravidas Ji&apos;s life was not merely a story of
              personal spiritual attainment. It was a revolution of
              consciousness &mdash; a declaration that every human
              soul carries within it the same divine spark, regardless
              of the circumstances of birth. His hymns, preserved in
              the Guru Granth Sahib and sung across the world for
              over five centuries, continue to inspire millions to
              walk the path of love, equality, and devotion. He did
              not build temples of stone; he built a temple in the
              hearts of humanity.
            </p>
          </div>
        </section>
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