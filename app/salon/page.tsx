import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { NewsletterForm } from "@/components/NewsletterForm";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Research Salon",
  description: "Enter Jade Doiaz’s research salon for reading notes, thesis releases, guide excerpts, and adult educational correspondence."
};

export default function SalonPage() {
  return (
    <main>
      <Header />
      <PageHero
        kicker="The research salon"
        title="A quieter room for serious conversation."
        deck="The Salon brings together reading notes, new research, guide excerpts, and candid reflection on intimacy, consent, power, communication, and relational life."
        actions={
          <>
            <Link href="/library" className="button">Read the library</Link>
            <a href="#correspondence" className="button button-ghost">Join the correspondence</a>
          </>
        }
      />
      <section className="content-section">
        <div className="shell salon-grid">
          <article className="salon-feature">
            <p className="kicker">Salon letter 01</p>
            <h2>Readable scholarship is a form of access</h2>
            <p>Research cannot support better decisions when its language remains inaccessible, stripped of context, or presented as authority without limits. Translation should preserve complexity while giving readers enough clarity to ask stronger questions.</p>
            <p>That is the purpose of the Salon: to connect evidence with lived experience without confusing education for diagnosis, or certainty for wisdom.</p>
            <Link href="/library/consent-as-an-ongoing-relational-practice" className="text-link">Read the opening research entry →</Link>
          </article>
          <div className="salon-principles">
            <div><span>01</span><h3>Evidence before spectacle</h3><p>Claims lead back to a source, a clearly marked interpretation, or an identified lived-experience perspective.</p></div>
            <div><span>02</span><h3>Language without shame</h3><p>Adult education can be candid, elegant, and direct without becoming sensational or demeaning.</p></div>
            <div><span>03</span><h3>Choice remains central</h3><p>Education should expand agency and discernment rather than prescribe one correct intimate life.</p></div>
          </div>
        </div>
      </section>
      <section className="newsletter-section" id="correspondence">
        <div className="shell newsletter-grid">
          <div>
            <p className="kicker">Private correspondence</p>
            <h2>Receive the next Salon letter.</h2>
          </div>
          <div>
            <p>Subscribers receive new essays, research releases, reading notes, guide excerpts, and occasional announcements. Every message includes a simple unsubscribe link.</p>
            <NewsletterForm />
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
