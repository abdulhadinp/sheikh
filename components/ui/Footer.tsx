'use client';

import Link from 'next/link';
import { ArrowUp, Moon, Sun } from 'lucide-react';
import { siteConfig } from '@/data/siteConfig';
import { useGlassTheme } from '@/components/ui/ThemeProvider';

export function Footer() {
  const { isDark, toggleTheme } = useGlassTheme();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-10 mx-auto max-w-6xl px-4 pt-12 pb-10 sm:px-6">
      <div className="glass-surface rounded-3xl px-6 py-8 sm:px-10 sm:py-10">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-base font-semibold tracking-tight text-[#111318] dark:text-[#F4F5F8]">
              {siteConfig.brandName}
            </p>
            <p className="mt-1.5 text-sm text-[#5A6070] dark:text-[#9AA3B5]">
              {siteConfig.studioLocation} · {siteConfig.secondaryBase}
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-6 text-sm">
            {siteConfig.navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-[#4B5160] hover:text-[#111318] dark:text-[#A3ACBE] dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={toggleTheme}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-black/10 bg-white/60 px-4 py-2 text-xs font-medium text-[#111318] transition-colors hover:bg-white dark:border-white/15 dark:bg-white/10 dark:text-[#F4F5F8] dark:hover:bg-white/15 whitespace-nowrap shrink-0"
            >
              {isDark ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
              <span>{isDark ? 'Alabaster Glass' : 'Obsidian Glass'}</span>
            </button>

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Scroll back to top"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/10 bg-white/60 text-[#111318] transition-transform duration-150 hover:-translate-y-0.5 hover:bg-white dark:border-white/15 dark:bg-white/10 dark:text-[#F4F5F8] dark:hover:bg-white/15 shrink-0"
            >
              <ArrowUp className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-black/[0.06] pt-6 text-xs text-[#646B7A] dark:border-white/[0.08] dark:text-[#8891A5] sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {siteConfig.brandName}. All rights reserved.</p>
          <div className="flex items-center gap-4">
            {siteConfig.socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#111318] dark:hover:text-white transition-colors whitespace-nowrap"
              >
                {social.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
