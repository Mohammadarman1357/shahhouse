'use client';

import { motion } from 'motion/react';
import RevealImage from '@/components/ui/RevealImage';
import TextReveal from '@/components/ui/TextReveal';
import FadeUp from '@/components/ui/FadeUp';
import { GALLERY_ITEMS } from '@/data/gallery';

export default function Gallery() {
  return (
    <section id="gallery" className="relative bg-coal py-28 md:py-40">
      <div className="mx-auto max-w-[1500px] px-5 md:px-10">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow mb-6 text-ember">Gallery</p>
            <TextReveal as="h2" text="Behind every great bite." className="display max-w-3xl text-[clamp(2.8rem,7vw,6.5rem)]" />
          </div>
          <FadeUp className="max-w-sm text-lg text-bone/65">
            The produce, the fire, the people and the patience behind every plate that leaves our pass.
          </FadeUp>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-3 sm:grid-cols-2 md:auto-rows-[clamp(150px,16vw,240px)] md:grid-cols-12 md:gap-4">
          {GALLERY_ITEMS.map((item) => (
            <motion.figure
              key={item.id}
              className={`group relative overflow-hidden rounded-[1.5rem] ${item.span}`}
              whileHover={{ y: -6 }}
              transition={{ type: 'spring', stiffness: 300, damping: 26 }}
            >
              <RevealImage
                src={item.src}
                alt={item.alt}
                className={`h-full w-full ${item.ratio}`}
              />
              <div className="pointer-events-none absolute inset-0 bg-coal/0 transition-colors duration-500 group-hover:bg-coal/35" />
              <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between p-5 opacity-0 transition-all duration-500 ease-[var(--ease-expo)] translate-y-3 group-hover:translate-y-0 group-hover:opacity-100">
                <span className="display text-2xl">{item.caption}</span>
                <span className="grid size-9 place-items-center rounded-full bg-ember text-coal" aria-hidden="true">
                  +
                </span>
              </figcaption>
            </motion.figure>
          ))}
        </div>

        <p className="mt-10 text-sm text-bone/40">Placeholder photography. Replace with your own images in /public/images.</p>
      </div>
    </section>
  );
}
