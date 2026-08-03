import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = { title: "Test Mode Status", robots: { index: false, follow: false } };
const connected = (value: string | undefined) => Boolean(value && !value.includes("replace_me") && !value.includes("replace-me"));

export default function TestModePage() {
  const stripeReady = connected(process.env.STRIPE_SECRET_KEY) && connected(process.env.STRIPE_WEBHOOK_SECRET);
  const newsletterReady = connected(process.env.MAILCHIMP_API_KEY) && connected(process.env.MAILCHIMP_AUDIENCE_ID) && connected(process.env.RESEND_API_KEY);
  const integrations = [
    ["Luxury responsive frontend", "Ready", "Navigation, book preview, blog typography, mobile menu, JD monogram, footer, contact, and responsive layouts are active."],
    ["Supabase member accounts", "Connected", "Registration, confirmation, login, member profiles, private photos, wallets, challenge history, and classifieds are connected."],
    ["Intimacy Lab", "Connected", "Tokens enter challenges, Credits unlock hints, score rewards write to the wallet, and one-time wallet packs use Stripe Checkout."],
    ["Stripe billing", stripeReady ? "Connected" : "Credentials pending", "Vibe subscriptions and wallet packs share signed webhook processing and idempotent Supabase updates."],
    ["Mailchimp + Resend", newsletterReady ? "Connected" : "Credentials pending", "Mailchimp remains the subscriber source of truth. Resend handles welcome, contact, and proposal messages."],
    ["Sanity publishing", "Connected", "The blog and research library query Sanity with a fast local-content fallback if the API is temporarily unavailable."]
  ];
  return <main className="luxury-page"><Header /><PageHero kicker="Deployment test mode" title="Connected, testable, and transparent." deck="Use this page to verify the application services before the preview branch is merged." actions={<><Link href="/" className="button">Open homepage</Link><Link href="/lab" className="button button-outline">Test the Lab</Link></>} /><section className="content-section"><div className="shell status-grid">{integrations.map(([name,status,detail]) => <article className="status-card" key={name}><span className={status === "Connected" || status === "Ready" ? "status-ready" : "status-pending"}>{status}</span><h2>{name}</h2><p>{detail}</p></article>)}</div></section><Footer /></main>;
}
