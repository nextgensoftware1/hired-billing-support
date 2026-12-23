import type { MetadataRoute } from "next";
import { stories } from "@/lib/stories";
import { allMedicalPages, allPages } from "@/lib/pages";
import { SITE_URL } from "@/lib/site";
import { getAllArticles } from "@/lib/blog";

const staticRoutes = [
  "", "/medical", "/dental", "/practice-growth", "/pricing", "/hire", "/free-audit", "/request-a-call",
  "/case-study", "/videos", "/about", "/costroicalculator", "/blog", "/contact",
  "/accessibility", "/terms-of-service", "/hipaa-security", "/sms-terms-and-conditions",
  "/cookie-policy", "/privacy-policy", "/communications-policy",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const entries: MetadataRoute.Sitemap = staticRoutes.map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: now,
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : path === "/medical" || path === "/dental" ? 0.9 : 0.75,
  }));

  entries.push(
    ...allMedicalPages.map((page) => ({
      url: `${SITE_URL}/medical/${page.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...allPages.map((page) => ({
      url: `${SITE_URL}/dental/${page.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: page.kind === "service" ? 0.8 : 0.7,
    })),
    ...getAllArticles().map((article) => ({
      url: `${SITE_URL}/blog/${article.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.65,
    })),
    ...stories.map((story) => ({
      url: `${SITE_URL}/case-study/${story.slug}`,
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
  );

  return entries;
}
