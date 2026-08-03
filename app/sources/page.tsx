import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { PageHero } from "@/components/PageHero";
import { sources } from "@/lib/content";

export const metadata: Metadata = {
  title: "Source Index",
  description: "APA-style references used throughout the Jade Doiaz research library."
};

export default function SourcesPage() {
  return (
    <main>
      <Header />
      <PageHero
        kicker="Reference library"
        title="Follow the reading trail."
        deck="This index shows the starter references currently wired into the test build. The earlier ‘124 sources’ number was decorative placeholder copy and has been removed until the full CMS archive is imported."
        actions={<Link href="/library" className="button">Return to the theses</Link>}
      />
      <section className="content-section">
        <div className="shell source-layout">
          <aside className="source-aside">
            <p className="kicker">Current test count</p>
            <strong>{sources.length}</strong>
            <p>Structured source records. The public count will update from Sanity rather than being typed into the homepage.</p>
          </aside>
          <div className="source-list">
            {sources.map((source, index) => (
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
