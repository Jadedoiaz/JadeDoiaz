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
  ["Selected public research", "Included", "Included"],
  ["Complete scholarly library", "Limited", "Included"],
  ["Interactive guide", "Public edition", "Included"],
  ["Intimacy Lab", "Starter access", "Full challenges + rewards"],
  ["Member profile", "Basic", "Up to 20 photos"],
  ["Credits and Tokens", "Starter wallet", "Earn and purchase packs"],
  ["Classifieds", "Browse approved listings", "Submit listings"],
  ["Billing", "No charge", "$9.55 monthly after live launch"]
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
      <div className="shell notice"><strong>Stripe test checkout:</strong> membership and wallet transactions currently use test cards and create no real charge.</div>
      {checkout === "success" ? <div className="shell notice success-notice">Test payment received. Your Vibe access will update after Stripe confirms the test transaction.</div> : null}
      {checkout === "cancelled" ? <div className="shell notice">Checkout was cancelled. No charge was made.</div> : null}
      <section className="content-section" id="compare"><div className="shell"><div className="section-heading"><div><p className="kicker">Access comparison</p><h2>Free introduces the work. Vibe opens the full experience.</h2></div></div><div className="comparison-table" role="table" aria-label="Membership comparison"><div className="comparison-row comparison-head" role="row"><span role="columnheader">Feature</span><span role="columnheader">Free</span><span role="columnheader">Vibe</span></div>{comparison.map(([feature, free, vibe]) => <div className="comparison-row" role="row" key={feature}><strong role="cell">{feature}</strong><span role="cell">{free}</span><span role="cell">{vibe}</span></div>)}</div></div></section>
      <section className="membership-detail-section" id="join"><div className="shell membership-detail-grid"><article className="membership-detail-card"><p className="tier-label">Free</p><div className="price-row"><strong>$0</strong><span>/ month</span></div><p>Use the public library, read the interactive guide, receive Salon correspondence, create an account, and begin the Intimacy Lab with a starter wallet.</p><Link href="/sign-up" className="button button-ghost">Create a free account</Link></article><article className="membership-detail-card featured-detail-card"><p className="tier-label">Vibe</p><div className="price-row"><strong>$9.55</strong><span>/ month</span></div><p>Open premium research, member profiles, private photo tools, expanded Lab play, wallet rewards, badges, and member classifieds.</p><MembershipCheckoutButton /><small>Stripe remains in test mode. Test cards create no real charge. Live billing will not begin without a separate launch decision.</small></article></div></section>
      <section className="faq-section"><div className="shell narrow-shell"><p className="kicker">Membership questions</p><h2>Membership FAQs</h2><div className="faq-list"><details open><summary>What happens after someone joins?</summary><p>A Free account is created with a starter wallet. A completed Stripe test checkout demonstrates the Vibe activation flow without charging a real card.</p></details><details><summary>When does Vibe access begin?</summary><p>Vibe access begins after Stripe confirms the completed test Checkout Session and the account record is synchronized.</p></details><details><summary>Can members manage billing?</summary><p>Stripe’s customer portal supports cancellation, payment-method updates, invoices, and plan management. While Stripe is in test mode, these records are demonstrations rather than live commercial billing.</p></details><details><summary>What are Credits and Tokens for?</summary><p>Tokens enter Intimacy Lab challenges. Credits unlock scholar hints and record progress through selected educational interactions. Members can earn both through play or add test-mode wallet packs.</p></details><details><summary>Are the 20 profile photos public?</summary><p>No. Photos use private storage, remain pending during moderation, and are governed by member controls and platform policy.</p></details><details><summary>Is this medical treatment?</summary><p>No. Membership provides adult education and scholarly commentary. It does not replace medical care, therapy, crisis services, or individualized professional advice.</p></details></div></div></section>
      <Footer />
    </main>
  );
}
