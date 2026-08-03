import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET(request: Request) {
  const supabase = await createClient();
  const { data: userData } = await supabase.auth.getUser();
  if (!userData.user) return NextResponse.redirect(new URL("/sign-in", request.url));
  const { data } = await supabase.from("memberships").select("stripe_customer_id").eq("profile_id", userData.user.id).single();
  if (!data?.stripe_customer_id || !process.env.STRIPE_SECRET_KEY) return NextResponse.redirect(new URL("/account?message=No+Stripe+billing+profile+was+found", request.url));
  const origin = process.env.NEXT_PUBLIC_SITE_URL ?? new URL(request.url).origin;
  const form = new URLSearchParams({ customer: data.stripe_customer_id, return_url: `${origin}/account` });
  const response = await fetch("https://api.stripe.com/v1/billing_portal/sessions", { method: "POST", headers: { Authorization: `Bearer ${process.env.STRIPE_SECRET_KEY}`, "Content-Type": "application/x-www-form-urlencoded" }, body: form.toString(), cache: "no-store" });
  const portal = await response.json() as { url?: string };
  return portal.url ? NextResponse.redirect(portal.url) : NextResponse.redirect(new URL("/account?message=Billing+portal+could+not+be+opened", request.url));
}
