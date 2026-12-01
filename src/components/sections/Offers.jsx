'use client';

import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight } from '@gravity-ui/icons';
import Button from '@/components/ui/Button';
import FadeUp from '@/components/ui/FadeUp';
import TextReveal from '@/components/ui/TextReveal';
import { PHOTO, img } from '@/lib/images';
import { scrollToId } from '@/lib/lenis';

const SECONDARY = [
  {
    id: 'feast',
    badge: 'Save $13',
    name: 'Family Fire Feast',
    desc: 'Two 14-inch woodfired pizzas, garlic focaccia, slaw and a dessert to share.',
    now: 39,
    was: 52,
    when: 'Every day',
    image: img(PHOTO.pizza, 800),
  },
  {
    id: 'weekend',
    badge: '-24%',
    name: 'Weekend Hearth',
    desc: 'Steak frites with peppercorn butter and a house mint lemonade.',
    now: 22,
    was: 29,
    when: 'Saturday & Sunday',
    image: img(PHOTO.steak, 800),
  },
];

export default function Offers() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="offers" className="relative overflow-hidden bg-ember py-28 text-coal md:py-40">
      <div className="mx-auto max-w-[1500px] px-5 md:px-10">
        <div className="grid items-center gap-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="eyebrow mb-6">Special offers</p>
            <TextReveal as="h2" text="-25%" className="display text-[clamp(7rem,24vw,20rem)] leading-[0.8]" />
            <FadeUp delay={0.1}>
              <h3 className="display-italic mt-6 text-4xl md:text-5xl">The Cinder Combo</h3>
              <p className="mt-5 max-w-md text-lg text-coal/80">
                The Cinder burger, rosemary fries and any cold drink. Weekday lunch only, Monday to Friday, 11:00 to 16:00.
              </p>
              <p className="mt-6 flex items-baseline gap-4">
                <span className="display text-5xl">$15.90</span>
                <span className="text-xl text-coal/60 line-through">$21.30</span>
              </p>
              <div className="mt-8">
                <Button tone="coal" onPress={() => scrollToId('contact')} icon={<ArrowRight width={18} height={18} />}>
                  Claim this offer
                </Button>
              </div>
            </FadeUp>
          </div>

          <div className="relative mx-auto aspect-square w-full max-w-[560px] lg:col-span-6">
            <svg viewBox="0 0 200 200" className="spin-slow absolute inset-0 h-full w-full" aria-hidden="true">
              <defs>
                <path id="offer-ring" d="M100,100 m-88,0 a88,88 0 1,1 176,0 a88,88 0 1,1 -176,0" />
              </defs>
              <text className="fill-coal" style={{ fontSize: 10.5, letterSpacing: '0.32em', fontWeight: 700 }}>
                <textPath href="#offer-ring">WEEKDAY LUNCH ✱ MON–FRI ✱ 11:00–16:00 ✱ WEEKDAY LUNCH ✱</textPath>
              </text>
            </svg>
            <motion.div
              className="absolute inset-[11%] overflow-hidden rounded-full bg-coal"
              animate={reduceMotion ? undefined : { y: [0, -14, 0], rotate: [0, 2, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={img(PHOTO.burgerFries, 1000)}
                alt="A burger with fries in a metal basket"
                loading="lazy"
                decoding="async"
                onError={(e) => {
                  e.currentTarget.style.opacity = 0;
                }}
                className="h-full w-full object-cover"
              />
            </motion.div>
          </div>
        </div>

        <div className="mt-24 grid gap-6 md:grid-cols-2">
          {SECONDARY.map((offer, i) => (
            <FadeUp key={offer.id} delay={i * 0.1}>
              <motion.article
                className="group grid overflow-hidden rounded-[2rem] bg-bone sm:grid-cols-5"
                whileHover={{ y: -6 }}
                transition={{ type: 'spring', stiffness: 300, damping: 26 }}
              >
                <div className="relative aspect-[4/3] overflow-hidden sm:col-span-2 sm:aspect-auto">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={offer.image}
                    alt={offer.name}
                    loading="lazy"
                    decoding="async"
                    onError={(e) => {
                      e.currentTarget.style.opacity = 0;
                    }}
                    className="h-full w-full object-cover transition-transform duration-[900ms] ease-[var(--ease-expo)] group-hover:scale-110"
                  />
                  <span className="eyebrow absolute left-4 top-4 rounded-full bg-coal px-3 py-1.5 text-[0.65rem] text-bone">{offer.badge}</span>
                </div>
                <div className="flex flex-col justify-between p-7 sm:col-span-3">
                  <div>
                    <p className="eyebrow mb-3 text-ember">{offer.when}</p>
                    <h3 className="display text-3xl">{offer.name}</h3>
                    <p className="mt-3 text-coal/70">{offer.desc}</p>
                  </div>
                  <p className="mt-6 flex items-baseline gap-3">
                    <span className="display text-3xl">${offer.now.toFixed(2)}</span>
                    <span className="text-coal/50 line-through">${offer.was.toFixed(2)}</span>
                  </p>
                </div>
              </motion.article>
            </FadeUp>
          ))}
        </div>

        <p className="mt-10 text-sm text-coal/60">Offers are sample content for this concept.</p>
      </div>
    </section>
  );
}
