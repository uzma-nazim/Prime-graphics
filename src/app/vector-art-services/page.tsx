import Image from 'next/image';
import Link from 'next/link';
import { pageMetadata } from '@/lib/seo';
import { vectorFormats, freeTrial, turnaround } from '@/lib/site';
import { vectorGallery, graphicDesignGallery, serviceImages } from '@/content/galleries';
import { faqSchema, serviceSchema } from '@/lib/schema';
import PageHero from '@/components/layout/PageHero';
import PriceTable from '@/components/layout/PriceTable';
import Gallery from '@/components/ui/Gallery';
import FaqList from '@/components/ui/FaqList';
import JsonLd from '@/components/ui/JsonLd';
import QuoteLink from '@/components/ui/QuoteLink';

export const metadata = pageMetadata({
  title: 'Vector Art & Graphic Design Services',
  description:
    'Vector art and graphic design services: logos redrawn as sharp AI, EPS and SVG files from $9, plus logo, t-shirt, flyer and social media design. Free quote.',
  path: '/vector-art-services',
  ogImage: '/og/vector-art-services.jpg',
  ogImageAlt: 'Vector art and graphic design services by Prime Graphics',
});

const faqs = [
  { q: 'What is vector art conversion?', a: 'Vector art conversion means redrawing a raster image, such as a JPG or PNG logo, as clean vector shapes made of points and curves. Vectors can be scaled to any size without getting blurry, which is why printers, sign makers, engravers and embroiderers ask for them.' },
  { q: 'How much does vector art cost?', a: 'Raster to vector conversion costs $9–12 and digital vector art costs $14–50, depending on how detailed the artwork is. Small edits and revisions are free, and bulk orders get a discount.' },
  { q: 'Which vector file formats do I get?', a: 'We deliver AI, EPS, SVG, PDF and PNG files, so your artwork works in Adobe Illustrator, CorelDRAW, cutting and engraving software, print shops and websites. Tell us if you need a specific version or colour mode.' },
  { q: 'Do you use auto-trace?', a: 'No. We redraw your artwork by hand, so curves are smooth, lines are clean and the file has as few points as possible. Auto-traced files often look rough and cause problems in cutting, printing and engraving.' },
  { q: 'Do you offer graphic design as well as vector conversion?', a: 'Yes. Besides redrawing existing artwork as vectors, we design new artwork from scratch: logos, t-shirt and apparel designs, flyers, posters, business cards, banners, social media posts and simple brand kits. Every design is delivered as editable vector files plus print-ready PDF and PNG.' },
  { q: 'How much does graphic design cost?', a: 'Graphic design is priced per project, because a simple flyer and a full logo with brand colours take very different amounts of work. Send us what you need and we reply with a clear price before we start. Small edits and revisions are free.' },
  { q: 'What do I need to send?', a: 'Send the best image you have, even if it is small, blurry or a photo of a sign or shirt. Tell us the colours you want and what the file is for, such as screen printing, DTF, vinyl cutting or engraving.' },
];

const graphicServices = [
  { title: 'Logo design', text: 'A new logo for your business, team or brand, with colour and black-and-white versions.' },
  { title: 'T-shirt & apparel design', text: 'Print-ready graphics for t-shirts, hoodies and hats, for screen printing, DTF or embroidery.' },
  { title: 'Flyers, posters & brochures', text: 'Eye-catching print designs for events, offers and menus, sized for your printer.' },
  { title: 'Social media posts', text: 'Branded post and story designs for Instagram, Facebook and Pinterest.' },
  { title: 'Business cards & stationery', text: 'Business cards, letterheads and labels that match your brand.' },
  { title: 'Banners & signs', text: 'Large-format banner, sign and vehicle graphics that stay sharp at any size.' },
  { title: 'Mascots & illustrations', text: 'Custom characters, mascots and illustrations for brands, teams and merch.' },
  { title: 'Brand kits', text: 'Your logo files, colours and fonts in one simple kit, ready for every printer and designer.' },
];

export default function VectorPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: 'Services', path: '/services' }, { name: 'Vector Art & Graphic Design', path: '/vector-art-services' }]}
        images={['/assets/vector/vector-art-sample-3.png', '/assets/vector-circle.png', '/assets/vector/vector-art-sample-1.png']}
        title="Vector Art & Graphic Design Services"
        answer={<p>We do two things: we redraw blurry logos and artwork by hand as sharp vector files, and we design new graphics from scratch, such as logos, t-shirt designs, flyers and social media posts. Vector conversion costs $9–12 and digital vector art $14–50, delivered in about {turnaround.standard} ({turnaround.rush} rush) as AI, EPS, SVG, PDF and PNG.</p>}
      >
        <QuoteLink type="Raster to Vector Conversion">Get your logo vectorized</QuoteLink>
        <a href="#graphic-design" className="btn-ghost-dark">Graphic design services</a>
      </PageHero>

      {/* Two services on this page */}
      <nav aria-label="On this page" className="border-b border-ink/10 bg-white">
        <ul className="container flex gap-2 overflow-x-auto py-4 text-sm font-semibold">
          <li className="shrink-0"><a href="#vector-art" className="block rounded-full bg-paper-100 px-4 py-2 hover:bg-gold">1. Vector art services</a></li>
          <li className="shrink-0"><a href="#graphic-design" className="block rounded-full bg-paper-100 px-4 py-2 hover:bg-gold">2. Graphic design services</a></li>
          <li className="shrink-0"><a href="#vector-faq" className="block rounded-full px-4 py-2 hover:bg-gold">FAQs</a></li>
        </ul>
      </nav>

      <section id="vector-art" className="section scroll-mt-28">
        <div className="container grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="eyebrow text-ink-500">Vector art services</p>
            <h2 className="h-section mt-3">What is vector art?</h2>
            <p className="answer mt-6">Vector art is artwork made from mathematical points and curves instead of pixels. It stays perfectly sharp at any size, from a business card to a billboard, and it is the file type print, embroidery, vinyl and engraving shops need.</p>
            <h3 className="mt-8 text-xl font-bold">What we vectorize</h3>
            <ul className="mt-3 grid gap-2 text-ink-600 sm:grid-cols-2">
              {['Company logos', 'Hand-drawn sketches', 'Illustrations and mascots', 'Screen printing and DTF art', 'Vinyl cutting files', 'Laser engraving artwork'].map((t) => <li key={t} className="flex gap-2"><span aria-hidden="true">✓</span>{t}</li>)}
            </ul>
          </div>
          <Image src={serviceImages.vectorArt.src} alt={serviceImages.vectorArt.alt} width={serviceImages.vectorArt.width} height={serviceImages.vectorArt.height} sizes="(min-width:1024px) 520px, 92vw" className="mx-auto w-full max-w-md rounded-3xl" />
        </div>
      </section>

      <section className="section bg-paper-100">
        <div className="container grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="h-section">How much do vector art services cost?</h2>
            <p className="answer mt-6">Raster to vector conversion costs $9–12 and digital vector art costs $14–50. The price depends on the detail and number of colours. Small edits and revisions are free, with discounts on bulk orders.</p>
            <p className="mt-5 text-ink-600">🎁 {freeTrial}</p>
          </div>
          <PriceTable service="vector" />
        </div>
      </section>

      <section className="section">
        <div className="container grid gap-12 md:grid-cols-2">
          <div>
            <h2 className="h-section">Which file formats do you deliver?</h2>
            <p className="answer mt-6">Every vector order includes the formats below, ready for print, cutting, engraving and the web.</p>
            <ul className="mt-6 flex flex-wrap gap-2">{vectorFormats.map((f) => <li key={f} className="rounded-full bg-ink px-4 py-2 text-sm font-semibold text-gold">{f}</li>)}</ul>
          </div>
          <div>
            <h2 className="h-section">How fast is the turnaround?</h2>
            <p className="answer mt-6">Vector files are delivered in about {turnaround.standard}, or about {turnaround.rush} with rush service. Very detailed illustrations may take a little longer; we always tell you first.</p>
          </div>
        </div>
      </section>

      <section className="section bg-paper-100">
        <div className="container">
          <h2 className="h-section">Vector art examples</h2>
          <p className="answer mt-6 max-w-3xl">Real vector artwork redrawn by our designers. Tap any image to zoom in on the clean lines.</p>
          <div className="mt-8"><Gallery images={vectorGallery} label="Vector art examples" /></div>
        </div>
      </section>

      {/* Graphic design */}
      <section id="graphic-design" className="section scroll-mt-28 bg-ink text-white dark">
        <div className="container">
          <p className="eyebrow text-gold">Graphic design services</p>
          <h2 className="h-section mt-3">What graphic design services do we offer?</h2>
          <p className="answer mt-6 max-w-3xl text-white/90">We design new artwork for your brand from scratch: logos, t-shirt and apparel graphics, flyers, posters, social media posts and more. Every design comes as editable vector files (AI, EPS, SVG) plus print-ready PDF and PNG, so it works for print, embroidery, signs and the web.</p>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {graphicServices.map((g, k) => (
              <li key={g.title} className="reveal rounded-[1.6rem] bg-white/5 p-6 ring-1 ring-white/10 transition hover:-translate-y-1 hover:ring-gold" style={{ transitionDelay: `${(k % 4) * 70}ms` }}>
                <h3 className="text-lg font-bold text-gold">{g.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-white/80">{g.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="container grid gap-12 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <h2 className="h-section">How does our graphic design process work?</h2>
            <p className="answer mt-6">Tell us what you need, we design a first version, you ask for changes, and we deliver the final files. Graphic design is priced per project, and you get the price before we start.</p>
            <ol className="mt-8 space-y-4">
              {['Send your idea, text, colours and any examples you like.', 'We send a first design and a clear price.', 'You request changes; small edits and revisions are free.', 'You receive editable AI, EPS and SVG files plus print-ready PDF and PNG.'].map((t, k) => (
                <li key={t} className="flex gap-4"><span aria-hidden="true" className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-gold font-bold">{k + 1}</span><span className="pt-1.5 text-ink-700">{t}</span></li>
              ))}
            </ol>
            <QuoteLink type="Graphic design" variant="dark" className="mt-8">Get a graphic design quote</QuoteLink>
          </div>
          <div>
            <h3 className="text-2xl font-bold">Graphic design examples</h3>
            <p className="mt-2 text-ink-500">T-shirt designs, badges, mascots and illustrations we designed. Tap a photo to zoom in.</p>
            <div className="mt-6"><Gallery images={graphicDesignGallery} label="Graphic design examples" cols="grid-cols-2 sm:grid-cols-3" /></div>
          </div>
        </div>
      </section>

      <section id="vector-faq" className="section scroll-mt-28 bg-paper-100">
        <div className="container grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <h2 className="h-section">Vector art and graphic design FAQs</h2>
            <p className="mt-4 text-ink-500">More answers on our <Link href="/faq#digitizing" className="font-semibold text-ink underline decoration-gold decoration-2 underline-offset-4">FAQ page</Link>. Need the file stitched instead? See <Link href="/embroidery-digitizing" className="font-semibold text-ink underline decoration-gold decoration-2 underline-offset-4">embroidery digitizing</Link>.</p>
            <QuoteLink type="Raster to Vector Conversion" variant="dark" className="mt-8">Get a free quote</QuoteLink>
          </div>
          <FaqList faqs={faqs} />
        </div>
      </section>

      <JsonLd data={[serviceSchema({ name: 'Graphic Design Services', serviceType: 'Graphic design', description: 'Logo, t-shirt, flyer, poster, social media and brand design delivered as editable vector files and print-ready PDF and PNG.', path: '/vector-art-services#graphic-design', image: graphicDesignGallery[0].src }), serviceSchema({ name: 'Vector Art Services', serviceType: 'Raster to vector conversion', description: 'Hand-redrawn raster to vector conversion and digital vector art delivered as AI, EPS, SVG, PDF and PNG in about 4 hours.', path: '/vector-art-services', image: serviceImages.vectorArt.src, minPrice: 9, maxPrice: 50 }), faqSchema(faqs)]} />
    </>
  );
}
