import Link from 'next/link';
import { pageMetadata } from '@/lib/seo';
import { faqGroups, allFaqs } from '@/content/faqs';
import { faqSchema } from '@/lib/schema';
import PageHero from '@/components/layout/PageHero';
import FaqList from '@/components/ui/FaqList';
import JsonLd from '@/components/ui/JsonLd';
import QuoteLink from '@/components/ui/QuoteLink';

export const metadata = pageMetadata({
  title: 'Custom Patches FAQ: Backings & Ordering',
  description:
    'Answers to 40+ questions about custom patches: patch types, backings, ordering, artwork, shipping, digitizing and vector art. Still unsure? Free quote.',
  path: '/faq',
  ogImage: '/og/faq.jpg',
  ogImageAlt: 'Custom patches frequently asked questions',
});

export default function FaqPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: 'FAQ', path: '/faq' }]}
        images={['/assets/embroideryPatch/pvc/custom-pvc-patch-2.png', '/assets/embroideryPatch/patches/custom-embroidered-patch-6.png', '/assets/embroideryPatch/leather/custom-leather-patch-2.png']}
        title="Custom Patches FAQ"
        answer={<p>Here are clear answers to the questions people ask most about custom patches: which patch type to choose, which backing works best, how ordering and mockups work, shipping, payment, embroidery digitizing and vector art. Can’t find your answer? Ask us and we reply quickly.</p>}
      />
      <section className="section">
        <div className="container grid gap-12 lg:grid-cols-[260px_1fr]">
          <nav aria-label="FAQ topics" className="lg:sticky lg:top-28 lg:self-start">
            <p className="text-sm font-semibold uppercase tracking-wider text-ink-500">Topics</p>
            <ul className="mt-3 flex flex-wrap gap-2 lg:flex-col">
              {faqGroups.map((g) => (
                <li key={g.id}><a href={`#${g.id}`} className="block rounded-full bg-paper-100 px-4 py-2 text-sm font-semibold hover:bg-gold lg:rounded-xl">{g.title} <span className="text-ink-500">({g.faqs.length})</span></a></li>
              ))}
            </ul>
          </nav>
          <div className="space-y-16">
            {faqGroups.map((g) => (
              <section key={g.id} id={g.id} aria-labelledby={`${g.id}-h`}>
                <h2 id={`${g.id}-h`} className="text-3xl font-extrabold md:text-4xl">{g.title}</h2>
                <div className="mt-6"><FaqList faqs={g.faqs} /></div>
              </section>
            ))}
            <div className="rounded-3xl bg-ink p-8 text-white">
              <h2 className="text-2xl font-extrabold">Still have a question?</h2>
              <p className="mt-2 text-white/75">Send us your design and question. We reply with a free mockup and quote. You can also read our <Link href="/blog" className="font-semibold text-gold underline-offset-4 hover:underline">custom patch guides</Link>.</p>
              <QuoteLink className="mt-6">Ask us or get a free quote</QuoteLink>
            </div>
          </div>
        </div>
      </section>
      <JsonLd data={faqSchema(allFaqs)} />
    </>
  );
}
