'use client';

import dynamic from 'next/dynamic';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight } from '@gravity-ui/icons';
import Button from '@/components/ui/Button';
import TextReveal from '@/components/ui/TextReveal';
import { DISHES } from '@/data/dishes';
import { scrollToId } from '@/lib/lenis';
import { useAppStore } from '@/store/useAppStore';

const ShowcaseScene = dynamic(() => import('@/components/3d/ShowcaseScene'), { ssr: false, loading: () => null });

export default function Showcase() {
  const dishId = useAppStore((s) => s.showcaseDish);
  const setDish = useAppStore((s) => s.setShowcaseDish);
  const dish = DISHES.find((d) => d.id === dishId);

  return (
    <section id="showcase" className="relative overflow-hidden bg-coal-2 py-28 md:py-40">
      <div className="mx-auto max-w-[1500px] px-5 md:px-10">
        <p className="eyebrow mb-6 text-ember">Featured</p>
        <TextReveal as="h2" text="Three plates, turned in your hands." className="display max-w-4xl text-[clamp(2.8rem,7vw,6.5rem)]" />

        <div className="mt-16 grid items-center gap-10 lg:grid-cols-12">
          {/* Info */}
          <div className="order-2 lg:order-1 lg:col-span-5">
            <div role="tablist" aria-label="Featured dishes" className="mb-10 flex gap-2">
              {DISHES.map((d, i) => {
                const selected = d.id === dishId;
                return (
                  <button
                    key={d.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setDish(d.id)}
                    className={`cursor-pointer rounded-full border px-5 py-2.5 text-sm font-semibold transition-colors duration-300 ${
                      selected ? 'border-bone bg-bone text-coal' : 'border-bone/25 text-bone/80 hover:border-bone'
                    }`}
                  >
                    <span className="mr-2 text-ember">0{i + 1}</span>
                    {d.id === 'burger' ? 'Burger' : d.id === 'pizza' ? 'Pizza' : 'Doughnut'}
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={dish.id}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                aria-live="polite"
              >
                <p className="eyebrow text-mustard">{dish.kind}</p>
                <h3 className="display mt-3 text-[clamp(2.6rem,5vw,4.5rem)]">{dish.name}</h3>
                <p className="mt-5 max-w-md text-lg text-bone/70">{dish.desc}</p>

                <dl className="mt-8 grid max-w-md grid-cols-3 gap-4 border-y border-bone/15 py-6">
                  {dish.facts.map(([label, value]) => (
                    <div key={label}>
                      <dt className="eyebrow text-bone/45">{label}</dt>
                      <dd className="mt-2 font-medium">{value}</dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-8 flex items-center gap-6">
                  <span className="display text-4xl">${dish.price.toFixed(2)}</span>
                  <Button tone="ember" onPress={() => scrollToId('contact')} icon={<ArrowRight width={18} height={18} />}>
                    Reserve a table
                  </Button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* 3D stage */}
          <div className="relative order-1 lg:order-2 lg:col-span-7">
            <div className="relative mx-auto aspect-square w-full max-w-[720px] lg:aspect-[6/5] lg:max-w-none">
              <motion.div
                aria-hidden="true"
                className="absolute left-1/2 top-1/2 aspect-square w-[78%] -translate-x-1/2 -translate-y-1/2 rounded-full"
                animate={{ backgroundColor: dish.accent }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              />
              <div className="absolute inset-0">
                <ShowcaseScene />
              </div>
              {/* <p className="eyebrow pointer-events-none absolute bottom-2 left-1/2 -translate-x-1/2 text-bone/60">Drag to rotate</p> */}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
