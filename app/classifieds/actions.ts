"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export async function createClassified(formData: FormData) {
  const supabase = await createClient();
  const { data: userData } = await supabase.auth.getUser();
  if (!userData.user) redirect("/sign-in?message=Sign+in+to+submit+a+listing");
  const record = { owner_id: userData.user.id, title: String(formData.get("title") ?? "").trim(), body: String(formData.get("body") ?? "").trim(), category: String(formData.get("category") ?? "Community").trim(), city: String(formData.get("city") ?? "").trim() || null, region: String(formData.get("region") ?? "").trim() || null, contact_method: String(formData.get("contactMethod") ?? "Account message").trim(), moderation_status: "PENDING" };
  if (record.title.length < 5 || record.body.length < 20) redirect("/classifieds/new?message=Add+more+detail+to+your+listing");
  const { error } = await supabase.from("classifieds").insert(record);
  if (error) redirect(`/classifieds/new?message=${encodeURIComponent(error.message)}`);
  redirect("/account?message=Your+classified+was+submitted+for+review");
}
