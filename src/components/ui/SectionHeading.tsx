import type { ReactNode } from 'react';

/** Eyebrow + H2 + optional intro. `as` lets a page use H3 where the outline needs it. */
export default function SectionHeading({
  eyebrow, title, intro, id, align = 'left', dark = false, as: Tag = 'h2',
}: {
  eyebrow?: string; title: ReactNode; intro?: ReactNode; id?: string; align?: 'left' | 'center'; dark?: boolean; as?: 'h2' | 'h3';
}) {
  return (
    <div className={`reveal max-w-3xl ${align === 'center' ? 'mx-auto text-center' : ''}`}>
      {eyebrow && <p className={`eyebrow ${dark ? 'text-gold' : 'text-ink-500'}`}>{eyebrow}</p>}
      <Tag id={id} className={`h-section mt-3 ${dark ? 'text-white' : 'text-ink'}`}>{title}</Tag>
      {intro && <div className={`mt-5 text-lg leading-relaxed ${dark ? 'text-white/75' : 'text-ink-500'}`}>{intro}</div>}
    </div>
  );
}
