import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { PageHero } from "@/components/PageHero";
import { theses } from "@/lib/content";

export const metadata: Metadata = {
  title: "Research Library",
  description: "Browse readable, APA-informed theses about consent, communication, healthy intimacy, trust, and relational health."
};

export default function LibraryPage() {
  return (
    <main>
      <Header />
      <PageHero
        kicker="Research library"
        title="Scholarship made readable."
        deck="Each thesis translates research into direct, dignified language for adult learners. Public essays are open; premium essays display their Vibe access level before checkout."
        actions={
          <>
            <Link href="/sources" className="button">Browse the source index</Link>
            <Link href="/membership" className="button button-ghost">Compare membership</Link>
          </>
        }
      />

      <section className="content-section">
        <div className="shell">
          <div className="library-toolbar">
            <div>
              <p className="kicker">Current collection</p>
              <h2>{theses.length} starter theses</h2>
            </div>
            <p>The production count will come directly from Sanity once Jade’s full archive is imported.</p>
          </div>
          <div className="library-grid">
            {theses.map((thesis, index) => (
              <Link href={`/library/${thesis.slug}`} className="library-card" key={thesis.slug}>
                <div className="thesis-meta">
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <span className={`access-badge ${thesis.access}`}>{thesis.access === "free" ? "Free" : "Vibe"}</span>
                </div>
                <p className="thesis-category">{thesis.category}</p>
                <h2>{thesis.title}</h2>
                <p>{thesis.abstract}</p>
                <div className="citation-line">
                  <span>{thesis.read} · APA references</span>
                  <span aria-hidden="true">Read →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
