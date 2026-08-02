import Link from "next/link";
import { BookPreview } from "@/components/BookPreview";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { NewsletterForm } from "@/components/NewsletterForm";
import { theses } from "@/lib/content";
import { site } from "@/lib/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${site.url}/#jade-doiaz`,
      name: "Jade Doiaz",
      url: site.url,
      email: `mailto:${site.email}`,
      jobTitle: "Sexual Health Educator",
      knowsAbout: ["Healthy intimacy", "Consent", "Relationship communication", "Sexual wellness"]
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: site.url,
      name: site.name,
      description: site.description,
      publisher: { "@id": `${site.url}/#jade-doiaz` }
    },
    {
      "@type": "Organization",
      "@id": `${site.url}/#organization`,
      name: "Jade Doiaz Education",
      url: site.url,
      email: site.email,
      founder: { "@id": `${site.url}/#jade-doiaz` }
    }
  ]
};

export default function Home() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Header />

      <section className="hero section-dark">
        <div className="hero-glow" />
        <div className="shell hero-grid">
          <div className="hero-copy">
            <p className="kicker">Evidence-informed education for embodied lives</p>
            <h1>
              Intimacy deserves <em>better scholarship.</em>
            </h1>
            <p className="hero-deck">
              Jade Doiaz brings lived authority, rigorous research, and candid language together to
              make healthy intimacy more understandable, ethical, and deeply human.
            </p>
            <div className="hero-actions">
              <Link href="#research" className="button">
                Explore the research
              </Link>
              <Link href="/book" className="button button-ghost">
                Open the interactive book
              </Link>
            </div>
            <div className="trust-row" aria-label="Platform principles">
              <span>APA-informed</span>
              <span>Inclusive</span>
              <span>Consent-centered</span>
              <span>18+ education</span>
            </div>
          </div>
          <div className="hero-art" aria-label="Decorative scholarly monogram">
            <div className="orbital orbital-one" />
            <div className="orbital orbital-two" />
            <div className="hero-seal">
              <span>J</span>
              <small>Knowledge · Agency · Connection</small>
            </div>
            <div className="citation-card citation-card-a">
              <small>Field note 03</small>
              <strong>Agency</strong>
              <p>The capacity to choose, communicate, revise, and leave.</p>
            </div>
            <Link href="/sources" className="citation-card citation-card-b citation-card-link">
              <small>Research index</small>
              <strong>Sources</strong>
              <p>Open the reference library and follow the reading trail.</p>
            </Link>
          </div>
        </div>
      </section>

      <section className="manifesto-section" id="about">
        <div className="shell manifesto-grid">
          <p className="section-number">01 / Philosophy</p>
          <div>
            <h2 className="display-quote">
              Clinical does not have to mean cold. Sensual does not have to mean unstudied.
            </h2>
            <div className="two-column-copy">
              <p>
                This platform treats intimacy as a serious area of health, culture, ethics, and
                communication. The work is direct without being reductive, elegant without becoming
                evasive, and grounded in the dignity of adult learners.
              </p>
              <p>
                Jade’s transition from professional Dominatrix to Sexual Health Educator informs a
                rare perspective: one that understands boundaries, negotiation, power, and trust as
                lived practices—not merely abstract terms.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="research-section" id="research">
        <div className="shell">
          <div className="section-heading">
            <div>
              <p className="kicker">The research salon</p>
              <h2>Scholarship made readable.</h2>
            </div>
            <Link href="/library" className="text-link">
              View the complete library →
            </Link>
          </div>
          <div className="thesis-grid">
            {theses.map((thesis, index) => (
              <Link className="thesis-card" href={`/library/${thesis.slug}`} key={thesis.title}>
                <div className="thesis-meta">
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <span>{thesis.read}</span>
                </div>
                <p className="thesis-category">{thesis.category}</p>
                <h3>{thesis.title}</h3>
                <p>{thesis.abstract}</p>
                <div className="citation-line">
                  <span>Includes APA 7 references</span>
                  <span aria-hidden="true">↗</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="book-section">
        <div className="shell book-grid">
          <div className="book-copy">
            <p className="kicker">Digital interactive book</p>
            <h2>A guide you can move through—not merely scroll past.</h2>
            <p>
              Specialized educational guides become tactile digital objects, with animated page
              turns, chapter progress, citations, bookmarks, audio-ready annotations, and member-only
              expansions.
            </p>
            <ul className="feature-list">
              <li>Physical page-flip animation with reduced-motion support</li>
              <li>Keyboard, touch, and button navigation</li>
              <li>Structured chapters ready for CMS content</li>
            </ul>
            <Link href="/book" className="button">
              Experience the simulator
            </Link>
          </div>
          <BookPreview />
        </div>
      </section>

      <section className="membership-section" id="membership">
        <div className="shell">
          <div className="section-heading centered-heading">
            <div>
              <p className="kicker">Membership</p>
              <h2>Choose how deeply you want to study.</h2>
              <p className="heading-deck">
                Begin with selected public essays or unlock the full library, guides, profile tools,
                and member experiences.
              </p>
            </div>
          </div>
          <div className="tier-grid">
            <article className="tier-card">
              <p className="tier-label">Free</p>
              <div className="price-row"><strong>$0</strong><span>/ month</span></div>
              <p>A thoughtful introduction to Jade’s work.</p>
              <ul>
                <li>Selected public theses</li>
                <li>Newsletter and new-release notices</li>
                <li>Limited interactive-guide previews</li>
                <li>Basic member profile</li>
              </ul>
              <Link className="button button-ghost-dark" href="/sign-up">Create free account</Link>
            </article>
            <article className="tier-card featured-tier">
              <div className="recommended">Recommended</div>
              <p className="tier-label">Vibe</p>
              <div className="price-row"><strong>$9.55</strong><span>/ month</span></div>
              <p>The complete educational membership.</p>
              <ul>
                <li>Full premium thesis library</li>
                <li>Complete interactive books and guides</li>
                <li>Up to 20 profile photos</li>
                <li>Credits, tokens, and member rewards</li>
                <li>Member classifieds access</li>
              </ul>
              <Link className="button" href="/membership#join">Join Vibe</Link>
              <small>Secure recurring billing powered by Stripe.</small>
            </article>
          </div>
        </div>
      </section>

      <section className="classifieds-section" id="classifieds">
        <div className="shell classifieds-grid">
          <div>
            <p className="kicker">Curated classifieds</p>
            <h2>Thoughtful connections, opportunities, and services.</h2>
          </div>
          <div className="classified-stack">
            {[
              ["EDUCATION", "Seeking guest facilitator for a consent workshop"],
              ["COMMUNITY", "Atlanta discussion salon: relational communication"],
              ["PROFESSIONAL", "Trauma-informed designer available for wellness brands"]
            ].map(([tag, title]) => (
              <article key={title} className="classified-item">
                <span>{tag}</span>
                <h3>{title}</h3>
                <Link href="/classifieds" className="classified-open" aria-label={`Open ${title}`}>↗</Link>
              </article>
            ))}
            <p className="safety-note">
              Listings are moderated, reportable, and governed by a strict adult-safety and
              anti-exploitation policy.
            </p>
          </div>
        </div>
      </section>

      <section className="newsletter-section">
        <div className="shell newsletter-grid">
          <div>
            <p className="kicker">Private correspondence</p>
            <h2>Notes on intimacy, culture, and embodied intelligence.</h2>
          </div>
          <div>
            <p>
              Receive new thesis releases, salon letters, guide excerpts, and invitations. No
              sensationalism. No shame. Unsubscribe at any time.
            </p>
            <NewsletterForm />
          </div>
        </div>
      </section>

      <section className="ad-section">
        <div className="shell ad-card">
          <div>
            <p className="kicker">Aligned partnerships</p>
            <h2>Offer an ad placement.</h2>
            <p>
              Ethical educators, wellness brands, publishers, clinicians, and event producers may
              propose placements for review. Every offer is assessed for audience fit and evidence
              quality.
            </p>
          </div>
          <a className="button button-light" href={`mailto:${site.email}?subject=Ad%20Space%20Offer`}>
            Submit an ad-space offer
          </a>
        </div>
      </section>

      <Footer />
    </main>
  );
}
