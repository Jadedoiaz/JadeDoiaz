import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { getSources, getThesis, theses } from "@/lib/content";

export function generateStaticParams() {
  return theses.map((thesis) => ({ slug: thesis.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const thesis = getThesis(slug);
  if (!thesis) return {};
  return { title: thesis.title, description: thesis.abstract };
}

export default async function ThesisPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const thesis = getThesis(slug);
  if (!thesis) notFound();
  const article = thesis!;
  const references = getSources(article.sourceIds);

  return (
    <main className="article-page">
      <Header />
      <header className="article-hero section-dark">
        <div className="shell article-hero-inner">
          <Link href="/library" className="text-link">← Research library</Link>
          <p className="kicker">{article.category} · {article.read}</p>
          <h1>{article.title}</h1>
          <p className="article-abstract">{article.abstract}</p>
          <div className="article-access-row">
            <span className={`access-badge ${article.access}`}>{article.access === "free" ? "Public thesis" : "Vibe sample"}</span>
            {article.access === "vibe" ? <Link href="/membership#join">Unlock complete membership →</Link> : null}
          </div>
        </div>
      </header>

      <article className="article-body shell">
        <aside className="article-aside">
          <p>Educational edition</p>
          <span>APA 7 references</span>
          <span>Reviewed sample copy</span>
          <Link href="/sources">Full source index</Link>
        </aside>
        <div className="article-copy">
          {article.sections.map((section) => (
            <section key={section.heading}>
              <h2>{section.heading}</h2>
              {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </section>
          ))}

          {article.access === "vibe" ? (
            <div className="member-gate">
              <p className="kicker">Vibe continuation</p>
              <h2>The live article continues for members.</h2>
              <p>This test build shows the article structure and citation treatment. Supabase session checks will control the full premium text after authentication is connected.</p>
              <Link href="/membership#join" className="button">View Vibe membership</Link>
            </div>
          ) : null}

          <section className="references-section">
            <p className="kicker">References</p>
            <h2>APA-style reading trail</h2>
            <ol>
              {references.map((reference) => (
                <li key={reference.id}>
                  {reference.href ? <a href={reference.href} target="_blank" rel="noreferrer">{reference.apa}</a> : reference.apa}
                </li>
              ))}
            </ol>
          </section>
        </div>
      </article>
      <Footer />
    </main>
  );
}
