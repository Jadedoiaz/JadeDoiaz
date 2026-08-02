import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { NewsletterForm } from "@/components/NewsletterForm";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Newsletter",
  description: "Subscribe to Jade Doiaz’s Salon correspondence and new research notices."
};

export default function NewsletterPage() {
  return (
    <main>
      <Header />
      <PageHero
        kicker="Private correspondence"
        title="The Salon, delivered deliberately."
        deck="Receive research releases, reading notes, interactive-guide excerpts, and occasional invitations."
      />
      <section className="content-section">
        <div className="shell narrow-shell signup-panel">
          <p className="kicker">Join the list</p>
          <h2>One address. Clear consent. Easy departure.</h2>
          <p>In connected mode, this form creates a Resend contact and adds it to the configured newsletter segment. Broadcasts are then written and sent from the Resend dashboard.</p>
          <NewsletterForm />
        </div>
      </section>
      <Footer />
    </main>
  );
}
