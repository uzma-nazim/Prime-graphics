import Image from 'next/image';
import Link from 'next/link';
import { pageMetadata } from '@/lib/seo';
import { digitizingFormats, freeTrial, turnaround } from '@/lib/site';
import { digitizingGallery, serviceImages } from '@/content/galleries';
import { faqSchema, serviceSchema } from '@/lib/schema';
import PageHero from '@/components/layout/PageHero';
import PriceTable from '@/components/layout/PriceTable';
import Gallery from '@/components/ui/Gallery';
import FaqList from '@/components/ui/FaqList';
import JsonLd from '@/components/ui/JsonLd';
import QuoteLink from '@/components/ui/QuoteLink';

export const metadata = pageMetadata({
  title: 'Embroidery Digitizing Services from $9',
  description:
    'Embroidery digitizing services (digitising) for logos, caps and jacket backs from $9. DST, EMB and more in about 4 hours, free edits. Free quote.',
  path: '/embroidery-digitizing',
  ogImage: '/og/embroidery-digitizing.jpg',
  ogImageAlt: 'Embroidery digitizing services by Prime Graphics',
});

const faqs = [
  { q: 'What is embroidery digitizing?', a: 'Embroidery digitizing is converting artwork such as a logo into a stitch file that an embroidery machine can read. The digitizer chooses stitch types, direction, density and sewing order, so the design stitches out cleanly. Every design has to be digitized before it can be embroidered.' },
  { q: 'How much does embroidery digitizing cost?', a: 'Left chest and hat embroidery digitizing costs $9–12 and jacket back digitizing costs $12–50, depending on the size and detail of the design. Small edits and revisions are free, and bulk orders get a discount.' },
  { q: 'How long does digitizing take?', a: 'Most digitizing files are ready in about 4 hours, or about 2 hours with rush service. Very large or detailed jacket backs can take a little longer, and we tell you before we start.' },
  { q: 'Which embroidery file formats do you provide?', a: 'We provide EMB, DST, PDF and BMP/JPG as standard, and other formats such as PES, EXP, JEF and VP3 on request. Tell us your machine brand and we send the right format.' },
  { q: 'Can you digitize logos for caps and hats?', a: 'Yes. Cap digitizing needs a different stitch order and underlay because the hat front is curved. Tell us the file is for caps, the placement (front, side or back) and the size, and we digitize it for a clean stitch-out on hats.' },
];

export default function DigitizingPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: 'Services', path: '/services' }, { name: 'Embroidery Digitizing', path: '/embroidery-digitizing' }]}
        images={['/assets/embroidery-digitizing-sample-3.png', '/assets/embroidery-circle.png', '/assets/embroidery-digitizing-sample-2.png']}
        title="Embroidery Digitizing Services"
        answer={<p>We turn your logo or artwork into a clean, machine-ready embroidery file (digitising, in UK spelling). Left chest and hat designs cost $9–12 and jacket backs $12–50, and files are delivered in about {turnaround.standard}, or {turnaround.rush} for rush orders, with free small edits.</p>}
      >
        <QuoteLink type="Left Chest & Hat Embroidery Digitizing">Get your file digitized</QuoteLink>
      </PageHero>

      <section className="section">
        <div className="container grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <h2 className="h-section">What is embroidery digitizing?</h2>
            <p className="answer mt-6">Embroidery digitizing is the process of converting artwork into a stitch file that tells an embroidery machine where and how to sew. A good digitizer chooses the right stitch types, angles, density and underlay so the design looks sharp and does not pucker.</p>
            <p className="mt-5 leading-relaxed text-ink-600">When you see a company logo on a polo shirt or a team crest on a cap, it started as a digitized file. Digitizing is both an art and a science: the same logo needs different settings for a cap, a towel or a jacket back. That is why we ask what the design will be stitched on.</p>
            <h3 className="mt-8 text-xl font-bold">What we digitize</h3>
            <ul className="mt-3 grid gap-2 text-ink-600 sm:grid-cols-2">
              {['Left chest logos', 'Cap and hat fronts', 'Jacket backs', '3D puff designs', 'Patch artwork', 'Monograms and lettering'].map((t) => <li key={t} className="flex gap-2"><span aria-hidden="true">✓</span>{t}</li>)}
            </ul>
          </div>
          <Image src={serviceImages.digitize.src} alt={serviceImages.digitize.alt} width={serviceImages.digitize.width} height={serviceImages.digitize.height} sizes="(min-width:1024px) 520px, 92vw" className="mx-auto w-full max-w-md rounded-3xl" />
        </div>
      </section>

      <section className="section bg-paper-100">
        <div className="container grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="h-section">How much does embroidery digitizing cost?</h2>
            <p className="answer mt-6">Embroidery digitizing costs $9–12 for a left chest or hat logo and $12–50 for a jacket back. The price depends on the size and stitch count. Small edits and revisions are free, and you get a discount on bulk orders.</p>
            <p className="mt-5 text-ink-600">🎁 {freeTrial}</p>
          </div>
          <PriceTable service="digitizing" />
        </div>
      </section>

      <section className="section">
        <div className="container grid gap-12 md:grid-cols-2">
          <div>
            <h2 className="h-section">Which file formats do you deliver?</h2>
            <p className="answer mt-6">Every order comes in the formats you need for your machine. Standard files are EMB and DST with a PDF and image preview.</p>
            <ul className="mt-6 flex flex-wrap gap-2">{digitizingFormats.map((f) => <li key={f} className="rounded-full bg-ink px-4 py-2 text-sm font-semibold text-gold">{f}</li>)}</ul>
          </div>
          <div>
            <h2 className="h-section">How fast is the turnaround?</h2>
            <p className="answer mt-6">Files are delivered in about {turnaround.standard} as standard and about {turnaround.rush} with rush service. We confirm the time when you send your artwork.</p>
            <ol className="mt-6 space-y-3 text-ink-600">
              <li><strong className="text-ink">1.</strong> Send your artwork, the size and what it will be stitched on.</li>
              <li><strong className="text-ink">2.</strong> We digitize it and send a preview.</li>
              <li><strong className="text-ink">3.</strong> You approve or ask for free edits, then pay by PayPal or card.</li>
              <li><strong className="text-ink">4.</strong> You receive your stitch files.</li>
            </ol>
          </div>
        </div>
      </section>

      <section className="section bg-paper-100">
        <div className="container">
          <h2 className="h-section">Embroidery digitizing examples</h2>
          <p className="answer mt-6 max-w-3xl">These are real designs stitched from files we digitized: from detailed badges to colourful illustrations. Tap a photo to zoom in and see the stitches.</p>
          <div className="mt-8"><Gallery images={[serviceImages.digitizeOld, ...digitizingGallery]} label="Embroidery digitizing examples" /></div>
        </div>
      </section>

      <section className="section">
        <div className="container grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <h2 className="h-section">Embroidery digitizing FAQs</h2>
            <p className="mt-4 text-ink-500">More answers on our <Link href="/faq#digitizing" className="font-semibold text-ink underline decoration-gold decoration-2 underline-offset-4">FAQ page</Link> and in our guide to <Link href="/blog/how-embroidery-digitizing-works" className="font-semibold text-ink underline decoration-gold decoration-2 underline-offset-4">how embroidery digitizing works</Link>.</p>
            <QuoteLink type="Left Chest & Hat Embroidery Digitizing" variant="dark" className="mt-8">Get a digitizing quote</QuoteLink>
          </div>
          <FaqList faqs={faqs} />
        </div>
      </section>

      <JsonLd data={[serviceSchema({ name: 'Embroidery Digitizing Services', serviceType: 'Embroidery digitizing', description: 'Conversion of logos and artwork into machine-ready embroidery files (EMB, DST and more) for left chest, caps and jacket backs, delivered in about 4 hours.', path: '/embroidery-digitizing', image: serviceImages.digitize.src, minPrice: 9, maxPrice: 50 }), faqSchema(faqs)]} />
    </>
  );
}
