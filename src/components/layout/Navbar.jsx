'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react';
import { Bars, Xmark } from '@gravity-ui/icons';
import Logo from '@/components/ui/Logo';
import Button from '@/components/ui/Button';
import { NAV_LINKS } from '@/data/site';
import { getLenis, scrollToId } from '@/lib/lenis';
import { useAppStore } from '@/store/useAppStore';

export default function Navbar() {
  const ready = useAppStore((s) => s.ready);
  const menuOpen = useAppStore((s) => s.menuOpen);
  const setMenuOpen = useAppStore((s) => s.setMenuOpen);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('home');
  const { scrollY } = useScroll();

  // Hide on scroll down, reveal on scroll up.
  useMotionValueEvent(scrollY, 'change', (y) => {
    const previous = scrollY.getPrevious() ?? 0;
    setScrolled(y > 40);
    setHidden(y > previous && y > 240);
  });

  // Highlight the link for the section currently in view.
  useEffect(() => {
    const targets = NAV_LINKS.map((l) => document.getElementById(l.id)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-45% 0px -45% 0px' },
    );
    targets.forEach((t) => observer.observe(t));
    return () => observer.disconnect();
  }, []);

  // Lock page scroll while the mobile menu is open.
  useEffect(() => {
    const lenis = getLenis();
    if (menuOpen) {
      lenis?.stop();
      document.documentElement.style.overflow = 'hidden';
    } else {
      lenis?.start();
      document.documentElement.style.overflow = '';
    }
    return () => {
      document.documentElement.style.overflow = '';
    };
  }, [menuOpen]);

  const go = (id) => {
    setMenuOpen(false);
    // Wait a beat so the scroll lock is released before Lenis scrolls.
    setTimeout(() => scrollToId(id), menuOpen ? 350 : 0);
  };

  return (
    <>
      <motion.header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
          scrolled ? 'bg-coal/85 backdrop-blur-md' : 'bg-transparent'
        }`}
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: !ready || (hidden && !menuOpen) ? -100 : 0, opacity: ready ? 1 : 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <nav className="mx-auto flex h-20 max-w-[1500px] items-center justify-between px-5 md:px-10" aria-label="Primary">
          <button type="button" onClick={() => go('home')} aria-label="shahhouse, back to top" className="cursor-pointer">
            <Logo />
          </button>

          <ul className="hidden items-center gap-9 md:flex">
            {NAV_LINKS.map((link) => (
              <li key={link.id}>
                <button
                  type="button"
                  onClick={() => go(link.id)}
                  className="group relative cursor-pointer py-2 text-sm font-medium tracking-wide text-bone/80 transition-colors hover:text-bone"
                >
                  {link.label}
                  <motion.span
                    className="absolute inset-x-0 -bottom-0.5 h-px origin-left bg-ember"
                    initial={false}
                    animate={{ scaleX: active === link.id ? 1 : 0 }}
                    whileHover={{ scaleX: 1 }}
                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  />
                </button>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <div className="hidden md:block">
              <Button tone="ember" onPress={() => go('contact')} className="h-10 px-5">
                Reserve
              </Button>
            </div>
            <button
              type="button"
              className="grid size-11 cursor-pointer place-items-center rounded-full border border-bone/30 md:hidden"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            >
              {menuOpen ? <Xmark width={20} height={20} /> : <Bars width={20} height={20} />}
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-40 flex flex-col justify-between bg-coal-2 px-6 pb-10 pt-28 md:hidden"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          >
            <ul className="flex flex-col gap-2">
              {NAV_LINKS.map((link, i) => (
                <motion.li
                  key={link.id}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25 + i * 0.07, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                >
                  <button
                    type="button"
                    onClick={() => go(link.id)}
                    className="display flex w-full cursor-pointer items-baseline gap-4 py-2 text-left text-5xl"
                  >
                    <span className="eyebrow text-ember">0{i + 1}</span>
                    {link.label}
                  </button>
                </motion.li>
              ))}
            </ul>
            <p className="eyebrow text-bone/50">Open-fire burger kitchen</p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
