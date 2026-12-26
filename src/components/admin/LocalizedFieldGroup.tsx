'use client';

import { useLocale, useTranslations } from 'next-intl';
import { useState } from 'react';
import { cn } from '@/lib/utils';
import type {
  LocalizedString,
  SupportedLocale,
} from '@/services/domain/locale-fallback';

/**
 * Tabbed AR / TR / EN input group with completion indicators, explicit
 * directionality, and an optional toggle to view all 3 languages at once.
 */
export function LocalizedFieldGroup({
  label,
  value,
  onChange,
  multiline = false,
  maxLength = 500,
  required = false,
}: {
  label: string;
  value: LocalizedString;
  onChange: (next: LocalizedString) => void;
  multiline?: boolean;
  maxLength?: number;
  required?: boolean;
}) {
  const adminLocale = useLocale() as SupportedLocale;
  const t = useTranslations('admin.common');
  const [activeTab, setActiveTab] = useState<SupportedLocale>(adminLocale);
  const [showAll, setShowAll] = useState(false);

  const locales = [
    { key: 'ar', short: 'AR', label: t('arFallback'), dir: 'rtl' },
    { key: 'tr', short: 'TR', label: t('trLabel'), dir: 'ltr' },
    { key: 'en', short: 'EN', label: t('enLabel'), dir: 'ltr' },
  ] as const;

  const visibleLocales = showAll
    ? locales
    : locales.filter((loc) => loc.key === activeTab);

  return (
    <fieldset className="border-border-subtle space-y-3 rounded-2xl border bg-surface/40 p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <legend className="text-navy-950 text-xs font-bold">
          {label}
          {required && <span className="ms-1 text-red-600">*</span>}
        </legend>

        <div className="flex items-center gap-2">
          {!showAll && (
            <div
              role="tablist"
              aria-label={label}
              className="border-border-subtle inline-flex rounded-lg border bg-white p-0.5"
            >
              {locales.map((locale) => {
                const isActive = activeTab === locale.key;
                const hasContent = Boolean(value[locale.key]?.trim());
                return (
                  <button
                    key={locale.key}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(locale.key)}
                    className={cn(
                      'inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-[11px] font-bold transition',
                      isActive
                        ? 'bg-navy-950 text-gold-400 shadow-xs'
                        : 'text-navy-800/70 hover:text-navy-950',
                    )}
                  >
                    <span>{locale.short}</span>
                    <span
                      aria-hidden="true"
                      className={cn(
                        'h-1.5 w-1.5 rounded-full',
                        hasContent ? 'bg-emerald-500' : 'bg-slate-300',
                      )}
                    />
                  </button>
                );
              })}
            </div>
          )}

          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            className="text-gold-600 text-[11px] font-semibold hover:underline"
          >
            {showAll ? t('tabsView') : t('showAllLanguages')}
          </button>
        </div>
      </div>

      <div className={cn('space-y-3', showAll && 'grid gap-3 space-y-0 md:grid-cols-3')}>
        {visibleLocales.map((locale) => {
          const currentValue = value[locale.key] ?? '';
          return (
            <div key={locale.key} className="space-y-1">
              <div className="flex items-center justify-between gap-2">
                <label className="text-navy-800/80 text-[11px] font-semibold">
                  {locale.label}
                </label>
                <span className="text-navy-800/45 text-[10px] tabular-nums">
                  {currentValue.length}/{maxLength}
                </span>
              </div>
              {multiline ? (
                <textarea
                  dir={locale.dir}
                  rows={3}
                  maxLength={maxLength}
                  value={currentValue}
                  onChange={(e) =>
                    onChange({ ...value, [locale.key]: e.target.value })
                  }
                  className="border-border-subtle text-navy-950 focus:border-gold-500 focus:ring-gold-500/20 w-full rounded-xl border bg-white px-3 py-2 text-sm transition focus:ring-2 focus:outline-none"
                />
              ) : (
                <input
                  type="text"
                  dir={locale.dir}
                  maxLength={maxLength}
                  value={currentValue}
                  onChange={(e) =>
                    onChange({ ...value, [locale.key]: e.target.value })
                  }
                  className="border-border-subtle text-navy-950 focus:border-gold-500 focus:ring-gold-500/20 w-full rounded-xl border bg-white px-3 py-2 text-sm transition focus:ring-2 focus:outline-none"
                />
              )}
            </div>
          );
        })}
      </div>

      {required && (
        <p className="text-navy-800/55 text-[11px]">{t('requiredHint')}</p>
      )}
    </fieldset>
  );
}
