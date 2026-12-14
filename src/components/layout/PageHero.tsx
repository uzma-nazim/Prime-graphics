import Image from 'next/image';
import type { ReactNode } from 'react';
import Breadcrumbs from './Breadcrumbs';
import StitchLine from '@/components/ui/StitchLine';
import type { Crumb } from '@/lib/schema';
import { img } from '@/lib/images';

const DEFAULT_IMAGES = [
  '/assets/embroideryPatch/pvc/custom-pvc-patch-camping-moon-on-wood.jpg',
  '/assets/embroideryPatch/patches/custom-embroidered-patch-7.png',
  '/assets/embroideryPatch/leather/custom-leather-patch-3.png',
];

/**
 * Hero at the top of every inner page: light, warm background with the yellow brand shape and
 * floating patch photos (subtle 3D drift), breadcrumbs, the page's only H1 and the direct answer (AEO).
 */
export default function PageHero({ crumbs, title, answer, children, eyebrow, images = DEFAULT_IMAGES }: { crumbs: Crumb[]; title: ReactNode; answer: ReactNode; children?: ReactNode; eyebrow?: string; images?: string[] }) {
  const pics = images.slice(0, 3).map((s) => img(s, ''));
  return (
    <section className="relative overflow-hidden bg-paper-100">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-70 [background-image:radial-gradient(rgba(11,11,11,.08)_1px,transparent_1px)] [background-size:22px_22px]" />
      <div className="container relative grid items-center gap-10 pb-14 pt-8 md:pb-20 md:pt-10 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <Breadcrumbs items={crumbs} dark={false} />
          {eyebrow && <p className="eyebrow mt-10 text-ink-500">{eyebrow}</p>}
          <h1 className={`${eyebrow ? 'mt-3' : 'mt-10'} max-w-4xl text-4xl font-extrabold leading-[1.04] text-ink md:text-6xl`}>{title}</h1>
          <StitchLine className="mt-6 h-4 w-56" color="#0B0B0B" />
          <div className="mt-6 max-w-3xl text-lg leading-relaxed text-ink-600 md:text-xl">{answer}</div>
          {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
        </div>
        <div aria-hidden="true" className="relative mx-auto hidden aspect-square w-full max-w-[400px] lg:block">
          <Image src="/assets/hero-cover.png" alt="" width={459} height={480} priority={false} className="absolute inset-[4%] h-[92%] w-[92%] object-contain" />
          {pics[0] && <div className="float-a absolute left-[2%] top-[10%] w-[46%] overflow-hidden rounded-[1.4rem] bg-white shadow-patch ring-4 ring-white"><Image src={pics[0].src} alt="" width={pics[0].width} height={pics[0].height} sizes="190px" className="aspect-square w-full object-cover" /></div>}
          {pics[1] && <div className="float-b absolute right-[2%] top-[24%] w-[42%] overflow-hidden rounded-[1.4rem] bg-white shadow-patch ring-4 ring-white"><Image src={pics[1].src} alt="" width={pics[1].width} height={pics[1].height} sizes="170px" className="aspect-square w-full object-contain p-2" /></div>}
          {pics[2] && <div className="float-a absolute bottom-[4%] left-[26%] w-[40%] overflow-hidden rounded-[1.4rem] bg-white shadow-patch ring-4 ring-white [animation-delay:-3s]"><Image src={pics[2].src} alt="" width={pics[2].width} height={pics[2].height} sizes="160px" className="aspect-square w-full object-cover" /></div>}
        </div>
      </div>
    </section>
  );
}
