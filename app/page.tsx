import Link from "next/link";
import { BookPreview } from "@/components/BookPreview";
import { Footer } from "@/components/Footer";
import { GoldFlourish } from "@/components/GoldFlourish";
import { Header } from "@/components/Header";
import { LuxuryIcon } from "@/components/LuxuryIcon";
import { NewsletterForm } from "@/components/NewsletterForm";
import { blogPosts } from "@/lib/blog";
import { sources, theses } from "@/lib/content";
import { site } from "@/lib/site";

const salonCards = [
  { icon: "book" as const, title: "Consent Is a Clinical Conversation", body: "Exploring consent beyond checkboxes—through communication, ethics, and agency.", href: "/blog/consent-is-a-clinical-conversation" },
  { icon: "brain" as const, title: "Power Exchange & Mental Health", body: "What responsible scholarship reveals about dynamics, safety, and psychological wellbeing.", href: "/blog/power-exchange-and-mental-health" },
  { icon: "heart" as const, title: "Attachment Styles in Intimacy", body: "How relational patterns shape adult desire, boundaries, and repair.", href: "/blog/attachment-styles-are-not-destiny" },
  { icon: "search" as const, title: "The Science of Sexual Confidence", body: "Evidence-informed approaches to self-trust, embodiment, and communication.", href: "/blog/the-science-of-sexual-confidence" }
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Person", "@id": `${site.url}/#jade-doiaz`, name: "Jade Doiaz", url: site.url, email: `mailto:${site.email}`, jobTitle: "Sexual Health Educator" },
    { "@type": "WebSite", "@id": `${site.url}/#website`, url: site.url, name: site.name, description: site.description, publisher: { "@id": `${site.url}/#jade-doiaz` } },
    { "@type": "Organization", "@id": `${site.url}/#organization`, name: "Jade Doiaz Education", url: site.url, email: site.email, founder: { "@id": `${site.url}/#jade-doiaz` } }
  ]
};

export default function Home() {
  const featuredPosts = blogPosts.slice(0, 3);

  return (
    <main className="luxury-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\u003c") }} />
      <Header />

      <section className="luxury-hero" id="home">
        <div className="bokeh bokeh-one" /><div className="bokeh bokeh-two" />
        <div className="shell luxury-hero-grid">
          <div className="luxury-hero-copy">
            <p className="eyebrow">Evidence-informed education for embodied lives</p>
            <h1>Scholarship<br />Made Readable</h1>
            <div className="ornament-rule"><span /></div>
            <p className="hero-deck">Bridging research and real life to cultivate healthy intimacy, empowerment, and informed decision-making.</p>
            <div className="hero-actions">
              <Link className="button button-outline" href="/salon">Explore the Salon <span>→</span></Link>
              <Link className="text-link" href="/blog">Read the latest essays</Link>
            </div>
          </div>
          <aside className="credential-panel">
            <div className="corner corner-tl"/><div className="corner corner-tr"/><div className="corner corner-bl"/><div className="corner corner-br"/>
            <p className="credential-title">Former Dominatrix.<br />Sexual Health Educator.<br />Researcher. Author.</p>
            <div className="ornament-rule centered-rule"><span /></div>
            <p>Evidence-based guidance.<br />Embodied wisdom.<br />Human-first always.</p>
            <div className="infinity-mark">∞</div>
          </aside>
        </div>
        <GoldFlourish />
      </section>

      <section className="salon-section" id="salon">
        <div className="shell">
          <header className="ornate-heading">
            <p className="eyebrow">Featured</p>
            <h2><span />Research Salon<span /></h2>
            <p>Essays and deep dives into the science, culture, and ethics of intimacy.</p>
          </header>
          <div className="salon-card-grid">
            {salonCards.map((card) => (
              <Link className="salon-card" href={card.href} key={card.title}>
                <LuxuryIcon name={card.icon} />
                <h3>{card.title}</h3>
                <p>{card.body}</p>
                <span className="card-link">Read more →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="home-split-section">
        <div className="shell home-split-grid">
          <div className="home-panel membership-home-panel">
            <header className="ornate-heading compact-heading">
              <p className="eyebrow">Join the community</p>
              <h2><span />Membership<span /></h2>
            </header>
            <div className="home-tier-grid">
              <article className="home-tier-card">
                <p className="tier-label">Free Tier</p>
                <div className="price-row"><strong>$0</strong><span>/month</span></div>
                <ul><li>Selected public articles</li><li>Monthly newsletter</li><li>Publication updates</li><li>Community preview</li></ul>
                <Link href="/sign-up" className="button button-outline full-button">Join Free</Link>
              </article>
              <article className="home-tier-card featured-home-tier">
                <div className="most-popular">Most Popular</div>
                <p className="tier-label">Vibe Tier</p>
                <div className="price-row"><strong>$9.55</strong><span>/month</span></div>
                <ul><li>All Free Tier benefits</li><li>Premium research library</li><li>Interactive educational guide</li><li>Classifieds and profile tools</li></ul>
                <Link href="/join-vibe" className="button full-button">Join Vibe Tier</Link>
              </article>
            </div>
            <p className="microcopy">Stripe checkout is currently in test mode. Test cards create no real charge.</p>
          </div>

          <div className="home-panel book-home-panel">
            <header className="ornate-heading compact-heading"><p className="eyebrow">Featured</p><h2><span />Interactive Educational Guide<span /></h2></header>
            <div className="book-feature-grid">
              <BookPreview />
              <div className="book-feature-copy">
                <h3>The Architecture of Intimacy</h3>
                <p>An interactive guide to agency, consent, boundaries, responsiveness, repair, and the agreements that make closeness possible.</p>
                <ul className="icon-list"><li>Page-turning interactive format</li><li>Reflection prompts and practical language</li><li>Research-informed principles</li><li>Accessible on desktop and mobile</li></ul>
                <Link className="button button-outline" href="/book">Explore the Guide <span>→</span></Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="editorial-section">
        <div className="shell editorial-grid">
          <div>
            <header className="ornate-heading left-heading"><p className="eyebrow">From the blog</p><h2>Essays & Field Notes</h2><p>Readable commentary where scholarship meets lived experience.</p></header>
            <div className="blog-preview-list">
              {featuredPosts.map((post) => (
                <Link href={`/blog/${post.slug}`} className="blog-preview" key={post.slug}>
                  <span>{post.eyebrow}</span><h3>{post.title}</h3><p>{post.excerpt}</p><small>{post.read} · Read article →</small>
                </Link>
              ))}
            </div>
            <Link className="button button-outline" href="/blog">Visit the Blog <span>→</span></Link>
          </div>
          <aside className="advertise-teaser">
            <p className="eyebrow">Aligned partnerships</p>
            <LuxuryIcon name="spark" />
            <h2>Advertise with intention.</h2>
            <p>Propose a scholarly, wellness, publishing, hospitality, cultural, design, or adult-oriented partnership for consideration across the site and newsletter.</p>
            <ul><li>Editorially reviewed proposals</li><li>Clear placement and disclosure</li><li>No exploitative or misleading offers</li></ul>
            <Link className="button" href="/advertise">Submit an Ad Space Proposal</Link>
          </aside>
        </div>
      </section>

      <section className="lower-split-section">
        <div className="shell lower-split-grid">
          <div className="library-summary">
            <header className="ornate-heading compact-heading"><p className="eyebrow">Library & sources</p><h2>Scholarly. Cited. Curated.</h2><p>Access research entries, evidence-informed articles, and APA-formatted sources.</p></header>
            <div className="stats-row">
              <div><LuxuryIcon name="cap" /><strong>{sources.length}+</strong><span>Published sources</span></div>
              <div><LuxuryIcon name="book" /><strong>{theses.length}+</strong><span>Research entries</span></div>
              <div><LuxuryIcon name="quote" /><strong>APA 7</strong><span>Reference format</span></div>
            </div>
            <Link href="/library" className="button button-outline">Browse the Library <span>→</span></Link>
          </div>
          <div className="newsletter-home">
            <header className="ornate-heading compact-heading"><p className="eyebrow">Stay informed</p><h2><span />Newsletter<span /></h2><p>Evidence-informed insights, new research, and exclusive correspondence—delivered deliberately.</p></header>
            <NewsletterForm compact />
            <p className="privacy-note"><LuxuryIcon name="shield" /> We respect your privacy. Unsubscribe at any time.</p>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
