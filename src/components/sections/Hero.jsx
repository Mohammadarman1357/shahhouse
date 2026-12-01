'use client';

import { useEffect, useRef } from 'react';
import dynamic from 'next/dynamic';
import { useReducedMotion } from 'motion/react';
import { ArrowRight } from '@gravity-ui/icons';
import Button from '@/components/ui/Button';
import Marquee from '@/components/ui/Marquee';
import TextReveal from '@/components/ui/TextReveal';
import { MARQUEE_WORDS } from '@/data/site';
import { gsap } from '@/lib/gsap';
import { scrollToId } from '@/lib/lenis';
import { useAppStore } from '@/store/useAppStore';

// The WebGL scene is client-only and loaded after first paint.
const HeroScene = dynamic(() => import('@/components/3d/HeroScene'), { ssr: false, loading: () => null });

const FACTS = [
  ['35 days', 'Dry-aged beef'],
  ['450°C', 'Open hearth'],
  ['Daily', 'Brioche, baked in-house'],
];

export default function Hero() {
  const rootRef = useRef(null);
  const ready = useAppStore((s) => s.ready);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const root = rootRef.current;
    if (!root || reduceMotion) return undefined;

    const ctx = gsap.context(() => {
      const fades = root.querySelectorAll('[data-fade]');
      gsap.set(fades, { opacity: 0, y: 30 });
      gsap.set('[data-disc]', { scale: 0.55, opacity: 0 });
      gsap.set('[data-ring]', { scale: 0.8, opacity: 0 });

      if (ready) {
        gsap.to('[data-disc]', { scale: 1, opacity: 1, duration: 1.7, ease: 'expo.out' });
        gsap.to('[data-ring]', { scale: 1, opacity: 1, duration: 1.9, ease: 'expo.out', delay: 0.15 });
        gsap.to(fades, { opacity: 1, y: 0, duration: 1, stagger: 0.12, delay: 0.6, ease: 'expo.out' });
      }

      // Headline and disc drift up a little faster than the page as you leave the hero.
      gsap.to('[data-parallax]', {
        yPercent: -18,
        ease: 'none',
        scrollTrigger: { trigger: root, start: 'top top', end: 'bottom top', scrub: true },
      });
    }, root);

    return () => ctx.revert();
  }, [ready, reduceMotion]);

  return (
    <section ref={rootRef} id="home" className="relative isolate flex min-h-svh flex-col overflow-hidden bg-coal">
      {/* Ember disc + dashed ring behind the burger */}
      <div data-parallax className="pointer-events-none absolute left-1/2 top-[47%] z-0 aspect-square w-[min(96vw,80svh)] -translate-x-1/2 -translate-y-1/2">
        <div data-disc className="absolute inset-[6%] rounded-full bg-ember" />
        <div data-ring className="absolute inset-0">
          <div className="spin-slow h-full w-full rounded-full border border-dashed border-bone/25" />
        </div>
      </div>

      {/* Headline sits behind the canvas so the burger overlaps it */}
      <div data-parallax className="pointer-events-none absolute inset-x-0 top-[17svh] z-[5] px-5 md:top-[15svh] md:px-10">
        <div className="mx-auto max-w-[1500px]">
          <TextReveal
            as="h1"
            text="Stacked"
            onReady
            delay={0.1}
            className="display text-[clamp(4.5rem,20vw,17rem)] text-bone"
          />
          <div className="mt-[-0.12em] text-right md:mt-[-0.2em]">
            <TextReveal
              as="span"
              text="over fire."
              onReady
              delay={0.3}
              className="display-italic inline-block text-[clamp(4rem,18vw,15rem)] leading-[0.9] text-bone"
            />
          </div>
        </div>
      </div>

      {/* 3D burger */}
      <div className="absolute inset-0 z-10">
        <HeroScene />
      </div>

      {/* Foreground copy */}
      <div className="pointer-events-none relative z-20 mt-auto">
        <div className="mx-auto flex max-w-[1500px] flex-col gap-8 px-5 pb-8 md:flex-row md:items-end md:justify-between md:px-10 md:pb-12">
          <div className="max-w-md">
            <p data-fade className="mb-6 text-lg leading-snug text-bone/85 md:text-xl">
              An open-fire burger kitchen. Dry-aged beef, brioche baked daily and a hearth that never goes cold.
            </p>
            <div data-fade className="pointer-events-auto flex flex-wrap gap-3">
              <Button tone="ember" onPress={() => scrollToId('menu')} icon={<ArrowRight width={18} height={18} />}>
                Explore the menu
              </Button>
              <Button tone="outline" onPress={() => scrollToId('craft')}>
                See how it&apos;s built
              </Button>
            </div>
          </div>

          <dl data-fade className="hidden gap-10 md:flex">
            {FACTS.map(([value, label]) => (
              <div key={label}>
                <dt className="display text-3xl text-bone">{value}</dt>
                <dd className="eyebrow mt-2 text-bone/55">{label}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Scroll indicator */}
        {/* <div data-fade className="pointer-events-none absolute bottom-[5.5rem] right-5 hidden flex-col items-center gap-3 md:flex lg:right-10">
          <span className="eyebrow text-bone/60 [writing-mode:vertical-rl]">Scroll</span>
          <span className="relative block h-10 w-px bg-bone/25">
            <span className="scroll-dot absolute left-1/2 top-0 size-1.5 -translate-x-1/2 rounded-full bg-ember" />
          </span>
        </div>

        <Marquee words={MARQUEE_WORDS} className="border-t border-bone/15 bg-bone py-3 text-sm font-semibold uppercase tracking-[0.18em] text-coal" /> */}
      </div>
      
    </section>
  );
}
