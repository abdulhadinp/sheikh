'use client';

import { useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowRight, Camera, X } from 'lucide-react';
import type { PortraitItem, VisualTreatment } from '@/data/portraits';

interface PortraitLightboxProps {
  portrait: PortraitItem | null;
  portraits: PortraitItem[];
  onClose: () => void;
  onNavigate: (portrait: PortraitItem) => void;
}

export function getTreatmentImageClass(treatment: VisualTreatment): string {
  if (treatment === 'silver-edition') {
    return 'grayscale contrast-[1.14] brightness-[1.02] scale-[1.06] object-top';
  }
  if (treatment === 'warm-plate') {
    return 'sepia-[0.14] contrast-[1.05] saturate-[0.92] scale-[1.04] object-top';
  }
  return 'object-cover object-center';
}

export function PortraitLightbox({
  portrait,
  portraits,
  onClose,
  onNavigate,
}: PortraitLightboxProps) {
  const currentIndex = portrait
    ? portraits.findIndex((p) => p.id === portrait.id)
    : -1;

  const handlePrev = () => {
    if (portraits.length === 0 || currentIndex < 0) return;
    const prevIdx = (currentIndex - 1 + portraits.length) % portraits.length;
    onNavigate(portraits[prevIdx]);
  };

  const handleNext = () => {
    if (portraits.length === 0 || currentIndex < 0) return;
    const nextIdx = (currentIndex + 1) % portraits.length;
    onNavigate(portraits[nextIdx]);
  };

  useEffect(() => {
    if (!portrait) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        const idx = portraits.findIndex((p) => p.id === portrait.id);
        if (idx >= 0) {
          onNavigate(portraits[(idx - 1 + portraits.length) % portraits.length]);
        }
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        const idx = portraits.findIndex((p) => p.id === portrait.id);
        if (idx >= 0) {
          onNavigate(portraits[(idx + 1) % portraits.length]);
        }
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [portrait, portraits, onClose, onNavigate]);

  return (
    <AnimatePresence>
      {portrait && (
        <motion.div
          key="liquid-glass-lightbox"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#090B10]/55 p-3 sm:p-6 backdrop-blur-xl"
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-portrait-title"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 10 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="glass-surface relative grid max-h-[92dvh] w-full max-w-5xl grid-cols-1 overflow-y-auto rounded-[28px] p-4 sm:p-6 lg:grid-cols-12 lg:gap-8 lg:overflow-hidden"
          >
            {/* Close button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close portrait viewer"
              className="absolute top-4 right-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/10 bg-white/85 text-[#111318] transition-colors hover:bg-white dark:border-white/15 dark:bg-[#141824]/90 dark:text-white dark:hover:bg-[#1F2536]"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Left Column: Framed Full Portrait */}
            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[20px] bg-[#E8EBF1] dark:bg-[#131722] lg:col-span-6 lg:aspect-auto lg:min-h-[560px]">
              <Image
                src={portrait.imageUrl}
                alt={`${portrait.title} — ${portrait.subject}`}
                fill
                priority
                sizes="(max-width: 1024px) 92vw, 48vw"
                referrerPolicy="no-referrer"
                className={`object-cover ${getTreatmentImageClass(portrait.treatment)}`}
              />
            </div>

            {/* Right Column: Editorial Metadata, Shoot Story & Tabular EXIF */}
            <div className="flex flex-col justify-between pt-5 lg:col-span-6 lg:py-2 lg:pr-4">
              <div>
                <p className="text-xs font-medium text-[#5A6170] dark:text-[#9AA3B5]">
                  <span>Plate {portrait.index}</span>
                  <span aria-hidden="true" className="mx-2">·</span>
                  <span>{portrait.category}</span>
                  <span aria-hidden="true" className="mx-2">·</span>
                  <span>{portrait.year}</span>
                </p>

                <h2
                  id="lightbox-portrait-title"
                  className="mt-2.5 text-2xl font-semibold tracking-tight text-[#111318] dark:text-[#F4F5F8] sm:text-3xl text-balance"
                >
                  {portrait.title}
                </h2>

                <p className="mt-1.5 text-sm text-[#545B6A] dark:text-[#A4AEBF]">
                  {portrait.subject} · {portrait.client} · {portrait.location}
                </p>

                <div className="mt-6 border-t border-black/[0.07] pt-5 dark:border-white/[0.09]">
                  <p className="text-xs font-medium text-[#6B7280] dark:text-[#8E97AA]">
                    Shoot Notes
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#2D323E] dark:text-[#D5DBE6] sm:text-[15px]">
                    {portrait.story}
                  </p>
                </div>

                {/* EXIF Camera Metadata */}
                <div className="mt-6 border-t border-black/[0.07] pt-5 dark:border-white/[0.09]">
                  <div className="flex items-center gap-2 text-xs font-medium text-[#6B7280] dark:text-[#8E97AA]">
                    <Camera className="h-3.5 w-3.5" />
                    <span>Optical & EXIF Telemetry</span>
                  </div>

                  <dl className="mt-3.5 grid grid-cols-2 gap-x-6 gap-y-3.5 sm:grid-cols-3">
                    <div>
                      <dt className="text-[11px] text-[#6B7280] dark:text-[#8892A6]">Camera</dt>
                      <dd className="mt-0.5 font-mono text-xs font-medium tabular-nums text-[#111318] dark:text-[#F4F5F8]">
                        {portrait.exif.camera}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[11px] text-[#6B7280] dark:text-[#8892A6]">Lens</dt>
                      <dd className="mt-0.5 font-mono text-xs font-medium tabular-nums text-[#111318] dark:text-[#F4F5F8]">
                        {portrait.exif.lens}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[11px] text-[#6B7280] dark:text-[#8892A6]">Aperture</dt>
                      <dd className="mt-0.5 font-mono text-xs font-medium tabular-nums text-[#111318] dark:text-[#F4F5F8]">
                        {portrait.exif.aperture}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[11px] text-[#6B7280] dark:text-[#8892A6]">ISO</dt>
                      <dd className="mt-0.5 font-mono text-xs font-medium tabular-nums text-[#111318] dark:text-[#F4F5F8]">
                        {portrait.exif.iso}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[11px] text-[#6B7280] dark:text-[#8892A6]">Shutter</dt>
                      <dd className="mt-0.5 font-mono text-xs font-medium tabular-nums text-[#111318] dark:text-[#F4F5F8]">
                        {portrait.exif.shutter}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[11px] text-[#6B7280] dark:text-[#8892A6]">Focal Length</dt>
                      <dd className="mt-0.5 font-mono text-xs font-medium tabular-nums text-[#111318] dark:text-[#F4F5F8]">
                        {portrait.exif.focalLength}
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>

              {/* Lightbox Footer Controls: Previous / Next + Inquiry CTA */}
              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-black/[0.07] pt-5 dark:border-white/[0.09]">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous portrait"
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-black/10 bg-white/75 px-4 py-2 text-xs font-medium text-[#111318] transition-colors hover:bg-white dark:border-white/15 dark:bg-white/10 dark:text-white dark:hover:bg-white/15 whitespace-nowrap shrink-0"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    <span>Previous</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next portrait"
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-black/10 bg-white/75 px-4 py-2 text-xs font-medium text-[#111318] transition-colors hover:bg-white dark:border-white/15 dark:bg-white/10 dark:text-white dark:hover:bg-white/15 whitespace-nowrap shrink-0"
                  >
                    <span>Next</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                  <span className="ml-2 font-mono text-xs tabular-nums text-[#6B7280] dark:text-[#8E97AA]">
                    {String(currentIndex + 1).padStart(2, '0')} / {String(portraits.length).padStart(2, '0')}
                  </span>
                </div>

                <Link
                  href="/contact"
                  onClick={onClose}
                  className="inline-flex min-h-[40px] items-center rounded-full bg-[#111318] px-5 py-2 text-xs font-medium text-white transition-colors hover:bg-[#252A36] dark:bg-white dark:text-[#090B10] dark:hover:bg-[#E5E9F0] whitespace-nowrap shrink-0"
                >
                  Commission Similar Look
                </Link>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
