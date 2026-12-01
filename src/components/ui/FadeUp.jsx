'use client';

import { motion } from 'motion/react';

// Small entrance used for cards and text blocks. Motion's whileInView keeps
// these cheap; heavier scroll choreography stays in GSAP.
export default function FadeUp({ children, delay = 0, className = '', as = 'div' }) {
  const Component = motion[as] ?? motion.div;
  return (
    <Component
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-10% 0px' }}
      transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </Component>
  );
}
