'use client';

import { motion } from 'motion/react';
import Button from '@/components/ui/Button';
import { scrollToId } from '@/lib/lenis';

export default function MenuCard({ item }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.94 }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -6 }}
      className="group lg:[&:nth-child(even)]:mt-14"
    >
      <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-coal/10">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={item.image}
          alt={item.name}
          loading="lazy"
          decoding="async"
          onError={(e) => {
            e.currentTarget.style.opacity = 0;
          }}
          className="h-full w-full object-cover transition-transform duration-[900ms] ease-[var(--ease-expo)] group-hover:scale-110"
          style={{ objectPosition: item.position }}
        />
        <span className="eyebrow absolute left-4 top-4 rounded-full bg-bone px-3 py-1.5 text-[0.65rem] text-coal">{item.tag}</span>
        <span className="display absolute bottom-4 left-4 rounded-full bg-coal px-4 py-2 text-lg text-bone">
          ${item.price.toFixed(2)}
        </span>
        <div className="absolute bottom-4 right-4 transition-all duration-500 ease-[var(--ease-expo)] md:translate-y-3 md:opacity-0 md:group-focus-within:translate-y-0 md:group-focus-within:opacity-100 md:group-hover:translate-y-0 md:group-hover:opacity-100">
          <Button tone="ember" onPress={() => scrollToId('contact')} className="h-10 px-5">
            Reserve
          </Button>
        </div>
      </div>
      <div className="mt-5">
        <p className="eyebrow mb-2 text-coal/50">{item.category}</p>
        <h3 className="display text-3xl text-coal">{item.name}</h3>
        <p className="mt-3 max-w-xs text-coal/70">{item.desc}</p>
      </div>
    </motion.article>
  );
}
