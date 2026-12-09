'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import dynamic from 'next/dynamic';
import {
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Eye,
  Moon,
  Pause,
  Play,
  Sun,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  getCarouselPortraits,
  PORTRAIT_CATEGORIES,
  portraits as allPortraits,
  type PortraitCategory,
  type PortraitItem,
} from '@/data/portraits';
import { useGlassTheme } from '@/components/ui/ThemeProvider';
import {
  getTreatmentImageClass,
  PortraitLightbox,
} from '@/components/ui/PortraitLightbox';
import { Footer } from '@/components/ui/Footer';

const GlassCarouselCanvas = dynamic(
  () =>
    import('@/components/three/GlassCarouselCanvas').then(
      (mod) => mod.GlassCarouselCanvas
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center bg-[#F4F5F8] dark:bg-[#090B10]">
        <div className="text-center">
          <p className="text-sm font-medium text-[#525866] dark:text-[#9AA3B5]">
            Calibrating optical glass stage
          </p>
        </div>
      </div>
    ),
  }
);

export function HomeShowcase() {
  const { isDark, toggleTheme } = useGlassTheme();
  const [selectedCategory, setSelectedCategory] = useState<PortraitCategory>('All');
  const [isPaused, setIsPaused] = useState(false);
  const [dockVisible, setDockVisible] = useState(true);
  const [activeFrontPortrait, setActiveFrontPortrait] = useState<PortraitItem>(
    allPortraits[0]
  );
  const [lightboxPortrait, setLightboxPortrait] = useState<PortraitItem | null>(null);

  const carouselDeck = useMemo(
    () => getCarouselPortraits(selectedCategory),
    [selectedCategory]
  );

  const displayedFrontPortrait = useMemo(
    () =>
      carouselDeck.find((p) => p.id === activeFrontPortrait.id) ??
      carouselDeck[0],
    [carouselDeck, activeFrontPortrait]
  );

  // Keyboard shortcut 'H' to toggle cinema/zen mode dock
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.key.toLowerCase() === 'h' &&
        !(e.target instanceof HTMLInputElement) &&
        !(e.target instanceof HTMLTextAreaElement)
      ) {
        setDockVisible((v) => !v);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleActivePortraitChange = useCallback((portrait: PortraitItem) => {
    setActiveFrontPortrait(portrait);
  }, []);

  return (
    <div className="relative bg-[#F4F5F8] text-[#111318] dark:bg-[#090B10] dark:text-[#F4F5F8]">
      {/* Full-Viewport 360° Interactive 3D Liquid Glass Stage */}
      <section
        aria-label="360-degree 3D Glass Portrait Showcase"
        className="relative h-[100dvh] w-full overflow-hidden"
      >
        <GlassCarouselCanvas
          portraits={carouselDeck}
          isDark={isDark}
          isPaused={isPaused || lightboxPortrait !== null}
          onSelectPortrait={setLightboxPortrait}
          onActivePortraitChange={handleActivePortraitChange}
        />

        {/* Minimalist Editorial Overlay Header (Upper-Left, Unobstructive) */}
        <div className="pointer-events-none absolute inset-x-0 top-20 z-20 mx-auto max-w-6xl px-5 sm:top-24 sm:px-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-lg">
              <p className="text-xs font-medium text-[#5A6170] dark:text-[#9AA3B5]">
                Paris & New York · Optical Portrait Monograph
              </p>
              <h1 className="mt-1.5 text-3xl font-semibold tracking-tight text-[#111318] dark:text-[#F4F5F8] sm:text-5xl text-balance leading-[1.06]">
                Portraits suspended in{' '}
                <span className="font-serif font-normal italic">liquid glass.</span>
              </h1>
            </div>

            <div className="pointer-events-auto flex items-center gap-3 self-start sm:self-end">
              <Link
                href="/portraits"
                className="webgl-hud-surface inline-flex min-h-[42px] items-center gap-2 rounded-full px-5 py-2.5 text-xs font-medium text-[#111318] transition-transform duration-150 hover:-translate-y-0.5 dark:text-[#F4F5F8] whitespace-nowrap shrink-0"
              >
                <span>View Full Archive</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Unified Collapsible Bottom Control Dock (Zero Center Occlusion) */}
        <div className="pointer-events-none fixed inset-x-0 bottom-4 z-30 flex flex-col items-center px-3 sm:bottom-5">
          {/* Collapse / Expand Cinema Mode Toggle */}
          <button
            type="button"
            onClick={() => setDockVisible((v) => !v)}
            aria-expanded={dockVisible}
            className="webgl-hud-surface pointer-events-auto mb-2 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[11px] font-medium text-[#4D5463] transition-colors hover:text-[#111318] dark:text-[#A3ACBE] dark:hover:text-white whitespace-nowrap shrink-0"
          >
            {dockVisible ? (
              <>
                <ChevronDown className="h-3.5 w-3.5" />
                <span>Hide Controls</span>
              </>
            ) : (
              <>
                <ChevronUp className="h-3.5 w-3.5" />
                <span>Show Controls</span>
              </>
            )}
          </button>

          <AnimatePresence initial={false}>
            {dockVisible && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 24 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="webgl-hud-surface pointer-events-auto flex w-full max-w-[920px] flex-col gap-2.5 rounded-3xl p-2.5 sm:flex-row sm:items-center sm:justify-between sm:rounded-full sm:px-3.5 sm:py-2"
              >
                {/* Category Filter Buttons (Dynamically swap 3D card textures) */}
                <div
                  role="tablist"
                  aria-label="Filter 3D portraits by category"
                  className="flex items-center gap-1 overflow-x-auto pb-0.5 sm:pb-0"
                >
                  {PORTRAIT_CATEGORIES.map((category) => {
                    const active = selectedCategory === category;
                    return (
                      <button
                        key={category}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setSelectedCategory(category)}
                        className={`min-h-[36px] rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 ${
                          active
                            ? 'bg-[#111318] text-white dark:bg-white dark:text-[#090B10]'
                            : 'text-[#4F5665] hover:bg-black/5 hover:text-[#111318] dark:text-[#A3ACBE] dark:hover:bg-white/10 dark:hover:text-white'
                        }`}
                      >
                        {category}
                      </button>
                    );
                  })}
                </div>

                {/* Front Plate Readout + Rotation & Glass Mode Controls */}
                <div className="flex items-center justify-between gap-2 border-t border-black/[0.06] pt-2 sm:justify-end sm:border-t-0 sm:border-l sm:pt-0 sm:pl-3 dark:border-white/[0.09]">
                  <button
                    type="button"
                    onClick={() => setLightboxPortrait(displayedFrontPortrait)}
                    className="inline-flex min-h-[36px] max-w-[200px] items-center gap-2 rounded-full px-3 py-1.5 text-left text-xs font-medium text-[#111318] transition-colors hover:bg-black/5 dark:text-[#F4F5F8] dark:hover:bg-white/10"
                    title={`Inspect ${displayedFrontPortrait.title}`}
                  >
                    <Eye className="h-3.5 w-3.5 shrink-0 text-[#5A6170] dark:text-[#9AA3B5]" />
                    <span className="truncate">{displayedFrontPortrait.title}</span>
                  </button>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => setIsPaused((p) => !p)}
                      aria-label={isPaused ? 'Resume 360 rotation' : 'Pause 360 rotation'}
                      title={isPaused ? 'Resume rotation' : 'Pause rotation'}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-black/10 text-[#111318] transition-colors hover:bg-black/5 dark:border-white/15 dark:text-[#F4F5F8] dark:hover:bg-white/10"
                    >
                      {isPaused ? (
                        <Play className="h-3.5 w-3.5" />
                      ) : (
                        <Pause className="h-3.5 w-3.5" />
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={toggleTheme}
                      aria-label={
                        isDark
                          ? 'Switch to Alabaster Light Glass'
                          : 'Switch to Obsidian Dark Glass'
                      }
                      title={isDark ? 'Alabaster Light Glass' : 'Obsidian Dark Glass'}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-black/10 text-[#111318] transition-colors hover:bg-black/5 dark:border-white/15 dark:text-[#F4F5F8] dark:hover:bg-white/10"
                    >
                      {isDark ? (
                        <Sun className="h-3.5 w-3.5" />
                      ) : (
                        <Moon className="h-3.5 w-3.5" />
                      )}
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* Curated Editorial Plates Section below the 3D Stage */}
      <section className="relative z-10 mx-auto max-w-6xl px-4 pt-20 pb-8 sm:px-6">
        <div className="flex flex-col gap-4 border-b border-black/[0.07] pb-8 dark:border-white/[0.09] sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-medium text-[#5A6170] dark:text-[#9AA3B5]">
              Selected Index · Drag 3D ring above or inspect individual plates
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl text-balance">
              Recent Commissions & Monochrome Studies
            </h2>
          </div>

          <Link
            href="/portraits"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#111318] hover:opacity-75 dark:text-[#F4F5F8] whitespace-nowrap shrink-0"
          >
            <span>Explore all {allPortraits.length} plates</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {allPortraits.slice(0, 4).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxPortrait(item)}
              className="glass-surface group flex flex-col overflow-hidden rounded-3xl p-3 text-left transition-transform duration-200 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111318] dark:focus-visible:outline-white"
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[18px] bg-[#E5E8EF] dark:bg-[#141926]">
                <Image
                  src={item.imageUrl}
                  alt={item.title}
                  fill
                  sizes="(max-width: 640px) 92vw, (max-width: 1024px) 45vw, 22vw"
                  referrerPolicy="no-referrer"
                  className={`object-cover transition-transform duration-500 group-hover:scale-[1.03] ${getTreatmentImageClass(item.treatment)}`}
                />
              </div>
              <div className="px-1.5 pt-4 pb-1.5">
                <p className="text-xs text-[#646B7A] dark:text-[#8E97AA]">
                  <span>{item.index}</span>
                  <span aria-hidden="true" className="mx-1.5">·</span>
                  <span>{item.category}</span>
                </p>
                <h3 className="mt-1 text-sm font-semibold tracking-tight text-[#111318] dark:text-[#F4F5F8]">
                  {item.title}
                </h3>
                <p className="mt-1 font-mono text-[11px] tabular-nums text-[#646B7A] dark:text-[#8E97AA]">
                  {item.exif.focalLength} · {item.exif.aperture} · {item.exif.iso}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      <Footer />

      {/* Liquid Glass Lightbox Modal */}
      <PortraitLightbox
        portrait={lightboxPortrait}
        portraits={allPortraits}
        onClose={() => setLightboxPortrait(null)}
        onNavigate={setLightboxPortrait}
      />
    </div>
  );
}
