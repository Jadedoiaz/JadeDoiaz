import { sanityFetch } from "./client";
import { BOOK_GUIDE_QUERY, CITATIONS_QUERY, POSTS_QUERY, POST_QUERY, RESEARCH_ENTRY_QUERY, RESEARCH_QUERY } from "./queries";

export type SanityPostSummary = {
  _id: string; title: string; slug: string; excerpt?: string; publishedAt?: string; updatedAt?: string;
  featured?: boolean; accessLevel?: "free" | "vibe"; readingTime?: number; author?: string;
  categories?: string[]; imageUrl?: string;
};
export type Citation = { _id: string; title?: string; apa?: string; url?: string; doi?: string };
export type SanityPost = SanityPostSummary & { body?: unknown[]; citations?: Citation[]; seo?: { title?: string; description?: string; noIndex?: boolean } };
export type ResearchSummary = { _id: string; title: string; slug: string; summary?: string; topic?: string; publishedAt?: string; reviewedAt?: string; accessLevel?: "free" | "vibe"; citationCount?: number };
export type ResearchEntry = ResearchSummary & { body?: unknown[]; citations?: Citation[]; seo?: { title?: string; description?: string; noIndex?: boolean } };
export type SanityCitation = Citation & { year?: number; publication?: string; sourceType?: string };
export type SanityBookGuide = {
  _id: string;
  title: string;
  slug: string;
  subtitle?: string;
  description?: string;
  accessLevel?: "free" | "vibe";
  chapters?: Array<{ _key: string; title?: string; bodyText?: string; reflectionPrompt?: string }>;
};

export async function getSanityPosts(): Promise<SanityPostSummary[]> {
  try { return await sanityFetch<SanityPostSummary[]>(POSTS_QUERY); } catch { return []; }
}
export async function getSanityPost(slug: string): Promise<SanityPost | null> {
  try { return await sanityFetch<SanityPost | null>(POST_QUERY, { slug }); } catch { return null; }
}
export async function getSanityResearch(): Promise<ResearchSummary[]> {
  try { return await sanityFetch<ResearchSummary[]>(RESEARCH_QUERY); } catch { return []; }
}
export async function getSanityResearchEntry(slug: string): Promise<ResearchEntry | null> {
  try { return await sanityFetch<ResearchEntry | null>(RESEARCH_ENTRY_QUERY, { slug }); } catch { return null; }
}
export async function getSanityCitations(): Promise<SanityCitation[]> {
  try { return await sanityFetch<SanityCitation[]>(CITATIONS_QUERY); } catch { return []; }
}
export async function getSanityBookGuide(slug = "the-architecture-of-intimacy"): Promise<SanityBookGuide | null> {
  try { return await sanityFetch<SanityBookGuide | null>(BOOK_GUIDE_QUERY, { slug }); } catch { return null; }
}
