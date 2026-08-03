"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

function resetUrl(message: string) {
  return `/reset-password?message=${encodeURIComponent(message)}`;
}

export async function updateRecoveredPassword(formData: FormData) {
  const password = String(formData.get("password") ?? "");
  const confirmation = String(formData.get("confirmation") ?? "");

  if (password.length < 8) redirect(resetUrl("Use a password of at least eight characters."));
  if (password !== confirmation) redirect(resetUrl("The two password entries do not match."));

  const supabase = await createClient();
  const { data } = await supabase.auth.getUser();
  if (!data.user) redirect("/forgot-password?message=Your+recovery+session+expired.+Request+a+new+reset+link.");

  const { error } = await supabase.auth.updateUser({ password });
  if (error) redirect(resetUrl(error.message));

  await supabase.auth.signOut();
  redirect("/sign-in?message=Password+updated.+Sign+in+with+your+new+password.");
}
