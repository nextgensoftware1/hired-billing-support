import { MetadataRoute } from 'next';
import { getAllArticles } from '@/lib/blog';
import { allMedicalPages } from '@/lib/medical';

const baseUrl = 'https://hiredbillingsupport.com';

/**
 * Date the site content was last meaningfully updated.
 * Change this when you publish real content changes. Do NOT use `new Date()`:
 * that marks every page as "changed today" on every build, and Google then
 * learns to ignore the date.
 */
const SITE_LAST_UPDATED = new Date('2026-11-30');

type SitemapRoute = {
  url: string;
  changeFrequency: 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never';
  priority: number;
  lastModified?: Date;
};

const staticRoutes: SitemapRoute[] = [
  { url: `${baseUrl}/`, changeFrequency: 'weekly', priority: 1.0 },

  // Main service hubs (were missing)
  { url: `${baseUrl}/dental`, changeFrequency: 'monthly', priority: 0.9 },
  { url: `${baseUrl}/medical`, changeFrequency: 'monthly', priority: 0.9 },
  { url: `${baseUrl}/pricing`, changeFrequency: 'monthly', priority: 0.8 },
  { url: `${baseUrl}/practice-growth`, changeFrequency: 'monthly', priority: 0.8 },

  { url: `${baseUrl}/about`, changeFrequency: 'monthly', priority: 0.8 },
  { url: `${baseUrl}/contact`, changeFrequency: 'monthly', priority: 0.8 },
  { url: `${baseUrl}/free-audit`, changeFrequency: 'monthly', priority: 0.8 },
  { url: `${baseUrl}/hire`, changeFrequency: 'monthly', priority: 0.8 },
  { url: `${baseUrl}/request-a-call`, changeFrequency: 'monthly', priority: 0.7 },
  { url: `${baseUrl}/cost-roi-calculator`, changeFrequency: 'monthly', priority: 0.7 },

  // Blog and case-study index pages (blog was missing)
  { url: `${baseUrl}/blog`, changeFrequency: 'weekly', priority: 0.7 },
  { url: `${baseUrl}/case-study`, changeFrequency: 'monthly', priority: 0.7 },

  { url: `${baseUrl}/privacy-policy`, changeFrequency: 'yearly', priority: 0.3 },
];

const medicalRoutes: SitemapRoute[] = allMedicalPages.map((page) => ({
  url: `${baseUrl}/medical/${page.slug}`,
  changeFrequency: 'monthly',
  priority: 0.8,
}));

// Blog posts (were missing). Uses each article's own updated/publish date.
// The article list contains one slug twice, so URLs are de-duplicated below.
const blogRoutes: SitemapRoute[] = getAllArticles().map((article) => {
  const date = new Date(article.updatedDate || article.publishDate);
  return {
    url: `${baseUrl}/blog/${article.slug}`,
    changeFrequency: 'monthly',
    priority: 0.6,
    lastModified: Number.isNaN(date.getTime()) ? undefined : date,
  };
});

// Case-study detail pages (were missing). Keep in sync with
// app/case-study/[slug]/page.tsx when you add a new case study.
const caseStudyRoutes: SitemapRoute[] = [
  'dr-ruth-parkin-edwin',
  'thompson-mental-health',
  'sheikh-internal-medicine',
  'dr-layla-hassan',
].map((slug) => ({
  url: `${baseUrl}/case-study/${slug}`,
  changeFrequency: 'yearly',
  priority: 0.6,
}));

export default function sitemap(): MetadataRoute.Sitemap {
  const all = [
    ...staticRoutes,
    ...medicalRoutes,
    ...blogRoutes,
    ...caseStudyRoutes,
  ];

  const seen = new Set<string>();
  return all
    .filter((route) => {
      if (seen.has(route.url)) return false;
      seen.add(route.url);
      return true;
    })
    .map((route) => ({
      url: route.url,
      lastModified: route.lastModified ?? SITE_LAST_UPDATED,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
    }));
}