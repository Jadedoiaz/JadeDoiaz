import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = { title: "Sign In" };

export default function SignInPage() {
  return (
    <main>
      <Header />
      <PageHero
        kicker="Member account"
        title="Return to your library."
        deck="This test page shows where member authentication will live. It becomes functional after Supabase Auth and session middleware are connected."
      />
      <section className="content-section">
        <div className="shell auth-card">
          <label>Email address<input type="email" placeholder="you@example.com" disabled /></label>
          <label>Password<input type="password" placeholder="••••••••" disabled /></label>
          <button className="button" type="button" disabled>Sign in — connection pending</button>
          <p>Authentication is intentionally disabled in this preview so the interface does not imply that an account was created when no database is connected.</p>
          <Link href="/sign-up" className="text-link">Need an account? View free registration →</Link>
        </div>
      </section>
      <Footer />
    </main>
  );
}
