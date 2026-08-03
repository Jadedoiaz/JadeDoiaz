import { NextResponse } from "next/server";
import { getStripeSecretKey } from "@/lib/stripe/server";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";

export const runtime = "nodejs";

type StripeSubscription = {
  id?: string;
  customer?: string;
  status?: string;
  current_period_end?: number;
  cancel_at_period_end?: boolean;
  metadata?: Record<string, string>;
  items?: { data?: Array<{ price?: { id?: string } }> };
};

type StripeSession = {
  id?: string;
  mode?: string;
  status?: string;
  payment_status?: string;
  customer?: string;
  client_reference_id?: string;
  metadata?: Record<string, string>;
  subscription?: string | StripeSubscription;
  error?: { message?: string };
};

function accountRedirect(request: Request, message: string) {
  const url = new URL("/account", request.url);
  url.searchParams.set("message", message);
  return NextResponse.redirect(url);
}

async function fetchSubscription(id: string, secretKey: string) {
  const response = await fetch(`https://api.stripe.com/v1/subscriptions/${encodeURIComponent(id)}`, {
    headers: { Authorization: `Bearer ${secretKey}` },
    cache: "no-store"
  });
  const subscription = await response.json() as StripeSubscription & { error?: { message?: string } };
  if (!response.ok) throw new Error(subscription.error?.message ?? "Unable to verify the subscription.");
  return subscription;
}

export async function GET(request: Request) {
  const sessionId = new URL(request.url).searchParams.get("session_id");
  if (!sessionId?.startsWith("cs_")) return accountRedirect(request, "Checkout verification was missing its session ID.");

  const supabase = await createClient();
  const { data: userData } = await supabase.auth.getUser();
  const user = userData.user;
  if (!user) {
    const signIn = new URL("/sign-in", request.url);
    signIn.searchParams.set("next", `/api/stripe/checkout/complete?session_id=${encodeURIComponent(sessionId)}`);
    signIn.searchParams.set("message", "Sign in to finish activating your Vibe membership.");
    return NextResponse.redirect(signIn);
  }

  const stripeCredentials = getStripeSecretKey();
  if (!stripeCredentials.ok) return accountRedirect(request, "Membership checkout could not be verified.");
  const secretKey = stripeCredentials.secretKey;
  if (!(process.env.SUPABASE_SECRET_KEY ?? process.env.SUPABASE_SERVICE_ROLE_KEY)) {
    return accountRedirect(request, "Payment was received, but membership activation could not be completed.");
  }

  try {
    const sessionResponse = await fetch(
      `https://api.stripe.com/v1/checkout/sessions/${encodeURIComponent(sessionId)}?expand[]=subscription`,
      { headers: { Authorization: `Bearer ${secretKey}` }, cache: "no-store" }
    );
    const session = await sessionResponse.json() as StripeSession;
    if (!sessionResponse.ok) throw new Error(session.error?.message ?? "Checkout could not be verified.");

    const profileId = session.metadata?.profile_id ?? session.client_reference_id;
    if (profileId !== user.id) throw new Error("This checkout does not belong to the signed-in account.");
    if (session.mode !== "subscription" || session.status !== "complete") throw new Error("The subscription checkout is not complete.");
    if (!new Set(["paid", "no_payment_required"]).has(session.payment_status ?? "")) throw new Error("Stripe has not confirmed payment yet.");

    const subscription = typeof session.subscription === "string"
      ? await fetchSubscription(session.subscription, secretKey)
      : session.subscription;
    if (!subscription?.id) throw new Error("Stripe did not return a subscription.");
    if (subscription.metadata?.profile_id && subscription.metadata.profile_id !== user.id) {
      throw new Error("The Stripe subscription metadata does not match this account.");
    }

    const status = subscription.status ?? "inactive";
    const tier = ["active", "trialing", "past_due"].includes(status) ? "VIBE" : "FREE";
    const admin = createAdminClient();
    const { error } = await admin.from("memberships").upsert({
      profile_id: user.id,
      tier,
      stripe_customer_id: typeof subscription.customer === "string" ? subscription.customer : (session.customer ?? null),
      stripe_subscription_id: subscription.id,
      stripe_price_id: subscription.items?.data?.[0]?.price?.id ?? null,
      stripe_status: status,
      current_period_end: subscription.current_period_end ? new Date(subscription.current_period_end * 1000).toISOString() : null,
      cancel_at_period_end: Boolean(subscription.cancel_at_period_end)
    }, { onConflict: "profile_id" });
    if (error) throw error;

    await admin.from("audit_logs").insert({
      action: "stripe_checkout_verified",
      entity_type: "membership",
      entity_id: user.id,
      metadata: { checkout_session_id: session.id, subscription_id: subscription.id, status }
    });

    return accountRedirect(request, tier === "VIBE" ? "Vibe membership activated successfully." : `Stripe confirmed the subscription with status: ${status}.`);
  } catch (error) {
    console.error("Stripe checkout completion failed", error);
    return accountRedirect(request, error instanceof Error ? error.message : "Membership activation could not be completed.");
  }
}
