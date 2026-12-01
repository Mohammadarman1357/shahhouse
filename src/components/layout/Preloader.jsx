'use client';

import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import { gsap, ScrollTrigger } from '@/lib/gsap';
import { useAppStore } from '@/store/useAppStore';

const WORD = 'shahhouse'.split('');

export default function Preloader() {
  const rootRef = useRef(null);
  const countRef = useRef(null);
  const barRef = useRef(null);
  const setReady = useAppStore((s) => s.setReady);
  const reduceMotion = useReducedMotion();
  const [done, setDone] = useState(false);

  useEffect(() => {
    const html = document.documentElement;

    if (reduceMotion) {
      setReady(true);
      setDone(true);
      return undefined;
    }

    html.classList.add('is-loading');
    let cancelled = false;

    // Never wait on fonts for more than ~1.8s.
    const fontsReady = Promise.race([
      document.fonts ? document.fonts.ready : Promise.resolve(),
      new Promise((resolve) => setTimeout(resolve, 1800)),
    ]);

    const finish = () => {
      if (cancelled) return;
      html.classList.remove('is-loading');
      setReady(true);
      setDone(true);
      ScrollTrigger.refresh();
    };

    const ctx = gsap.context(() => {
      const counter = { v: 0 };

      const exit = () => {
        if (cancelled) return;
        gsap
          .timeline({ onComplete: finish })
          .to('[data-letter]', { yPercent: -115, duration: 0.6, stagger: 0.03, ease: 'power3.in' })
          .to('[data-ui]', { opacity: 0, duration: 0.3 }, 0)
          .to('[data-panel="coal"]', { yPercent: -100, duration: 1, ease: 'expo.inOut' }, '-=0.15')
          .to('[data-panel="ember"]', { yPercent: -100, duration: 1, ease: 'expo.inOut' }, '-=0.88');
      };

      gsap
        .timeline({ onComplete: () => fontsReady.then(exit) })
        .from('[data-letter]', { yPercent: 115, duration: 0.9, stagger: 0.05, ease: 'expo.out' })
        .to(
          counter,
          {
            v: 100,
            duration: 1.3,
            ease: 'power2.inOut',
            onUpdate: () => {
              if (countRef.current) countRef.current.textContent = String(Math.round(counter.v)).padStart(3, '0');
              if (barRef.current) barRef.current.style.transform = `scaleX(${counter.v / 100})`;
            },
          },
          0.15,
        );
    }, rootRef);

    return () => {
      cancelled = true;
      ctx.revert();
      html.classList.remove('is-loading');
    };
  }, [reduceMotion, setReady]);

  if (done) return null;

  return (
    <div ref={rootRef} className="fixed inset-0 z-[100]" role="status" aria-label="Loading shahhouse">
      <div data-panel="ember" className="absolute inset-0 bg-ember" />
      <div data-panel="coal" className="absolute inset-0 flex flex-col items-center justify-center bg-coal">
        <div className="display flex overflow-hidden px-4 pb-[0.1em] text-[clamp(2.4rem,11vw,9rem)] text-bone">
          {WORD.map((letter, i) => (
            <span key={`${letter}-${i}`} data-letter className="inline-block">
              {letter}
            </span>
          ))}
        </div>
        <div data-ui className="mt-10 flex w-[min(320px,70vw)] flex-col gap-3">
          <div className="h-px w-full bg-bone/20">
            <div ref={barRef} className="h-px origin-left bg-ember" style={{ transform: 'scaleX(0)' }} />
          </div>
          <div className="eyebrow flex justify-between text-bone/60">
            <span>Lighting the fire</span>
            <span ref={countRef}>000</span>
          </div>
        </div>
      </div>
    </div>
  );
}
