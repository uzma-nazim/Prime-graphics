import Image from 'next/image';
import type { WebProject } from '@/content/websites';

/** A real screenshot of a client website shown inside a simple browser frame. */
export default function BrowserMockup({ p, shot = 0, sizes = '(min-width:1024px) 640px, 92vw' }: { p: WebProject; shot?: number; sizes?: string }) {
  const s = p.shots[shot];
  return (
    <figure className="overflow-hidden rounded-2xl bg-white shadow-[0_40px_70px_-30px_rgba(0,0,0,.55)] ring-1 ring-ink/10">
      <div className="flex items-center gap-2 border-b border-ink/10 bg-paper-100 px-4 py-2.5" aria-hidden="true">
        <span className="h-3 w-3 rounded-full bg-[#FF5F57]" /><span className="h-3 w-3 rounded-full bg-[#FEBC2E]" /><span className="h-3 w-3 rounded-full bg-[#28C840]" />
        <span className="ml-3 flex-1 truncate rounded-full bg-white px-3 py-1 text-xs text-ink-500">{p.domain}</span>
      </div>
      <Image src={s.src} alt={s.alt} width={s.width} height={s.height} sizes={sizes} className="block h-auto w-full" />
    </figure>
  );
}
