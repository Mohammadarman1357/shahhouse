'use client';

import { useState } from 'react';
import { AnimatePresence, LayoutGroup, motion } from 'motion/react';
import MenuCard from '@/components/ui/MenuCard';
import TextReveal from '@/components/ui/TextReveal';
import FadeUp from '@/components/ui/FadeUp';
import { MENU_CATEGORIES, MENU_ITEMS } from '@/data/menu';

export default function Menu() {
  const [category, setCategory] = useState('All');
  const items = category === 'All' ? MENU_ITEMS : MENU_ITEMS.filter((item) => item.category === category);

  return (
    <section id="menu" className="relative bg-bone py-28 text-coal md:py-40">
      <div className="mx-auto max-w-[1500px] px-5 md:px-10">
        <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow mb-6 text-ember">Signature menu</p>
            <TextReveal as="h2" text="Find your next obsession." className="display max-w-3xl text-[clamp(2.8rem,7vw,6.5rem)]" />
          </div>
          <FadeUp className="max-w-sm text-lg text-coal/70">
            A short menu cooked over real flame. Filter by craving; everything is made to order.
          </FadeUp>
        </div>

        <LayoutGroup id="menu-filters">
          <div role="tablist" aria-label="Menu categories" className="mt-14 flex flex-wrap gap-2">
            {MENU_CATEGORIES.map((name) => {
              const selected = category === name;
              return (
                <button
                  key={name}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setCategory(name)}
                  className={`relative cursor-pointer rounded-full border border-coal/20 px-6 py-2.5 text-sm font-semibold transition-colors duration-300 ${
                    selected ? 'text-bone' : 'text-coal hover:border-coal'
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="menu-filter-pill"
                      className="absolute inset-0 rounded-full bg-coal"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    />
                  )}
                  <span className="relative">{name}</span>
                </button>
              );
            })}
          </div>
        </LayoutGroup>

        <motion.div layout className="mt-14 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {items.map((item) => (
              <MenuCard key={item.id} item={item} />
            ))}
          </AnimatePresence>
        </motion.div>

        <p className="mt-16 text-sm text-coal/50">Prices and dishes are sample content for this concept.</p>
      </div>
    </section>
  );
}
