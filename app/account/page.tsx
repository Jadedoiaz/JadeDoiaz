import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { BadgeShelf } from "@/components/BadgeShelf";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { buildMemberBadges } from "@/lib/memberBadges";
import { createClient } from "@/lib/supabase/server";
import { PhotoManager } from "./PhotoManager";
import { updateProfile } from "./actions";

export const metadata: Metadata = { title: "Member Account", robots: { index: false, follow: false } };

export default async function AccountPage({ searchParams }: { searchParams: Promise<{ message?: string }> }) {
  const { message } = await searchParams;
  const supabase = await createClient();
  const { data: userData } = await supabase.auth.getUser();
  if (!userData.user) redirect("/sign-in?message=Sign+in+to+open+your+account");
  const user = userData.user;

  const [{ data: profile }, { data: membership }, { data: wallet }, { data: photos }, { data: listings }, { data: runs }] = await Promise.all([
    supabase.from("profiles").select("display_name,bio,role,created_at").eq("id", user.id).single(),
    supabase.from("memberships").select("tier,stripe_status,current_period_end,cancel_at_period_end").eq("profile_id", user.id).single(),
    supabase.from("wallets").select("credit_balance,token_balance").eq("profile_id", user.id).single(),
    supabase.from("profile_photos").select("id,storage_path,alt_text,moderation_status").eq("profile_id", user.id).order("created_at"),
    supabase.from("classifieds").select("id,title,moderation_status,created_at").eq("owner_id", user.id).order("created_at", { ascending: false }).limit(5),
    supabase.from("challenge_runs").select("id,status,score,total_questions,credit_reward,started_at").eq("profile_id", user.id).order("started_at", { ascending: false }).limit(100)
  ]);

  const creditBalance = wallet?.credit_balance ?? 0;
  const tokenBalance = wallet?.token_balance ?? 0;
  const recentRuns = (runs ?? []).slice(0, 3);
  const badges = buildMemberBadges({
    joined: Boolean(profile?.created_at),
    tier: membership?.tier,
    membershipStatus: membership?.stripe_status,
    bio: profile?.bio,
    photoCount: photos?.length ?? 0,
    listingCount: listings?.length ?? 0,
    credits: creditBalance,
    tokens: tokenBalance,
    runs: runs ?? []
  });

  return (
    <main className="luxury-page">
      <Header />
      <header className="account-hero">
        <div className="shell">
          <p className="eyebrow">Member dashboard</p>
          <h1>Welcome, {profile?.display_name ?? "member"}.</h1>
          <p>{user.email}</p>
        </div>
      </header>
      <section className="content-section">
        <div className="shell account-grid">
          {message && <p className="notice account-message">{message}</p>}
          <BadgeShelf badges={badges} />

          <section className="account-panel membership-status">
            <p className="eyebrow">Membership</p>
            <h2>{membership?.tier ?? "FREE"}</h2>
            <p>Status: {membership?.stripe_status ?? "inactive"}</p>
            {membership?.current_period_end && <p>Current period ends {new Date(membership.current_period_end).toLocaleDateString()}</p>}
            {membership?.tier === "FREE"
              ? <Link className="button" href="/join-vibe">Upgrade to Vibe</Link>
              : <Link className="button button-outline" href="/api/stripe/portal">Manage billing</Link>}
          </section>

          <section className="account-panel wallet-panel">
            <p className="eyebrow">Intimacy Lab wallet</p>
            <div className="wallet-values">
              <div><strong>{creditBalance}</strong><span>Credits</span></div>
              <div><strong>{tokenBalance}</strong><span>Tokens</span></div>
            </div>
            <p>Tokens enter scenario challenges. Credits unlock scholar hints and future premium interactions.</p>
            <Link className="button" href="/lab">Enter the Intimacy Lab</Link>
          </section>

          <form className="account-panel profile-form" action={updateProfile}>
            <p className="eyebrow">Profile</p>
            <h2>Your details</h2>
            <label>Display name<input name="displayName" defaultValue={profile?.display_name ?? ""} minLength={2} maxLength={80} required /></label>
            <label>Bio<textarea name="bio" defaultValue={profile?.bio ?? ""} maxLength={800} rows={6} /></label>
            <button className="button" type="submit">Save profile</button>
          </form>

          <PhotoManager userId={user.id} initialPhotos={photos ?? []} />

          <section className="account-panel account-listings">
            <div className="account-panel-head">
              <div><p className="eyebrow">Intimacy Lab</p><h2>Recent challenges</h2></div>
              <Link href="/lab" className="button button-small">Play</Link>
            </div>
            {recentRuns.length
              ? recentRuns.map((run) => <article key={run.id}><strong>{run.status === "COMPLETED" ? `${run.score}/${run.total_questions} correct` : "Challenge in progress"}</strong><span>{run.credit_reward ? `+${run.credit_reward} credits` : new Date(run.started_at).toLocaleDateString()}</span></article>)
              : <p>No challenge rounds yet.</p>}
          </section>

          <section className="account-panel account-listings">
            <div className="account-panel-head">
              <div><p className="eyebrow">Classifieds</p><h2>Your listings</h2></div>
              <Link href="/classifieds/new" className="button button-small">New listing</Link>
            </div>
            {listings?.length
              ? listings.map((listing) => <article key={listing.id}><strong>{listing.title}</strong><span>{listing.moderation_status}</span></article>)
              : <p>No listings submitted yet.</p>}
          </section>

          <section className="account-panel">
            <p className="eyebrow">Security</p>
            <h2>Sign out</h2>
            <form action="/auth/signout" method="post"><button className="button button-outline" type="submit">Sign out securely</button></form>
          </section>
        </div>
      </section>
      <Footer />
    </main>
  );
}
