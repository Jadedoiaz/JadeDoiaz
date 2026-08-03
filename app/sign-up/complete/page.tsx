import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = { title: "Confirm Your Account", robots: { index: false, follow: false } };

export default async function SignUpCompletePage({ searchParams }: { searchParams: Promise<{ email?: string }> }) {
  const { email } = await searchParams;
  return (
    <main className="luxury-page">
      <Header />
      <PageHero kicker="One final step" title="Your account has been created." deck="Confirm your email address to activate the account, starter wallet, and member dashboard." />
      <section className="content-section">
        <div className="shell auth-card auth-card-wide">
          <p className="eyebrow">Check your inbox</p>
          <h2>Open the confirmation email.</h2>
          <p>We sent a secure confirmation link{email ? <> to <strong>{email}</strong></> : null}. After you click it, you will be taken directly to your account.</p>
          <p>New accounts receive <strong>3 challenge tokens</strong> and <strong>10 credits</strong> for the Intimacy Lab.</p>
          <div className="hero-actions"><Link className="button" href="/sign-in">Go to sign in</Link><Link className="button button-outline" href="/">Return home</Link></div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
