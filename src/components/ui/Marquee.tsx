import type { ReactNode } from 'react';

/** Endless horizontal scroll (CSS only). Content is duplicated once; the copy is hidden from screen readers. Pauses on hover. */
export default function Marquee({ children, reverse = false, className = '' }: { children: ReactNode; reverse?: boolean; className?: string }) {
  return (
    <div className={`group flex overflow-hidden ${className}`}>
      <div className={`flex w-max shrink-0 ${reverse ? 'animate-marquee-rev' : 'animate-marquee'} group-hover:[animation-play-state:paused]`}>
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center" aria-hidden="true">{children}</div>
      </div>
    </div>
  );
}
