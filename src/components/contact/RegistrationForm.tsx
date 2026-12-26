'use client';

import {
  Award,
  BookOpenCheck,
  CheckCircle2,
  HeartHandshake,
  MessageSquare,
  Send,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useState, type FormEvent } from 'react';
import {
  CornerFiligree,
  GeometricPatternBg,
  OrnamentHalo,
  StarBadge,
} from '@/components/ui/ornaments';
import { Link } from '@/i18n/navigation';
import { cn } from '@/lib/utils';
import type { SupportedLocale } from '@/services/domain/locale-fallback';

const CATEGORIES = [
  { key: 'QuranCircles', icon: BookOpenCheck },
  { key: 'Ijazah', icon: Award },
  { key: 'LifeEvents', icon: HeartHandshake },
  { key: 'Volunteering', icon: Users },
  { key: 'GeneralInquiry', icon: MessageSquare },
] as const;

export type RequestCategory = (typeof CATEGORIES)[number]['key'];

/**
 * Categorized public registration and contact form with pill selector,
 * guardian notice, and KVKK disclosure link.
 */
export function RegistrationForm({
  locale,
  initialCategory = 'GeneralInquiry',
}: {
  locale: SupportedLocale;
  initialCategory?: RequestCategory;
}) {
  const t = useTranslations('contact.form');
  const [fullName, setFullName] = useState('');
  const [contactInfo, setContactInfo] = useState('');
  const [requestCategory, setRequestCategory] =
    useState<RequestCategory>(initialCategory);
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const response = await fetch('/api/submissions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName,
          contactInfo,
          requestCategory,
          message,
          submittedLocale: locale,
        }),
      });

      if (!response.ok) {
        setError(t('errorInvalid'));
        return;
      }

      setSubmitted(true);
    } catch {
      setError(t('errorNetwork'));
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <div className="border-gold-500/45 bg-navy-950 relative overflow-hidden rounded-3xl border p-8 text-center text-white shadow-lg">
        <GeometricPatternBg
          pattern="octagram"
          opacity={0.05}
          fade="radial"
          className="text-gold-400"
        />
        <div className="relative z-10 space-y-4">
          <OrnamentHalo
            size={82}
            innerScale={0.82}
            className="text-gold-400/65 mx-auto"
          >
            <div className="bg-gold-500 text-navy-950 flex h-12 w-12 items-center justify-center rounded-full shadow-lg">
              <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
            </div>
          </OrnamentHalo>
          <h3 className="text-xl font-black text-white">{t('successTitle')}</h3>
          <p className="mx-auto max-w-md text-sm leading-relaxed text-white/80">
            {t('successBody')}
          </p>
          <button
            type="button"
            onClick={() => {
              setFullName('');
              setContactInfo('');
              setMessage('');
              setSubmitted(false);
            }}
            className="bg-gold-500 text-navy-950 hover:bg-gold-400 mt-2 inline-flex min-h-11 items-center rounded-full px-6 text-sm font-bold transition"
          >
            {t('sendAnother')}
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="border-border-subtle relative space-y-5 overflow-hidden rounded-3xl border bg-white p-6 text-start shadow-[0_14px_36px_-18px_rgba(10,22,40,0.12)] sm:p-8"
    >
      <CornerFiligree
        corners="diagonal"
        variant="geometric"
        size={20}
        className="text-gold-500/25"
      />

      {/* Form Header */}
      <div className="relative z-10 flex items-start gap-3.5">
        <StarBadge
          size={42}
          variant="double-ring"
          className="text-gold-500 mt-0.5"
          contentClassName="text-navy-950"
        >
          <Send className="h-4 w-4" aria-hidden="true" />
        </StarBadge>
        <div>
          <h2 className="text-navy-950 text-xl font-black sm:text-2xl">
            {t('title')}
          </h2>
          <p className="text-navy-950/70 mt-1 text-sm">{t('subtitle')}</p>
        </div>
      </div>

      {/* Categorized Pill Selector */}
      <fieldset className="relative z-10 space-y-2.5">
        <legend className="text-navy-950 text-sm font-bold">
          {t('categoryLabel')}
        </legend>
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map(({ key, icon: Icon }) => {
            const isSelected = requestCategory === key;
            return (
              <button
                key={key}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setRequestCategory(key)}
                className={cn(
                  'inline-flex min-h-11 items-center gap-2 rounded-2xl px-3.5 py-2 text-xs font-bold transition',
                  isSelected
                    ? 'bg-navy-950 text-white shadow-xs'
                    : 'border-border-subtle bg-surface text-navy-950 hover:border-gold-500/50 hover:bg-gold-100/50 border',
                )}
              >
                <Icon
                  className={cn(
                    'h-4 w-4 shrink-0',
                    isSelected ? 'text-gold-400' : 'text-gold-600',
                  )}
                  aria-hidden="true"
                />
                <span>{t(`categories.${key}`)}</span>
              </button>
            );
          })}
        </div>
      </fieldset>

      <div className="relative z-10 grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-full-name"
            className="text-navy-950 block text-sm font-bold"
          >
            {t('fullNameLabel')}
          </label>
          <input
            id="contact-full-name"
            type="text"
            required
            minLength={2}
            maxLength={120}
            value={fullName}
            placeholder={t('fullNamePlaceholder')}
            onChange={(e) => setFullName(e.target.value)}
            className="border-border-subtle bg-surface/60 text-navy-950 placeholder:text-navy-950/40 focus:border-gold-500 mt-1.5 min-h-11 w-full rounded-2xl border px-4 py-2.5 text-sm transition focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="contact-info"
            className="text-navy-950 block text-sm font-bold"
          >
            {t('contactInfoLabel')}
          </label>
          <input
            id="contact-info"
            type="text"
            dir="ltr"
            required
            minLength={5}
            maxLength={160}
            value={contactInfo}
            placeholder={t('contactInfoPlaceholder')}
            onChange={(e) => setContactInfo(e.target.value)}
            className="border-border-subtle bg-surface/60 text-navy-950 placeholder:text-navy-950/40 focus:border-gold-500 mt-1.5 min-h-11 w-full rounded-2xl border px-4 py-2.5 text-start text-sm transition focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      <div className="relative z-10">
        <label
          htmlFor="contact-message"
          className="text-navy-950 block text-sm font-bold"
        >
          {t('messageLabel')}
        </label>
        <textarea
          id="contact-message"
          rows={4}
          required
          minLength={5}
          maxLength={2000}
          value={message}
          placeholder={t('messagePlaceholder')}
          onChange={(e) => setMessage(e.target.value)}
          className="border-border-subtle bg-surface/60 text-navy-950 placeholder:text-navy-950/40 focus:border-gold-500 mt-1.5 w-full rounded-2xl border px-4 py-3 text-sm transition focus:bg-white focus:outline-none"
        />
      </div>

      <p className="border-gold-500/35 bg-gold-100/65 text-navy-950 relative z-10 flex items-start gap-2.5 rounded-2xl border px-4 py-3 text-xs leading-relaxed">
        <ShieldCheck
          className="text-gold-600 mt-0.5 h-4 w-4 shrink-0"
          aria-hidden="true"
        />
        <span>{t('minorsNotice')}</span>
      </p>

      <p className="text-navy-950/75 relative z-10 text-xs leading-relaxed">
        {t('kvkkPrefix')}
        <Link
          href="/privacy"
          className="text-navy-950 decoration-gold-600 hover:text-navy-700 font-bold underline underline-offset-4 transition"
        >
          {t('kvkkLink')}
        </Link>
        .
      </p>

      {error && (
        <p
          role="alert"
          className="relative z-10 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-800"
        >
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="bg-navy-950 hover:bg-navy-800 relative z-10 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full px-6 text-sm font-bold text-white shadow-sm transition disabled:opacity-50"
      >
        <Send className="text-gold-400 h-4 w-4" aria-hidden="true" />
        <span>{submitting ? t('submitting') : t('submit')}</span>
      </button>
    </form>
  );
}
