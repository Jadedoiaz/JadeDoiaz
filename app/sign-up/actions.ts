"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

function messageUrl(message: string) { return `/sign-up?message=${encodeURIComponent(message)}`; }

export async function signUp(formData: FormData) {
  const displayName = String(formData.get("displayName") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");
  const adult = formData.get("adult") === "on";
  const terms = formData.get("terms") === "on";
  if (displayName.length < 2) redirect(messageUrl("Enter a display name of at least two characters."));
  if (!email || password.length < 8) redirect(messageUrl("Use a valid email and a password of at least eight characters."));
  if (!adult || !terms) redirect(messageUrl("You must confirm that you are 18+ and accept the terms."));

  const requestHeaders = await headers();
  const host = requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host");
  const protocol = requestHeaders.get("x-forwarded-proto") ?? "https";
  const requestOrigin = requestHeaders.get("origin") ?? (host ? `${protocol}://${host}` : null);
  const siteUrl = requestOrigin ?? process.env.NEXT_PUBLIC_SITE_URL ?? "https://jadedoiaz.com";

  const supabase = await createClient();
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      emailRedirectTo: `${siteUrl}/auth/confirm?next=/account`,
      data: { display_name: displayName, is_adult_attested: true, locale: "en" }
    }
  });
  if (error) redirect(messageUrl(error.message));
  if (data.session) redirect("/account?message=Welcome+to+Jade+Doiaz.");
  redirect(`/sign-up/complete?email=${encodeURIComponent(email)}`);
}
