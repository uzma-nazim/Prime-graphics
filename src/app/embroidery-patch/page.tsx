import Image from 'next/image';
import Link from 'next/link';
import { pageMetadata } from '@/lib/seo';
import { patchTimingSentence } from '@/lib/site';
import { patchCategories, comparison, backingTable } from '@/content/patches';
import { faqSchema, serviceSchema } from '@/lib/schema';
import PageHero from '@/components/layout/PageHero';
import Gallery from '@/components/ui/Gallery';
import FaqList from '@/components/ui/FaqList';
import QuoteLink from '@/components/ui/QuoteLink';
import JsonLd from '@/components/ui/JsonLd';
import TiltCard from '@/components/ui/TiltCard';
import OrderSteps from '@/components/home/OrderSteps';

// URL kept from the old site (/embroidery-patch) so existing rankings are not lost.
export const metadata = pageMetadata({
  title: 'Custom Patches: Embroidered, PVC & Leather',
  description:
    'Custom patches made to order: embroidered, PVC, genuine leather, chenille and sublimation, with iron-on, sew-on or Velcro backing. Free mockup. Free quote.',
  path: '/embroidery-patch',
  ogImage: '/og/custom-patches.jpg',
  ogImageAlt: 'Custom embroidered, PVC, leather, chenille and sublimation patches',
});

export default function CustomPatchesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: 'Custom Patches', path: '/embroidery-patch' }]}
        images={['/assets/embroideryPatch/chenille/custom-chenille-patch-be-the-best.jpg', '/assets/embroideryPatch/sublimation/custom-sublimation-patch-mountain-landscape.png', '/assets/embroideryPatch/leather/custom-leather-patch-5.png']}
        eyebrow="Embroidered · PVC · Leather · Chenille · Sublimation"
        title="Custom Patches"
        answer={
          <p>
            We make five kinds of custom patches: embroidered, PVC (rubber), genuine leather, chenille and sublimation (printed). Each one is made to your size and shape with an iron-on, sew-on, Velcro or adhesive backing, and you get a free digital mockup before production. {patchTimingSentence}
          </p>
        }
      >
        <QuoteLink>Get a free quote</QuoteLink>
      </PageHero>

      {/* Sticky jump menu to the five categories */}
      <nav aria-label="Patch types on this page" className="sticky top-[68px] z-30 border-b border-ink/10 bg-white/95 backdrop-blur lg:top-20">
        <ul className="container flex gap-2 overflow-x-auto py-3 text-sm font-semibold [scrollbar-width:none]">
          {patchCategories.map((c) => (
            <li key={c.id} className="shrink-0"><a href={`#${c.id}`} className="block rounded-full bg-paper-100 px-4 py-2 hover:bg-gold">{c.h2.replace('Custom ', '')}</a></li>
          ))}
          <li className="shrink-0"><a href="#compare-patch-types" className="block rounded-full px-4 py-2 hover:bg-gold">Compare</a></li>
          <li className="shrink-0"><a href="#patch-backings" className="block rounded-full px-4 py-2 hover:bg-gold">Backings</a></li>
        </ul>
      </nav>

      {patchCategories.map((c, i) => (
        <section key={c.id} id={c.id} aria-labelledby={`${c.id}-title`} className={`section ${i % 2 ? 'bg-paper-100' : 'bg-white'}`}>
          <div className="container">
            <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-start">
              <div>
                <h2 id={`${c.id}-title`} className="h-section">{c.h2}</h2>
                <p className="answer mt-6">{c.answer}</p>

                <h3 className="mt-10 text-2xl font-bold">{c.whatIsQ}</h3>
                {c.whatIsA.map((p) => <p key={p.slice(0, 20)} className="mt-3 leading-relaxed text-ink-600">{p}</p>)}

                <div className="mt-10 grid gap-8 sm:grid-cols-2">
                  <div>
                    <h3 className="text-xl font-bold">Best uses</h3>
                    <ul className="mt-3 space-y-2 text-ink-600">{c.bestFor.map((b) => <li key={b} className="flex gap-2"><span aria-hidden="true" className="text-gold-700">●</span>{b}</li>)}</ul>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">Industries we make them for</h3>
                    <ul className="mt-3 space-y-2 text-ink-600">{c.industries.map((b) => <li key={b} className="flex gap-2"><span aria-hidden="true" className="text-gold-700">●</span>{b}</li>)}</ul>
                  </div>
                </div>
              </div>

              <div className="lg:sticky lg:top-40">
                <TiltCard max={5} className="overflow-hidden rounded-[2rem] bg-paper-100 shadow-patch ring-1 ring-ink/10">
                  {/* The whole photo is shown as it is (no cropping). */}
                  <Image src={c.feature.src} alt={c.feature.alt} width={c.feature.width} height={c.feature.height} sizes="(min-width:1024px) 520px, 92vw" className="h-auto w-full" />
                </TiltCard>
                <div className="mt-6 flex flex-wrap gap-3">
                  <QuoteLink type={c.formValue}>Get a quote for {c.h2.replace('Custom ', '').toLowerCase()}</QuoteLink>
                </div>
              </div>
            </div>


            <h3 className="mt-14 text-2xl font-bold">{c.h2.replace('Custom ', '')} gallery</h3>
            <p className="mt-2 text-ink-500">Real patches from our customers. Tap a photo to zoom in.</p>
            <div className="mt-6">
              <Gallery images={c.gallery.length > 1 ? c.gallery : [c.feature]} label={`${c.h2} photos`} fit="contain" cols={c.gallery.length > 1 ? 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4' : 'grid-cols-1 sm:max-w-md'} />
            </div>

            <h3 className="mt-14 text-2xl font-bold">{c.h2.replace('Custom ', '')}: frequently asked questions</h3>
            <div className="mt-4"><FaqList faqs={c.faqs} headingLevel={4} /></div>
          </div>
        </section>
      ))}

      {/* Comparison table */}
      <section id="compare-patch-types" className="section bg-gold/15">
        <div className="container">
          <p className="eyebrow text-ink-500">Compare</p>
          <h2 className="h-section mt-3">How do the five patch types compare?</h2>
          <p className="answer mt-6 max-w-3xl">Choose embroidered for a classic textured look, PVC for waterproof 3D detail, leather for a premium label, chenille for bold fluffy letters and sublimation for photos and gradients. The table shows the main differences at a glance.</p>
          <div className="table-wrap mt-8">
            <table className="w-full min-w-[760px] overflow-hidden rounded-2xl bg-white border-collapse text-left text-[15px]">
              <caption className="sr-only">Comparison of embroidered, PVC, leather, chenille and sublimation patches</caption>
              <thead>
                <tr>
                  <th scope="col" className="border-b border-ink/30 py-3 pr-4 text-ink-500">Feature</th>
                  {comparison.columns.map((c, i) => (
                    <th key={c} scope="col" className="border-b border-ink/30 px-3 py-3"><a href={`#${patchCategories[i].id}`} className="font-bold text-ink underline decoration-gold decoration-[3px] underline-offset-4">{c}</a></th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {comparison.rows.map((r) => (
                  <tr key={r.label}>
                    <th scope="row" className="border-b border-ink/10 py-3 pr-4 font-semibold text-ink">{r.label}</th>
                    {r.values.map((v, i) => <td key={i} className="border-b border-ink/10 px-3 py-3 text-ink-600">{v}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Backing options */}
      <section id="patch-backings" className="section">
        <div className="container">
          <p className="eyebrow text-ink-500">Backings</p>
          <h2 className="h-section mt-3">Which patch backing should I choose?</h2>
          <p className="answer mt-6 max-w-3xl">Choose sew-on for the most permanent hold, iron-on for quick application on cotton and polyester, Velcro (hook and loop) if you want to swap patches, and adhesive for short-term use. All five patch types can be made with the backing that suits your product.</p>
          <div className="table-wrap mt-8">
            <table className="w-full min-w-[720px] border-collapse text-left text-[15px]">
              <caption className="sr-only">Patch backing options compared</caption>
              <thead><tr className="bg-paper-100"><th scope="col" className="p-3">Backing</th><th scope="col" className="p-3">How it works</th><th scope="col" className="p-3">Best for</th><th scope="col" className="p-3">Good to know</th></tr></thead>
              <tbody>
                {backingTable.map((b) => (
                  <tr key={b.name} className="border-b border-ink/10">
                    <th scope="row" className="p-3 font-semibold">{b.name}</th>
                    <td className="p-3 text-ink-600">{b.how}</td>
                    <td className="p-3 text-ink-600">{b.best}</td>
                    <td className="p-3 text-ink-600">{b.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-6 text-ink-500">Read the full guide: <Link href="/blog/iron-on-vs-sew-on-vs-velcro-patches" className="font-semibold text-ink underline decoration-gold decoration-2 underline-offset-4">iron-on vs sew-on vs Velcro patches</Link>.</p>
        </div>
      </section>

      <OrderSteps id="how-to-order" />

      {/* Free mockup call to action */}
      <section className="section">
        <div className="container flex flex-col items-start gap-6 rounded-3xl bg-gold p-8 md:flex-row md:items-center md:justify-between md:p-12">
          <div>
            <h2 className="text-3xl font-extrabold md:text-4xl">Want to see your patch first?</h2>
            <p className="mt-2 max-w-xl text-lg">Send us your logo and we reply with a free digital mockup of your patch and a quote. Nothing is made until you approve it.</p>
          </div>
          <Link href="/contact#quote-form" className="btn-dark shrink-0">Get my free mockup</Link>
        </div>
      </section>

      <JsonLd
        data={[
          ...patchCategories.map((c) =>
            serviceSchema({ name: c.h2, serviceType: c.keyword, description: c.answer, path: `/embroidery-patch#${c.id}`, image: c.feature.src })
          ),
          faqSchema(patchCategories.flatMap((c) => c.faqs)),
        ]}
      />
    </>
  );
}
