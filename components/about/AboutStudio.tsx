'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Moon, Sun } from 'lucide-react';
import { siteConfig } from '@/data/siteConfig';
import { AmbientGlassBackdrop } from '@/components/ui/AmbientGlassBackdrop';
import { Footer } from '@/components/ui/Footer';
import { useGlassTheme } from '@/components/ui/ThemeProvider';

export function AboutStudio() {
  const { isDark, toggleTheme } = useGlassTheme();

  return (
    <div className="relative min-h-screen pt-28 sm:pt-32">
      <AmbientGlassBackdrop />

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Asymmetric Editorial Hero Split */}
        <section className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left: Frosted Glass Portrait Card of Photographer */}
          <div className="lg:col-span-5">
            <div className="glass-surface flex h-full flex-col rounded-[28px] p-3.5">
              <div className="relative aspect-[3/4] w-full flex-1 overflow-hidden rounded-[20px] bg-[#E5E8EF] dark:bg-[#141926] lg:min-h-[480px]">
                <Image
                  src={siteConfig.photographerPortrait}
                  alt="Claire Moreau in her Le Marais daylight studio holding a medium format camera"
                  fill
                  priority
                  sizes="(max-width: 1024px) 92vw, 40vw"
                  referrerPolicy="no-referrer"
                  className="object-cover object-center"
                />
              </div>
              <div className="flex items-center justify-between px-2 pt-3.5 pb-1 text-xs text-[#5A6170] dark:text-[#9AA3B5]">
                <span>{siteConfig.brandName} · Founder &amp; Principal</span>
                <span className="font-mono tabular-nums">Le Marais, Paris</span>
              </div>
            </div>
          </div>

          {/* Right: Artistic Philosophy & Studio Practice */}
          <div className="flex flex-col justify-between py-2 lg:col-span-7">
            <div>
              <div className="flex items-center justify-between gap-4">
                <p className="text-xs font-medium text-[#5A6170] dark:text-[#9AA3B5]">
                  {siteConfig.philosophy.kicker} · Est. 2018
                </p>
                <button
                  type="button"
                  onClick={toggleTheme}
                  className="glass-surface inline-flex min-h-[38px] items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium text-[#111318] transition-colors hover:opacity-85 dark:text-[#F4F5F8] whitespace-nowrap shrink-0"
                >
                  {isDark ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
                  <span>{isDark ? 'Alabaster' : 'Obsidian'}</span>
                </button>
              </div>

              <h1 className="mt-4 text-4xl font-semibold tracking-tight text-[#111318] dark:text-[#F4F5F8] sm:text-5xl text-balance leading-[1.08]">
                Light bends honesty before it bends{' '}
                <span className="font-serif font-normal italic">glass.</span>
              </h1>

              <p className="mt-6 text-base leading-relaxed font-medium text-[#222631] dark:text-[#E2E7F0] sm:text-lg max-w-2xl">
                {siteConfig.philosophy.lead}
              </p>

              <div className="mt-5 space-y-4 text-sm leading-relaxed text-[#4E5564] dark:text-[#A4AEBF] sm:text-[15px] max-w-2xl">
                {siteConfig.philosophy.body.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-6 border-t border-black/[0.07] pt-7 dark:border-white/[0.09]">
              <Link
                href="/contact"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#111318] px-6 py-2.5 text-xs font-medium text-white transition-colors hover:bg-[#232732] dark:bg-white dark:text-[#090B10] dark:hover:bg-[#E7EBF2] whitespace-nowrap shrink-0"
              >
                <span>Inquire for a Sitting</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/portraits"
                className="text-sm font-medium text-[#111318] underline-offset-4 hover:underline dark:text-[#F4F5F8] whitespace-nowrap"
              >
                Browse Portrait Archive
              </Link>
            </div>
          </div>
        </section>

        {/* Full-Width Key Practice Figures Strip */}
        <section
          aria-label="Practice highlights"
          className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-4"
        >
          {[
            { value: '140+', label: 'Editorial Commissions (2018–2026)' },
            { value: '100MP', label: '16-Bit Medium Format Pipeline' },
            { value: '06', label: 'Solo & Group Museum Exhibitions' },
            { value: '2', label: 'Daylight Studios · Paris & NYC' },
          ].map((stat) => (
            <div
              key={stat.label}
              className="glass-surface rounded-2xl px-5 py-5"
            >
              <p className="font-mono text-2xl font-medium tabular-nums text-[#111318] dark:text-[#F4F5F8] sm:text-3xl">
                {stat.value}
              </p>
              <p className="mt-1.5 text-xs text-[#5A6170] dark:text-[#9AA3B5]">
                {stat.label}
              </p>
            </div>
          ))}
        </section>

        {/* Gear & Optical Lighting Kit Breakdown in Glass Cards */}
        <section className="mt-20">
          <div className="border-b border-black/[0.07] pb-6 dark:border-white/[0.09]">
            <p className="text-xs font-medium text-[#5A6170] dark:text-[#9AA3B5]">
              01. Optical Instrument Inventory
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#111318] dark:text-[#F4F5F8] sm:text-3xl">
              Camera &amp; Lighting Architecture
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {siteConfig.gearKit.map((gear) => (
              <div
                key={gear.model}
                className="glass-surface flex flex-col justify-between rounded-3xl p-6"
              >
                <div>
                  <p className="text-xs text-[#646B7A] dark:text-[#8E97AA]">
                    {gear.category}
                  </p>
                  <h3 className="mt-2 text-base font-semibold tracking-tight text-[#111318] dark:text-[#F4F5F8]">
                    {gear.model}
                  </h3>
                  <p className="mt-1.5 font-mono text-xs tabular-nums text-[#4E5564] dark:text-[#A4AEBF]">
                    {gear.spec}
                  </p>
                </div>
                <p className="mt-5 border-t border-black/[0.06] pt-4 text-xs leading-relaxed text-[#5A6170] dark:border-white/[0.08] dark:text-[#9AA3B5]">
                  {gear.notes}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Exhibition & Publication Timeline */}
        <section className="mt-20">
          <div className="border-b border-black/[0.07] pb-6 dark:border-white/[0.09]">
            <p className="text-xs font-medium text-[#5A6170] dark:text-[#9AA3B5]">
              02. Recognition &amp; Print
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#111318] dark:text-[#F4F5F8] sm:text-3xl">
              Selected Exhibitions &amp; Publications
            </h2>
          </div>

          <div className="glass-surface mt-8 divide-y divide-black/[0.06] rounded-3xl px-6 dark:divide-white/[0.08] sm:px-8">
            {siteConfig.exhibitions.map((entry) => (
              <div
                key={`${entry.year}-${entry.title}`}
                className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:items-center sm:gap-4"
              >
                <span className="font-mono text-xs tabular-nums text-[#646B7A] dark:text-[#8E97AA] sm:col-span-2">
                  {entry.year} · {entry.type}
                </span>
                <h3 className="text-sm font-semibold tracking-tight text-[#111318] dark:text-[#F4F5F8] sm:col-span-5 sm:text-base">
                  {entry.title}
                </h3>
                <p className="text-sm text-[#4E5564] dark:text-[#A4AEBF] sm:col-span-3">
                  {entry.venue}
                </p>
                <p className="text-xs text-[#646B7A] dark:text-[#8E97AA] sm:col-span-2 sm:text-right">
                  {entry.city}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Selected Clients & Testimonials */}
        <section className="mt-20">
          <div className="border-b border-black/[0.07] pb-6 dark:border-white/[0.09]">
            <p className="text-xs font-medium text-[#5A6170] dark:text-[#9AA3B5]">
              03. Houses &amp; Editorial Partners
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#111318] dark:text-[#F4F5F8] sm:text-3xl">
              Selected Clients &amp; Collaborators
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {siteConfig.clients.map((client) => (
              <div
                key={client}
                className="glass-surface flex min-h-[76px] items-center justify-center rounded-2xl px-4 text-center"
              >
                <span className="font-serif text-lg tracking-wide text-[#1D212B] dark:text-[#E7ECF5]">
                  {client}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {siteConfig.testimonials.map((item) => (
              <blockquote
                key={item.author}
                className="glass-surface flex flex-col justify-between rounded-3xl p-7"
              >
                <p className="font-serif text-xl leading-relaxed text-[#1A1E28] dark:text-[#EDF1F7]">
                  “{item.quote}”
                </p>
                <footer className="mt-6 border-t border-black/[0.06] pt-4 text-xs text-[#5A6170] dark:border-white/[0.08] dark:text-[#9AA3B5]">
                  <span className="font-semibold text-[#111318] dark:text-[#F4F5F8]">
                    {item.author}
                  </span>
                  <span aria-hidden="true" className="mx-2">·</span>
                  <span>
                    {item.role}, {item.organization}
                  </span>
                </footer>
              </blockquote>
            ))}
          </div>
        </section>
      </div>

      <Footer />
    </div>
  );
}
