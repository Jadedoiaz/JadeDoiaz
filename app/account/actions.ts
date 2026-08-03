"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export async function updateProfile(formData: FormData) {
  const supabase = await createClient();
  const { data: userData } = await supabase.auth.getUser();
  if (!userData.user) redirect("/sign-in");
  const displayName = String(formData.get("displayName") ?? "").trim();
  const bio = String(formData.get("bio") ?? "").trim();
  if (displayName.length < 2 || displayName.length > 80 || bio.length > 800) redirect("/account?message=Check+your+profile+fields");
  const { error } = await supabase.from("profiles").update({ display_name: displayName, bio }).eq("id", userData.user.id);
  if (error) redirect(`/account?message=${encodeURIComponent(error.message)}`);
  revalidatePath("/account");
  redirect("/account?message=Profile+updated");
}
