import type { MetadataRoute } from "next";
import { theses } from "@/lib/content";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const routes = ["", "/library", "/sources", "/membership", "/book", "/salon", "/newsletter", "/classifieds"];

  return [
    ...routes.map((route) => ({
      url: `${site.url}${route}`,
      lastModified: now,
      changeFrequency: route === "" ? ("weekly" as const) : ("monthly" as const),
      priority: route === "" ? 1 : route === "/library" ? 0.9 : 0.7
    })),
    ...theses.map((thesis) => ({
      url: `${site.url}/library/${thesis.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: thesis.access === "free" ? 0.8 : 0.6
    }))
  ];
}
