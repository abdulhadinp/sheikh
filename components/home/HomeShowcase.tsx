'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowDown, ArrowRight, ArrowUpRight, Pause, Play } from 'lucide-react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from 'motion/react';
import { portraits, type PortraitItem } from '@/data/portraits';
import { siteConfig } from '@/data/siteConfig';
import { Footer } from '@/components/ui/Footer';
import { getTreatmentImageClass, PortraitLightbox } from '@/components/ui/PortraitLightbox';

const cardDepth = [
  'mt-11 scale-[0.82] opacity-60',
  'mt-5 scale-[0.92] opacity-85',
  'mt-0 scale-100 opacity-100',
  'mt-7 scale-[0.88] opacity-75',
];

export function HomeShowcase() {
  const prefersReducedMotion = useReducedMotion();
  const heroRef = useRef<HTMLElement>(null);
  const [isMarqueePaused, setIsMarqueePaused] = useState(false);
  const [lightboxPortrait, setLightboxPortrait] = useState<PortraitItem | null>(null);
  const heroScrollProgress = useMotionValue(0);
  const photographerOpacity = useTransform(
    heroScrollProgress,
    [0, 0.12, 0.72, 0.95],
    [1, 1, 0.18, 0]
  );

  useEffect(() => {
    let frame = 0;
    const updateProgress = () => {
      frame = 0;
      const hero = heroRef.current;
      if (!hero) return;

      const progress = -hero.getBoundingClientRect().top / hero.offsetHeight;
      heroScrollProgress.set(Math.min(1, Math.max(0, progress)));
    };
    const scheduleUpdate = () => {
      if (frame === 0) frame = window.requestAnimationFrame(updateProgress);
    };

    scheduleUpdate();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);

    return () => {
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      if (frame !== 0) window.cancelAnimationFrame(frame);
    };
  }, [heroScrollProgress]);

  const renderMarqueeCard = (
    portrait: PortraitItem,
    index: number,
    isDuplicate = false
  ) => {
    const classes = `group relative mt-0 aspect-[4/5] w-[clamp(128px,16vw,218px)] shrink-0 overflow-hidden rounded-[1.25rem] border border-white/15 bg-[#10264a] shadow-[0_24px_65px_-28px_rgba(0,0,0,0.9)] transition-[transform,opacity] duration-700 ease-out hover:!translate-y-0 hover:!scale-100 hover:!opacity-100 ${cardDepth[index % cardDepth.length]}`;
    const contents = (
      <>
        <Image
          src={portrait.imageUrl}
          alt={isDuplicate ? '' : `${portrait.title} portrait`}
          fill
          sizes="(max-width: 640px) 128px, 218px"
          loading={isDuplicate || index > 0 ? 'lazy' : undefined}
          priority={!isDuplicate && index === 0}
          className={`object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05] ${getTreatmentImageClass(portrait.treatment)}`}
        />
        <span className="absolute inset-0 bg-gradient-to-t from-[#061329]/90 via-transparent to-transparent" />
        <span className="absolute inset-x-3 bottom-3 text-left">
          <span className="block font-mono text-[9px] uppercase tracking-[0.2em] text-[#c5d8fa]/75">
            {portrait.index} / {portrait.category}
          </span>
          <span className="mt-1 block text-xs font-medium leading-snug text-white sm:text-sm">
            {portrait.title}
          </span>
        </span>
      </>
    );

    if (isDuplicate) {
      return (
        <div key={`echo-${portrait.id}`} aria-hidden="true" className={classes}>
          {contents}
        </div>
      );
    }

    return (
      <button
        key={portrait.id}
        type="button"
        onClick={() => setLightboxPortrait(portrait)}
        aria-label={`View ${portrait.title}`}
        className={`${classes} focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b7d5ff]`}
      >
        {contents}
      </button>
    );
  };

  return (
    <div className="home-showcase overflow-hidden">
      <section
        ref={heroRef}
        aria-labelledby="home-title"
        className="portfolio-hero relative isolate min-h-[max(720px,100svh)] overflow-hidden"
      >
        <div aria-hidden="true" className="portfolio-hero-grid absolute inset-0 opacity-60" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-36 top-[16%] h-[34rem] w-[34rem] rounded-full bg-[#2c67b4]/15 blur-[120px]"
        />

        <div className="absolute inset-x-0 top-[17%] z-10 mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
          <div>
            <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#bed4fb]/65 sm:text-xs">
              Portraits · Street photography · Photo stories
            </p>
            <p className="mt-1 text-xs text-[#d9e3f5]/45">
              A moving index of moments worth remembering
            </p>
          </div>
          <button
            type="button"
            onClick={() => setIsMarqueePaused((paused) => !paused)}
            aria-label={isMarqueePaused ? 'Play portrait carousel' : 'Pause portrait carousel'}
            className="portrait-marquee-pause inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-[#07152e]/55 text-white/80 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b7d5ff]"
          >
            {isMarqueePaused ? (
              <Play className="h-4 w-4" />
            ) : (
              <Pause className="h-4 w-4" />
            )}
          </button>
        </div>

        <div
          className="portrait-marquee absolute inset-x-0 top-[22%] z-10 h-[330px] overflow-hidden sm:h-[390px]"
          role="region"
          aria-label="Sliding selected portrait photographs"
        >
          <div
            className="portrait-marquee-track flex w-max items-start"
            style={{ animationPlayState: isMarqueePaused ? 'paused' : 'running' }}
          >
            <div className="portrait-marquee-group flex w-max items-start gap-4 px-5 sm:gap-6 sm:px-8">
              {portraits.map((portrait, index) =>
                renderMarqueeCard(portrait, index)
              )}
            </div>
            <div
              className="portrait-marquee-group flex w-max items-start gap-4 px-5 sm:gap-6 sm:px-8"
              aria-hidden="true"
            >
              {portraits.map((portrait, index) =>
                renderMarqueeCard(portrait, index, true)
              )}
            </div>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="home-hero-bottom-fade pointer-events-none absolute inset-x-0 bottom-0 z-[15] h-[54%]"
        />

        <motion.div
          style={{ opacity: photographerOpacity }}
          className="home-portrait-fade pointer-events-none absolute bottom-0 left-[80%] z-20 aspect-[6/5] w-[min(62vw,44svh)] -translate-x-1/2 sm:left-[66%] sm:w-[min(52vw,62svh)]"
        >
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.8,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="relative h-full w-full"
          >
            <Image
              src={siteConfig.photographerHeroCutout}
              alt="Shikha Kiran with her camera"
              fill
              priority
              sizes="(max-width: 640px) 62vw, min(52vw, 62vh)"
              className="object-contain object-bottom drop-shadow-[0_24px_60px_rgba(0,0,0,0.4)]"
            />
          </motion.div>
        </motion.div>

        <div className="absolute inset-x-0 bottom-[8%] z-30 mx-auto max-w-7xl px-5 sm:bottom-[10%] sm:px-8">
          <div className="flex items-end justify-between gap-6">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.7,
                delay: prefersReducedMotion ? 0 : 0.12,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="hero-copy-panel max-w-[42rem]"
            >
              <p className="text-[10px] font-medium uppercase tracking-[0.25em] text-[#b8d5ff]/70 sm:text-xs">
                Portrait &amp; street photographer
              </p>
              <h1
                id="home-title"
                className="mt-3 max-w-[9ch] font-serif text-[clamp(3.2rem,8vw,7.25rem)] leading-[0.84] tracking-[-0.055em] text-[#f6f4ef] sm:max-w-[10ch]"
              >
                Stories in the{' '}
                <span className="italic text-[#a9c8f4]">small moments.</span>
              </h1>
              <p className="mt-5 max-w-md text-sm leading-relaxed text-[#d2dced]/75 sm:text-base">
                Photographs shaped by patient observation—people, places, and the
                everyday details that might otherwise go unnoticed.
              </p>
              <div className="mt-6 flex flex-col items-start gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <Link
                  href="/portraits"
                  className="home-primary-button inline-flex min-h-12 items-center gap-3 rounded-full px-5 text-sm font-medium transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#315d96] dark:focus-visible:outline-white"
                >
                  <span>Explore the work</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/contact"
                  className="home-secondary-button inline-flex min-h-12 items-center rounded-full border px-5 text-sm font-medium transition-colors hover:bg-black/5 dark:hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#315d96] dark:focus-visible:outline-white"
                >
                  Share your story
                </Link>
              </div>
            </motion.div>

            <a
              href="#selected-work"
              className="home-scroll-link mb-1 hidden shrink-0 items-center gap-2 text-xs uppercase tracking-[0.2em] transition-colors lg:inline-flex"
            >
              Scroll to explore
              <ArrowDown className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      <section id="selected-work" className="home-selected-work relative z-10 px-5 py-24 sm:px-8 sm:py-32">
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col gap-6 border-b border-[var(--surface-border)] pb-8 sm:flex-row sm:items-end sm:justify-between"
          >
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#9cbbe8]/65">
                01 — Selected frames
              </p>
              <h2 className="mt-3 max-w-2xl font-serif text-4xl leading-[0.95] tracking-tight text-[#f6f4ef] sm:text-6xl">
                A study in being <span className="italic text-[#a9c8f4]">seen.</span>
              </h2>
            </div>
            <Link
              href="/portraits"
              className="home-link inline-flex min-h-11 items-center gap-2 text-sm font-medium text-[#d8e5f7] transition-colors"
            >
              View the complete archive
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </motion.div>

          <div className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {portraits.slice(0, 6).map((portrait, index) => (
              <motion.button
                key={portrait.id}
                type="button"
                onClick={() => setLightboxPortrait(portrait)}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.16 }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.65,
                  delay: prefersReducedMotion ? 0 : (index % 3) * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="home-work-card group rounded-[1.4rem] border p-2.5 text-left transition-colors hover:border-[#a9c8f4]/60 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#315d96] dark:focus-visible:outline-[#b7d5ff]"
              >
                <div
                  className={`home-work-card-image relative w-full overflow-hidden rounded-[1rem] ${portrait.aspectClass}`}
                >
                  <Image
                    src={portrait.imageUrl}
                    alt={portrait.title}
                    fill
                    sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 30vw"
                    className={`object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045] ${getTreatmentImageClass(portrait.treatment)}`}
                  />
                </div>
                <div className="flex items-end justify-between gap-3 px-2 pb-2 pt-4">
                  <div className="min-w-0">
                    <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#a9c8f4]/65">
                      {portrait.index} · {portrait.category}
                    </p>
                    <h3 className="mt-1.5 truncate text-sm font-medium text-[#f6f4ef] sm:text-base">
                      {portrait.title}
                    </h3>
                  </div>
                  <ArrowUpRight className="home-card-arrow mb-0.5 h-4 w-4 shrink-0 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      <section className="home-approach relative overflow-hidden border-y px-5 py-24 sm:px-8 sm:py-32">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-40 top-1/2 h-[28rem] w-[28rem] -translate-y-1/2 rounded-full bg-[#2b5b9c]/15 blur-[110px]"
        />
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto grid max-w-7xl gap-10 md:grid-cols-12 md:items-end"
        >
          <div className="md:col-span-7">
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#9cbbe8]/65">
              02 — The way of seeing
            </p>
            <h2 className="mt-4 max-w-3xl font-serif text-4xl leading-[0.96] tracking-tight text-[#f6f4ef] sm:text-6xl">
              Look closer.
              <br />
              <span className="italic text-[#a9c8f4]">Let stories unfold.</span>
            </h2>
          </div>
          <div className="md:col-span-5">
            <p className="text-sm leading-relaxed text-[#d2dced]/75 sm:text-base">
              Photography is a way of observing the world and holding on to
              ordinary moments—the expressions, surroundings, and small details
              that make a story personal.
            </p>
            <Link
              href="/about"
              className="home-link mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-medium transition-colors"
            >
              Read the story behind the lens
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </motion.div>
      </section>

      <section className="px-5 py-24 sm:px-8 sm:py-32">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="home-contact-card relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] border px-6 py-12 sm:px-12 sm:py-16"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-32 h-96 w-96 rounded-full bg-[#417dc7]/15 blur-[100px]"
          />
          <div className="relative max-w-3xl">
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#9cbbe8]/65">
              03 — Keep a story close
            </p>
            <h2 className="mt-4 font-serif text-4xl leading-[0.95] tracking-tight text-[#f6f4ef] sm:text-6xl">
              Let&apos;s make something <span className="italic text-[#a9c8f4]">meaningful.</span>
            </h2>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-[#d2dced]/75 sm:text-base">
              From a family milestone to a moment on the street, tell me what
              you would like to remember.
            </p>
            <Link
              href="/contact"
              className="home-primary-button mt-8 inline-flex min-h-12 items-center gap-3 rounded-full px-5 text-sm font-medium transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#315d96] dark:focus-visible:outline-white"
            >
              Start a conversation
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </motion.div>
      </section>

      <Footer />

      <PortraitLightbox
        portrait={lightboxPortrait}
        portraits={portraits}
        onClose={() => setLightboxPortrait(null)}
        onNavigate={setLightboxPortrait}
      />
    </div>
  );
}
