import Image from 'next/image';
import Link from 'next/link';
import BrowserMockup from '@/components/web/BrowserMockup';
import { webProjects } from '@/content/websites';
import { pageMetadata } from '@/lib/seo';
import { turnaround, freeTrial } from '@/lib/site';
import { engravingGallery, serviceImages } from '@/content/galleries';
import { serviceSchema } from '@/lib/schema';
import PageHero from '@/components/layout/PageHero';
import Gallery from '@/components/ui/Gallery';
import JsonLd from '@/components/ui/JsonLd';
import QuoteLink from '@/components/ui/QuoteLink';

// URL kept from the old site. The anchors #digitize, #vector and #engraving still work.
export const metadata = pageMetadata({
  title: 'Digitizing, Vector Art & Engraving Services',
  description:
    'Embroidery digitizing, vector art conversion and laser engraving designs from $9, delivered in about 4 hours with free edits. UK, USA & worldwide. Free quote.',
  path: '/services',
  ogImage: '/og/services.jpg',
  ogImageAlt: 'Digitizing, vector art and engraving design services',
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: 'Services', path: '/services' }]}
        images={['/assets/embroidery-circle.png', '/assets/vector-circle.png', '/assets/engraving-circle.png']}
        title="Digitizing, Vector Art & Engraving Design Services"
        answer={<p>Prime Graphics prepares production-ready files for embroidery, print and engraving shops: embroidery digitizing, vector art conversion and laser engraving designs. Files are delivered in about {turnaround.standard} ({turnaround.rush} rush), prices start at $9, and small edits are free. We also make <Link href="/embroidery-patch" className="font-semibold text-ink underline decoration-gold decoration-[3px] underline-offset-4">custom patches</Link>.</p>}
      />

      <section id="digitize" className="section">
        <div className="container grid gap-12 lg:grid-cols-2 lg:items-center">
          <Image src={serviceImages.digitize.src} alt={serviceImages.digitize.alt} width={serviceImages.digitize.width} height={serviceImages.digitize.height} sizes="(min-width:1024px) 520px, 92vw" className="mx-auto w-full max-w-md rounded-3xl" />
          <div>
            <h2 className="h-section">Embroidery digitizing</h2>
            <p className="answer mt-6">Embroidery digitizing turns your logo into a stitch file that an embroidery machine can sew. We digitize left chest and hat logos ($9–12), cap fronts and jacket backs ($12–50), with EMB, DST, PDF and other formats.</p>
            <Link href="/embroidery-digitizing" className="btn-dark mt-8">See embroidery digitizing prices and examples</Link>
          </div>
        </div>
      </section>

      <section id="vector" className="section bg-paper-100">
        <div className="container grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <h2 className="h-section">Vector art &amp; graphic design</h2>
            <p className="answer mt-6">We redraw blurry JPG and PNG logos by hand as sharp vector files that scale to any size. Raster to vector conversion costs $9–12 and digital vector art $14–50, delivered as AI, EPS, SVG, PDF and PNG. We also design new graphics from scratch: logos, t-shirt designs, flyers, banners and social media posts.</p>
            <Link href="/vector-art-services" className="btn-dark mt-8">See vector art and graphic design</Link>
          </div>
          <Image src={serviceImages.vectorArt.src} alt={serviceImages.vectorArt.alt} width={serviceImages.vectorArt.width} height={serviceImages.vectorArt.height} sizes="(min-width:1024px) 520px, 92vw" className="mx-auto w-full max-w-md rounded-3xl" />
        </div>
      </section>

      <section id="engraving" className="dark section bg-ink text-white">
        <div className="container">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <h2 className="h-section">Laser engraving designs</h2>
              <p className="answer mt-6">We create clean black and white artwork for laser engraving on wood, metal, leather, glass and acrylic: from personalised gifts and corporate awards to detailed illustrations, typography and custom logos.</p>
              <h3 className="mt-8 text-xl font-bold">What is a laser engraving design?</h3>
              <p className="mt-3 leading-relaxed text-white/75">A laser engraving design is artwork prepared so a laser machine can burn or etch it cleanly: solid shapes, the right line thickness and no grey areas that turn muddy. We deliver vector files ready for your laser software.</p>
              <QuoteLink type="Laser engraving design" className="mt-8">Get an engraving design quote</QuoteLink>
            </div>
            <Image src={serviceImages.engraving.src} alt={serviceImages.engraving.alt} width={serviceImages.engraving.width} height={serviceImages.engraving.height} sizes="(min-width:1024px) 520px, 92vw" className="mx-auto w-full max-w-md rounded-3xl bg-white" />
          </div>
          <h3 className="mt-16 text-2xl font-bold">Laser engraving design examples</h3>
          <div className="mt-6"><Gallery dark images={engravingGallery} label="Laser engraving design examples" /></div>
        </div>
      </section>

      <section id="websites" className="section bg-paper-100">
        <div className="container grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <h2 className="h-section">Website design</h2>
            <p className="answer mt-6">We also design and redesign websites for print shops, embroidery businesses and other small businesses: mobile-first, SEO-ready and built around your services, with quote forms that bring in leads.</p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {['Website redesigns', 'New custom websites', 'Product catalogues and shops', 'SEO-ready pages'].map((t) => <li key={t} className="rounded-2xl bg-white p-4 font-semibold ring-1 ring-ink/5">{t}</li>)}
            </ul>
            <Link href="/website-design" className="btn-dark mt-8">See websites we have built</Link>
          </div>
          <Link href="/website-design" className="block transition hover:-translate-y-1" aria-label="See websites we have built">
            <BrowserMockup p={webProjects[0]} sizes="(min-width:1024px) 600px, 92vw" />
          </Link>
        </div>
      </section>

      <section className="section">
        <div className="container rounded-3xl bg-gold p-8 md:p-12">
          <h2 className="text-3xl font-extrabold md:text-4xl">Try us for free</h2>
          <p className="mt-3 max-w-2xl text-lg">{freeTrial}</p>
          <QuoteLink variant="dark" className="mt-6">Send your first file</QuoteLink>
        </div>
      </section>

      <JsonLd data={[
        serviceSchema({ name: 'Embroidery Digitizing', serviceType: 'Embroidery digitizing', description: 'Logos and artwork converted into machine-ready embroidery files.', path: '/services#digitize', minPrice: 9, maxPrice: 50 }),
        serviceSchema({ name: 'Vector Art Conversion', serviceType: 'Raster to vector conversion', description: 'Raster logos and artwork redrawn by hand as scalable vector files.', path: '/services#vector', minPrice: 9, maxPrice: 50 }),
        serviceSchema({ name: 'Website Design', serviceType: 'Website design', description: 'Custom website design and redesign for small businesses.', path: '/services#websites' }),
        serviceSchema({ name: 'Laser Engraving Designs', serviceType: 'Laser engraving design', description: 'Black and white artwork prepared for laser engraving on wood, metal, leather, glass and acrylic.', path: '/services#engraving', image: serviceImages.engraving.src }),
      ]} />
    </>
  );
}
