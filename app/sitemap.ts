import type { MetadataRoute } from "next";
import { blogPosts } from "@/lib/blog";
import { theses } from "@/lib/content";
import { getSanityPosts, getSanityResearch } from "@/lib/sanity/content";
import { site } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const routes = ["", "/blog", "/library", "/sources", "/membership", "/book", "/salon", "/newsletter", "/classifieds", "/advertise", "/privacy", "/terms", "/disclaimer"];
  const [livePosts, liveResearch] = await Promise.all([getSanityPosts(), getSanityResearch()]);
  const posts = livePosts.length
    ? livePosts.map((post) => ({ slug: post.slug, date: post.updatedAt ?? post.publishedAt, access: post.accessLevel ?? "free" }))
    : blogPosts.map((post) => ({ slug: post.slug, date: post.published, access: "free" as const }));
  const research = liveResearch.length
    ? liveResearch.map((entry) => ({ slug: entry.slug, date: entry.reviewedAt ?? entry.publishedAt, access: entry.accessLevel ?? "free" }))
    : theses.map((entry) => ({ slug: entry.slug, date: undefined, access: entry.access }));

  return [
    ...routes.map((route) => ({
      url: `${site.url}${route}`,
      lastModified: now,
      changeFrequency: route === "" || route === "/blog" ? ("weekly" as const) : ("monthly" as const),
      priority: route === "" ? 1 : route === "/blog" || route === "/library" ? .9 : .7
    })),
    ...posts.map((post) => ({
      url: `${site.url}/blog/${post.slug}`,
      lastModified: post.date ? new Date(post.date) : now,
      changeFrequency: "monthly" as const,
      priority: post.access === "free" ? .8 : .65
    })),
    ...research.map((entry) => ({
      url: `${site.url}/library/${entry.slug}`,
      lastModified: entry.date ? new Date(entry.date) : now,
      changeFrequency: "monthly" as const,
      priority: entry.access === "free" ? .8 : .6
    }))
  ];
}
