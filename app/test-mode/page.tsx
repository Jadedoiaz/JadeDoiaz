import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = { title: "Test Mode Status", robots: { index: false, follow: false } };

function connected(value: string | undefined) {
  return Boolean(value && !value.includes("replace_me") && !value.includes("replace-me"));
}

export default function TestModePage() {
  const stripeReady = connected(process.env.STRIPE_SECRET_KEY) && connected(process.env.STRIPE_VIBE_PRICE_ID ?? process.env.NEXT_PUBLIC_STRIPE_VIBE_PRICE_ID);
  const resendReady = connected(process.env.RESEND_API_KEY) && connected(process.env.RESEND_SEGMENT_ID);
  const integrations = [
    {
      name: "Frontend routes",
      status: "Ready",
      tone: "ready",
      detail: "Landing page, membership, library, thesis pages, source index, Salon, classifieds preview, newsletter, sign-in preview, and digital book."
    },
    {
      name: "Stripe test billing",
      status: stripeReady ? "Connected" : "Credentials pending",
      tone: stripeReady ? "ready" : "pending",
      detail: "The checkout route is implemented. It requires a Stripe sandbox/test secret key and the $9.55 recurring Price ID."
    },
    {
      name: "Supabase members",
      status: "App wiring pending",
      tone: "pending",
      detail: "The SQL schema is included, but sign-up, sign-in, sessions, profile storage, entitlements, credits, tokens, photos, and classifieds still need Supabase application code."
    },
    {
      name: "Sanity research CMS",
      status: "App wiring pending",
      tone: "pending",
      detail: "The thesis and citation schemas are included. The test library currently uses local sample data until a Sanity project, Studio, client queries, and Portable Text renderer are added."
    },
    {
      name: "Resend newsletter",
      status: resendReady ? "Connected" : "Credentials pending",
      tone: resendReady ? "ready" : "pending",
      detail: "The subscriber route is implemented. It requires a Resend API key, Segment ID, and verified sending domain before broadcasts are sent."
    }
  ];

  return (
    <main>
      <Header />
      <PageHero
        kicker="Deployment test mode"
        title="See what is visual and what is connected."
        deck="A Vercel Preview URL lets you test the full interface immediately. External services become functional one at a time as their environment variables are added."
        actions={<Link href="/" className="button">Open the homepage</Link>}
      />
      <section className="content-section">
        <div className="shell status-grid">
          {integrations.map((integration) => (
            <article className="status-card" key={integration.name}>
              <span className={integration.tone === "ready" ? "status-ready" : "status-pending"}>{integration.status}</span>
              <h2>{integration.name}</h2>
              <p>{integration.detail}</p>
            </article>
          ))}
        </div>
        <div className="shell test-instructions">
          <h2>How to view it now</h2>
          <ol>
            <li>Push this project to a non-production GitHub branch.</li>
            <li>Open the unique Vercel Preview Deployment URL created for that branch.</li>
            <li>Use the routes above even while Stripe, Supabase, Sanity, and Resend remain pending.</li>
            <li>Turn off Vercel Comments mode when you want to click the site normally.</li>
          </ol>
        </div>
      </section>
      <Footer />
    </main>
  );
}
