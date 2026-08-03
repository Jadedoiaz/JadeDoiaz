"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

function recoveryUrl(message: string, sent = false) {
  const params = new URLSearchParams({ message });
  if (sent) params.set("sent", "1");
  return `/forgot-password?${params.toString()}`;
}

function friendlyRecoveryError(message: string) {
  const normalized = message.toLowerCase();
  if (normalized.includes("rate") || normalized.includes("too many") || normalized.includes("limit")) {
    return "Too many recovery emails were requested. Wait a few minutes before trying again, or use an email that has not just received a sign-in link.";
  }
  return "The recovery email could not be sent right now. Please wait a moment and try again.";
}

export async function requestPasswordReset(formData: FormData) {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  if (!email || !email.includes("@")) redirect(recoveryUrl("Enter the email address connected to your account."));

  const requestHeaders = await headers();
  const host = requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host");
  const protocol = requestHeaders.get("x-forwarded-proto") ?? "https";
  const requestOrigin = requestHeaders.get("origin") ?? (host ? `${protocol}://${host}` : null);
  const siteUrl = requestOrigin ?? process.env.NEXT_PUBLIC_SITE_URL ?? "https://jadedoiaz.com";

  const supabase = await createClient();
  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${siteUrl}/auth/confirm?next=/reset-password`
  });

  if (error) redirect(recoveryUrl(friendlyRecoveryError(error.message)));
  redirect(recoveryUrl("Check your inbox for a secure password-reset link. For your protection, the message is the same whether or not an account exists.", true));
}
