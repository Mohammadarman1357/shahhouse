'use client';

import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'motion/react';
import { gsap } from '@/lib/gsap';

// Clip-path wipe on entry plus a gentle scroll-linked parallax on the photo.
export default function RevealImage({ src, alt, className = '', imgClassName = '', position = 'center' }) {
  const wrapRef = useRef(null);
  const imgRef = useRef(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const wrap = wrapRef.current;
    const image = imgRef.current;
    if (!wrap || !image || reduceMotion) return undefined;

    const ctx = gsap.context(() => {
      gsap.set(image, { scale: 1.18 });
      gsap.fromTo(
        wrap,
        { clipPath: 'inset(0% 0% 100% 0%)' },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 1.3,
          ease: 'expo.out',
          scrollTrigger: { trigger: wrap, start: 'top 90%', once: true },
        },
      );
      gsap.fromTo(
        image,
        { yPercent: -7 },
        {
          yPercent: 7,
          ease: 'none',
          scrollTrigger: { trigger: wrap, start: 'top bottom', end: 'bottom top', scrub: true },
        },
      );
    }, wrap);

    return () => ctx.revert();
  }, [reduceMotion]);

  return (
    <div ref={wrapRef} className={`relative overflow-hidden bg-coal-2 ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        onError={(e) => {
          e.currentTarget.style.opacity = 0;
        }}
        className={`h-full w-full object-cover ${imgClassName}`}
        style={{ objectPosition: position }}
      />
    </div>
  );
}
