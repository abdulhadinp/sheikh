'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { siteConfig } from '@/data/siteConfig';
import { useTheme } from '@/components/ui/ThemeProvider';

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { isDark, toggleTheme } = useTheme();
  const pillSurfaceClass = 'site-nav-surface';

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-4 pt-4 sm:px-6 sm:pt-5 pointer-events-none">
      <div
        className={`pointer-events-auto mx-auto flex h-14 max-w-5xl items-center justify-between gap-8 rounded-full px-5 sm:px-7 transition-colors duration-200 ${pillSurfaceClass}`}
      >
        {/* Zone 1: Single-element brand wordmark */}
        <Link
          href="/"
          className="text-base font-semibold tracking-tight text-[#111318] dark:text-[#F4F5F8] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111318] dark:focus-visible:outline-white"
        >
          Shikha Kiran
        </Link>

        {/* Zone 2: Clean single-line text navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium"
        >
          {siteConfig.navLinks.map((item) => {
            const active =
              item.href === '/'
                ? pathname === '/'
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111318] dark:focus-visible:outline-white ${
                  active
                    ? 'text-[#111318] dark:text-white'
                    : 'text-[#525866] hover:text-[#111318] dark:text-[#9AA3B5] dark:hover:text-white'
                }`}
              >
                {item.label}
                {active && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-[#111318] dark:bg-white"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action (desktop) + mobile menu trigger */}
        <div className="flex items-center gap-2 shrink-0">
          <Link
            href="/contact"
            className="hidden md:inline-flex items-center justify-center rounded-full bg-[#111318] px-4 py-2 text-xs font-medium tracking-tight text-white transition-transform duration-150 hover:scale-[1.02] hover:bg-[#232732] dark:bg-white dark:text-[#090B10] dark:hover:bg-[#E7EBF2] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111318] dark:focus-visible:outline-white"
          >
            Start a conversation
          </Link>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${isDark ? 'light' : 'dark'} theme`}
            title={`Switch to ${isDark ? 'light' : 'dark'} theme`}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/10 text-[#24344c] transition-colors hover:bg-black/5 dark:border-white/15 dark:text-[#e5edf9] dark:hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#315d96] dark:focus-visible:outline-white"
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[#111318] hover:bg-black/5 dark:text-[#F4F5F8] dark:hover:bg-white/10 md:hidden focus-visible:outline-2 focus-visible:outline-[#111318] dark:focus-visible:outline-white"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            aria-label="Mobile navigation"
            className={`pointer-events-auto mx-auto mt-2.5 max-w-5xl rounded-3xl p-4 md:hidden ${pillSurfaceClass}`}
          >
            <div className="flex flex-col gap-1">
              {siteConfig.navLinks.map((item) => {
                const active =
                  item.href === '/'
                    ? pathname === '/'
                    : pathname.startsWith(item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex min-h-[44px] items-center rounded-xl px-4 text-sm font-medium transition-colors ${
                      active
                        ? 'bg-[#111318] text-white dark:bg-white dark:text-[#090B10]'
                        : 'text-[#3F4552] hover:bg-black/5 dark:text-[#C5CDDC] dark:hover:bg-white/10'
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="mt-2 flex min-h-[44px] items-center justify-center rounded-full bg-[#111318] px-5 text-sm font-medium text-white dark:bg-white dark:text-[#090B10]"
              >
                Start a conversation
              </Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
