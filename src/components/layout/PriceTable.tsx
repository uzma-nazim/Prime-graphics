import { packages, turnaround } from '@/lib/site';
import QuoteLink from '@/components/ui/QuoteLink';

/** Price cards for one service ("digitizing" or "vector"). Prices come from lib/site.ts. */
export default function PriceTable({ service }: { service: 'digitizing' | 'vector' }) {
  const list = packages.filter((p) => (service === 'digitizing' ? p.page === '/embroidery-digitizing' : p.page === '/vector-art-services'));
  return (
    <ul className="grid gap-5 sm:grid-cols-2">
      {list.map((p, i) => (
        <li key={p.id} className={`flex flex-col rounded-3xl p-7 ring-1 ${i === 0 ? 'bg-ink text-white ring-ink' : 'bg-white ring-ink/10'}`}>
          <h3 className="text-xl font-bold">{p.name}</h3>
          <p className="mt-3 font-display text-5xl font-extrabold">${p.min}–{p.max}</p>
          <p className={`mt-3 text-[15px] ${i === 0 ? 'text-white/75' : 'text-ink-500'}`}>{turnaround.standard} turnaround · {turnaround.rush} rush · free small edits and revisions · bulk discounts</p>
          <div className="mt-auto pt-6"><QuoteLink type={p.name} variant={i === 0 ? 'gold' : 'dark'} className="w-full">Order {p.short.toLowerCase()}</QuoteLink></div>
        </li>
      ))}
    </ul>
  );
}
