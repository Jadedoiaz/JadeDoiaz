import type { Metadata } from "next";
import Link from "next/link";
import { ChallengeGame } from "@/components/ChallengeGame";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { LabPreviewGame } from "@/components/LabPreviewGame";
import { PageHero } from "@/components/PageHero";
import { VisualLabArcade } from "@/components/VisualLabArcade";
import { WalletStore } from "@/components/WalletStore";
import { consentCommunicationChallenge, publicChallenge } from "@/lib/challenges";
import { getPublicVisualLabGames } from "@/lib/labGames";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: "Intimacy Lab",
  description: "Interactive evidence-informed games and scenario challenges for communication, consent, boundaries, and relational repair."
};

const purchaseErrors: Record<string, string> = {
  missing_session: "Stripe returned without a checkout session ID, so the wallet purchase could not be verified.",
  stripe_unavailable: "Stripe billing is temporarily unavailable for wallet verification.",
  wallet_sync_unavailable: "Payment reached Stripe, but the wallet-sync credential is not configured. The balance cannot update automatically yet.",
  verification_failed: "The wallet purchase could not be verified. No balance change was applied."
};

export default async function LabPage({
  searchParams
}: {
  searchParams: Promise<{
    purchase?: string;
    reason?: string;
    pack?: string;
    addedCredits?: string;
    addedTokens?: string;
    credits?: string;
    tokens?: string;
  }>;
}) {
  const params = await searchParams;
  const supabase = await createClient();
  const { data: userData } = await supabase.auth.getUser();
  const user = userData.user;

  const previewQuestions = consentCommunicationChallenge.questions.slice(0, 3).map(({ prompt, options, answer, explanation }) => ({
    prompt,
    options,
    answer,
    explanation
  }));

  if (!user) {
    return (
      <main className="luxury-page">
        <Header />
        <PageHero
          kicker="Interactive learning"
          title="Step inside the Intimacy Lab."
          deck="Try a playable guest scenario now. Member access adds visual games, Credits, Tokens, scholar hints, saved scores, and expanding challenge collections."
          actions={<><a className="button" href="#guest-preview">Play the guest preview</a><Link className="button button-ghost" href="/join-vibe">Join Vibe</Link></>}
        />
        <section className="content-section lab-anchor-section" id="guest-preview">
          <div className="shell lab-intro-grid">
            <aside className="lab-rules">
              <p className="eyebrow">What is inside</p>
              <h2>Practice judgment—not memorization.</h2>
              <ol>
                <li>Play visual sorting, sequencing, and boundary-mapping games.</li>
                <li>Work through realistic communication, consent, and repair scenarios.</li>
                <li>Member rounds use Tokens and award Credits based on performance.</li>
                <li>Credits unlock scholar hints and future premium interactions.</li>
              </ol>
              <p>The Lab is educational and reflective—not diagnostic, therapeutic, or a substitute for professional care.</p>
            </aside>
            <div className="challenge-shell">
              <LabPreviewGame questions={previewQuestions} />
            </div>
          </div>
        </section>
        <section className="content-section">
          <div className="shell narrow-shell auth-card auth-card-wide">
            <p className="eyebrow">Continue beyond the preview</p>
            <h2>Enter the visual Lab Arcade.</h2>
            <p>Free accounts begin with starter Credits and Tokens. Vibe members receive the complete Lab experience alongside the premium library and member tools.</p>
            <div className="hero-actions">
              <Link className="button" href="/join-vibe">Join Vibe</Link>
              <Link className="button button-ghost" href="/sign-up">Create a free account</Link>
            </div>
          </div>
        </section>
        <Footer />
      </main>
    );
  }

  const { data: wallet } = await supabase
    .from("wallets")
    .select("credit_balance,token_balance")
    .eq("profile_id", user.id)
    .single();

  const creditBalance = wallet?.credit_balance ?? 0;
  const tokenBalance = wallet?.token_balance ?? 0;
  const addedCredits = Number.parseInt(params.addedCredits ?? "0", 10) || 0;
  const addedTokens = Number.parseInt(params.addedTokens ?? "0", 10) || 0;
  const visualGames = getPublicVisualLabGames();

  return (
    <main className="luxury-page">
      <Header />
      <PageHero
        kicker="Interactive learning"
        title="Enter the Intimacy Lab."
        deck="Sort signals, build repair pathways, map boundaries, test judgment, earn Credits, and spend Tokens across an expanding collection of evidence-informed games."
        actions={<><a className="button" href="#lab-arcade">Play visual games</a><a className="button button-ghost" href="#classic-challenge">Take the classic challenge</a></>}
      />

      {params.purchase === "success" ? (
        <div className="shell notice success-notice wallet-purchase-notice">
          <strong>Wallet updated.</strong>
          <span>{addedCredits > 0 ? ` +${addedCredits} Credits.` : ""}{addedTokens > 0 ? ` +${addedTokens} Tokens.` : ""}</span>
          <span> New balance: {creditBalance} Credits and {tokenBalance} Tokens.</span>
        </div>
      ) : null}
      {params.purchase === "cancelled" ? <div className="shell notice">Wallet-pack checkout was cancelled. No charge was made.</div> : null}
      {params.purchase === "error" ? <div className="shell notice error-notice">{purchaseErrors[params.reason ?? ""] ?? purchaseErrors.verification_failed}</div> : null}

      <section className="wallet-balance-section" aria-label="Current Intimacy Lab wallet">
        <div className="shell wallet-balance-card">
          <div>
            <p className="eyebrow">Current wallet</p>
            <h2>Your available balance</h2>
          </div>
          <div className="wallet-balance-values">
            <span><strong>{creditBalance}</strong><small>Credits</small></span>
            <span><strong>{tokenBalance}</strong><small>Tokens</small></span>
          </div>
        </div>
      </section>

      <section className="content-section lab-anchor-section" id="lab-arcade">
        <div className="shell">
          <VisualLabArcade games={visualGames} initialWallet={{ credits: creditBalance, tokens: tokenBalance }} />
        </div>
      </section>

      <section className="content-section lab-anchor-section" id="classic-challenge">
        <div className="shell lab-intro-grid">
          <aside className="lab-rules">
            <p className="eyebrow">Classic scenario challenge</p>
            <h2>Read the moment.</h2>
            <ol>
              <li>Each classic challenge round costs 1 Token.</li>
              <li>Scholar hints cost 3 Credits.</li>
              <li>Completing a round earns Credits based on your score.</li>
              <li>Arcade games above use visual sorting and sequencing instead.</li>
            </ol>
            <p>The Lab is educational and reflective—not diagnostic, therapeutic, or a substitute for professional care.</p>
          </aside>
          <div className="challenge-shell">
            <ChallengeGame
              title={publicChallenge.title}
              deck={publicChallenge.deck}
              questions={publicChallenge.questions}
              initialWallet={{ credits: creditBalance, tokens: tokenBalance }}
            />
          </div>
        </div>
      </section>
      <section className="content-section lab-anchor-section" id="wallet-store">
        <div className="shell">
          <div className="section-heading">
            <div>
              <p className="eyebrow">In-app purchases</p>
              <h2>Refill the Lab wallet.</h2>
              <p>Wallet packs are optional one-time purchases. They do not replace or alter Vibe membership.</p>
            </div>
          </div>
          <WalletStore />
        </div>
      </section>
      <Footer />
    </main>
  );
}
