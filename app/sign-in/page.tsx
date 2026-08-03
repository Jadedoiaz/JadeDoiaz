import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { PageHero } from "@/components/PageHero";
import { sendMagicLink, signIn } from "./actions";

export const metadata: Metadata = { title: "Sign In" };

export default async function SignInPage({ searchParams }: { searchParams: Promise<{ message?: string; next?: string }> }) {
  const { message, next: requestedNext } = await searchParams;
  const next = requestedNext?.startsWith("/") && !requestedNext.startsWith("//") ? requestedNext : "/account";
  return <main><Header /><PageHero kicker="Member account" title="Return to your library." deck="Sign in to manage your profile, membership, saved materials, credits, photos, and classifieds." />
    <section className="content-section"><div className="shell auth-grid">
      <form className="auth-card" action={signIn}><input type="hidden" name="next" value={next} /><p className="eyebrow">Password access</p><h2>Sign in</h2>{message && <p className="form-message" role="status">{message}</p>}<label>Email address<input name="email" type="email" autoComplete="email" required /></label><label>Password<input name="password" type="password" autoComplete="current-password" required /></label><button className="button" type="submit">Sign in securely</button><div className="auth-links-row"><Link href="/forgot-password" className="text-link">Forgot password?</Link><Link href="/sign-up" className="text-link">Need an account? Join free →</Link></div></form>
      <form className="auth-card auth-secondary" action={sendMagicLink}><input type="hidden" name="next" value={next} /><p className="eyebrow">Passwordless</p><h2>Email me a magic link</h2><p>Use a one-time secure link instead of entering your password.</p><label>Email address<input name="email" type="email" autoComplete="email" required /></label><button className="button button-outline" type="submit">Send sign-in link</button><div className="recovery-note"><strong>Avoid repeated requests.</strong><p>For security, email links are rate-limited. Wait for the first message, or use the password-reset option when you cannot remember your password.</p></div><Link href="/forgot-password" className="text-link">Reset my password instead →</Link></form>
    </div></section><Footer /></main>;
}
