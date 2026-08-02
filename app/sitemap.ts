import type { MetadataRoute } from "next";
import { blogPosts } from "@/lib/blog";
import { theses } from "@/lib/content";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const routes = ["", "/blog", "/library", "/sources", "/membership", "/book", "/salon", "/newsletter", "/classifieds", "/advertise", "/privacy", "/terms", "/disclaimer"];
  return [
    ...routes.map((route) => ({ url: `${site.url}${route}`, lastModified: now, changeFrequency: route === "" || route === "/blog" ? ("weekly" as const) : ("monthly" as const), priority: route === "" ? 1 : route === "/blog" || route === "/library" ? .9 : .7 })),
    ...blogPosts.map((post) => ({ url: `${site.url}/blog/${post.slug}`, lastModified: now, changeFrequency: "monthly" as const, priority: .75 })),
    ...theses.map((thesis) => ({ url: `${site.url}/library/${thesis.slug}`, lastModified: now, changeFrequency: "monthly" as const, priority: thesis.access === "free" ? .8 : .6 }))
  ];
}
