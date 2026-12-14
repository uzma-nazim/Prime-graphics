import Image from 'next/image';
import Link from 'next/link';
import { pageMetadata } from '@/lib/seo';
import { business, packages, patchTypes, freeTrial, payments, turnaround } from '@/lib/site';
import { patchCategories } from '@/content/patches';
import { digitizingGallery, vectorGallery, engravingGallery, featureImages, serviceImages } from '@/content/galleries';
import { testimonials, reviewVideos, realVideos } from '@/content/testimonials';
import { AvatarIcon, ReviewStars } from '@/components/ui/ReviewBits';
import GalleryTitle from '@/components/home/GalleryTitle';
import { videoSchema } from '@/lib/schema';
import Gallery from '@/components/ui/Gallery';
import TiltCard from '@/components/ui/TiltCard';
import Marquee from '@/components/ui/Marquee';
import CountUp from '@/components/ui/CountUp';
import Parallax from '@/components/ui/Parallax';
import HeroSlider, { type Slide } from '@/components/home/HeroSlider';
import PatchWall from '@/components/home/PatchWall';
import { img } from '@/lib/images';
import SectionHeading from '@/components/ui/SectionHeading';
import QuoteLink from '@/components/ui/QuoteLink';
import VideoReview from '@/components/ui/VideoReview';
import JsonLd from '@/components/ui/JsonLd';
import OrderSteps from '@/components/home/OrderSteps';

export const metadata = pageMetadata({
  title: 'Custom Patches and Embroidery UK & USA',
  description:
    'Custom patches and embroidery made to order: embroidered, PVC, leather, chenille & sublimation, plus digitizing and vector art. Free mockup. Free quote.',
  path: '/',
  ogImage: '/og/prime-graphics-custom-patches.jpg',
  ogImageAlt: 'Custom PVC, embroidered and leather patches made by Prime Graphics',
});

const features = [
  { title: 'Fast turnaround', img: featureImages.turnaround, text: `Digitizing and vector files are ready in about ${turnaround.standard} (${turnaround.rush} for rush). For patches, we agree the timeline in your quote and keep you updated at every step.` },
  { title: 'Quick revisions and edits', img: featureImages.revisions, text: 'Small edits and revisions are free. We adjust your mockup or file until it matches what you need, and we reply quickly.' },
  { title: 'Clean vector art', img: featureImages.vector, text: 'Hand-redrawn, scalable vectors for logos, illustrations and raster-to-vector conversions, ready for print, embroidery and engraving.' },
  { title: 'Easy payment', img: featureImages.payment, text: `We accept ${payments}, so paying is quick and secure wherever you are.` },
  { title: 'Simple ordering', img: featureImages.order, text: 'Send your artwork by the quote form, email or phone. We guide you step by step, from the first mockup to delivery.' },
  { title: 'Careful processing', img: featureImages.processing, text: 'Every order is checked against your size, colours and backing before production, so there are no surprises.' },
];

const E = '/assets/embroideryPatch';
const bg = (src: string) => { const i = img(src, ''); return { src: i.src, width: i.width, height: i.height }; };
const card = (src: string, fit: 'cover' | 'contain' = 'cover') => ({ ...bg(src), fit });

// Four slides, one per main service. Slide 1's title is the page H1.
const slides: Slide[] = [
  {
    id: 'patches',
    eyebrow: 'Custom patches · UK, USA & worldwide',
    title: 'Custom patches',
    highlight: 'made to your design',
    text: 'Prime Graphics makes custom embroidered, PVC, genuine leather, chenille and sublimation patches for brands, teams and businesses. Send your logo and get a free digital mockup before anything is made.',
    bg: bg('/assets/heroslider1.jpg'),
    cards: [card(`${E}/pvc/custom-pvc-patch-camping-moon-on-wood.jpg`), card(`${E}/patches/custom-embroidered-patch-7.png`, 'contain'), card(`${E}/leather/custom-leather-patch-3.png`)],
    primary: { label: 'Get a free quote', href: '/contact#quote-form' },
    secondary: { label: 'See our patch types', href: '/embroidery-patch' },
  },
  {
    id: 'digitizing',
    eyebrow: 'Embroidery digitizing service',
    title: 'Embroidery digitizing',
    highlight: 'for clean stitch-outs',
    text: 'We turn your logo into a clean, machine-ready embroidery file (DST, EMB, PES and more) in about 4 hours, or 2 hours with rush, for left chest logos, caps and jacket backs. Your first file is a free trial.',
    bg: bg('/assets/hero.jpg'),
    cards: [card('/assets/embroidery-digitizing-sample-6.png', 'contain'), card('/assets/embroidery-digitizing-sample-2.png', 'contain'), card('/assets/embroidery-digitizing-sample-4.png', 'contain')],
    primary: { label: 'Embroidery digitizing service', href: '/embroidery-digitizing' },
    secondary: { label: 'Try a free digitizing file', href: '/contact?type=Left%20Chest%20%26%20Hat%20Embroidery%20Digitizing#quote-form' },
  },
  {
    id: 'vector',
    eyebrow: 'Vector art & graphic design',
    title: 'Vector art conversion',
    highlight: 'for print-ready logos',
    text: 'Blurry JPG or PNG logos redrawn by hand as sharp vector files (AI, EPS, SVG, PDF, PNG) for screen printing, DTF, vinyl and engraving, plus logos, t-shirt designs and flyers. Try your first file free.',
    bg: bg('/assets/heroslider2.jpg'),
    cards: [card('/assets/vector/vector-art-sample-1.png', 'contain'), card('/assets/vector-circle.png', 'contain'), card('/assets/hero-sub-slider2_1.png', 'contain')],
    primary: { label: 'Vector art services', href: '/vector-art-services' },
    secondary: { label: 'Graphic design services', href: '/vector-art-services#graphic-design' },
  },
  {
    id: 'engraving',
    eyebrow: 'Laser engraving designs',
    title: 'Laser engraving designs',
    highlight: 'ready for your laser',
    text: 'Clean black and white artwork prepared for laser engraving on wood, metal, leather, glass and acrylic: gifts, awards, logos and detailed illustrations.',
    bg: bg('/assets/heroslider3.jpg'),
    cards: [card('/assets/hero-sub-slider3_1.png', 'contain'), card('/assets/engraving-circle.png', 'contain'), card('/assets/vector/engraving/laser-engraving-design-2.png', 'contain')],
    primary: { label: 'Get an engraving quote', href: '/contact?type=Laser%20engraving%20design#quote-form' },
    secondary: { label: 'See engraving examples', href: '/services#engraving' },
  },
];


const GiftIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M20 12v9H4v-9M2 7h20v5H2zM12 22V7M12 7H7.5a2.5 2.5 0 1 1 0-5C11 2 12 7 12 7zm0 0h4.5a2.5 2.5 0 1 0 0-5C13 2 12 7 12 7z" /></svg>
);

export default function HomePage() {
  const allPatchPhotos = patchCategories.flatMap((c) => [c.feature, ...c.gallery]).filter((p, k, a) => a.findIndex((q) => q.src === p.src) === k);
  const half = Math.ceil(allPatchPhotos.length / 2);
  return (
    <>
      {/* ── 1. HERO SLIDER (old site's 3 slides with their original photos) ── */}
      <HeroSlider slides={slides} blob="/assets/hero-cover.png" />

      {/* ── 3. PATCH TYPES ───────────────────────────────────────────────── */}
      <section className="section relative overflow-hidden bg-white">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-60 [background-image:radial-gradient(rgba(11,11,11,.08)_1px,transparent_1px)] [background-size:22px_22px]" />
        <Parallax offset={80} className="pointer-events-none absolute -right-24 top-10 w-72 opacity-90 md:w-96">
          <Image src="/assets/hero-cover.png" alt="" width={459} height={480} />
        </Parallax>
        <div className="container relative">
          <SectionHeading
            eyebrow="Custom patches"
            title={<>What custom patches <span className="bg-gold px-2">do we make?</span></>}
            intro={<p>We make five types of custom patches: embroidered, PVC (rubber), genuine leather, chenille and sublimation (printed). Every patch is made to your size and shape, with the backing you choose. Not sure which one fits your logo? We recommend the best option in your free quote.</p>}
          />
          <ul className="mt-12 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-5">
            {patchCategories.map((c, i) => (
              <li key={c.id} className="reveal" style={{ transitionDelay: `${i * 80}ms` }}>
                <TiltCard className="h-full" max={10}>
                  <Link href={`/embroidery-patch#${c.id}`} className="group relative flex h-full flex-col overflow-hidden rounded-[1.6rem] bg-white shadow-card ring-1 ring-ink/10 transition hover:shadow-[0_30px_60px_-20px_rgba(0,0,0,.35)] hover:ring-gold">
                    <div className="relative aspect-square overflow-hidden bg-paper-100">
                      <Image src={c.feature.src} alt={c.feature.alt} width={c.feature.width} height={c.feature.height} sizes="(min-width:1024px) 230px, 46vw" className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
                      <span className="tilt-shine pointer-events-none absolute inset-0" aria-hidden="true" />
                    </div>
                    <div className="flex flex-1 flex-col p-4 sm:p-5">
                      <h3 className="text-lg font-bold sm:text-xl">{patchTypes[i].short} patches</h3>
                      <p className="mt-2 hidden text-[15px] text-ink-500 sm:line-clamp-3">{c.answer.split('. ')[0]}.</p>
                      <span className="mt-auto flex items-center gap-1 pt-3 text-sm font-semibold">See {c.keyword}<span aria-hidden="true" className="transition group-hover:translate-x-1">→</span></span>
                    </div>
                  </Link>
                </TiltCard>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── 4. PATCH WALL ────────────────────────────────────────────────── */}
      <section className="overflow-hidden bg-paper-100 py-16 md:py-20" aria-labelledby="wall-h">
        <div className="container mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="eyebrow text-ink-500">Our work</p>
            <h2 id="wall-h" className="h-section mt-3">Real patches, made for real brands</h2>
          </div>
          <Link href="/embroidery-patch" className="btn-dark shrink-0">See all patch galleries</Link>
        </div>
        <PatchWall rowA={allPatchPhotos.slice(0, Math.min(half, 10))} rowB={allPatchPhotos.slice(half, half + 10)} />
      </section>

      {/* ── 5. HOW ORDERING WORKS ────────────────────────────────────────── */}
      <OrderSteps />


      {/* ── 7. DIGITAL SERVICES ──────────────────────────────────────────── */}
      <section className="section relative overflow-hidden bg-paper-100">
        <div className="container">
          <SectionHeading
            eyebrow="Design services"
            title="Digitizing, vector art, graphic design and engraving"
            intro={<p>Besides patches, we prepare production-ready files for embroidery, print and engraving shops. Digitizing and vector files are delivered in about {turnaround.standard}, or {turnaround.rush} for rush orders, from ${packages[0].min}.</p>}
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              { title: 'Embroidery digitizing', href: '/embroidery-digitizing', image: serviceImages.digitizingCircle, text: 'Your logo turned into a clean machine stitch file (DST, EMB and more) for caps, left chest and jacket backs.' },
              { title: 'Vector art & graphic design', href: '/vector-art-services', image: serviceImages.vectorCircle, text: 'Blurry logos redrawn as sharp vectors (AI, EPS, SVG, PDF, PNG), plus new logos, t-shirt designs, flyers and social media graphics.' },
              { title: 'Laser engraving designs', href: '/services#engraving', image: serviceImages.engravingCircle, text: 'Black and white artwork prepared for laser engraving on wood, metal, leather, glass and acrylic.' },
            ].map((s, k) => (
              <article key={s.href} className="reveal group relative overflow-hidden rounded-[1.6rem] bg-white p-7 shadow-card ring-1 ring-ink/5 transition hover:-translate-y-1.5" style={{ transitionDelay: `${k * 90}ms` }}>
                <div aria-hidden="true" className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-gold/25 transition-transform duration-700 group-hover:scale-[2.6]" />
                <div className="relative mx-auto grid aspect-square w-44 place-items-center">
                  <Image src="/assets/hero-cover.png" alt="" width={459} height={480} className="absolute inset-0 h-full w-full object-contain opacity-90" />
                  <Image src={s.image.src} alt={s.image.alt} width={s.image.width} height={s.image.height} sizes="176px" className="relative h-full w-full object-contain p-2 transition duration-700 group-hover:-translate-y-1 group-hover:scale-105" />
                </div>
                <h3 className="relative mt-6 text-2xl font-bold">{s.title}</h3>
                <p className="relative mt-3 text-ink-500">{s.text}</p>
                <Link href={s.href} className="relative mt-5 inline-flex font-semibold underline decoration-gold decoration-[3px] underline-offset-4">Learn about {s.title.toLowerCase()}</Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── 8. ABOUT (photo background from the old site) ────────────────── */}
      <section className="dark relative isolate overflow-hidden text-white">
        <Image src="/assets/about-bg.jpg" alt="" fill sizes="100vw" className="-z-20 object-cover" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-ink/95 via-ink/85 to-ink/60" />
        <div className="container section grid items-center gap-12 lg:grid-cols-2">
          <Parallax offset={40} className="reveal">
            <Image src={serviceImages.about.src} alt={serviceImages.about.alt} width={serviceImages.about.width} height={serviceImages.about.height} sizes="(min-width:1024px) 520px, 92vw" className="mx-auto w-full max-w-lg drop-shadow-[0_30px_50px_rgba(0,0,0,.6)]" />
          </Parallax>
          <div>
            <SectionHeading dark eyebrow="About us" title="Who is Prime Graphics?" />
            <p className="reveal mt-6 text-lg leading-relaxed text-white/85">
              Prime Graphics is a custom patch maker and embroidery design studio serving clients in the UK, USA and worldwide. We make custom embroidered, PVC, leather, chenille and sublimation patches, and we create embroidery digitizing files, vector art and laser engraving designs. Our team brings your ideas to life with careful craftsmanship, honest advice and fast, friendly communication.
            </p>
            <dl className="reveal mt-10 grid max-w-md grid-cols-2 gap-4">
              <div className="rounded-2xl bg-gold p-5 text-ink"><dt className="text-sm font-semibold">Projects completed</dt><dd className="mt-1 font-display text-4xl font-extrabold"><CountUp to={1000} suffix="+" /></dd></div>
              <div className="rounded-2xl border border-white/20 bg-white/10 p-5 backdrop-blur"><dt className="text-sm text-white/75">Patch types</dt><dd className="mt-1 font-display text-4xl font-extrabold text-gold"><CountUp to={5} /></dd></div>
            </dl>
            <Link href="/about" className="btn-ghost-light mt-10">More about Prime Graphics</Link>
          </div>
        </div>
      </section>

      {/* ── 9. GALLERY (#gallery kept from the old site) ─────────────────── */}
      <section id="gallery" className="section bg-white">
        <div className="container">
          <SectionHeading eyebrow="Our gallery" title="Our work: embroidery digitizing, vector art and laser engraving designs" intro={<p>A selection of real work from our team. Tap any photo to zoom in. For patch photos, see the galleries on our <Link href="/embroidery-patch" className="font-semibold underline decoration-gold decoration-2 underline-offset-4">custom patches</Link> page.</p>} />
          <GalleryTitle lead="Embroidery" highlight="digitizing" tail="gallery" text="Logos turned into clean, machine-ready stitch files." href="/embroidery-digitizing" />
          <div className="mt-8"><Gallery images={digitizingGallery.slice(0, 8)} label="Embroidery digitizing samples" /></div>
          <GalleryTitle lead="Vector" highlight="art" tail="gallery" text="Blurry logos redrawn as sharp, print-ready vector files." href="/vector-art-services" />
          <div className="mt-8"><Gallery images={vectorGallery.slice(0, 8)} label="Vector art samples" /></div>
          <GalleryTitle lead="Laser engraving" highlight="design" tail="gallery" text="Black and white artwork ready for wood, metal, glass and leather." href="/services#engraving" />
          <div className="mt-8"><Gallery images={engravingGallery.slice(0, 8)} label="Laser engraving design samples" /></div>
          <p className="mt-8 text-ink-500">See every sample on the <Link href="/embroidery-digitizing" className="font-semibold text-ink underline decoration-gold decoration-2 underline-offset-4">embroidery digitizing</Link>, <Link href="/vector-art-services" className="font-semibold text-ink underline decoration-gold decoration-2 underline-offset-4">vector art</Link> and <Link href="/services#engraving" className="font-semibold text-ink underline decoration-gold decoration-2 underline-offset-4">engraving design</Link> pages.</p>
        </div>
      </section>

      {/* ── 10. FEATURES ─────────────────────────────────────────────────── */}
      <section className="section relative overflow-hidden bg-gold/15">
        <div className="container">
          <SectionHeading eyebrow="Why Prime Graphics" title="Why do clients choose Prime Graphics?" intro={<p>Clients choose us for fast turnaround, free revisions, clean files and simple ordering. Here is what you can expect on every order.</p>} />
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f, k) => (
              <li key={f.title} className="reveal group flex gap-5 rounded-[1.6rem] bg-white p-6 shadow-card ring-1 ring-ink/5 transition hover:-translate-y-1" style={{ transitionDelay: `${(k % 3) * 80}ms` }}>
                <Image src={f.img.src} alt="" width={f.img.width} height={f.img.height} sizes="96px" className="h-24 w-24 shrink-0 rounded-2xl bg-gold/20 object-contain p-1 transition duration-500 group-hover:rotate-[-6deg] group-hover:scale-105" />
                <div>
                  <h3 className="text-xl font-bold">{f.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-ink-500">{f.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── 11. TESTIMONIALS + VIDEOS (#testimonials kept) ───────────────── */}
      <section id="testimonials" className="dark relative isolate overflow-hidden py-16 text-white md:py-24">
        <Image src="/assets/heroslider3.jpg" alt="" fill sizes="100vw" className="-z-20 object-cover" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-ink/85" />
        <div className="container">
          <SectionHeading dark eyebrow="Client reviews" title="What do our clients say?" intro={<p>Real 5-star reviews from clients who order patches, digitizing and vector files from us. Press play to watch their videos.</p>} />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {reviewVideos.map((v) => <VideoReview key={v.id} src={v.src} poster={v.poster} name={v.name} quote={v.quote} />)}
          </div>
        </div>
        <div className="mt-12">
          <Marquee>
            {testimonials.filter((t) => t.name !== 'Brian' && t.name !== 'Drew Penzkover').slice(0, 8).map((t, k) => (
              <figure key={t.name + k} className="mx-3 w-[320px] shrink-0 rounded-3xl bg-white p-6 text-ink md:w-[380px]">
                <ReviewStars />
                <blockquote className="mt-3 line-clamp-4 text-[15px] leading-relaxed text-ink-700">{t.text}</blockquote>
                <figcaption className="mt-4 flex items-center gap-3 text-sm font-semibold"><AvatarIcon kind={t.avatar} />{t.name}</figcaption>
              </figure>
            ))}
          </Marquee>
        </div>
        <div className="container"><Link href="/reviews" className="btn-gold mt-10">Read all client reviews</Link></div>
        <JsonLd data={realVideos(reviewVideos).map((v) => videoSchema({ name: v.title, description: v.description, contentUrl: v.src, thumbnailUrl: v.poster, uploadDate: v.uploadDate, duration: v.duration }))} />
      </section>

      {/* ── 12. PACKAGES (#packages kept) ────────────────────────────────── */}
      <section id="packages" className="section relative bg-white">
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-56 bg-[url('/assets/packages-bg.png')] bg-cover bg-center" />
        <div className="container relative">
          <SectionHeading align="center" eyebrow="Prices" title="How much do digitizing and vector art cost?" intro={<p className="text-ink-700">Embroidery digitizing costs $9–12 for a left chest or hat logo and $12–50 for a jacket back. Vector art costs $9–12 for a raster to vector conversion and $14–50 for digital vector art. Custom patch prices depend on type, size and quantity, so we quote each order for free.</p>} />
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {packages.map((p, i) => (
              <li key={p.id} className={`reveal flex flex-col rounded-[1.6rem] p-7 shadow-card ring-1 transition hover:-translate-y-1.5 ${i === 0 ? 'bg-ink text-white ring-ink' : 'bg-white ring-ink/10'}`} style={{ transitionDelay: `${i * 80}ms` }}>
                <h3 className="text-lg font-bold">{p.name}</h3>
                <p className="mt-4 font-display text-5xl font-extrabold">${p.min}–{p.max}</p>
                <ul className={`mt-6 space-y-2 text-[15px] ${i === 0 ? 'text-white/80' : 'text-ink-500'}`}>
                  <li>✓ {turnaround.standard} turnaround</li>
                  <li>✓ {turnaround.rush} rush option</li>
                  <li>✓ {p.page === '/embroidery-digitizing' ? 'EMB, DST, PDF, BMP/JPG' : 'AI, EPS, SVG, PDF, PNG'}</li>
                  <li>✓ Other formats on request</li>
                  <li>✓ Free small edits and revisions</li>
                  <li>✓ Discount on bulk orders</li>
                </ul>
                <div className="mt-auto pt-7">
                  <QuoteLink type={p.name} variant={i === 0 ? 'gold' : 'dark'} className="w-full">Order {p.short.toLowerCase()}</QuoteLink>
                </div>
              </li>
            ))}
          </ul>
          <div className="reveal mt-8 flex items-center gap-3 rounded-2xl bg-gold/20 p-5 text-ink"><GiftIcon /><p className="font-semibold">{freeTrial}</p></div>
        </div>
      </section>

      {/* ── 13. PAYMENT ──────────────────────────────────────────────────── */}
      <section className="pb-16 md:pb-24">
        <div className="container">
          <div className="reveal relative flex flex-col items-start gap-6 overflow-hidden rounded-[2rem] bg-gold p-8 text-ink md:flex-row md:items-center md:justify-between md:p-10">
            <div className="relative">
              <h2 className="text-3xl font-extrabold">How can I pay?</h2>
              <p className="mt-2 max-w-xl text-lg">We accept {payments}. Payment links are secure and work worldwide.</p>
            </div>
            <a href={business.paypalUrl} target="_blank" rel="noopener noreferrer" className="btn-dark relative shrink-0">
              <Image src={serviceImages.paypal.src} alt="" width={80} height={20} className="h-5 w-auto rounded bg-white px-1" /> Pay now with PayPal
            </a>
          </div>
        </div>
      </section>

      {/* ── 14. CONTACT (#contact kept) ──────────────────────────────────── */}
      <section id="contact" className="section bg-paper-100">
        <div className="container grid gap-10 lg:grid-cols-2 lg:items-center">
          <SectionHeading eyebrow="Contact" title="Ready to order your custom patches?" intro={<p>Send us your logo, size, quantity and backing. We reply with a free digital mockup and a quote. You can also email or call us directly.</p>} />
          <div className="reveal rounded-[2rem] bg-ink p-8 text-white">
            <ul className="space-y-4 text-lg">
              <li><span className="block text-sm text-white/60">Email</span><a href={`mailto:${business.email}`} className="font-semibold hover:text-gold">{business.email}</a></li>
              <li><span className="block text-sm text-white/60">Phone</span><a href={business.phoneHref} className="font-semibold hover:text-gold">{business.phone}</a></li>
              <li><span className="block text-sm text-white/60">Address</span>{business.address.street}, {business.address.city} {business.address.postalCode}, {business.address.countryName}</li>
            </ul>
            <QuoteLink className="mt-8 w-full">Open the quote form</QuoteLink>
          </div>
        </div>
      </section>
    </>
  );
}
