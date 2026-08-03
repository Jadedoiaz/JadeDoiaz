import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { MembershipCheckoutButton } from "@/components/MembershipCheckoutButton";
import { PageHero } from "@/components/PageHero";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: "Membership",
  description: "Compare the Free and Vibe memberships for the Jade Doiaz research library, interactive guides, profiles, rewards, and classifieds."
};

const comparison = [
  ["Selected public theses", "Included", "Included"],
  ["Complete scholarly library", "Limited", "Included"],
  ["Interactive guide previews", "Included", "Included"],
  ["Complete interactive books", "—", "Included"],
  ["Intimacy Lab", "3 starter tokens", "Full challenges + rewards"],
  ["Member profile", "Basic", "Up to 20 photos"],
  ["Credits and tokens", "Starter wallet", "Earn and purchase packs"],
  ["Classifieds", "Browse previews", "Member access"],
  ["Billing", "No charge", "$9.55 monthly"]
];

export default async function MembershipPage({ searchParams }: { searchParams: Promise<{ checkout?: string }> }) {
  const supabase = await createClient();
  const { data } = await supabase.auth.getUser();
  if (data.user) redirect("/account?message=Membership+and+billing+are+managed+from+your+account.");

  const { checkout } = await searchParams;
  return (
    <main>
      <Header />
      <PageHero kicker="Membership" title="A serious place to study intimacy." deck="Membership supports the research library, interactive educational guides, moderated member tools, and Jade’s continuing scholarly work." actions={<><a href="#compare" className="button">Compare access</a><Link href="/lab" className="button button-ghost">Preview the Intimacy Lab</Link></>} />
      {checkout === "success" ? <div className="shell notice success-notice">Payment received. Stripe is confirming your Vibe access now; your account will update automatically.</div> : null}
      {checkout === "cancelled" ? <div className="shell notice">Checkout was cancelled. No charge was made.</div> : null}
      <section className="content-section" id="compare"><div className="shell"><div className="section-heading"><div><p className="kicker">Access comparison</p><h2>Free introduces the work. Vibe opens the full experience.</h2></div></div><div className="comparison-table" role="table" aria-label="Membership comparison"><div className="comparison-row comparison-head" role="row"><span role="columnheader">Feature</span><span role="columnheader">Free</span><span role="columnheader">Vibe</span></div>{comparison.map(([feature, free, vibe]) => <div className="comparison-row" role="row" key={feature}><strong role="cell">{feature}</strong><span role="cell">{free}</span><span role="cell">{vibe}</span></div>)}</div></div></section>
      <section className="membership-detail-section" id="join"><div className="shell membership-detail-grid"><article className="membership-detail-card"><p className="tier-label">Free</p><div className="price-row"><strong>$0</strong><span>/ month</span></div><p>Use the public library, preview the digital book, receive salon correspondence, create an account, and begin the Intimacy Lab with a starter wallet.</p><Link href="/sign-up" className="button button-ghost">Create a free account</Link></article><article className="membership-detail-card featured-detail-card"><p className="tier-label">Vibe</p><div className="price-row"><strong>$9.55</strong><span>/ month</span></div><p>Open premium theses, complete books, profile photo tools, reward balances, the Intimacy Lab, and member classifieds.</p><MembershipCheckoutButton /><small>Secure monthly billing through Stripe. Cancel or update payment details from your account.</small></article></div></section>
      <section className="faq-section"><div className="shell narrow-shell"><p className="kicker">Membership questions</p><h2>Membership FAQs</h2><div className="faq-list"><details open><summary>What happens after someone joins?</summary><p>A Free account is created immediately. New members receive 3 challenge tokens and 10 credits. After a successful Vibe payment, Stripe sends a signed confirmation and the account automatically unlocks Vibe access.</p></details><details><summary>When does Vibe access begin?</summary><p>Vibe access begins after Stripe confirms payment through the signed webhook. This usually happens within moments of checkout.</p></details><details><summary>Can members cancel?</summary><p>Yes. Stripe’s customer portal provides cancellation, payment-method updates, invoices, and plan management.</p></details><details><summary>What are Credits and Tokens for?</summary><p>Tokens enter Intimacy Lab challenges. Credits unlock scholar hints and future premium interactions. Members can earn them through challenges or purchase optional wallet packs.</p></details><details><summary>Are the 20 profile photos public?</summary><p>No. Photos use private storage and remain subject to member controls and moderation.</p></details><details><summary>Is this medical treatment?</summary><p>No. Membership provides adult education and scholarly commentary. It does not replace medical care, therapy, crisis services, or individualized professional advice.</p></details></div></div></section>
      <Footer />
    </main>
  );
}
