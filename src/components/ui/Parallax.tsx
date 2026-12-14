'use client';
import { LazyMotion, domAnimation, m, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { useRef, type ReactNode } from 'react';

/** Soft scroll parallax: the content drifts a little slower/faster than the page. */
export default function Parallax({ children, offset = 60, className = '' }: { children: ReactNode; offset?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [offset, -offset]);
  return (
    <LazyMotion features={domAnimation} strict>
      <m.div ref={ref} style={reduce ? undefined : { y }} className={className}>{children}</m.div>
    </LazyMotion>
  );
}
