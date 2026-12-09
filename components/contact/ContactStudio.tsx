'use client';

import { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  CalendarCheck,
  Check,
  Copy,
  MapPin,
  Moon,
  Sun,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { siteConfig, type SessionPackage } from '@/data/siteConfig';
import { AmbientGlassBackdrop } from '@/components/ui/AmbientGlassBackdrop';
import { Footer } from '@/components/ui/Footer';
import { useGlassTheme } from '@/components/ui/ThemeProvider';

interface FormErrors {
  name?: string;
  email?: string;
  dateWindow?: string;
  brief?: string;
}

export function ContactStudio() {
  const { isDark, toggleTheme } = useGlassTheme();

  const [copiedEmail, setCopiedEmail] = useState(false);
  const [selectedPackageId, setSelectedPackageId] =
    useState<SessionPackage['id']>('editorial');
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>([]);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [organization, setOrganization] = useState('');
  const [dateWindow, setDateWindow] = useState('');
  const [brief, setBrief] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const selectedPackage = useMemo(
    () =>
      siteConfig.packages.find((pkg) => pkg.id === selectedPackageId) ??
      siteConfig.packages[0],
    [selectedPackageId]
  );

  const estimatedTotal = useMemo(() => {
    const addOnSum = selectedAddOns.reduce((acc, id) => {
      const found = siteConfig.addOns.find((a) => a.id === id);
      return acc + (found ? found.price : 0);
    }, 0);
    return selectedPackage.basePrice + addOnSum;
  }, [selectedPackage, selectedAddOns]);

  const toggleAddOn = (id: string) => {
    setSelectedAddOns((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: FormErrors = {};

    if (name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please provide a valid email address.';
    }
    if (dateWindow.trim().length < 3) {
      nextErrors.dateWindow = 'Share a preferred month or target date range.';
    }
    if (brief.trim().length < 15) {
      nextErrors.brief =
        'Include a brief overview of your creative direction (at least 15 characters).';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const code = `CM-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    setSubmittedRef(code);
  };

  const handleReset = () => {
    setSubmittedRef(null);
    setName('');
    setEmail('');
    setOrganization('');
    setDateWindow('');
    setBrief('');
    setSelectedAddOns([]);
    setErrors({});
  };

  return (
    <div className="relative min-h-screen pt-28 sm:pt-32">
      <AmbientGlassBackdrop />

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Side: Studio Coordinates, Availability & Direct Email Copy */}
          <aside className="space-y-6 lg:col-span-5">
            <div className="glass-surface rounded-[28px] p-7 sm:p-8">
              <div className="flex items-center justify-between gap-4">
                <div className="inline-flex items-center gap-2 text-xs font-medium text-[#1F2430] dark:text-[#E5EAF2]">
                  <CalendarCheck className="h-4 w-4 text-[#111318] dark:text-white" />
                  <span>{siteConfig.availability}</span>
                </div>
                <button
                  type="button"
                  onClick={toggleTheme}
                  aria-label="Toggle Alabaster or Obsidian Glass theme"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-black/10 text-[#111318] transition-colors hover:bg-black/5 dark:border-white/15 dark:text-[#F4F5F8] dark:hover:bg-white/10 shrink-0"
                >
                  {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
                </button>
              </div>

              <h1 className="mt-5 text-3xl font-semibold tracking-tight text-[#111318] dark:text-[#F4F5F8] sm:text-4xl text-balance leading-[1.08]">
                Commission a portrait{' '}
                <span className="font-serif font-normal italic">sitting.</span>
              </h1>

              <p className="mt-4 text-sm leading-relaxed text-[#4E5564] dark:text-[#A4AEBF]">
                Configure an indicative package estimate on the right or write directly to the studio desk for bespoke editorial treatments and global travel schedules.
              </p>

              {/* Direct Email Copy-to-Clipboard */}
              <div className="mt-7 border-t border-black/[0.07] pt-6 dark:border-white/[0.09]">
                <p className="text-xs text-[#646B7A] dark:text-[#8E97AA]">
                  Direct Studio Desk · {siteConfig.responseTime}
                </p>
                <div className="mt-2.5 flex items-center justify-between gap-3 rounded-2xl border border-black/[0.08] bg-white/70 px-4 py-3 dark:border-white/[0.1] dark:bg-white/[0.05]">
                  <span className="truncate font-mono text-xs font-medium text-[#111318] dark:text-[#F4F5F8] sm:text-sm">
                    {siteConfig.email}
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full bg-[#111318] px-3.5 py-1.5 text-xs font-medium text-white transition-colors hover:bg-[#232732] dark:bg-white dark:text-[#090B10] dark:hover:bg-[#E7EBF2] whitespace-nowrap shrink-0"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Studio Locations */}
              <div className="mt-6 space-y-3 border-t border-black/[0.07] pt-6 text-sm dark:border-white/[0.09]">
                <div className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#5A6170] dark:text-[#9AA3B5]" />
                  <div>
                    <p className="font-medium text-[#111318] dark:text-[#F4F5F8]">
                      Primary Studio
                    </p>
                    <p className="text-xs text-[#5A6170] dark:text-[#9AA3B5]">
                      {siteConfig.studioLocation}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#5A6170] dark:text-[#9AA3B5]" />
                  <div>
                    <p className="font-medium text-[#111318] dark:text-[#F4F5F8]">
                      Seasonal Residency
                    </p>
                    <p className="text-xs text-[#5A6170] dark:text-[#9AA3B5]">
                      {siteConfig.secondaryBase}
                    </p>
                  </div>
                </div>
              </div>

              {/* Social Channels */}
              <div className="mt-6 border-t border-black/[0.07] pt-6 dark:border-white/[0.09]">
                <p className="text-xs text-[#646B7A] dark:text-[#8E97AA]">
                  Archive &amp; Social Channels
                </p>
                <div className="mt-3 flex flex-col gap-2">
                  {siteConfig.socialLinks.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex min-h-[40px] items-center justify-between rounded-xl px-3 py-2 text-sm text-[#242936] transition-colors hover:bg-black/5 dark:text-[#D5DBE6] dark:hover:bg-white/10"
                    >
                      <span>
                        <span className="font-medium">{social.label}</span>
                        <span className="ml-2 text-xs text-[#646B7A] dark:text-[#8E97AA]">
                          {social.handle}
                        </span>
                      </span>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-[#646B7A] dark:text-[#8E97AA]" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          {/* Right Side: Interactive Session Inquiry & Package Estimator */}
          <section className="lg:col-span-7">
            <div className="glass-surface rounded-[28px] p-6 sm:p-8">
              <AnimatePresence mode="wait">
                {submittedRef ? (
                  <motion.div
                    key="inquiry-confirmed"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                    className="py-6"
                  >
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#111318] text-white dark:bg-white dark:text-[#090B10]">
                      <Check className="h-5 w-5" />
                    </div>

                    <p className="mt-5 font-mono text-xs tabular-nums text-[#5A6170] dark:text-[#9AA3B5]">
                      Inquiry Reference · {submittedRef}
                    </p>
                    <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#111318] dark:text-[#F4F5F8] sm:text-3xl">
                      Commission dossier received, {name}.
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-[#4E5564] dark:text-[#A4AEBF] max-w-lg">
                      Claire&apos;s producer will review your brief and follow up at{' '}
                      <span className="font-medium text-[#111318] dark:text-white">
                        {email}
                      </span>{' '}
                      with studio dates and a tailored treatment.
                    </p>

                    <dl className="mt-7 grid grid-cols-1 gap-4 border-y border-black/[0.07] py-6 sm:grid-cols-3 dark:border-white/[0.09]">
                      <div>
                        <dt className="text-xs text-[#646B7A] dark:text-[#8E97AA]">
                          Selected Tier
                        </dt>
                        <dd className="mt-1 text-sm font-semibold text-[#111318] dark:text-[#F4F5F8]">
                          {selectedPackage.name}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-[#646B7A] dark:text-[#8E97AA]">
                          Target Window
                        </dt>
                        <dd className="mt-1 text-sm font-semibold text-[#111318] dark:text-[#F4F5F8]">
                          {dateWindow}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-[#646B7A] dark:text-[#8E97AA]">
                          Estimated Investment
                        </dt>
                        <dd className="mt-1 font-mono text-sm font-semibold tabular-nums text-[#111318] dark:text-[#F4F5F8]">
                          €{estimatedTotal.toLocaleString()}
                        </dd>
                      </div>
                    </dl>

                    <button
                      type="button"
                      onClick={handleReset}
                      className="mt-7 inline-flex min-h-[42px] items-center rounded-full border border-black/15 px-5 py-2 text-xs font-medium text-[#111318] transition-colors hover:bg-black/5 dark:border-white/20 dark:text-white dark:hover:bg-white/10"
                    >
                      Prepare Another Estimate
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="inquiry-form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    noValidate
                    className="space-y-7"
                  >
                    <div>
                      <p className="text-xs font-medium text-[#5A6170] dark:text-[#9AA3B5]">
                        01. Select Commission Tier
                      </p>
                      <div
                        role="radiogroup"
                        aria-label="Session package tier"
                        className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3"
                      >
                        {siteConfig.packages.map((pkg) => {
                          const selected = pkg.id === selectedPackageId;
                          return (
                            <button
                              key={pkg.id}
                              type="button"
                              role="radio"
                              aria-checked={selected}
                              onClick={() => setSelectedPackageId(pkg.id)}
                              className={`flex flex-col justify-between rounded-2xl border p-4 text-left transition-colors duration-150 ${
                                selected
                                  ? 'border-[#111318] bg-[#111318] text-white dark:border-white dark:bg-white dark:text-[#090B10]'
                                  : 'border-black/10 bg-white/55 text-[#111318] hover:bg-white/85 dark:border-white/12 dark:bg-white/[0.04] dark:text-[#F4F5F8] dark:hover:bg-white/[0.09]'
                              }`}
                            >
                              <div>
                                <p className="text-sm font-semibold tracking-tight">
                                  {pkg.name}
                                </p>
                                <p
                                  className={`mt-1 text-xs ${
                                    selected
                                      ? 'text-white/75 dark:text-[#090B10]/75'
                                      : 'text-[#5A6170] dark:text-[#9AA3B5]'
                                  }`}
                                >
                                  {pkg.duration}
                                </p>
                              </div>
                              <p className="mt-4 font-mono text-base font-medium tabular-nums">
                                €{pkg.basePrice.toLocaleString()}
                              </p>
                            </button>
                          );
                        })}
                      </div>

                      {/* Selected Package Scope Details */}
                      <div className="mt-4 rounded-2xl border border-black/[0.07] bg-white/45 p-4 text-xs dark:border-white/[0.08] dark:bg-white/[0.03]">
                        <p className="font-medium text-[#111318] dark:text-[#F4F5F8]">
                          {selectedPackage.subtitle} · {selectedPackage.deliverables}
                        </p>
                        <ul className="mt-2.5 space-y-1.5 text-[#525968] dark:text-[#A4AEBF]">
                          {selectedPackage.highlights.map((h) => (
                            <li key={h}>· {h}</li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Optional Production Add-Ons */}
                    <div>
                      <p className="text-xs font-medium text-[#5A6170] dark:text-[#9AA3B5]">
                        02. Optional Production Add-Ons
                      </p>
                      <div className="mt-3 space-y-2">
                        {siteConfig.addOns.map((addon) => {
                          const checked = selectedAddOns.includes(addon.id);
                          return (
                            <label
                              key={addon.id}
                              className={`flex min-h-[44px] cursor-pointer items-center justify-between gap-3 rounded-2xl border px-4 py-2.5 text-xs transition-colors ${
                                checked
                                  ? 'border-[#111318]/40 bg-white/90 dark:border-white/35 dark:bg-white/12'
                                  : 'border-black/[0.08] bg-white/45 hover:bg-white/75 dark:border-white/[0.08] dark:bg-white/[0.03] dark:hover:bg-white/[0.07]'
                              }`}
                            >
                              <span className="flex items-center gap-3">
                                <input
                                  type="checkbox"
                                  checked={checked}
                                  onChange={() => toggleAddOn(addon.id)}
                                  className="h-4 w-4 rounded accent-[#111318] dark:accent-white"
                                />
                                <span className="font-medium text-[#111318] dark:text-[#F4F5F8]">
                                  {addon.label}
                                </span>
                              </span>
                              <span className="font-mono tabular-nums text-[#5A6170] dark:text-[#9AA3B5] shrink-0">
                                +€{addon.price}
                              </span>
                            </label>
                          );
                        })}
                      </div>
                    </div>

                    {/* Client & Brief Inputs */}
                    <div>
                      <p className="text-xs font-medium text-[#5A6170] dark:text-[#9AA3B5]">
                        03. Project Details
                      </p>
                      <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="inquiry-name"
                            className="block text-xs font-medium text-[#2A303D] dark:text-[#D2D8E4]"
                          >
                            Full Name
                          </label>
                          <input
                            id="inquiry-name"
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Camille Laurent"
                            className="mt-1.5 w-full rounded-xl border border-black/12 bg-white/75 px-3.5 py-2.5 text-sm text-[#111318] placeholder:text-[#8A92A3] focus:border-[#111318] focus:outline-none dark:border-white/15 dark:bg-white/[0.06] dark:text-white dark:placeholder:text-[#6E778B] dark:focus:border-white"
                          />
                          {errors.name && (
                            <p role="alert" className="mt-1 text-xs text-rose-700 dark:text-rose-400">
                              {errors.name}
                            </p>
                          )}
                        </div>

                        <div>
                          <label
                            htmlFor="inquiry-email"
                            className="block text-xs font-medium text-[#2A303D] dark:text-[#D2D8E4]"
                          >
                            Email Address
                          </label>
                          <input
                            id="inquiry-email"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="camille@atelier.fr"
                            className="mt-1.5 w-full rounded-xl border border-black/12 bg-white/75 px-3.5 py-2.5 text-sm text-[#111318] placeholder:text-[#8A92A3] focus:border-[#111318] focus:outline-none dark:border-white/15 dark:bg-white/[0.06] dark:text-white dark:placeholder:text-[#6E778B] dark:focus:border-white"
                          />
                          {errors.email && (
                            <p role="alert" className="mt-1 text-xs text-rose-700 dark:text-rose-400">
                              {errors.email}
                            </p>
                          )}
                        </div>

                        <div>
                          <label
                            htmlFor="inquiry-org"
                            className="block text-xs font-medium text-[#2A303D] dark:text-[#D2D8E4]"
                          >
                            Publication or Brand (Optional)
                          </label>
                          <input
                            id="inquiry-org"
                            type="text"
                            value={organization}
                            onChange={(e) => setOrganization(e.target.value)}
                            placeholder="Maison Solis / Independent"
                            className="mt-1.5 w-full rounded-xl border border-black/12 bg-white/75 px-3.5 py-2.5 text-sm text-[#111318] placeholder:text-[#8A92A3] focus:border-[#111318] focus:outline-none dark:border-white/15 dark:bg-white/[0.06] dark:text-white dark:placeholder:text-[#6E778B] dark:focus:border-white"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="inquiry-window"
                            className="block text-xs font-medium text-[#2A303D] dark:text-[#D2D8E4]"
                          >
                            Preferred Dates or Month
                          </label>
                          <input
                            id="inquiry-window"
                            type="text"
                            value={dateWindow}
                            onChange={(e) => setDateWindow(e.target.value)}
                            placeholder="March 2027 · Paris"
                            className="mt-1.5 w-full rounded-xl border border-black/12 bg-white/75 px-3.5 py-2.5 text-sm text-[#111318] placeholder:text-[#8A92A3] focus:border-[#111318] focus:outline-none dark:border-white/15 dark:bg-white/[0.06] dark:text-white dark:placeholder:text-[#6E778B] dark:focus:border-white"
                          />
                          {errors.dateWindow && (
                            <p role="alert" className="mt-1 text-xs text-rose-700 dark:text-rose-400">
                              {errors.dateWindow}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="mt-4">
                        <label
                          htmlFor="inquiry-brief"
                          className="block text-xs font-medium text-[#2A303D] dark:text-[#D2D8E4]"
                        >
                          Creative Brief &amp; Usage Notes
                        </label>
                        <textarea
                          id="inquiry-brief"
                          rows={4}
                          value={brief}
                          onChange={(e) => setBrief(e.target.value)}
                          placeholder="Describe your mood, lighting preference (daylight, studio prism, or monochrome), number of subjects, and deliverables..."
                          className="mt-1.5 w-full rounded-xl border border-black/12 bg-white/75 px-3.5 py-2.5 text-sm text-[#111318] placeholder:text-[#8A92A3] focus:border-[#111318] focus:outline-none dark:border-white/15 dark:bg-white/[0.06] dark:text-white dark:placeholder:text-[#6E778B] dark:focus:border-white"
                        />
                        {errors.brief && (
                          <p role="alert" className="mt-1 text-xs text-rose-700 dark:text-rose-400">
                            {errors.brief}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Live Estimate Summary + Submit */}
                    <div className="flex flex-col gap-4 border-t border-black/[0.07] pt-6 sm:flex-row sm:items-center sm:justify-between dark:border-white/[0.09]">
                      <div>
                        <p className="text-xs text-[#646B7A] dark:text-[#8E97AA]">
                          Indicative Studio Estimate · {selectedPackage.turnaround}
                        </p>
                        <p className="mt-0.5 font-mono text-2xl font-semibold tabular-nums text-[#111318] dark:text-[#F4F5F8]">
                          €{estimatedTotal.toLocaleString()}
                        </p>
                      </div>

                      <button
                        type="submit"
                        className="inline-flex min-h-[46px] items-center justify-center rounded-full bg-[#111318] px-7 py-3 text-sm font-medium text-white transition-transform duration-150 hover:scale-[1.01] hover:bg-[#232732] dark:bg-white dark:text-[#090B10] dark:hover:bg-[#E7EBF2] whitespace-nowrap shrink-0"
                      >
                        Send Commission Inquiry
                      </button>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </section>
        </div>
      </div>

      <Footer />
    </div>
  );
}
