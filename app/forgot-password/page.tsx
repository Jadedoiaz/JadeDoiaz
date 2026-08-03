import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { PageHero } from "@/components/PageHero";
import { requestPasswordReset } from "./actions";

export const metadata: Metadata = {
  title: "Forgot Password",
  robots: { index: false, follow: false }
};

export default async function ForgotPasswordPage({ searchParams }: { searchParams: Promise<{ message?: string; sent?: string }> }) {
  const { message, sent } = await searchParams;
  return (
    <main>
      <Header />
      <PageHero
        kicker="Account recovery"
        title="Reset your password."
        deck="Request one secure recovery link, choose a new password, and return to your member account."
      />
      <section className="content-section">
        <div className="shell narrow-shell">
          <form className="auth-card auth-card-wide" action={requestPasswordReset}>
            <p className="eyebrow">Forgot password</p>
            <h2>Send a recovery link</h2>
            <p>Enter the email address connected to your account. The link opens a secure page where you can create a new password.</p>
            {message && <p className={`form-message ${sent === "1" ? "success-notice" : ""}`} role="status">{message}</p>}
            <label>Email address<input name="email" type="email" autoComplete="email" required /></label>
            <button className="button" type="submit">Email my reset link</button>
            <div className="recovery-note">
              <strong>Only request one link at a time.</strong>
              <p>Email providers and Supabase temporarily limit repeated requests for security. Check spam and promotions before sending another.</p>
            </div>
            <div className="auth-links-row">
              <Link href="/sign-in" className="text-link">← Return to sign in</Link>
              <Link href="/contact" className="text-link">Still locked out? Contact support →</Link>
            </div>
          </form>
        </div>
      </section>
      <Footer />
    </main>
  );
}
