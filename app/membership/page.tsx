import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { MembershipCheckoutButton } from "@/components/MembershipCheckoutButton";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Membership",
  description: "Compare the Free and Vibe memberships for the Jade Doiaz research library, interactive guides, profiles, rewards, and classifieds."
};

const comparison = [
  ["Selected public theses", "Included", "Included"],
  ["Complete scholarly library", "Limited", "Included"],
  ["Interactive guide previews", "Included", "Included"],
  ["Complete interactive books", "—", "Included"],
  ["Member profile", "Basic", "Up to 20 photos"],
  ["Credits and tokens", "Starter rewards", "Full rewards"],
  ["Classifieds", "Browse previews", "Member access"],
  ["Billing", "No charge", "$9.55 monthly"]
];

export default async function MembershipPage({
  searchParams
}: {
  searchParams: Promise<{ checkout?: string }>;
}) {
  const { checkout } = await searchParams;

  return (
    <main>
      <Header />
      <PageHero
        kicker="Membership"
        title="A serious place to study intimacy."
        deck="Membership supports the research library, interactive educational guides, moderated member tools, and Jade’s continuing scholarly work."
        actions={
          <>
            <a href="#compare" className="button">Compare access</a>
            <Link href="/library" className="button button-ghost">Preview the library</Link>
          </>
        }
      />

      {checkout === "success" ? (
        <div className="shell notice success-notice">
          Stripe completed the test checkout. The next production step is connecting the webhook so the member’s Vibe access is written to Supabase.
        </div>
      ) : null}
      {checkout === "cancelled" ? (
        <div className="shell notice">Checkout was cancelled. No test subscription was created.</div>
      ) : null}

      <section className="content-section" id="compare">
        <div className="shell">
          <div className="section-heading">
            <div>
              <p className="kicker">Access comparison</p>
              <h2>Free introduces the work. Vibe opens the full experience.</h2>
            </div>
          </div>
          <div className="comparison-table" role="table" aria-label="Membership comparison">
            <div className="comparison-row comparison-head" role="row">
              <span role="columnheader">Feature</span>
              <span role="columnheader">Free</span>
              <span role="columnheader">Vibe</span>
            </div>
            {comparison.map(([feature, free, vibe]) => (
              <div className="comparison-row" role="row" key={feature}>
                <strong role="cell">{feature}</strong>
                <span role="cell">{free}</span>
                <span role="cell">{vibe}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="membership-detail-section" id="join">
        <div className="shell membership-detail-grid">
          <article className="membership-detail-card">
            <p className="tier-label">Free</p>
            <div className="price-row"><strong>$0</strong><span>/ month</span></div>
            <p>Use the public library, preview the digital book, receive salon correspondence, and create a basic account after Supabase Auth is connected.</p>
            <Link href="/sign-up" className="button button-ghost">Create a free account</Link>
          </article>
          <article className="membership-detail-card featured-detail-card">
            <p className="tier-label">Vibe</p>
            <div className="price-row"><strong>$9.55</strong><span>/ month</span></div>
            <p>Open premium theses, complete books, profile photo tools, reward balances, and member classifieds.</p>
            <MembershipCheckoutButton />
            <small>Use Stripe test keys and a test Price ID until the site is ready for live billing.</small>
          </article>
        </div>
      </section>

      <section className="faq-section">
        <div className="shell narrow-shell">
          <p className="kicker">Membership questions</p>
          <h2>What happens after someone joins?</h2>
          <div className="faq-list">
            <details>
              <summary>When does Vibe access begin?</summary>
              <p>In the finished system, Stripe confirms payment through a signed webhook. The server then updates the member’s subscription record in Supabase before premium access is granted.</p>
            </details>
            <details>
              <summary>Can members cancel?</summary>
              <p>Yes. Stripe’s customer portal should provide cancellation, payment-method updates, invoices, and plan management.</p>
            </details>
            <details>
              <summary>Are the 20 profile photos public?</summary>
              <p>No. The recommended default is private storage with member-controlled visibility and moderation before any photo appears publicly.</p>
            </details>
            <details>
              <summary>Is this medical treatment?</summary>
              <p>No. Membership provides adult education and scholarly commentary. It does not replace medical care, therapy, crisis services, or individualized professional advice.</p>
            </details>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
