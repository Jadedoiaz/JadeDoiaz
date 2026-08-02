import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { NewsletterForm } from "@/components/NewsletterForm";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Research Salon",
  description: "Enter Jade Doiaz’s research salon for thesis releases, reading notes, guide excerpts, and educational events."
};

export default function SalonPage() {
  return (
    <main>
      <Header />
      <PageHero
        kicker="The research salon"
        title="A quieter room for serious conversation."
        deck="The Salon is the editorial home for new thesis announcements, reading notes, digital-book excerpts, and invitations to future educational discussions."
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
            <p className="kicker">Salon note 01</p>
            <h2>Why readable scholarship matters</h2>
            <p>Research cannot support better choices when its language is inaccessible, decontextualized, or presented without care for the reader’s lived reality. The Salon translates without flattening complexity.</p>
            <Link href="/library/consent-as-relational-practice" className="text-link">Read the opening thesis →</Link>
          </article>
          <div className="salon-principles">
            <div><span>01</span><h3>Evidence before spectacle</h3><p>Claims should lead back to a source, a clearly marked interpretation, or a lived-experience perspective.</p></div>
            <div><span>02</span><h3>Language without shame</h3><p>Adult education can be candid without being sensational or demeaning.</p></div>
            <div><span>03</span><h3>Choice remains central</h3><p>Education should expand agency rather than prescribe one correct intimate life.</p></div>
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
            <p>New thesis releases, guide excerpts, and invitations. The form saves real contacts only after Resend is connected in Vercel.</p>
            <NewsletterForm />
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
