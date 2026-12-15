import { business } from '@/lib/site';

const paths: Record<string, string> = {
  
  Facebook: 'M14 8h3V4h-3c-2.8 0-4.5 1.8-4.5 4.6V11H7v4h2.5v7h4v-7h3l.5-4h-3.5V8.8c0-.5.3-.8.5-.8z',
  Instagram: 'M12 7.3A4.7 4.7 0 1 0 12 16.7 4.7 4.7 0 0 0 12 7.3zm0 7.7a3 3 0 1 1 0-6 3 3 0 0 1 0 6zm6-7.9a1.1 1.1 0 1 1-2.2 0 1.1 1.1 0 0 1 2.2 0zM21 8c-.1-1.5-.4-2.8-1.5-3.9S17.5 2.6 16 2.5C14.5 2.4 9.5 2.4 8 2.5 6.5 2.6 5.2 2.9 4.1 4S2.6 6.5 2.5 8c-.1 1.5-.1 6.5 0 8 .1 1.5.4 2.8 1.6 3.9S6.5 21.4 8 21.5c1.5.1 6.5.1 8 0 1.5-.1 2.8-.4 3.9-1.6s1.5-2.4 1.6-3.9c.1-1.5.1-6.5 0-8zm-2 9.7a3.2 3.2 0 0 1-1.8 1.8c-1.3.5-4.3.4-5.2.4s-3.9.1-5.2-.4a3.2 3.2 0 0 1-1.8-1.8c-.5-1.3-.4-4.3-.4-5.7s-.1-4.4.4-5.7A3.2 3.2 0 0 1 6.8 4.5C8.1 4 11.1 4.1 12 4.1s3.9-.1 5.2.4A3.2 3.2 0 0 1 19 6.3c.5 1.3.4 4.3.4 5.7s.1 4.4-.4 5.7z',
};

/** Pinterest, Facebook and Instagram links with accessible names (opens in a new tab). */
export default function SocialIcons({ className = '' }: { className?: string }) {
  return (
    <ul className={`flex items-center gap-2 ${className}`}>
      {business.social.map((s) => (
        <li key={s.name}>
          <a href={s.url} target="_blank" rel="noopener noreferrer me" aria-label={`Prime Graphics on ${s.name}`} className="grid h-9 w-9 place-items-center rounded-full text-current transition hover:bg-gold hover:text-ink">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={paths[s.name]} /></svg>
          </a>
        </li>
      ))}
    </ul>
  );
}
