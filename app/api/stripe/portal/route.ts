import { NextResponse } from "next/server";
import { getStripeSecretKey } from "@/lib/stripe/server";
import { createClient } from "@/lib/supabase/server";

type StripeCustomer = { id?: string };
type StripeSubscription = { status?: string; metadata?: Record<string, string> };

async function recoverCustomerId(email: string, profileId: string, secretKey: string) {
  const params = new URLSearchParams({ email, limit: "10" });
  const customerResponse = await fetch(`https://api.stripe.com/v1/customers?${params.toString()}`, {
    headers: { Authorization: `Bearer ${secretKey}` },
    cache: "no-store"
  });
  if (!customerResponse.ok) return null;
  const customers = await customerResponse.json() as { data?: StripeCustomer[] };

  for (const customer of customers.data ?? []) {
    if (!customer.id) continue;
    const subscriptions = await fetch(`https://api.stripe.com/v1/subscriptions?customer=${encodeURIComponent(customer.id)}&status=all&limit=20`, {
      headers: { Authorization: `Bearer ${secretKey}` },
      cache: "no-store"
    });
    if (!subscriptions.ok) continue;
    const payload = await subscriptions.json() as { data?: StripeSubscription[] };
    const match = (payload.data ?? []).find((subscription) =>
      subscription.metadata?.profile_id === profileId && ["active", "trialing", "past_due"].includes(subscription.status ?? "")
    );
    if (match) return customer.id;
  }

  return null;
}

export async function GET(request: Request) {
  const supabase = await createClient();
  const { data: userData } = await supabase.auth.getUser();
  const user = userData.user;
  if (!user) return NextResponse.redirect(new URL("/sign-in", request.url));

  const stripeCredentials = getStripeSecretKey();
  if (!stripeCredentials.ok) {
    return NextResponse.redirect(new URL("/account?message=Secure+billing+is+temporarily+unavailable", request.url));
  }
  const secretKey = stripeCredentials.secretKey;

  const { data } = await supabase
    .from("memberships")
    .select("stripe_customer_id")
    .eq("profile_id", user.id)
    .single();

  const customerId = data?.stripe_customer_id ?? (user.email ? await recoverCustomerId(user.email, user.id, secretKey) : null);
  if (!customerId) return NextResponse.redirect(new URL("/account?message=No+active+billing+profile+was+found", request.url));

  const origin = new URL(request.url).origin;
  const form = new URLSearchParams({ customer: customerId, return_url: `${origin}/account` });
  const response = await fetch("https://api.stripe.com/v1/billing_portal/sessions", {
    method: "POST",
    headers: { Authorization: `Bearer ${secretKey}`, "Content-Type": "application/x-www-form-urlencoded" },
    body: form.toString(),
    cache: "no-store"
  });
  const portal = await response.json() as { url?: string };
  return portal.url
    ? NextResponse.redirect(portal.url)
    : NextResponse.redirect(new URL("/account?message=Billing+management+could+not+be+opened", request.url));
}
