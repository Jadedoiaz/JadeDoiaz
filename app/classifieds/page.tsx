import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { PageHero } from "@/components/PageHero";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = { title: "Classifieds", description: "Moderated community listings for events, education, resources, and professional services." };

export default async function ClassifiedsPage() {
  let listings: Array<{ id: string; title: string; body: string; category: string; city: string | null; region: string | null; published_at: string | null }> = [];
  try { const supabase = await createClient(); const { data } = await supabase.from("classifieds").select("id,title,body,category,city,region,published_at").eq("moderation_status", "APPROVED").order("published_at", { ascending: false }); listings = data ?? []; } catch {}
  return <main><Header /><PageHero kicker="Community board" title="Classifieds, carefully moderated." deck="A member-focused directory for educational events, books, resources, and aligned professional services. Every listing is reviewed before appearing publicly." actions={<Link className="button" href="/classifieds/new">Submit a listing</Link>} /><section className="content-section"><div className="shell classifieds-grid">{listings.length ? listings.map((listing) => <article className="classified-card" key={listing.id}><p className="eyebrow">{listing.category}</p><h2>{listing.title}</h2><p>{listing.body}</p><span>{[listing.city, listing.region].filter(Boolean).join(", ") || "Online / location provided by vendor"}</span></article>) : <div className="empty-state"><p className="eyebrow">Opening collection</p><h2>No approved listings yet.</h2><p>The board is ready. Member submissions will appear here after moderation.</p><Link className="button button-outline" href="/classifieds/new">Submit the first listing</Link></div>}</div></section><Footer /></main>;
}
