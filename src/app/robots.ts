export const dynamic = 'force-static';
import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/site';

// /robots.txt — search engines and AI assistants are welcome everywhere except the form endpoint.
export default function robots(): MetadataRoute.Robots {
  const bots = ['Googlebot', 'Bingbot', 'GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'PerplexityBot', 'Perplexity-User', 'Google-Extended', 'Applebot', 'Applebot-Extended', 'Amazonbot', 'DuckAssistBot', 'meta-externalagent', 'MistralAI-User', 'CCBot', 'YouBot'];
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: '/api/' },
      ...bots.map((userAgent) => ({ userAgent, allow: '/', disallow: '/api/' })),
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
