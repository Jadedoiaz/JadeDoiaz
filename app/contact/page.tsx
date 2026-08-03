import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = { title: "Contact", description: "Contact Jade Doiaz for membership support, research inquiries, collaborations, and speaking opportunities." };

export default function ContactPage() {
  return (
    <main className="luxury-page">
      <Header />
      <PageHero kicker="Correspondence" title="Let’s begin with a thoughtful message." deck="Use this form for membership support, editorial questions, collaborations, speaking, and general inquiries." />
      <section className="content-section">
        <div className="shell contact-layout">
          <aside className="contact-aside">
            <p className="eyebrow">Direct contact</p>
            <h2>Human replies, not a ticket maze.</h2>
            <p>Messages are reviewed for relevance and routed to the right part of the Jade Doiaz platform.</p>
            <a className="text-link" href="mailto:hello@jadedoiaz.com">hello@jadedoiaz.com</a>
            <div className="ornament-rule"><span /></div>
            <p>Please do not use this form for emergencies, medical diagnosis, or crisis support.</p>
          </aside>
          <ContactForm />
        </div>
      </section>
      <Footer />
    </main>
  );
}
