import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { PageHero } from "@/components/PageHero";
import { createClient } from "@/lib/supabase/server";
import { updateRecoveredPassword } from "./actions";

export const metadata: Metadata = {
  title: "Choose New Password",
  robots: { index: false, follow: false }
};

export default async function ResetPasswordPage({ searchParams }: { searchParams: Promise<{ message?: string }> }) {
  const { message } = await searchParams;
  const supabase = await createClient();
  const { data } = await supabase.auth.getUser();
  if (!data.user) redirect("/forgot-password?message=Open+the+password-reset+link+from+your+email+to+continue.");

  return (
    <main>
      <Header />
      <PageHero
        kicker="Secure recovery"
        title="Choose a new password."
        deck="Your recovery link has been verified. Create a new password for your Jade Doiaz account."
      />
      <section className="content-section">
        <div className="shell narrow-shell">
          <form className="auth-card auth-card-wide" action={updateRecoveredPassword}>
            <p className="eyebrow">Final recovery step</p>
            <h2>Replace your password</h2>
            {message && <p className="form-message" role="status">{message}</p>}
            <label>New password<input name="password" type="password" minLength={8} autoComplete="new-password" required /></label>
            <label>Confirm new password<input name="confirmation" type="password" minLength={8} autoComplete="new-password" required /></label>
            <button className="button" type="submit">Save new password</button>
            <p className="microcopy">After the password is saved, you will sign in again using the new password.</p>
            <Link href="/forgot-password" className="text-link">Request a different recovery link →</Link>
          </form>
        </div>
      </section>
      <Footer />
    </main>
  );
}
