"use client";

import Shell from "@/components/Shell";

/* ================================================================
   SANT RAVIDAS JI — QUOTES PAGE (placeholder)
   ================================================================ */

const QUOTES = [
  { id: 1, text: "Man is bound by his actions, and by no other bond. O Ravidas, the whole world is entangled in the web of maya; only the Name of the Lord can set it free.", source: "Guru Granth Sahib" },
  { id: 2, text: "If people worship Me with love and devotion, they shall reach Me, O Arjuna; even those who are of evil birth, women, and lower castes.", source: "Guru Granth Sahib" },
  { id: 3, text: "O Ravidas, the world is deluded by doubt and duality. Only those who attain the Name of the Lord are free from this illusion.", source: "Guru Granth Sahib" },
  { id: 4, text: "I am not a Hindu nor a Turk. My body and soul belong to the One who is the Lord of all.", source: "Guru Granth Sahib" },
  { id: 5, text: "Without the Name of the Lord, all religious acts are useless. The whole world is suffering without the Name.", source: "Guru Granth Sahib" },
  { id: 6, text: "The Lord is within all beings; He is not far away. Seek Him within your own heart, says Ravidas.", source: "Guru Granth Sahib" },
];

export default function QuotesPage() {
  return (
    <Shell activePage="Quotes">
      <section className="sr-bhajans-hero" aria-labelledby="quotes-heading" style={{ paddingBottom: "2rem" }}>
        <div className="sr-bhajans-hero__badge"><i className="fa-solid fa-quote-left" /> Timeless Wisdom</div>
        <h1 id="quotes-heading" className="sr-bhajans-hero__heading">Sacred <em>Quotes</em></h1>
        <p className="sr-bhajans-hero__sub">The profound words of Sant Ravidas Ji — immortalised in the Guru Granth Sahib.</p>
      </section>

      <section className="sr-journey" style={{ maxWidth: 760, margin: "0 auto", padding: "2rem 1.5rem 5rem" }}>
        <div className="sr-journey__chapters" style={{ gap: "1.5rem" }}>
          {QUOTES.map((q) => (
            <div key={q.id} className="sr-chapter__quote-card" style={{ opacity: 1, transform: "none" }}>
              <blockquote>{q.text}</blockquote>
              <cite>&mdash; Sant Ravidas Ji &middot; {q.source}</cite>
            </div>
          ))}
        </div>
      </section>
    </Shell>
  );
}