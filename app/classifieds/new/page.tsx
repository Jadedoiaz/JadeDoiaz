import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { PageHero } from "@/components/PageHero";
import { createClient } from "@/lib/supabase/server";
import { createClassified } from "../actions";

export const metadata: Metadata = { title: "Submit a Classified" };

export default async function NewClassifiedPage({ searchParams }: { searchParams: Promise<{ message?: string }> }) {
  const { message } = await searchParams;
  const supabase = await createClient();
  const { data } = await supabase.auth.getUser();
  if (!data.user) redirect("/sign-in?message=Sign+in+to+submit+a+classified");
  return <main><Header /><PageHero kicker="Member classifieds" title="Submit a listing." deck="Listings are reviewed before publication. Keep proposals lawful, respectful, educational, and aligned with community standards." /><section className="content-section"><form action={createClassified} className="shell proposal-form classified-form">{message && <p className="form-message">{message}</p>}<label>Listing title<input name="title" minLength={5} maxLength={120} required /></label><label>Category<select name="category" required><option>Community</option><option>Education</option><option>Events</option><option>Professional services</option><option>Books & resources</option></select></label><label>Description<textarea name="body" minLength={20} maxLength={4000} required /></label><div className="form-pair"><label>City<input name="city" /></label><label>State or region<input name="region" /></label></div><label>Preferred contact method<input name="contactMethod" placeholder="Account message or public business email" /></label><button className="button" type="submit">Submit for review</button></form></section><Footer /></main>;
}
