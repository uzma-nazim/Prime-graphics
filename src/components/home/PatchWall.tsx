import Image from 'next/image';
import Link from 'next/link';
import Marquee from '@/components/ui/Marquee';
import type { Img } from '@/lib/images';

/** Two rows of real patch photos sliding in opposite directions (a moving "wall" of our work). */
export default function PatchWall({ rowA, rowB }: { rowA: Img[]; rowB: Img[] }) {
  const tile = (im: Img, k: number) => (
    <Link key={im.src + k} href="/embroidery-patch" tabIndex={-1} className="mx-2.5 block w-40 shrink-0 md:mx-3 md:w-52">
      <div className="tilt-hover aspect-square overflow-hidden rounded-3xl bg-white p-3 shadow-card ring-1 ring-ink/5 transition duration-300 hover:-translate-y-1 hover:rotate-[-2deg] hover:ring-gold">
        <Image src={im.src} alt={im.alt} width={im.width} height={im.height} sizes="208px" className="h-full w-full object-contain" />
      </div>
    </Link>
  );
  return (
    <div className="space-y-5 py-2" aria-label="Photos of custom patches we have made">
      <Marquee>{rowA.map(tile)}</Marquee>
      <Marquee reverse>{rowB.map(tile)}</Marquee>
    </div>
  );
}
