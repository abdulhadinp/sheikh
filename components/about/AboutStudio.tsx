'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { siteConfig } from '@/data/siteConfig';
import { Footer } from '@/components/ui/Footer';

const chapterTitles = [
  'A camera at home',
  'A film camera, a new direction',
  'Learning to see the city',
  'People, places, and small moments',
  'An eye before equipment',
  'A journey still unfolding',
];

export function AboutStudio() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="about-page relative min-h-screen overflow-hidden pt-28 sm:pt-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-52 top-24 h-[36rem] w-[36rem] rounded-full bg-[#2c67b4]/15 blur-[120px]"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <section className="grid items-center gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.65,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="dark-panel about-portrait-panel relative mx-auto aspect-[4/5] w-full max-w-[440px] overflow-hidden rounded-[2rem] sm:rounded-[2.5rem]"
          >
            <Image
              src={siteConfig.photographerHeroCutout}
              alt={`${siteConfig.brandName} with her camera`}
              fill
              priority
              sizes="(max-width: 1024px) 90vw, 36vw"
              className="object-contain object-bottom drop-shadow-[0_24px_60px_rgba(0,0,0,0.4)]"
            />
            <div className="about-image-caption absolute inset-x-0 bottom-0 px-6 pb-6 pt-16">
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#c5d8fa]/75">
                People · Places · Everyday life
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.65,
              delay: prefersReducedMotion ? 0 : 0.08,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="max-w-3xl"
          >
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#9cbbe8]/70 sm:text-xs">
              {siteConfig.philosophy.kicker}
            </p>
            <h1 className="mt-4 max-w-[12ch] font-serif text-5xl leading-[0.94] tracking-[-0.04em] text-[#f6f4ef] sm:text-7xl">
              Behind the <span className="italic text-[#a9c8f4]">lens.</span>
            </h1>
            <p className="mt-7 max-w-2xl text-base leading-relaxed text-[#d2dced]/80 sm:text-lg">
              {siteConfig.philosophy.lead}
            </p>
            <Link
              href="/portraits"
              className="home-link mt-7 inline-flex min-h-11 items-center gap-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#315d96] dark:focus-visible:outline-white"
            >
              Explore the photographs
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </motion.div>
        </section>

        <section className="mt-24 border-t border-[var(--surface-border)] py-16 sm:mt-32 sm:py-24">
          <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
            <div className="lg:sticky lg:top-32 lg:self-start">
              <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#9cbbe8]/65">
                A personal history
              </p>
              <h2 className="mt-3 max-w-sm font-serif text-4xl leading-[0.98] tracking-tight text-[#f6f4ef] sm:text-5xl">
                The moments that taught me to look.
              </h2>
            </div>

            <div className="divide-y divide-[var(--surface-border)]">
              {siteConfig.philosophy.body.map((paragraph, index) => (
                <motion.article
                  key={chapterTitles[index]}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.55,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="grid gap-3 py-7 sm:grid-cols-[3.5rem_1fr] sm:gap-5 sm:py-9"
                >
                  <span className="font-mono text-xs tabular-nums text-[#8faed9]/65">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h3 className="font-serif text-2xl leading-tight text-[#e9f0fb] sm:text-3xl">
                      {chapterTitles[index]}
                    </h3>
                    <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#c4d1e5]/75 sm:text-base">
                      {paragraph}
                    </p>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <motion.section
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="about-callout relative mb-20 overflow-hidden rounded-[2rem] border border-[var(--surface-border)] px-6 py-10 sm:px-12 sm:py-14"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-32 h-80 w-80 rounded-full bg-[#417dc7]/15 blur-[100px]"
          />
          <div className="relative flex flex-col gap-7 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#9cbbe8]/65">
                Keep walking · Keep observing
              </p>
              <h2 className="mt-3 font-serif text-4xl leading-[0.98] tracking-tight text-[#f6f4ef] sm:text-5xl">
                Every story begins with a moment.
              </h2>
            </div>
            <Link
              href="/contact"
              className="home-primary-button inline-flex min-h-12 shrink-0 items-center gap-3 rounded-full px-5 text-sm font-medium transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#315d96] dark:focus-visible:outline-white"
            >
              Tell me about yours
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </motion.section>
      </div>

      <Footer />
    </div>
  );
}
