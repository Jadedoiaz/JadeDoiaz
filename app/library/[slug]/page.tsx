import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { PortableArticle } from "@/components/PortableArticle";
import { getSources, getThesis, theses } from "@/lib/content";
import { getSanityResearchEntry } from "@/lib/sanity/content";
import { createClient } from "@/lib/supabase/server";

export const dynamicParams = true;
export function generateStaticParams() { return theses.map((thesis) => ({ slug: thesis.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const slug = (await params).slug;
  const live = await getSanityResearchEntry(slug);
  const fallback = getThesis(slug);
  const title = live?.seo?.title ?? live?.title ?? fallback?.title;
  const description = live?.seo?.description ?? live?.summary ?? fallback?.abstract;
  if (!title) return {};
  return {
    title,
    description,
    robots: live?.seo?.noIndex ? { index: false, follow: false } : undefined,
    alternates: { canonical: `/library/${slug}` },
    openGraph: { type: "article", url: `/library/${slug}`, title, description },
    twitter: { card: "summary_large_image", title, description }
  };
}
export default async function ThesisPage({ params }: { params: Promise<{ slug: string }> }) {
  const slug = (await params).slug; const live = await getSanityResearchEntry(slug); const fallback = getThesis(slug); if (!live && !fallback) notFound();
  let isVibe = false; try { const supabase = await createClient(); const { data: userData } = await supabase.auth.getUser(); if (userData.user) { const { data } = await supabase.from("memberships").select("tier,stripe_status").eq("profile_id", userData.user.id).single(); isVibe = data?.tier === "VIBE" && ["active", "trialing", "past_due"].includes(data?.stripe_status ?? ""); } } catch {}
  const access = live?.accessLevel ?? fallback!.access; const gated = access === "vibe" && !isVibe; const title = live?.title ?? fallback!.title; const summary = live?.summary ?? fallback!.abstract; const topic = live?.topic ?? fallback!.category;
  return <main className="article-page"><Header /><header className="article-hero section-dark"><div className="shell article-hero-inner"><Link href="/library" className="text-link">← Research library</Link><p className="kicker">{topic}</p><h1>{title}</h1><p className="article-abstract">{summary}</p><div className="article-access-row"><span className={`access-badge ${access}`}>{access === "free" ? "Public research" : isVibe ? "Vibe access active" : "Vibe members"}</span></div></div></header><article className="article-body shell"><aside className="article-aside"><p>Educational edition</p><span>APA 7 references</span><span>{live?.reviewedAt ? `Reviewed ${new Date(live.reviewedAt).toLocaleDateString()}` : "Readable research"}</span><Link href="/sources">Full source index</Link></aside><div className="article-copy">{gated ? <div className="member-gate"><p className="kicker">Vibe continuation</p><h2>The complete article is reserved for members.</h2><p>Create an account or activate Vibe to continue reading the full research analysis and citations.</p><Link href="/membership#join" className="button">View Vibe membership</Link></div> : live?.body?.length ? <PortableArticle value={live.body} /> : fallback!.sections.map((section) => <section key={section.heading}><h2>{section.heading}</h2>{section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</section>)}{!gated && live?.citations?.length ? <section className="references-section"><p className="kicker">References</p><h2>APA-style reading trail</h2><ol>{live.citations.map((reference) => <li key={reference._id}>{reference.url ? <a href={reference.url} target="_blank" rel="noreferrer">{reference.apa ?? reference.title}</a> : reference.apa ?? reference.title}</li>)}</ol></section> : null}{!gated && !live && fallback ? <section className="references-section"><p className="kicker">References</p><h2>APA-style reading trail</h2><ol>{getSources(fallback.sourceIds).map((reference) => <li key={reference.id}>{reference.href ? <a href={reference.href} target="_blank" rel="noreferrer">{reference.apa}</a> : reference.apa}</li>)}</ol></section> : null}</div></article><Footer /></main>;
}
