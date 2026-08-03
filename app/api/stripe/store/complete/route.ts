import { NextResponse } from "next/server";
import { getStripeSecretKey } from "@/lib/stripe/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { createClient } from "@/lib/supabase/server";
import { getWalletPack } from "@/lib/walletPacks";

export const runtime = "nodejs";

type StripeSession = {
  id?: string;
  mode?: string;
  status?: string;
  payment_status?: string;
  client_reference_id?: string;
  metadata?: Record<string, string>;
  error?: { message?: string };
};

function labRedirect(request: Request, values: Record<string, string>) {
  const url = new URL("/lab", request.url);
  for (const [key, value] of Object.entries(values)) url.searchParams.set(key, value);
  return NextResponse.redirect(url);
}

export async function GET(request: Request) {
  const sessionId = new URL(request.url).searchParams.get("session_id");
  if (!sessionId?.startsWith("cs_")) {
    return labRedirect(request, { purchase: "error", reason: "missing_session" });
  }

  const supabase = await createClient();
  const { data: userData } = await supabase.auth.getUser();
  const user = userData.user;
  if (!user) {
    const signIn = new URL("/sign-in", request.url);
    signIn.searchParams.set("next", `/api/stripe/store/complete?session_id=${encodeURIComponent(sessionId)}`);
    signIn.searchParams.set("message", "Sign in to finish adding your wallet pack.");
    return NextResponse.redirect(signIn);
  }

  const stripeCredentials = getStripeSecretKey();
  if (!stripeCredentials.ok) return labRedirect(request, { purchase: "error", reason: "billing_unavailable" });
  const secretKey = stripeCredentials.secretKey;
  if (!(process.env.SUPABASE_SECRET_KEY ?? process.env.SUPABASE_SERVICE_ROLE_KEY)) {
    return labRedirect(request, { purchase: "error", reason: "wallet_sync_unavailable" });
  }

  try {
    const response = await fetch(`https://api.stripe.com/v1/checkout/sessions/${encodeURIComponent(sessionId)}`, {
      headers: { Authorization: `Bearer ${secretKey}` },
      cache: "no-store"
    });
    const session = await response.json() as StripeSession;
    if (!response.ok) throw new Error(session.error?.message ?? "Checkout could not be verified.");

    const profileId = session.metadata?.profile_id ?? session.client_reference_id;
    if (profileId !== user.id) throw new Error("This wallet purchase does not belong to the signed-in account.");
    if (session.metadata?.kind !== "wallet_pack") throw new Error("This checkout is not a wallet-pack purchase.");
    if (session.mode !== "payment" || session.status !== "complete") throw new Error("The wallet-pack checkout is not complete.");
    if (!new Set(["paid", "no_payment_required"]).has(session.payment_status ?? "")) {
      throw new Error("Payment for the wallet pack has not been confirmed yet.");
    }

    const pack = getWalletPack(session.metadata?.pack_id ?? "");
    if (!pack) throw new Error("The purchased wallet pack could not be identified.");
    if (Number(session.metadata?.credits ?? "-1") !== pack.credits || Number(session.metadata?.tokens ?? "-1") !== pack.tokens) {
      throw new Error("The wallet-pack values did not match the catalog.");
    }

    const admin = createAdminClient();
    const { error } = await admin.rpc("apply_wallet_pack", {
      p_profile_id: user.id,
      p_credits: pack.credits,
      p_tokens: pack.tokens,
      p_event_key: `stripe:checkout:${session.id}`,
      p_pack_id: pack.id
    });
    if (error) throw error;

    const { data: wallet, error: walletError } = await admin
      .from("wallets")
      .select("credit_balance,token_balance")
      .eq("profile_id", user.id)
      .single();
    if (walletError) throw walletError;

    return labRedirect(request, {
      purchase: "success",
      pack: pack.id,
      addedCredits: String(pack.credits),
      addedTokens: String(pack.tokens),
      credits: String(wallet.credit_balance),
      tokens: String(wallet.token_balance)
    });
  } catch (error) {
    console.error("Stripe wallet completion failed", error);
    return labRedirect(request, { purchase: "error", reason: "verification_failed" });
  }
}
