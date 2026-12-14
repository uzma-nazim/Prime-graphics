import type { Metadata } from 'next';
import { SITE_URL, business } from './site';

/**
 * Builds the metadata for one page: title, description, canonical, Open Graph and Twitter tags.
 *
 * Rules (checked by `scripts/check-seo.mjs`):
 * - `title` is the page part only, main keyword first. " | Prime Graphics" is added here.
 *   The full title must be 50–60 characters and unique.
 * - `description` must be 140–160 characters, include a benefit and the words "Free quote".
 * - `ogImage` is a 1200×630 image in /public/og (made by `yarn images:og`).
 */
export function pageMetadata({
  title,
  description,
  path,
  ogImage = '/og/prime-graphics-custom-patches.jpg',
  ogImageAlt = 'Custom patches made by Prime Graphics',
  type = 'website',
  publishedTime,
  modifiedTime,
}: {
  title: string;
  description: string;
  path: string;
  ogImage?: string;
  ogImageAlt?: string;
  type?: 'website' | 'article';
  publishedTime?: string;
  modifiedTime?: string;
}): Metadata {
  const fullTitle = `${title} | ${business.name}`;
  const url = absoluteUrl(path);
  const images = [{ url: ogImage, width: 1200, height: 630, alt: ogImageAlt }];
  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: url },
    openGraph: {
      type,
      url,
      siteName: business.name,
      locale: 'en_GB',
      title: fullTitle,
      description,
      images,
      ...(type === 'article' ? { publishedTime, modifiedTime } : {}),
    },
    twitter: { card: 'summary_large_image', title: fullTitle, description, images },
  };
}

/** Turns "/faq" into "https://www.theprimegraphics.com/faq" (home stays without a trailing slash issue). */
export function absoluteUrl(path: string) {
  if (path.startsWith('http')) return path;
  return path === '/' ? SITE_URL : `${SITE_URL}${path}`;
}
