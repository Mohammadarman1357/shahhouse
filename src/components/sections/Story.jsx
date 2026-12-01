'use client';

import FadeUp from '@/components/ui/FadeUp';
import RevealImage from '@/components/ui/RevealImage';
import TextReveal from '@/components/ui/TextReveal';
import { STORY } from '@/data/story';

export default function Story() {
  const [first, second] = STORY.images;

  return (
    <section id="story" className="relative overflow-hidden bg-bone py-28 text-coal md:py-40">
      <div className="mx-auto max-w-[1500px] px-5 md:px-10">
        <p className="eyebrow mb-6 text-ember">{STORY.eyebrow}</p>
        <TextReveal as="h2" text={STORY.headline} className="display max-w-5xl text-[clamp(2.8rem,7.5vw,7rem)]" />

        <div className="mt-20 grid gap-14 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-5 md:pt-24">
            {STORY.paragraphs.map((text, i) => (
              <FadeUp key={text} delay={i * 0.1} className="mb-6 max-w-md text-lg leading-relaxed text-coal/75">
                {text}
              </FadeUp>
            ))}

            <FadeUp delay={0.2}>
              <dl className="mt-12 grid max-w-md grid-cols-3 gap-6 border-t border-coal/20 pt-8">
                {STORY.stats.map(([value, label]) => (
                  <div key={label}>
                    <dt className="display text-4xl text-ember md:text-5xl">{value}</dt>
                    <dd className="eyebrow mt-3 text-[0.65rem] text-coal/60">{label}</dd>
                  </div>
                ))}
              </dl>
            </FadeUp>
          </div>

          <div className="relative md:col-span-7">
            <RevealImage
              src={first.src}
              alt={first.alt}
              className="aspect-[4/5] w-[78%] rounded-[2rem]"
            />
            <RevealImage
              src={second.src}
              alt={second.alt}
              className="absolute -bottom-10 right-0 aspect-square w-[52%] rounded-[2rem] border-8 border-bone"
            />
          </div>
        </div>

        <FadeUp className="mx-auto mt-40 max-w-4xl text-center">
          <blockquote>
            <p className="display-italic text-[clamp(1.8rem,4vw,3.4rem)] leading-tight">&ldquo;{STORY.quote.text}&rdquo;</p>
            <footer className="eyebrow mt-8 text-coal/60">{STORY.quote.by}</footer>
          </blockquote>
        </FadeUp>
      </div>
    </section>
  );
}
