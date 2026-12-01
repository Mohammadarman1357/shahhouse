'use client';

import { useState } from 'react';
import { ArrowUpRight, Clock, Envelope, Handset, LocationArrowFill, } from '@gravity-ui/icons';
import Button from '@/components/ui/Button';
import FadeUp from '@/components/ui/FadeUp';
import TextReveal from '@/components/ui/TextReveal';
import { NAV_LINKS, SITE } from '@/data/site';
import { reserveByEmail } from '@/lib/actions';
import { scrollToId } from '@/lib/lenis';

export default function Footer() {
  const [submitted, setSubmitted] = useState(false);
  const { contact } = SITE;

  const onSubmit = (event) => {
    event.preventDefault();
    // Frontend-only: nothing is sent anywhere.
    setSubmitted(true);
  };

  return (
    <footer id="contact" className="relative overflow-hidden bg-coal-2 pt-28 md:pt-40">
      <div className="mx-auto max-w-[1500px] px-5 md:px-10">
        <div className="grid gap-14 md:grid-cols-12">
          <div className="md:col-span-7">
            <p className="eyebrow mb-6 text-ember">Contact</p>
            <TextReveal
              as="h2"
              text="Pull up a chair."
              className="display text-[clamp(3rem,9vw,8rem)]"
            />
            <FadeUp delay={0.15} className="mt-8 max-w-md text-lg text-bone/70">
              Walk-ins are welcome every day. For tables of six or more, send us a note and we will hold the fire for you.
            </FadeUp>
            <FadeUp delay={0.25} className="mt-8">
              <Button tone="bone" onPress={reserveByEmail} icon={<ArrowUpRight width={18} height={18} />}>
                Reserve a table
              </Button>
            </FadeUp>
          </div>

          <FadeUp className="md:col-span-5">
            <ul className="space-y-5 text-bone/80">
              <li className="flex gap-4">
                <LocationArrowFill width={20} height={20} className="mt-0.5 shrink-0 text-ember" aria-hidden="true" />
                <span>{contact.address}</span>
              </li>
              <li className="flex gap-4">
                <Handset width={20} height={20} className="mt-0.5 shrink-0 text-ember" aria-hidden="true" />
                <span>{contact.phone}</span>
              </li>
              <li className="flex gap-4">
                <Envelope width={20} height={20} className="mt-0.5 shrink-0 text-ember" aria-hidden="true" />
                <a href={`mailto:${contact.email}`} className="underline-offset-4 hover:underline">
                  {contact.email}
                </a>
              </li>
              <li className="flex gap-4">
                <Clock width={20} height={20} className="mt-0.5 shrink-0 text-ember" aria-hidden="true" />
                <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-1">
                  {contact.hours.map(([days, time]) => (
                    <div key={days} className="contents">
                      <dt className="text-bone/60">{days}</dt>
                      <dd>{time}</dd>
                    </div>
                  ))}
                </dl>
              </li>
            </ul>
          </FadeUp>
        </div>

        <div className="mt-20 grid gap-12 border-t border-bone/15 pt-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <h3 className="eyebrow mb-5 text-bone/50">Explore</h3>
            <ul className="space-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => scrollToId(link.id)}
                    className="cursor-pointer text-lg transition-colors hover:text-ember"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="eyebrow mb-5 text-bone/50">Follow</h3>
            <ul className="space-y-2">
              {SITE.socials.map((name) => (
                <li key={name}>
                  <a href="https://www.linkedin.com/in/mohammadarman1" onClick={(e) => e.preventDefault()} className="text-lg transition-colors hover:text-ember">
                    {name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-5">
            <h3 className="eyebrow mb-5 text-bone/50">The weekly ember</h3>
            <p className="mb-4 max-w-sm text-bone/70">New dishes, secret menus and early offers. No spam.</p>
            <form onSubmit={onSubmit} className="flex max-w-md gap-2" aria-describedby="newsletter-note">
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                required
                placeholder="you@example.com"
                className="h-12 min-w-0 flex-1 rounded-full border border-bone/25 bg-transparent px-5 text-bone placeholder:text-bone/40 focus:border-ember focus:outline-none"
              />
              <button
                type="submit"
                className="h-12 cursor-pointer rounded-full bg-ember px-6 text-sm font-semibold text-coal transition-colors hover:bg-mustard"
              >
                Join
              </button>
            </form>
            <p id="newsletter-note" aria-live="polite" className="mt-3 text-sm text-bone/50">
              {submitted ? 'This is a demo form, so nothing was subscribed.' : 'Demo form: no data is collected or sent.'}
            </p>
          </div>
        </div>
      </div>

      <div className="mt-20 select-none overflow-hidden">
        <p className="display text-center text-[clamp(3.5rem,17.5vw,17rem)] leading-[0.8] tracking-tighter text-bone/[0.06]" aria-hidden="true">
          ShahHouse
        </p>
      </div>

      <div className="mx-auto flex max-w-[1500px] flex-col gap-2 px-5 py-8 text-sm text-bone/50 md:flex-row md:justify-between md:px-10">
        <span>© 2026 shahhouse. A Concept project.</span>
        <span>Developed by Mohammad Arman</span>
      </div>
    </footer>
  );
}
