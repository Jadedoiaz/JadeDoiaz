import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { PageHero } from "@/components/PageHero";
import { sources } from "@/lib/content";
import { getSanityCitations } from "@/lib/sanity/content";

export const metadata: Metadata = {
  title: "Source Index",
  description: "APA-style references used throughout the Jade Doiaz research library and educational essays."
};

export default async function SourcesPage() {
  const live = await getSanityCitations();
  const records = live.length
    ? live.map((source) => ({
        id: source._id,
        topic: source.publication ?? source.sourceType ?? "Reference",
        type: source.sourceType ?? "source",
        apa: source.apa ?? source.title ?? "Untitled reference",
        href: source.url ?? (source.doi ? `https://doi.org/${source.doi.replace(/^https?:\/\/(dx\.)?doi\.org\//, "")}` : undefined)
      }))
    : sources;

  return (
    <main>
      <Header />
      <PageHero
        kicker="Reference library"
        title="Follow the reading trail."
        deck="The source index gathers the reports, books, chapters, and peer-reviewed research used throughout the library. Citations are presented in APA style and link to an authoritative publication, abstract, or catalog record whenever one is available."
        actions={<Link href="/library" className="button">Return to the library</Link>}
      />
      <section className="content-section">
        <div className="shell source-layout">
          <aside className="source-aside">
            <p className="kicker">Published references</p>
            <strong>{records.length}</strong>
            <p>Sources currently cited across essays, research entries, and educational guides. The collection grows as new work is published.</p>
          </aside>
          <div className="source-list">
            {records.map((source, index) => (
              <article className="source-item" key={source.id} id={source.id}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <p>{source.topic} · {source.type}</p>
                  <h2>
                    {source.href ? (
                      <a href={source.href} target="_blank" rel="noreferrer">
                        {source.apa}
                      </a>
                    ) : source.apa}
                  </h2>
                </div>
                {source.href ? (
                  <a href={source.href} target="_blank" rel="noreferrer" aria-label={`Open source ${index + 1}`}>
                    ↗
                  </a>
                ) : <span />}
              </article>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
