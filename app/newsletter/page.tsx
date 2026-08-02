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
    <main className="luxury-page">
      <Header />
      <PageHero kicker="Private correspondence" title="The Salon, delivered deliberately." deck="Receive research releases, reading notes, interactive-guide excerpts, and occasional invitations." />
      <section className="content-section">
        <div className="shell narrow-shell signup-panel">
          <p className="eyebrow">Join the list</p>
          <h2>One address. Clear consent. Easy departure.</h2>
          <p>Your address is stored in the existing Mailchimp audience. New subscribers receive Jade’s current branded welcome email through Resend.</p>
          <NewsletterForm />
        </div>
      </section>
      <Footer />
    </main>
  );
}
