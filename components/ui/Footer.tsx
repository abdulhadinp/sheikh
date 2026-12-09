'use client';

import Link from 'next/link';
import { ArrowUp, Moon, Sun } from 'lucide-react';
import { siteConfig } from '@/data/siteConfig';
import { useTheme } from '@/components/ui/ThemeProvider';

export function Footer() {
  const { isDark, toggleTheme } = useTheme();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-10 mx-auto max-w-6xl px-4 pt-12 pb-10 sm:px-6">
      <div className="dark-panel rounded-3xl px-6 py-8 sm:px-10 sm:py-10">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-base font-semibold tracking-tight text-[#111318] dark:text-[#F4F5F8]">
              {siteConfig.brandName}
            </p>
            <p className="mt-1.5 max-w-md text-sm text-[#526078] dark:text-[#A3ACBE]">
              Portraits, street photographs, and stories from everyday life.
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
              aria-label={`Switch to ${isDark ? 'light' : 'dark'} theme`}
              title={`Switch to ${isDark ? 'light' : 'dark'} theme`}
              className="inline-flex h-10 items-center gap-2 rounded-full border border-black/10 px-4 text-xs font-medium text-[#24344c] transition-colors hover:bg-black/5 dark:border-white/15 dark:text-[#e5edf9] dark:hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#315d96] dark:focus-visible:outline-white"
            >
              {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              <span>{isDark ? 'Light theme' : 'Dark theme'}</span>
            </button>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Scroll back to top"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-black/10 text-[#24344c] transition-transform duration-150 hover:-translate-y-0.5 hover:bg-black/5 dark:border-white/15 dark:text-[#F4F5F8] dark:hover:bg-white/10"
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
