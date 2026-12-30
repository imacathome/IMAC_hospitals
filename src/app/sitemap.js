import { AREAS } from '@/data/siteData';
import { getBlogPosts } from '@/data/blogData';

// Change this date when the text of the main pages changes. A date that moves on every request is ignored by Google.
const PAGES_UPDATED = '2026-12-30';

function toSafeIsoDate(value, fallback) {
  if (!value) return fallback;
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? fallback : parsed.toISOString();
}

export default async function sitemap() {
  const baseUrl = 'https://imacathome.co.in';
  const blogPosts = await getBlogPosts();

  const routes = [
    {
      url: baseUrl,
      lastModified: PAGES_UPDATED,
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: `${baseUrl}/nursing`,
      lastModified: PAGES_UPDATED,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/attendant`,
      lastModified: PAGES_UPDATED,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/equipment`,
      lastModified: PAGES_UPDATED,
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/icu`,
      lastModified: PAGES_UPDATED,
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/area`,
      lastModified: PAGES_UPDATED,
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    ...AREAS.map((area) => ({
      url: `${baseUrl}/area/${area.toLowerCase().replace(/\s+/g, '-')}`,
      lastModified: PAGES_UPDATED,
      changeFrequency: 'weekly',
      priority: 0.8,
    })),
    {
      url: `${baseUrl}/blog`,
      lastModified: PAGES_UPDATED,
      changeFrequency: 'daily',
      priority: 0.85,
    },
    ...blogPosts.map((post) => ({
      url: `${baseUrl}/blog/${post.slug}`,
      lastModified: toSafeIsoDate(post.updatedDate || post.isoDate || post.publishDate, PAGES_UPDATED),
      changeFrequency: 'monthly',
      priority: 0.75,
    })),
    {
      url: `${baseUrl}/about`,
      lastModified: PAGES_UPDATED,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/contact-us`,
      lastModified: PAGES_UPDATED,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/terms-conditions`,
      lastModified: PAGES_UPDATED,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${baseUrl}/refund-policy`,
      lastModified: PAGES_UPDATED,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${baseUrl}/privacy-policy`,
      lastModified: PAGES_UPDATED,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${baseUrl}/grievance`,
      lastModified: PAGES_UPDATED,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${baseUrl}/sitemap`,
      lastModified: PAGES_UPDATED,
      changeFrequency: 'weekly',
      priority: 0.4,
    },
  ];

  return routes;
}
