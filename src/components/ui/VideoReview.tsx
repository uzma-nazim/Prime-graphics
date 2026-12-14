'use client';
import Image from 'next/image';
import { useRef, useState } from 'react';
import { ReviewStars } from './ReviewBits';

/**
 * Review video: shows the poster image first; the video file only loads when the visitor presses play.
 * Never autoplays and never plays sound on its own.
 */
export default function VideoReview({ src, poster, name, quote, label = 'Client video review' }: { src: string; poster: string; name: string; quote: string; label?: string }) {
  const [playing, setPlaying] = useState(false);
  const vid = useRef<HTMLVideoElement>(null);
  return (
    <figure className="overflow-hidden rounded-3xl bg-ink-800 ring-1 ring-white/10">
      <div className="relative aspect-[9/14] w-full bg-black">
        {playing ? (
          <video
            ref={vid}
            src={src}
            poster={poster}
            controls
            playsInline
            autoPlay
            preload="metadata"
            className="h-full w-full object-cover"
            aria-label={`Video review from ${name}`}
          />
        ) : (
          <button type="button" onClick={() => setPlaying(true)} className="group absolute inset-0" aria-label={`Play video review from ${name}`}>
            <Image src={poster} alt={`Video review from ${name}, a Prime Graphics client`} fill sizes="(min-width:768px) 30vw, 90vw" className="object-cover opacity-80 transition group-hover:opacity-100" />
            <span className="absolute inset-0 grid place-items-center">
              <span className="grid h-20 w-20 place-items-center rounded-full bg-gold text-ink shadow-[0_0_0_10px_rgba(255,199,0,.25)] transition group-hover:scale-110">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15l13-7.5z" /></svg>
              </span>
            </span>
          </button>
        )}
      </div>
      <figcaption className="p-5">
        <ReviewStars />
        {quote && <blockquote className="mt-3 text-[15px] leading-relaxed text-white/85">{quote}</blockquote>}
        <p className="mt-3 text-base font-bold text-white">{name}</p>
        <p className="text-xs text-white/60">{label}</p>
      </figcaption>
    </figure>
  );
}
