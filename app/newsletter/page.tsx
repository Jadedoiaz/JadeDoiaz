import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { NewsletterForm } from "@/components/NewsletterForm";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Newsletter",
  description: "Subscribe to Jade Doiaz’s Research Salon correspondence and new publication notices."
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
          <p>New subscribers receive a welcome note, followed by occasional correspondence when there is something worth reading. Every newsletter includes an unsubscribe option.</p>
          <NewsletterForm />
        </div>
      </section>
      <Footer />
    </main>
  );
}
