"use server";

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
  const supabase = await createClient();
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://jadedoiaz.com";
  const confirmUrl = new URL("/auth/confirm", siteUrl);
  confirmUrl.searchParams.set("next", next);
  const { error } = await supabase.auth.signInWithOtp({ email, options: { emailRedirectTo: confirmUrl.toString() } });
  if (error) redirect(signInUrl(error.message, next));
  redirect(signInUrl("Check your inbox for your secure sign-in link.", next));
}
