"use server";

import { headers } from "next/headers";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

function safeNext(value: FormDataEntryValue | null) {
  const path = String(value ?? "/account");
  return path.startsWith("/") && !path.startsWith("//") ? path : "/account";
}

function signInUrl(message: string, next: string) {
  const params = new URLSearchParams({ message, next });
  return `/sign-in?${params.toString()}`;
}

function friendlyMagicLinkError(message: string) {
  const normalized = message.toLowerCase();
  if (normalized.includes("rate") || normalized.includes("too many") || normalized.includes("limit")) {
    return "The email-send limit has been reached. Wait before requesting another magic link, or use Forgot password to restore password access.";
  }
  return message;
}

export async function signIn(formData: FormData) {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  const next = safeNext(formData.get("next"));
  if (!email || !password) redirect(signInUrl("Enter your email and password.", next));
  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) redirect(signInUrl(error.message, next));
  revalidatePath("/", "layout");
  redirect(next);
}

export async function sendMagicLink(formData: FormData) {
  const email = String(formData.get("email") ?? "").trim();
  const next = safeNext(formData.get("next"));
  if (!email) redirect(signInUrl("Enter your email address.", next));

  const requestHeaders = await headers();
  const host = requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host");
  const protocol = requestHeaders.get("x-forwarded-proto") ?? "https";
  const requestOrigin = requestHeaders.get("origin") ?? (host ? `${protocol}://${host}` : null);
  const siteUrl = requestOrigin ?? process.env.NEXT_PUBLIC_SITE_URL ?? "https://jadedoiaz.com";
  const confirmUrl = new URL("/auth/confirm", siteUrl);
  confirmUrl.searchParams.set("next", next);

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithOtp({ email, options: { emailRedirectTo: confirmUrl.toString() } });
  if (error) redirect(signInUrl(friendlyMagicLinkError(error.message), next));
  redirect(signInUrl("Check your inbox for your secure sign-in link. Avoid requesting another until this one arrives.", next));
}
