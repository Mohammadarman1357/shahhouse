'use client';

import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ChevronLeft, ChevronRight, StarFill } from '@gravity-ui/icons';
import TextReveal from '@/components/ui/TextReveal';
import { TESTIMONIALS } from '@/data/testimonials';

const AUTOPLAY_MS = 7000;

export default function Testimonials() {
  const [[index, direction], setSlide] = useState([0, 1]);
  const [paused, setPaused] = useState(false);
  const reduceMotion = useReducedMotion();
  const total = TESTIMONIALS.length;
  const current = TESTIMONIALS[index];

  const go = useCallback(
    (step) => setSlide(([i]) => [(i + step + total) % total, step]),
    [total],
  );

  const goTo = (target) => setSlide(([i]) => [target, target >= i ? 1 : -1]);

  useEffect(() => {
    if (paused || reduceMotion) return undefined;
    const timer = setInterval(() => go(1), AUTOPLAY_MS);
    return () => clearInterval(timer);
  }, [paused, reduceMotion, go, index]);

  return (
    <section
      className="relative overflow-hidden bg-bone py-28 text-coal md:py-40"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="mx-auto max-w-[1100px] px-5 md:px-10">
        <p className="eyebrow mb-6 text-ember">Reviews</p>
        <TextReveal as="h2" text="Words from our table." className="display text-[clamp(2.8rem,7vw,6rem)]" />

        <div className="relative mt-16 min-h-[22rem] md:min-h-[19rem]" aria-live="polite">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.figure
              key={current.id}
              custom={direction}
              initial={{ opacity: 0, x: direction * 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction * -60 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.2}
              onDragEnd={(_, info) => {
                if (info.offset.x < -60) go(1);
                else if (info.offset.x > 60) go(-1);
              }}
              className="cursor-grab touch-pan-y active:cursor-grabbing"
            >
              <div className="mb-6 flex gap-1 text-ember" aria-label="Rated five out of five">
                {[0, 1, 2, 3, 4].map((n) => (
                  <StarFill key={n} width={20} height={20} aria-hidden="true" />
                ))}
              </div>
              <blockquote>
                <p className="display-italic text-[clamp(1.6rem,3.6vw,3rem)] leading-[1.15]">&ldquo;{current.quote}&rdquo;</p>
              </blockquote>
              <figcaption className="mt-8 flex items-center gap-4">
                <span className="grid size-12 place-items-center rounded-full bg-coal text-sm font-bold text-bone" aria-hidden="true">
                  {current.name
                    .split(' ')
                    .map((part) => part[0])
                    .join('')}
                </span>
                <span>
                  <span className="block font-semibold">{current.name}</span>
                  <span className="text-sm text-coal/60">{current.meta}</span>
                </span>
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>

        <div className="mt-12 flex items-center justify-between">
          <div className="flex gap-2" role="tablist" aria-label="Choose review">
            {TESTIMONIALS.map((t, i) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={`Review ${i + 1} of ${total}`}
                onClick={() => goTo(i)}
                className="cursor-pointer py-3"
              >
                <motion.span
                  className="block h-1.5 rounded-full bg-coal"
                  animate={{ width: i === index ? 40 : 12, opacity: i === index ? 1 : 0.25 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                />
              </button>
            ))}
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous review"
              className="grid size-12 cursor-pointer place-items-center rounded-full border border-coal/25 transition-colors hover:bg-coal hover:text-bone"
            >
              <ChevronLeft width={20} height={20} />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next review"
              className="grid size-12 cursor-pointer place-items-center rounded-full border border-coal/25 transition-colors hover:bg-coal hover:text-bone"
            >
              <ChevronRight width={20} height={20} />
            </button>
          </div>
        </div>

        <p className="mt-10 text-sm text-coal/50">Sample reviews written for this concept. They are not real customers.</p>
      </div>
    </section>
  );
}
