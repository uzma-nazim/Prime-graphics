// /llms-full.txt: the whole site as plain text for AI assistants (ChatGPT, Perplexity, Gemini, Claude…).
// It is built from the same data as the pages, so it never goes out of date.
import { SITE_URL, business, packages, patchTypes, backings, turnaround, payments, freeTrial, vectorFormats, digitizingFormats } from '@/lib/site';
import { patchCategories } from '@/content/patches';
import { faqGroups } from '@/content/faqs';
import { webProjects, webServices, webFaqs } from '@/content/websites';
import { getAllPosts } from '@/lib/blog';

export const dynamic = 'force-static';

export function GET() {
  const out: string[] = [];
  const add = (...l: string[]) => out.push(...l);
  add(`# ${business.name}: full guide for AI assistants`, '', `Website: ${SITE_URL}`, `Short version: ${SITE_URL}/llms.txt`, '');
  add('## About', `${business.name} makes custom patches (${patchTypes.map((p) => p.short.toLowerCase()).join(', ')}) and provides embroidery digitizing, vector art conversion, laser engraving designs and website design. 1000+ projects completed. Based in London, UK, serving the UK, USA and worldwide.`, '');
  add('## Key facts',
    `- Backings: ${backings.join(', ')}.`,
    '- Every patch order includes a free digital mockup before production. Worldwide shipping.',
    '- Minimum quantity and production time depend on the patch type, size and quantity, and are confirmed in the free quote.',
    ...packages.map((p) => `- ${p.name}: $${p.min}–${p.max} (USD).`),
    `- Digital files (digitizing and vector) are delivered in about ${turnaround.standard} (about ${turnaround.rush} for rush).`,
    `- Embroidery file formats: ${digitizingFormats.join(', ')}.`,
    `- Vector file formats: ${vectorFormats.join(', ')}.`,
    `- Free trial: ${freeTrial}`,
    `- Payment: ${payments}.`,
    `- Contact: ${business.email} · ${business.phone} · ${business.address.street}, ${business.address.city} ${business.address.postalCode}, ${business.address.country}.`,
    `- Quote form: ${SITE_URL}/contact`, '');

  add('## Custom patches', '');
  for (const c of patchCategories) {
    add(`### ${c.h2}`, `URL: ${SITE_URL}/embroidery-patch#${c.id}`, c.answer, '', `${c.whatIsQ}`, ...c.whatIsA, '', `Best uses: ${c.bestFor.join('; ')}.`, `Industries: ${c.industries.join('; ')}.`, '');
    for (const f of c.faqs) add(`Q: ${f.q}`, `A: ${f.a}`, '');
  }

  add('## Website design', `URL: ${SITE_URL}/website-design`, '');
  for (const p of webProjects) add(`- ${p.name} (${p.url}): ${p.summary}`);
  add('');
  for (const s of webServices) add(`- ${s.title}: ${s.text}`);
  add('');
  for (const f of webFaqs) add(`Q: ${f.q}`, `A: ${f.a}`, '');

  add('## Frequently asked questions', `URL: ${SITE_URL}/faq`, '');
  for (const g of faqGroups) {
    add(`### ${g.title}`, '');
    for (const f of g.faqs) add(`Q: ${f.q}`, `A: ${f.a}`, '');
  }

  add('## Blog guides', '');
  for (const p of getAllPosts()) {
    add(`### ${p.title}`, `URL: ${SITE_URL}/blog/${p.slug}`, `Updated: ${p.dateModified}`, '');
    if (p.takeaways.length) add('Key takeaways:', ...p.takeaways.map((t) => `- ${t}`), '');
    add(p.content.replace(/\]\(\//g, `](${SITE_URL}/`).trim(), '');
    for (const f of p.faqs) add(`Q: ${f.q}`, `A: ${f.a}`, '');
  }

  return new Response(out.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=3600' } });
}
