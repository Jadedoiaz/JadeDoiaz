import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = { title: "Create Account" };

export default function SignUpPage() {
  return (
    <main>
      <Header />
      <PageHero
        kicker="Free membership"
        title="Create your reading account."
        deck="The finished registration flow will create a Supabase user, profile record, consent timestamp, and Free membership record."
      />
      <section className="content-section">
        <div className="shell auth-card">
          <label>Display name<input type="text" placeholder="Your display name" disabled /></label>
          <label>Email address<input type="email" placeholder="you@example.com" disabled /></label>
          <label>Password<input type="password" placeholder="Create a secure password" disabled /></label>
          <button className="button" type="button" disabled>Create account — connection pending</button>
          <p>The fields remain disabled until Supabase Auth is configured. This prevents test visitors from believing their information was saved.</p>
          <Link href="/membership" className="text-link">Compare Free and Vibe →</Link>
        </div>
      </section>
      <Footer />
    </main>
  );
}
