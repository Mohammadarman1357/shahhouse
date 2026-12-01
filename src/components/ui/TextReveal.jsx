'use client';

import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'motion/react';
import { gsap } from '@/lib/gsap';
import { useAppStore } from '@/store/useAppStore';

// Word-by-word masked reveal. `onReady` waits for the preloader to finish
// (hero); otherwise the reveal runs when the text scrolls into view.
export default function TextReveal({
  text,
  as: Tag = 'div',
  className = '',
  onReady = false,
  delay = 0,
  stagger = 0.07,
  start = 'top 88%',
}) {
  const ref = useRef(null);
  const ready = useAppStore((s) => s.ready);
  const reduceMotion = useReducedMotion();
  const words = text.split(' ');

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    if (reduceMotion) {
      el.style.opacity = 1;
      return undefined;
    }

    const inner = el.querySelectorAll('[data-word]');
    gsap.set(inner, { yPercent: 115 });
    el.style.opacity = 1;

    if (onReady && !ready) return undefined;

    const ctx = gsap.context(() => {
      gsap.to(inner, {
        yPercent: 0,
        duration: 1.1,
        ease: 'expo.out',
        stagger,
        delay,
        scrollTrigger: onReady ? undefined : { trigger: el, start, once: true },
      });
    }, el);

    return () => ctx.revert();
  }, [reduceMotion, onReady, ready, delay, stagger, start]);

  return (
    <Tag ref={ref} className={`opacity-0 ${className}`} aria-label={text}>
      {words.map((word, i) => (
        <span key={`${word}-${i}`} aria-hidden="true" className="inline-block overflow-hidden pb-[0.12em] align-bottom">
          <span data-word className="inline-block will-change-transform">
            {word}
            {i < words.length - 1 ? ' ' : ''}
          </span>
        </span>
      ))}
    </Tag>
  );
}
