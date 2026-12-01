'use client';

import { useEffect, useRef } from 'react';
import dynamic from 'next/dynamic';
import { gsap, ScrollTrigger } from '@/lib/gsap';
import { BURGER_LAYERS, explodedY } from '@/lib/burgerLayers';
import { CRAFT_CHAPTERS } from '@/data/story';
import { useIsMobile } from '@/hooks/useIsMobile';

const StoryScene = dynamic(() => import('@/components/3d/StoryScene'), { ssr: false, loading: () => null });

// Layers listed top-to-bottom, the way you see them on the plate.
const LIST = BURGER_LAYERS.map((layer, index) => ({ ...layer, index })).reverse();

// Scroll-controlled 3D story. The section pins, scrolling drives a GSAP
// timeline that mutates `story`; the R3F scene reads it every frame.
//   0–3  layers separate while the camera pulls back and drops to the bottom bun
//   3–7  camera climbs the stack, highlighting each ingredient
//   7–10 the burger reassembles
export default function CraftStory() {
  const sectionRef = useRef(null);
  const storyRef = useRef(null);
  const isMobile = useIsMobile();

  if (!storyRef.current) {
    storyRef.current = { explode: 0, camY: 1.5, camZ: 8.4, lookY: 0.8, rot: 0.3 };
  }
  const story = storyRef.current;

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    const z0 = isMobile ? 10.6 : 8.4;
    const z1 = isMobile ? 14 : 11.2;
    Object.assign(story, { explode: 0, camY: 1.5, camZ: z0, lookY: 0.8, rot: 0.3 });

    const ctx = gsap.context(() => {
      const chapters = gsap.utils.toArray('[data-chapter]');
      const items = gsap.utils.toArray('[data-layer]');
      const label = section.querySelector('[data-layer-label]');
      const bar = section.querySelector('[data-progress]');
      const counter = section.querySelector('[data-chapter-count]');
      let lastChapter = -1;
      let lastLayer = -2;

      const update = (p) => {
        const chapter = p < 0.3 ? 0 : p < 0.55 ? 1 : p < 0.78 ? 2 : 3;
        if (chapter !== lastChapter) {
          lastChapter = chapter;
          chapters.forEach((el, i) => {
            el.dataset.active = String(i === chapter);
          });
          if (counter) counter.textContent = `0${chapter + 1} / 0${CRAFT_CHAPTERS.length}`;
        }

        const t = p * 10;
        let layer = -1;
        if (t > 2.6 && t < 7.4) {
          let best = Infinity;
          BURGER_LAYERS.forEach((_, i) => {
            const d = Math.abs(explodedY(i) - story.lookY);
            if (d < best) {
              best = d;
              layer = i;
            }
          });
        }
        if (layer !== lastLayer) {
          lastLayer = layer;
          items.forEach((el) => {
            el.dataset.active = String(Number(el.dataset.layer) === layer);
          });
          if (label) {
            label.textContent = layer >= 0 ? `${BURGER_LAYERS[layer].name} — ${BURGER_LAYERS[layer].note}` : '';
          }
        }

        if (bar) bar.style.transform = `scaleY(${p})`;
      };

      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${window.innerHeight * (isMobile ? 2.8 : 3.8)}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => update(self.progress),
        },
      });

      tl.to(story, { rot: 0.3 + Math.PI * 1.6, duration: 10 }, 0)
        .to(story, { explode: 1, camZ: z1, lookY: -2.4, camY: -1.6, duration: 3, ease: 'power2.inOut' }, 0)
        .to(story, { lookY: 3.3, camY: 4.1, duration: 4 }, 3)
        .to(story, { explode: 0, camZ: z0, lookY: 0.8, camY: 1.5, duration: 3, ease: 'power2.inOut' }, 7);

      update(0);
    }, section);

    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, [isMobile, story]);

  return (
    <section id="craft" ref={sectionRef} className="relative flex h-svh flex-col overflow-hidden bg-coal md:block">
      {/* 3D canvas: top panel on mobile, full-bleed on desktop */}
      <div className="relative h-[56svh] shrink-0 md:absolute md:inset-0 md:h-full">
        <StoryScene story={story} isMobile={isMobile} />
      </div>

      {/* Copy */}
      <div className="relative z-10 flex flex-1 flex-col justify-between px-5 pb-8 pt-2 md:absolute md:inset-0 md:justify-center md:px-10 md:py-0 md:pointer-events-none">
        <div className="mx-auto w-full max-w-[1500px]">
          <div className="max-w-md md:pointer-events-none">
            {/* <p className="eyebrow mb-5 flex items-center gap-4 text-ember">
              <span>The craft</span>
              <span data-chapter-count className="text-bone/50">
                01 / 04
              </span>
            </p> */}

            <div className="relative min-h-[11.5rem] md:min-h-[15rem]">
              {CRAFT_CHAPTERS.map((chapter, i) => (
                <div
                  key={chapter.title}
                  data-chapter
                  data-active={i === 0}
                  className="absolute inset-0 translate-y-6 opacity-0 transition-all duration-700 ease-[var(--ease-expo)] data-[active=true]:translate-y-0 data-[active=true]:opacity-100"
                >
                  <h2 className="display text-[clamp(2.4rem,5.5vw,4.8rem)]">{chapter.title}</h2>
                  <p className="mt-5 max-w-sm text-base text-bone/70 md:text-lg">{chapter.body}</p>
                </div>
              ))}
            </div>

            {/* Mobile: active ingredient label */}
            <p data-layer-label aria-live="polite" className="eyebrow mt-4 min-h-10 text-mustard md:hidden" />

            {/* Desktop: ingredient index */}
            <ol className="mt-10 hidden gap-y-1 md:grid">
              {LIST.map((layer) => (
                <li
                  key={layer.id}
                  data-layer={layer.index}
                  data-active="false"
                  className="group flex items-baseline gap-4 text-bone/35 transition-colors duration-500 data-[active=true]:text-bone"
                >
                  <span className="eyebrow w-6 text-bone/40 transition-colors group-data-[active=true]:text-ember">
                    0{layer.index + 1}
                  </span>
                  <span className="text-lg font-medium">{layer.name}</span>
                  <span className="hidden max-w-[16rem] truncate text-sm opacity-0 transition-opacity duration-500 group-data-[active=true]:opacity-70 lg:inline">
                    {layer.note}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>

      {/* Progress rail */}
      <div className="pointer-events-none absolute bottom-8 right-5 top-24 z-10 hidden w-px bg-bone/15 md:block lg:right-10">
        <div data-progress className="h-full w-px origin-top bg-ember" style={{ transform: 'scaleY(0)' }} />
      </div>
    </section>
  );
}
