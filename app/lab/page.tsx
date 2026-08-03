import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { ChallengeGame } from "@/components/ChallengeGame";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { PageHero } from "@/components/PageHero";
import { WalletStore } from "@/components/WalletStore";
import { publicChallenge } from "@/lib/challenges";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = { title: "Intimacy Lab", description: "Interactive evidence-informed scenario challenges for communication, consent, boundaries, and relational repair." };

export default async function LabPage({ searchParams }: { searchParams: Promise<{ purchase?: string }> }) {
  const { purchase } = await searchParams;
  const supabase = await createClient();
  const { data: userData } = await supabase.auth.getUser();
  if (!userData.user) redirect("/sign-in?message=Create+or+sign+in+to+an+account+to+enter+the+Intimacy+Lab.");
  const { data: wallet } = await supabase.from("wallets").select("credit_balance,token_balance").eq("profile_id", userData.user.id).single();

  return (
    <main className="luxury-page">
      <Header />
      <PageHero kicker="Interactive learning" title="Enter the Intimacy Lab." deck="Test your judgment through evidence-informed scenarios, earn Credits, spend Tokens, and unlock deeper scholarly guidance." />
      {purchase === "success" ? <div className="shell notice success-notice">Payment received. Your wallet will update automatically as soon as Stripe confirms the purchase.</div> : null}
      {purchase === "cancelled" ? <div className="shell notice">Wallet-pack checkout was cancelled. No charge was made.</div> : null}
      <section className="content-section"><div className="shell lab-intro-grid"><aside className="lab-rules"><p className="eyebrow">How the economy works</p><h2>Play, learn, earn.</h2><ol><li>Each challenge round costs 1 Token.</li><li>Scholar hints cost 3 Credits.</li><li>Completing a round earns Credits based on your score.</li><li>Optional packs add Tokens or Credits through Stripe.</li></ol><p>The Lab is educational and reflective—not diagnostic, therapeutic, or a substitute for professional care.</p></aside><div className="challenge-shell"><ChallengeGame title={publicChallenge.title} deck={publicChallenge.deck} questions={publicChallenge.questions} initialWallet={{ credits: wallet?.credit_balance ?? 0, tokens: wallet?.token_balance ?? 0 }} /></div></div></section>
      <section className="content-section"><div className="shell"><div className="section-heading"><div><p className="eyebrow">In-app purchases</p><h2>Refill the Lab wallet.</h2><p>Wallet packs are optional one-time purchases. They do not replace or alter Vibe membership.</p></div></div><WalletStore /></div></section>
      <Footer />
    </main>
  );
}
