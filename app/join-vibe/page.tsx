import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { PageHero } from "@/components/PageHero";
import { VibeCheckoutRedirect } from "@/components/VibeCheckoutRedirect";
import { createClient } from "@/lib/supabase/server";
import { joinVibe } from "./actions";

export const metadata: Metadata = {
  title: "Join Vibe",
  description: "Create a Jade Doiaz member account and continue directly to secure Vibe checkout.",
  robots: { index: false, follow: false }
};

export default async function JoinVibePage({
  searchParams
}: {
  searchParams: Promise<{ message?: string; sent?: string; email?: string; confirmed?: string }>;
}) {
  const { message, sent, email } = await searchParams;
  const supabase = await createClient();
  const { data } = await supabase.auth.getUser();
  const user = data.user;
  const immediatePreviewEnrollment = process.env.VERCEL_ENV === "preview" && Boolean(process.env.SUPABASE_SECRET_KEY ?? process.env.SUPABASE_SERVICE_ROLE_KEY);

  return (
    <main>
      <Header />
      <PageHero
        kicker="Vibe membership"
        title="Join once. Enter fully."
        deck="Create your secure member account, then continue directly to Stripe checkout for $9.55 per month."
      />
      <section className="content-section vibe-checkout-section">
        <div className="shell narrow-shell">
          {user ? (
            <VibeCheckoutRedirect />
          ) : sent === "1" ? (
            <div className="auth-card auth-card-wide" role="status" aria-live="polite">
              <p className="eyebrow">Confirm your email</p>
              <h2>One last step before checkout.</h2>
              <p>
                We sent a secure confirmation link to <strong>{email ?? "your email address"}</strong>.
                Open it to verify your account; the site will recover the confirmation code and return you to Vibe checkout.
              </p>
              <p className="microcopy">The link may take a minute to arrive. Check spam or promotions folders as well.</p>
              <Link className="button button-outline" href="/sign-in?next=%2Fjoin-vibe">Already confirmed? Sign in and continue</Link>
            </div>
          ) : (
            <form className="auth-card auth-card-wide" action={joinVibe}>
              <p className="eyebrow">Vibe enrollment</p>
              <h2>Create your account and continue to checkout.</h2>
              <p>$9.55 monthly. Secure billing through Stripe. Cancel anytime from your account.</p>
              {immediatePreviewEnrollment ? <p className="form-message">Test mode: this preview activates the account and opens checkout immediately—no email detour.</p> : null}
              {message ? <p className="form-message" role="status">{message}</p> : null}
              <label>
                Display name
                <input name="displayName" type="text" minLength={2} maxLength={80} autoComplete="name" required />
              </label>
              <label>
                Email address
                <input name="email" type="email" autoComplete="email" required />
              </label>
              <label>
                Password
                <input name="password" type="password" minLength={8} autoComplete="new-password" required />
              </label>
              <label className="consent-check">
                <input name="adult" type="checkbox" required />
                <span>I confirm that I am at least 18 years old.</span>
              </label>
              <label className="consent-check">
                <input name="terms" type="checkbox" required />
                <span>I accept the <Link href="/terms">Terms of Use</Link> and acknowledge the <Link href="/privacy">Privacy Policy</Link>.</span>
              </label>
              <button className="button" type="submit">Create account &amp; continue to checkout</button>
              <p>Already a member? <Link className="text-link" href="/sign-in?next=%2Fjoin-vibe">Sign in and continue →</Link></p>
            </form>
          )}
        </div>
      </section>
      <Footer />
    </main>
  );
}
