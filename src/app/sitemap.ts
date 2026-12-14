export const dynamic = 'force-static';
import type { MetadataRoute } from 'next';
import { SITE_URL, SITE_UPDATED } from '@/lib/site';
import { getAllPosts } from '@/lib/blog';

// /sitemap.xml — every page and every blog post, with the date it last changed.
const staticPages = [
  { path: '/', priority: 1 },
  { path: '/embroidery-patch', priority: 1 },
  { path: '/services', priority: 0.8 },
  { path: '/embroidery-digitizing', priority: 0.8 },
  { path: '/vector-art-services', priority: 0.8 },
  { path: '/website-design', priority: 0.7 },
  { path: '/faq', priority: 0.7 },
  { path: '/reviews', priority: 0.6 },
  { path: '/about', priority: 0.6 },
  { path: '/contact', priority: 0.8 },
  { path: '/blog', priority: 0.7 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = staticPages.map((p) => ({
    url: p.path === '/' ? SITE_URL : `${SITE_URL}${p.path}`,
    lastModified: SITE_UPDATED,
    changeFrequency: 'monthly' as const,
    priority: p.priority,
  }));
  const posts = getAllPosts().map((p) => ({
    url: `${SITE_URL}/blog/${p.slug}`,
    lastModified: p.dateModified,
    changeFrequency: 'yearly' as const,
    priority: 0.6,
  }));
  return [...pages, ...posts];
}
