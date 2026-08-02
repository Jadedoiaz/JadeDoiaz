import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { blogPosts, getBlogPost } from "@/lib/blog";
import { getSources } from "@/lib/content";

export function generateStaticParams() { return blogPosts.map((post) => ({ slug: post.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const post = getBlogPost((await params).slug);
  return post ? { title: post.title, description: post.excerpt, alternates: { canonical: `/blog/${post.slug}` } } : {};
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const post = getBlogPost((await params).slug);
  if (!post) notFound();
  const article = post!;
  const references = article.sourceIds ? getSources(article.sourceIds) : [];

  return (
    <main className="luxury-page article-page">
      <Header />
      <article>
        <header className="blog-article-hero">
          <div className="shell narrow-shell">
            <Link href="/blog" className="text-link">← All essays</Link>
            <p className="eyebrow">{article.eyebrow}</p>
            <h1>{article.title}</h1>
            <p className="article-abstract">{article.excerpt}</p>
            <div className="article-meta"><span>{article.published}</span><span>{article.read}</span><span>By Jade Doiaz</span></div>
          </div>
        </header>
        <section className="article-body-section">
          <div className="shell article-layout">
            <aside className="article-aside"><p>Educational commentary</p><span>Not medical or therapeutic advice.</span><Link href="/membership">Explore membership →</Link></aside>
            <div className="article-copy">
              {article.sections.map((section, index) => <section key={index}>{section.heading && <h2>{section.heading}</h2>}{section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</section>)}
              {references.length > 0 && <section className="references-section"><p className="eyebrow">References</p><h2>Further reading</h2>{references.map((source) => <p key={source.id} className="apa-reference">{source.apa}</p>)}<Link href="/sources" className="button button-outline">Open the source index</Link></section>}
            </div>
          </div>
        </section>
      </article>
      <Footer />
    </main>
  );
}
