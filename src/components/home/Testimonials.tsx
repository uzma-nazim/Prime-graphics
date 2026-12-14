import type { Avatar } from '@/content/testimonials';
import { AvatarIcon, ReviewStars } from '@/components/ui/ReviewBits';

/** Written testimonials: Google icon + 5 stars, the words, a person icon and the name. */
export default function Testimonials({ items, light = false }: { items: { name: string; text: string; avatar: Avatar }[]; light?: boolean }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2">
      {items.map((t, i) => (
        <li key={t.name + i} className={`reveal rounded-3xl p-6 ${light ? 'bg-white ring-1 ring-ink/5' : 'bg-white/5 ring-1 ring-white/10'}`}>
          <figure>
            <ReviewStars />
            <blockquote className={`mt-4 text-[15px] leading-relaxed ${light ? 'text-ink-700' : 'text-white/85'}`}>{t.text}</blockquote>
            <figcaption className={`mt-5 flex items-center gap-3 text-sm font-semibold ${light ? 'text-ink' : 'text-white'}`}>
              <AvatarIcon kind={t.avatar} />
              {t.name}
            </figcaption>
          </figure>
        </li>
      ))}
    </ul>
  );
}
