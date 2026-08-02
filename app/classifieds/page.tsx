import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Classifieds",
  description: "A moderated member space for adult educational, professional, and community listings."
};

const listings = [
  ["Education", "Seeking guest facilitator for a consent workshop", "A moderated example listing for an adult education program."],
  ["Community", "Atlanta discussion salon: relational communication", "A sample community listing showing location, purpose, and member-only details."],
  ["Professional", "Trauma-informed designer available for wellness brands", "A sample professional-services listing pending profile and moderation connections."]
];

export default function ClassifiedsPage() {
  return (
    <main>
      <Header />
      <PageHero
        kicker="Curated classifieds"
        title="Connection with standards."
        deck="Listings will be member-submitted, identity-aware, reportable, and reviewed under a strict adult-safety and anti-exploitation policy."
        actions={<Link href="/membership" className="button">See member access</Link>}
      />
      <section className="content-section">
        <div className="shell listing-page-grid">
          <aside className="listing-policy">
            <p className="kicker">Test-mode policy</p>
            <h2>Examples only</h2>
            <p>No public submission form is active yet. Supabase authentication, moderation queues, reporting, expiration dates, and audit logs must be connected before real listings are accepted.</p>
          </aside>
          <div className="listing-cards">
            {listings.map(([category, title, description]) => (
              <article className="listing-card" key={title}>
                <p>{category}</p>
                <h2>{title}</h2>
                <p>{description}</p>
                <span>Member details unavailable in preview</span>
              </article>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
