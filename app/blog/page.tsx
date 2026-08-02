import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { PageHero } from "@/components/PageHero";
import { blogPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog",
  description: "Essays and field notes by Jade Doiaz on healthy intimacy, consent, communication, power, and relational wellbeing."
};

export default function BlogPage() {
  const [featured, ...rest] = blogPosts;
  return (
    <main className="luxury-page">
      <Header />
      <PageHero kicker="Essays & field notes" title="Scholarship, without the fog." deck="Readable commentary on healthy intimacy, consent, power, communication, embodiment, and relational life." />
      <section className="content-section">
        <div className="shell blog-index">
          <Link href={`/blog/${featured.slug}`} className="featured-post">
            <div><p className="eyebrow">Featured essay</p><h2>{featured.title}</h2><p>{featured.excerpt}</p><span>{featured.published} · {featured.read}</span></div>
            <strong>Read the essay →</strong>
          </Link>
          <div className="blog-index-grid">
            {rest.map((post) => (
              <Link className="blog-index-card" href={`/blog/${post.slug}`} key={post.slug}>
                <p className="eyebrow">{post.eyebrow}</p><h2>{post.title}</h2><p>{post.excerpt}</p><span>{post.published} · {post.read}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
