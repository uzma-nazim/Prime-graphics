import Image from 'next/image';
import Link from 'next/link';
import { pageMetadata } from '@/lib/seo';
import { business, patchTypes } from '@/lib/site';
import { serviceImages } from '@/content/galleries';
import PageHero from '@/components/layout/PageHero';
import QuoteLink from '@/components/ui/QuoteLink';

export const metadata = pageMetadata({
  title: 'About Us: Custom Patch Maker UK & USA',
  description:
    'Prime Graphics is a custom patch maker and embroidery design studio serving the UK, USA and worldwide. See what we make and who we serve. Free quote.',
  path: '/about',
  ogImage: '/og/about.jpg',
  ogImageAlt: 'About Prime Graphics',
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: 'About', path: '/about' }]}
        images={['/assets/embroideryPatch/patches/custom-embroidered-santa-skull-patch.jpg', '/assets/hero-sub-slider1_1.png', '/assets/embroideryPatch/leather/custom-leather-patch-6.png']}
        title="About Prime Graphics"
        answer={<p>{business.description} We have completed {business.projectsCompleted} projects for clients around the world.</p>}
      />
      <section className="section">
        <div className="container grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <h2 className="h-section">Who we are</h2>
            <p className="mt-5 text-lg leading-relaxed text-ink-600">Prime Graphics is a team of patch makers, embroidery digitizers and graphic designers. We bring your ideas to life with careful craftsmanship, honest advice and fast, friendly communication. Every order is handled personally, from the first message to the finished product.</p>
            <h2 className="h-section mt-12">What we make</h2>
            <ul className="mt-5 space-y-3 text-lg text-ink-600">
              <li><strong className="text-ink">Custom patches:</strong> {patchTypes.map((p, i) => <span key={p.id}><Link href={`/embroidery-patch#${p.id}`} className="underline decoration-gold decoration-2 underline-offset-4">{p.short.toLowerCase()}</Link>{i < patchTypes.length - 2 ? ', ' : i === patchTypes.length - 2 ? ' and ' : ''}</span>)} patches with iron-on, sew-on, Velcro or adhesive backing.</li>
              <li><strong className="text-ink">Embroidery digitizing:</strong> <Link href="/embroidery-digitizing" className="underline decoration-gold decoration-2 underline-offset-4">machine-ready stitch files</Link> for logos, caps and jacket backs.</li>
              <li><strong className="text-ink">Vector art and graphic design:</strong> <Link href="/vector-art-services" className="underline decoration-gold decoration-2 underline-offset-4">raster to vector conversion</Link>, digital vector artwork, and new logos, t-shirt designs, flyers and social media graphics.</li>
              <li><strong className="text-ink">Laser engraving designs:</strong> <Link href="/services#engraving" className="underline decoration-gold decoration-2 underline-offset-4">engraving-ready artwork</Link> for wood, metal, leather and more.</li>
            </ul>
          </div>
          <Image src={serviceImages.factory.src} alt={serviceImages.factory.alt} width={serviceImages.factory.width} height={serviceImages.factory.height} sizes="(min-width:1024px) 560px, 92vw" className="w-full rounded-3xl" />
        </div>
      </section>
      <section className="section bg-paper-100">
        <div className="container grid gap-10 md:grid-cols-3">
          <div>
            <h2 className="h-section">Who we serve</h2>
            <p className="mt-4 text-ink-600">Businesses and people in the United Kingdom, the United States, Canada, Australia, Ireland and worldwide.</p>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2 md:col-span-2">
            {['Clothing and hat brands', 'Embroidery, screen printing and DTF shops', 'Sports teams, clubs and schools', 'Security, police and first responders', 'Outdoor, tactical and airsoft groups', 'Events, charities and small businesses'].map((t) => (
              <li key={t} className="rounded-2xl bg-white p-5 font-semibold ring-1 ring-ink/5">{t}</li>
            ))}
          </ul>
        </div>
      </section>
      <section className="section">
        <div className="container grid gap-10 lg:grid-cols-2 lg:items-center">
          <Image src={serviceImages.team.src} alt={serviceImages.team.alt} width={serviceImages.team.width} height={serviceImages.team.height} sizes="(min-width:1024px) 560px, 92vw" className="w-full rounded-3xl" />
          <div>
            <h2 className="h-section">How we work</h2>
            <p className="mt-5 text-lg leading-relaxed text-ink-600">You send your design, we send a free digital mockup and quote, and nothing is produced until you approve it. Digitizing and vector files are delivered in about 4 hours (2 hours for rush). We accept PayPal and cards through PayPal, and we ship patches worldwide.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <QuoteLink variant="dark">Get a free quote</QuoteLink>
              <Link href="/reviews" className="btn-ghost-dark">Read client reviews</Link>
            </div>
            <ul className="mt-8 space-y-1 text-ink-600">
              <li>Email: <a href={`mailto:${business.email}`} className="font-semibold text-ink">{business.email}</a></li>
              <li>Phone: <a href={business.phoneHref} className="font-semibold text-ink">{business.phone}</a></li>
              <li>Address: {business.address.street}, {business.address.city} {business.address.postalCode}, {business.address.countryName}</li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
