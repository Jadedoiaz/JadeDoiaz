import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { PageHero } from "@/components/PageHero";
import { signUp } from "./actions";

export const metadata: Metadata = { title: "Create Account" };

export default async function SignUpPage({ searchParams }: { searchParams: Promise<{ message?: string }> }) {
  const { message } = await searchParams;
  return <main><Header /><PageHero kicker="Free membership" title="Create your reading account." deck="Free members receive selected scholarship, the newsletter, event updates, and a secure account that can be upgraded to Vibe at any time." />
    <section className="content-section"><form className="shell auth-card auth-card-wide" action={signUp}><p className="eyebrow">Member registration</p><h2>Join the community</h2>{message && <p className="form-message" role="status">{message}</p>}<label>Display name<input name="displayName" type="text" minLength={2} maxLength={80} autoComplete="name" required /></label><label>Email address<input name="email" type="email" autoComplete="email" required /></label><label>Password<input name="password" type="password" minLength={8} autoComplete="new-password" required /></label><label className="consent-check"><input name="adult" type="checkbox" required /><span>I confirm that I am at least 18 years old.</span></label><label className="consent-check"><input name="terms" type="checkbox" required /><span>I accept the <Link href="/terms">Terms of Use</Link> and acknowledge the <Link href="/privacy">Privacy Policy</Link>.</span></label><button className="button" type="submit">Create free account</button><p>Already registered? <Link href="/sign-in" className="text-link">Sign in →</Link></p></form></section><Footer /></main>;
}
