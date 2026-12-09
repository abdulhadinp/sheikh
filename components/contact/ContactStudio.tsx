'use client';

import { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Camera,
  Check,
  Copy,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { siteConfig } from '@/data/siteConfig';
import { AmbientGlassBackdrop } from '@/components/ui/AmbientGlassBackdrop';
import { Footer } from '@/components/ui/Footer';

const projectTypes = [
  'Portrait or personal milestone',
  'Street or documentary photography',
  'Photo story or archive',
  'Something else',
];

interface FormErrors {
  name?: string;
  email?: string;
  projectType?: string;
  brief?: string;
}

const fieldClassName =
  'contact-input mt-1.5 w-full rounded-xl px-3.5 py-3 text-sm placeholder:text-[var(--field-placeholder)] focus:border-[#a9c8f4] focus:outline-none';

export function ContactStudio() {
  const [copyStatus, setCopyStatus] = useState('');
  const [projectType, setProjectType] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [organization, setOrganization] = useState('');
  const [dateWindow, setDateWindow] = useState('');
  const [brief, setBrief] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [preparedEmail, setPreparedEmail] = useState<string | null>(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopyStatus('Email copied.');
    } catch {
      setCopyStatus(`Could not copy automatically. Email: ${siteConfig.email}`);
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: FormErrors = {};

    if (name.trim().length < 2) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!projectType) {
      nextErrors.projectType = 'Choose the kind of story you have in mind.';
    }
    if (brief.trim().length < 15) {
      nextErrors.brief = 'Please share a little more about the story (at least 15 characters).';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const message = [
      `Name: ${name.trim()}`,
      `Email: ${email.trim()}`,
      `Project: ${projectType}`,
      organization.trim() ? `Organization: ${organization.trim()}` : '',
      dateWindow.trim() ? `Preferred timing: ${dateWindow.trim()}` : '',
      '',
      brief.trim(),
    ]
      .filter(Boolean)
      .join('\n');

    setPreparedEmail(
      `mailto:${siteConfig.email}?subject=${encodeURIComponent(`Photography inquiry from ${name.trim()}`)}&body=${encodeURIComponent(message)}`
    );
  };

  const handleReset = () => {
    setPreparedEmail(null);
    setProjectType('');
    setName('');
    setEmail('');
    setOrganization('');
    setDateWindow('');
    setBrief('');
    setErrors({});
  };

  return (
    <div className="contact-page relative min-h-screen overflow-hidden pt-28 sm:pt-32">
      <AmbientGlassBackdrop />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <header className="mb-10 max-w-3xl">
          <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#9cbbe8]/70 sm:text-xs">
            Portraiture · Street photography · Photo stories
          </p>
          <h1 className="mt-4 font-serif text-5xl leading-[0.94] tracking-[-0.04em] text-[#f6f4ef] sm:text-7xl">
            Let&apos;s tell a <span className="italic text-[#a9c8f4]">story.</span>
          </h1>
          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-[#c4d1e5]/75 sm:text-base">
            From a personal milestone to a moment in the street, share what you
            would like to remember and we can begin there.
          </p>
        </header>

        <div className="grid items-start gap-6 lg:grid-cols-[0.72fr_1.28fr] lg:gap-8">
          <aside className="dark-panel rounded-[2rem] p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <span className="contact-icon inline-flex h-11 w-11 items-center justify-center rounded-full">
                <Camera className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-medium text-[#eef3fb]">
                  A note is a good place to start.
                </p>
                <p className="mt-1 text-xs text-[#9aaecb]">
                  Tell me about the people, place, or moment.
                </p>
              </div>
            </div>

            <div className="mt-7 border-t border-[var(--surface-border)] pt-6">
              <p className="text-xs text-[#9aaecb]">Prefer to write directly?</p>
              <div className="contact-email-surface mt-2.5 flex items-center justify-between gap-3 rounded-2xl border px-4 py-3">
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="contact-email-link truncate font-mono text-xs font-medium transition-colors sm:text-sm"
                >
                  {siteConfig.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="contact-control inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-full border px-3.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#315d96] dark:focus-visible:outline-[#b7d5ff]"
                >
                  {copyStatus.startsWith('Email copied') ? (
                    <Check className="h-3.5 w-3.5" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                  {copyStatus.startsWith('Email copied') ? 'Copied' : 'Copy'}
                </button>
              </div>
              {copyStatus && (
                <p role="status" className="mt-2 text-xs text-[#9aaecb]">
                  {copyStatus}
                </p>
              )}
            </div>

            <div className="mt-6 border-t border-[var(--surface-border)] pt-6">
              <p className="text-xs font-medium text-[#9aaecb]">
                Follow the photographs
              </p>
              <div className="mt-3 flex flex-col gap-1">
                {siteConfig.socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-social-link flex min-h-11 items-center justify-between rounded-xl px-3 text-sm transition-colors"
                  >
                    <span>
                      <span className="font-medium">{social.label}</span>
                      <span className="ml-2 text-xs text-[#8495b0]">
                        {social.handle}
                      </span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-[#8495b0]" />
                  </a>
                ))}
              </div>
            </div>
          </aside>

          <section className="dark-panel rounded-[2rem] p-6 sm:p-8">
            <AnimatePresence mode="wait">
              {preparedEmail ? (
                <motion.div
                  key="inquiry-prepared"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                  className="flex min-h-[420px] flex-col items-start justify-center py-8"
                >
                  <span className="contact-icon inline-flex h-12 w-12 items-center justify-center rounded-full">
                    <Check className="h-5 w-5" />
                  </span>
                  <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.22em] text-[#9cbbe8]/70">
                    Your note is ready
                  </p>
                  <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#f4f5f8] sm:text-4xl">
                    Thank you, {name}.
                  </h2>
                  <p className="mt-3 max-w-lg text-sm leading-relaxed text-[#c4d1e5]/75">
                    Your email app can open a draft with the details you shared.
                    Review it there, then send it to {siteConfig.email}.
                  </p>
                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <a
                      href={preparedEmail}
                      className="home-primary-button inline-flex min-h-12 items-center gap-3 rounded-full px-5 text-sm font-medium transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#315d96] dark:focus-visible:outline-white"
                    >
                      Open email draft
                      <ArrowRight className="h-4 w-4" />
                    </a>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="contact-control inline-flex min-h-12 items-center rounded-full border px-5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#315d96] dark:focus-visible:outline-[#b7d5ff]"
                    >
                      Edit your note
                    </button>
                  </div>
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
                    <p className="text-xs font-medium text-[#9aaecb]">
                      What would you like to photograph?
                    </p>
                    <div className="mt-3 grid gap-2 sm:grid-cols-2">
                      {projectTypes.map((type) => {
                        const selected = projectType === type;
                        return (
                          <button
                            key={type}
                            type="button"
                            aria-pressed={selected}
                            onClick={() => setProjectType(type)}
                            className="contact-choice min-h-12 rounded-xl px-4 py-3 text-left text-sm transition-colors"
                          >
                            {type}
                          </button>
                        );
                      })}
                    </div>
                    {errors.projectType && (
                      <p role="alert" className="mt-2 text-xs text-rose-700 dark:text-rose-300">
                        {errors.projectType}
                      </p>
                    )}
                  </div>

                  <div>
                    <p className="text-xs font-medium text-[#9aaecb]">
                      A few details
                    </p>
                    <div className="mt-3 grid gap-4 sm:grid-cols-2">
                      <div>
                        <label htmlFor="inquiry-name" className="text-xs font-medium text-[#d2dced]">
                          Your name
                        </label>
                        <input
                          id="inquiry-name"
                          type="text"
                          autoComplete="name"
                          value={name}
                          onChange={(event) => setName(event.target.value)}
                          placeholder="Your name"
                          aria-invalid={Boolean(errors.name)}
                          className={fieldClassName}
                        />
                        {errors.name && <p role="alert" className="mt-1 text-xs text-rose-700 dark:text-rose-300">{errors.name}</p>}
                      </div>

                      <div>
                        <label htmlFor="inquiry-email" className="text-xs font-medium text-[#d2dced]">
                          Email address
                        </label>
                        <input
                          id="inquiry-email"
                          type="email"
                          autoComplete="email"
                          value={email}
                          onChange={(event) => setEmail(event.target.value)}
                          placeholder="you@example.com"
                          aria-invalid={Boolean(errors.email)}
                          className={fieldClassName}
                        />
                        {errors.email && <p role="alert" className="mt-1 text-xs text-rose-700 dark:text-rose-300">{errors.email}</p>}
                      </div>

                      <div>
                        <label htmlFor="inquiry-organization" className="text-xs font-medium text-[#d2dced]">
                          Organization <span className="text-[#8495b0]">(optional)</span>
                        </label>
                        <input
                          id="inquiry-organization"
                          type="text"
                          autoComplete="organization"
                          value={organization}
                          onChange={(event) => setOrganization(event.target.value)}
                          placeholder="Organization or publication"
                          className={fieldClassName}
                        />
                      </div>

                      <div>
                        <label htmlFor="inquiry-date" className="text-xs font-medium text-[#d2dced]">
                          Timing <span className="text-[#8495b0]">(optional)</span>
                        </label>
                        <input
                          id="inquiry-date"
                          type="text"
                          value={dateWindow}
                          onChange={(event) => setDateWindow(event.target.value)}
                          placeholder="A date, season, or flexible"
                          className={fieldClassName}
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="inquiry-brief" className="text-xs font-medium text-[#d2dced]">
                      Tell me about the story
                    </label>
                    <textarea
                      id="inquiry-brief"
                      rows={5}
                      value={brief}
                      onChange={(event) => setBrief(event.target.value)}
                      placeholder="Who or what would you like to remember? Share whatever feels useful."
                      aria-invalid={Boolean(errors.brief)}
                      className={fieldClassName}
                    />
                    {errors.brief && <p role="alert" className="mt-1 text-xs text-rose-700 dark:text-rose-300">{errors.brief}</p>}
                  </div>

                  <div className="flex flex-col gap-4 border-t border-[var(--surface-border)] pt-6 sm:flex-row sm:items-center sm:justify-between">
                    <p className="max-w-sm text-xs leading-relaxed text-[#8495b0]">
                      Your details will be added to an email draft for you to review and send.
                    </p>
                    <button
                      type="submit"
                      className="home-primary-button inline-flex min-h-12 shrink-0 items-center justify-center gap-3 rounded-full px-6 text-sm font-medium transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#315d96] dark:focus-visible:outline-white"
                    >
                      Prepare email
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </section>
        </div>
      </div>

      <Footer />
    </div>
  );
}
