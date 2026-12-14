import type { Avatar } from '@/content/testimonials';

/** Five gold stars (all our reviews are 5-star). */
export function Stars({ className = '' }: { className?: string }) {
  return (
    <span className={`inline-flex gap-0.5 text-gold ${className}`} role="img" aria-label="5 out of 5 stars">
      {[0, 1, 2, 3, 4].map((i) => (
        <svg key={i} width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6L2.5 9.4l6.6-.8z" /></svg>
      ))}
    </span>
  );
}

/** Google "G" icon shown next to the stars. */
export function GoogleIcon({ className = '' }: { className?: string }) {
  return (
    <svg className={`shrink-0 ${className}`} width="20" height="20" viewBox="0 0 48 48" role="img" aria-label="Google">
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/>
      <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/>
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/>
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/>
    </svg>
  );
}

/** Google icon + 5 stars, used on every review card. */
export function ReviewStars() {
  return (
    <div className="flex items-center gap-2"><GoogleIcon /><Stars /></div>
  );
}

/** Simple person / business icon instead of an initial letter. */
export function AvatarIcon({ kind = 'm' }: { kind?: Avatar }) {
  const bg = kind === 'f' ? 'bg-ink text-gold' : kind === 'biz' ? 'bg-paper-200 text-ink' : 'bg-gold text-ink';
  return (
    <span aria-hidden="true" className={`grid h-10 w-10 shrink-0 place-items-center overflow-hidden rounded-full ${bg}`}>
      {kind === 'biz' ? (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"><path d="M3 21h18M5 21V8l7-4 7 4v13M9 21v-5h6v5M9 11h.01M15 11h.01" /></svg>
      ) : kind === 'f' ? (
        <svg width="40" height="40" viewBox="0 0 40 40" fill="currentColor"><path d="M20 9c-4.6 0-7.6 3.4-7.6 8.2 0 2.7-.6 5.3-1.9 7.3 1.7.9 3.6 1.4 5.6 1.6a6.6 6.6 0 0 1-1.6-2.8c-.9-.7-1.4-1.8-1.4-3 0-.6.4-1 .9-1.1.4-1.3 1-2.5 1.9-3.4 1.6 1.4 4 2.2 6.6 2.2 1 0 2-.1 2.9-.4l.3.8c.5 0 .9.5.9 1 0 1.3-.6 2.4-1.5 3a6.6 6.6 0 0 1-1.5 2.7c2-.2 3.9-.7 5.6-1.6-1.3-2-1.9-4.6-1.9-7.3C27.6 12.4 24.6 9 20 9zM9 40c.6-6 5.1-10 11-10s10.4 4 11 10z" /></svg>
      ) : (
        <svg width="40" height="40" viewBox="0 0 40 40" fill="currentColor"><circle cx="20" cy="16" r="6.5" /><path d="M8 40c.7-6.4 5.6-11 12-11s11.3 4.6 12 11z" /></svg>
      )}
    </span>
  );
}
