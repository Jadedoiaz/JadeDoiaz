import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = { title: "Test Mode Status", robots: { index: false, follow: false } };
const connected = (value: string | undefined) => Boolean(value && !value.includes("replace_me") && !value.includes("replace-me"));

export default function TestModePage() {
  const stripeReady = connected(process.env.STRIPE_SECRET_KEY) && connected(process.env.STRIPE_VIBE_PRICE_ID) && connected(process.env.STRIPE_WEBHOOK_SECRET);
  const newsletterReady = connected(process.env.MAILCHIMP_API_KEY) && connected(process.env.MAILCHIMP_AUDIENCE_ID) && connected(process.env.RESEND_API_KEY);
  const integrations = [
    ["Luxury frontend", "Ready", "Homepage, blog, library, membership, interactive book, newsletter, classifieds, and ad proposal pages use the new black, ivory, and gold design system."],
    ["Stripe test billing", stripeReady ? "Connected" : "Credentials pending", "Checkout and signed webhook routes are included. The webhook grants no entitlements until member authentication and database records are connected."],
    ["Mailchimp + Resend", newsletterReady ? "Connected" : "Credentials pending", "Mailchimp remains the subscriber source of truth. Resend sends the existing welcome message to new subscribers."],
    ["Ad proposal delivery", connected(process.env.RESEND_API_KEY) ? "Connected" : "Credentials pending", "The vendor proposal form sends reviewed submissions to hello@jadedoiaz.com through Resend."],
    ["Supabase member accounts", "Next phase", "Sign-up, sign-in, profile photos, Vibe entitlements, credits, tokens, and authenticated classifieds still require Supabase application wiring."],
    ["Sanity publishing", "Next phase", "The blog and library use local structured content until Sanity Studio and production queries are connected."]
  ];

  return (
    <main className="luxury-page"><Header /><PageHero kicker="Deployment test mode" title="Visual, connected, and pending." deck="Use this page to separate the completed interface from external services that still require production wiring." actions={<Link href="/" className="button">Open homepage</Link>} />
      <section className="content-section"><div className="shell status-grid">{integrations.map(([name,status,detail]) => <article className="status-card" key={name}><span className={status === "Connected" || status === "Ready" ? "status-ready" : "status-pending"}>{status}</span><h2>{name}</h2><p>{detail}</p></article>)}</div></section><Footer /></main>
  );
}
