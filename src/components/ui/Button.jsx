'use client';

import { Button as HeroButton } from '@heroui/react';
import { motion } from 'motion/react';

const TONES = {
  ember: 'bg-ember text-coal hover:bg-mustard',
  bone: 'bg-bone text-coal hover:bg-mustard',
  coal: 'bg-coal text-bone hover:bg-ember hover:text-coal',
  outline: 'border border-bone/40 bg-transparent text-bone hover:bg-bone hover:text-coal',
  outlineDark: 'border border-coal/40 bg-transparent text-coal hover:bg-coal hover:text-bone',
};

// HeroUI supplies the accessible button primitive. Colour, shape and motion are ours.
export default function Button({ children, tone = 'ember', icon, onPress, className = '', ...rest }) {
  return (
    <motion.div
      className="inline-flex"
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 400, damping: 22 }}
    >
      <HeroButton
        onPress={onPress}
        className={`h-12 gap-2 rounded-full px-7 text-sm font-semibold tracking-wide transition-colors duration-300 ${TONES[tone]} ${className}`}
        {...rest}
      >
        {children}
        {icon}
      </HeroButton>
    </motion.div>
  );
}
