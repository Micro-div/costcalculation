import type { MetadataRoute } from "next";
import { blogPosts } from "@/lib/blog";
import { SITE_URL } from "@/lib/site";

const siteUpdated = new Date("2026-12-15T12:00:00Z");

const pages: Array<{
  path: string;
  lastModified: Date;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
}> = [
  { path: "", lastModified: siteUpdated, changeFrequency: "weekly", priority: 1 },
  {
    path: "/all-calculators",
    lastModified: siteUpdated,
    changeFrequency: "monthly",
    priority: 0.9,
  },
  {
    path: "/blog",
    lastModified: siteUpdated,
    changeFrequency: "weekly",
    priority: 0.8,
  },
  {
    path: "/about",
    lastModified: siteUpdated,
    changeFrequency: "monthly",
    priority: 0.7,
  },
  {
    path: "/contact",
    lastModified: siteUpdated,
    changeFrequency: "monthly",
    priority: 0.6,
  },
  {
    path: "/editorial-policy",
    lastModified: siteUpdated,
    changeFrequency: "yearly",
    priority: 0.4,
  },
  {
    path: "/privacy-policy",
    lastModified: siteUpdated,
    changeFrequency: "yearly",
    priority: 0.4,
  },
  {
    path: "/terms-and-conditions",
    lastModified: siteUpdated,
    changeFrequency: "yearly",
    priority: 0.4,
  },
  {
    path: "/disclaimer",
    lastModified: siteUpdated,
    changeFrequency: "yearly",
    priority: 0.4,
  },
  {
    path: "/cookie-policy",
    lastModified: siteUpdated,
    changeFrequency: "yearly",
    priority: 0.4,
  },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const pageEntries = pages.map((page) => ({
    url: `${SITE_URL}${page.path}`,
    lastModified: page.lastModified,
    changeFrequency: page.changeFrequency,
    priority: page.priority,
  }));

  const postEntries = blogPosts.map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}`,
    lastModified: new Date(`${post.updatedAt}T12:00:00Z`),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...pageEntries, ...postEntries];
}
