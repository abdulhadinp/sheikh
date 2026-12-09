'use client';

import { useMemo, useState } from 'react';
import Image from 'next/image';
import { motion } from 'motion/react';
import { ArrowUpRight, Moon, Sun } from 'lucide-react';
import {
  PORTRAIT_CATEGORIES,
  portraits,
  type PortraitCategory,
  type PortraitItem,
} from '@/data/portraits';
import { AmbientGlassBackdrop } from '@/components/ui/AmbientGlassBackdrop';
import { Footer } from '@/components/ui/Footer';
import {
  getTreatmentImageClass,
  PortraitLightbox,
} from '@/components/ui/PortraitLightbox';
import { useGlassTheme } from '@/components/ui/ThemeProvider';

export function PortraitsArchive() {
  const { isDark, toggleTheme } = useGlassTheme();
  const [selectedCategory, setSelectedCategory] = useState<PortraitCategory>('All');
  const [activePortrait, setActivePortrait] = useState<PortraitItem | null>(null);

  const filteredPortraits = useMemo(() => {
    if (selectedCategory === 'All') return portraits;
    return portraits.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <div className="relative min-h-screen pt-28 sm:pt-32">
      <AmbientGlassBackdrop />

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Editorial Page Header */}
        <header className="flex flex-col gap-6 border-b border-black/[0.07] pb-10 dark:border-white/[0.09] lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#5A6170] dark:text-[#9AA3B5]">
              Selected Archive · 2024–2026
            </p>
            <h1 className="mt-2.5 text-4xl font-semibold tracking-tight text-[#111318] dark:text-[#F4F5F8] sm:text-5xl text-balance leading-[1.06]">
              Portrait &amp; Optical{' '}
              <span className="font-serif font-normal italic">Archive</span>
            </h1>
            <p className="mt-3.5 text-sm leading-relaxed text-[#4E5564] dark:text-[#A4AEBF] sm:text-base max-w-xl">
              Editorial commissions, daylight studio studies, and dedicated monochrome plates. Select any frame to inspect camera telemetry and shoot notes.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-xs tabular-nums text-[#5A6170] dark:text-[#9AA3B5]">
              {String(filteredPortraits.length).padStart(2, '0')} Plates
            </span>
            <button
              type="button"
              onClick={toggleTheme}
              className="glass-surface inline-flex min-h-[40px] items-center gap-2 rounded-full px-4 py-2 text-xs font-medium text-[#111318] transition-colors hover:opacity-85 dark:text-[#F4F5F8] whitespace-nowrap shrink-0"
            >
              {isDark ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
              <span>{isDark ? 'Alabaster' : 'Obsidian'}</span>
            </button>
          </div>
        </header>

        {/* Interactive Filter Segmented Bar */}
        <div
          role="tablist"
          aria-label="Filter portrait archive by category"
          className="mt-8 flex items-center gap-1.5 overflow-x-auto pb-2"
        >
          {PORTRAIT_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            const count =
              category === 'All'
                ? portraits.length
                : portraits.filter((p) => p.category === category).length;

            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`inline-flex min-h-[40px] items-center gap-2 rounded-full px-4 py-2 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#111318] text-white dark:bg-white dark:text-[#090B10]'
                    : 'glass-surface text-[#464D5B] hover:text-[#111318] dark:text-[#A8B1C2] dark:hover:text-white'
                }`}
              >
                <span>{category}</span>
                <span
                  className={`font-mono text-[11px] tabular-nums ${
                    active
                      ? 'text-white/70 dark:text-[#090B10]/70'
                      : 'text-[#6B7280] dark:text-[#848EA3]'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Filterable Editorial Masonry Grid */}
        <section
          aria-label="Portrait photography grid"
          className="mt-8 columns-1 gap-6 space-y-6 sm:columns-2 lg:columns-3"
        >
          {filteredPortraits.map((item, idx) => (
            <motion.article
              key={item.id}
              layout
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.28,
                delay: idx * 0.04,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="break-inside-avoid"
            >
              <button
                type="button"
                onClick={() => setActivePortrait(item)}
                className="glass-surface group block w-full overflow-hidden rounded-[26px] p-3 text-left transition-transform duration-200 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111318] dark:focus-visible:outline-white"
              >
                <div
                  className={`relative w-full overflow-hidden rounded-[18px] bg-[#E5E8EF] dark:bg-[#141926] ${item.aspectClass}`}
                >
                  <Image
                    src={item.imageUrl}
                    alt={`${item.title} — ${item.subject}`}
                    fill
                    sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 30vw"
                    referrerPolicy="no-referrer"
                    className={`object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04] ${getTreatmentImageClass(item.treatment)}`}
                  />

                  {/* Glassmorphic Hover Overlay with Contrast Scrim & EXIF Specs */}
                  <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/80 via-black/30 to-transparent p-4 opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
                    <div className="rounded-2xl border border-white/25 bg-white/15 p-3.5 text-white backdrop-blur-md">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="text-[11px] text-white/80">
                            {item.category} · {item.location}
                          </p>
                          <h2 className="mt-0.5 text-sm font-semibold tracking-tight text-white">
                            {item.title}
                          </h2>
                        </div>
                        <ArrowUpRight className="h-4 w-4 shrink-0 text-white/90" />
                      </div>
                      <p className="mt-2 border-t border-white/20 pt-2 font-mono text-[11px] tabular-nums text-white/90">
                        {item.exif.camera} · {item.exif.aperture} · {item.exif.iso}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Clean Editorial Caption Below Frame */}
                <div className="flex items-end justify-between gap-3 px-1.5 pt-3.5 pb-1">
                  <div className="min-w-0">
                    <p className="text-xs text-[#646B7A] dark:text-[#8E97AA]">
                      <span>{item.index}</span>
                      <span aria-hidden="true" className="mx-1.5">·</span>
                      <span>{item.category}</span>
                      <span aria-hidden="true" className="mx-1.5">·</span>
                      <span>{item.year}</span>
                    </p>
                    <h2 className="mt-0.5 truncate text-sm font-semibold tracking-tight text-[#111318] dark:text-[#F4F5F8]">
                      {item.title}
                    </h2>
                  </div>
                  <span className="font-mono text-[11px] tabular-nums text-[#646B7A] dark:text-[#8E97AA] shrink-0">
                    {item.exif.focalLength}
                  </span>
                </div>
              </button>
            </motion.article>
          ))}
        </section>
      </div>

      <Footer />

      <PortraitLightbox
        portrait={activePortrait}
        portraits={filteredPortraits}
        onClose={() => setActivePortrait(null)}
        onNavigate={setActivePortrait}
      />
    </div>
  );
}
