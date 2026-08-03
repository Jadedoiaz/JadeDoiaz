import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { PageHero } from "@/components/PageHero";
import { blogPosts } from "@/lib/blog";
import { getSanityPosts } from "@/lib/sanity/content";

const description = "Essays and field notes by Jade Doiaz on healthy intimacy, consent, communication, power, and relational wellbeing.";
export const metadata: Metadata = {
  title: "Blog",
  description,
  alternates: { canonical: "/blog" },
  openGraph: { type: "website", url: "/blog", title: "Essays & Field Notes | Jade Doiaz", description },
  twitter: { card: "summary_large_image", title: "Essays & Field Notes | Jade Doiaz", description }
};
export default async function BlogPage() {
  const live = await getSanityPosts();
  const posts = live.length ? live.map((post) => ({ slug: post.slug, title: post.title, excerpt: post.excerpt ?? "", published: post.publishedAt ? new Date(post.publishedAt).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }) : "Recently published", read: post.readingTime ? `${post.readingTime} min read` : "Essay", eyebrow: post.categories?.[0] ?? "Field notes", access: post.accessLevel ?? "free" })) : blogPosts.map((post) => ({ ...post, access: "free" as const }));
  const [featured, ...rest] = posts;
  return <main className="luxury-page"><Header /><PageHero kicker="Essays & field notes" title="Scholarship, without the fog." deck="Readable commentary on healthy intimacy, consent, power, communication, embodiment, and relational life." /><section className="content-section"><div className="shell blog-index">{featured ? <Link href={`/blog/${featured.slug}`} className="featured-post"><div><p className="eyebrow">Featured essay · {featured.access === "vibe" ? "Vibe" : "Free"}</p><h2>{featured.title}</h2><p>{featured.excerpt}</p><span>{featured.published} · {featured.read}</span></div><strong>Read the essay →</strong></Link> : <div className="empty-state"><h2>No essays are available.</h2><p>Please return soon or explore the research library.</p></div>}<div className="blog-index-grid">{rest.map((post) => <Link className="blog-index-card" href={`/blog/${post.slug}`} key={post.slug}><p className="eyebrow">{post.eyebrow} · {post.access === "vibe" ? "Vibe" : "Free"}</p><h2>{post.title}</h2><p>{post.excerpt}</p><span>{post.published} · {post.read}</span></Link>)}</div></div></section><Footer /></main>;
}
