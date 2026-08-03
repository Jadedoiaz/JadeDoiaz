import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { PortableArticle } from "@/components/PortableArticle";
import { blogPosts, getBlogPost } from "@/lib/blog";
import { getSources } from "@/lib/content";
import { getSanityPost } from "@/lib/sanity/content";
import { createClient } from "@/lib/supabase/server";

export const dynamicParams = true;
export function generateStaticParams() { return blogPosts.map((post) => ({ slug: post.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const slug = (await params).slug;
  const live = await getSanityPost(slug);
  const fallback = getBlogPost(slug);
  const title = live?.seo?.title ?? live?.title ?? fallback?.title;
  const description = live?.seo?.description ?? live?.excerpt ?? fallback?.excerpt;
  if (!title) return {};
  return {
    title,
    description,
    robots: live?.seo?.noIndex ? { index: false, follow: false } : undefined,
    alternates: { canonical: `/blog/${slug}` },
    openGraph: { type: "article", url: `/blog/${slug}`, title, description },
    twitter: { card: "summary_large_image", title, description }
  };
}
export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const slug = (await params).slug; const live = await getSanityPost(slug); const fallback = getBlogPost(slug); if (!live && !fallback) notFound();
  let isVibe = false;
  try { const supabase = await createClient(); const { data: userData } = await supabase.auth.getUser(); if (userData.user) { const { data } = await supabase.from("memberships").select("tier,stripe_status").eq("profile_id", userData.user.id).single(); isVibe = data?.tier === "VIBE" && ["active", "trialing", "past_due"].includes(data?.stripe_status ?? ""); } } catch {}
  const gated = live?.accessLevel === "vibe" && !isVibe;
  const title = live?.title ?? fallback!.title; const excerpt = live?.excerpt ?? fallback!.excerpt;
  return <main className="luxury-page article-page"><Header /><article><header className="blog-article-hero"><div className="shell narrow-shell"><Link href="/blog" className="text-link">← All essays</Link><p className="eyebrow">{live?.categories?.[0] ?? fallback!.eyebrow}</p><h1>{title}</h1><p className="article-abstract">{excerpt}</p><div className="article-meta"><span>{live?.publishedAt ? new Date(live.publishedAt).toLocaleDateString() : fallback!.published}</span><span>{live?.readingTime ? `${live.readingTime} min read` : fallback!.read}</span><span>By {live?.author ?? "Jade Doiaz"}</span></div></div></header><section className="article-body-section"><div className="shell article-layout"><aside className="article-aside"><p>Educational commentary</p><span>Not medical or therapeutic advice.</span><Link href="/membership">Explore membership →</Link></aside><div className="article-copy">{gated ? <div className="member-gate"><p className="eyebrow">Vibe members</p><h2>This essay is part of the complete library.</h2><p>Sign in with an active Vibe membership to read the full article and references.</p><Link className="button" href="/membership#join">Unlock Vibe</Link></div> : live?.body?.length ? <PortableArticle value={live.body} /> : fallback!.sections.map((section, index) => <section key={index}>{section.heading && <h2>{section.heading}</h2>}{section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</section>)}{!gated && live?.citations?.length ? <section className="references-section"><p className="eyebrow">References</p><h2>Further reading</h2>{live.citations.map((source) => <p key={source._id} className="apa-reference">{source.url ? <a href={source.url} target="_blank" rel="noreferrer">{source.apa ?? source.title}</a> : source.apa ?? source.title}</p>)}</section> : null}{!gated && !live && fallback?.sourceIds?.length ? <section className="references-section"><p className="eyebrow">References</p><h2>Further reading</h2>{getSources(fallback.sourceIds).map((source) => <p key={source.id} className="apa-reference">{source.href ? <a href={source.href} target="_blank" rel="noreferrer">{source.apa}</a> : source.apa}</p>)}</section> : null}</div></div></section></article><Footer /></main>;
}
