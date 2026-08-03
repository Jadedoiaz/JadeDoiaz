"use server";

import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

function joinUrl(params: Record<string, string>) {
  const search = new URLSearchParams(params);
  return `/join-vibe?${search.toString()}`;
}

export async function joinVibe(formData: FormData) {
  const displayName = String(formData.get("displayName") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");
  const adult = formData.get("adult") === "on";
  const terms = formData.get("terms") === "on";

  if (displayName.length < 2) redirect(joinUrl({ message: "Enter a display name of at least two characters." }));
  if (!email || password.length < 8) redirect(joinUrl({ message: "Use a valid email and a password of at least eight characters." }));
  if (!adult || !terms) redirect(joinUrl({ message: "You must confirm that you are 18+ and accept the terms." }));

  const requestHeaders = await headers();
  const host = requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host");
  const protocol = requestHeaders.get("x-forwarded-proto") ?? "https";
  const requestOrigin = requestHeaders.get("origin") ?? (host ? `${protocol}://${host}` : null);
  const siteUrl = requestOrigin ?? process.env.NEXT_PUBLIC_SITE_URL ?? "https://jadedoiaz.com";

  const cookieStore = await cookies();
  cookieStore.set("jd_auth_next", "/join-vibe", {
    httpOnly: true,
    sameSite: "lax",
    secure: protocol === "https",
    path: "/",
    maxAge: 60 * 30
  });

  const confirmationUrl = new URL("/auth/confirm", siteUrl);
  confirmationUrl.searchParams.set("next", "/join-vibe");

  const supabase = await createClient();
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      emailRedirectTo: confirmationUrl.toString(),
      data: {
        display_name: displayName,
        is_adult_attested: true,
        locale: "en",
        membership_intent: "vibe"
      }
    }
  });

  if (error) redirect(joinUrl({ message: error.message }));
  if (data.session) redirect("/join-vibe?checkout=1");
  redirect(joinUrl({ sent: "1", email }));
}
