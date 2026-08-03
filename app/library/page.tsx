import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { PageHero } from "@/components/PageHero";
import { theses } from "@/lib/content";
import { getSanityResearch } from "@/lib/sanity/content";

const description = "Browse readable, APA-informed research about consent, communication, healthy intimacy, trust, and relational health.";
export const metadata: Metadata = {
  title: "Research Library",
  description,
  alternates: { canonical: "/library" },
  openGraph: { type: "website", url: "/library", title: "Research Library | Jade Doiaz", description },
  twitter: { card: "summary_large_image", title: "Research Library | Jade Doiaz", description }
};
export default async function LibraryPage() {
  const live = await getSanityResearch();
  const entries = live.length ? live.map((item) => ({ slug: item.slug, title: item.title, abstract: item.summary ?? "", category: item.topic ?? "Research", access: item.accessLevel ?? "free", read: `${item.citationCount ?? 0} references` })) : theses;
  return <main><Header /><PageHero kicker="Research library" title="Scholarship made readable." deck="Each entry translates research into direct, dignified language for adult learners. Public essays are open; premium essays display their Vibe access level before checkout." actions={<><Link href="/sources" className="button">Browse the source index</Link><Link href="/membership" className="button button-ghost">Compare membership</Link></>} /><section className="content-section"><div className="shell"><div className="library-toolbar"><div><p className="kicker">Current collection</p><h2>{entries.length} research entries</h2></div><p>New work is added as sources are reviewed and translated into practical, plain-language analysis.</p></div><div className="library-grid">{entries.map((entry, index) => <Link href={`/library/${entry.slug}`} className="library-card" key={entry.slug}><div className="thesis-meta"><span>{String(index + 1).padStart(2, "0")}</span><span className={`access-badge ${entry.access}`}>{entry.access === "free" ? "Free" : "Vibe"}</span></div><p className="thesis-category">{entry.category}</p><h2>{entry.title}</h2><p>{entry.abstract}</p><div className="citation-line"><span>{entry.read}</span><span>Read →</span></div></Link>)}</div></div></section><Footer /></main>;
}
