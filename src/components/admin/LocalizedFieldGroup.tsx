'use client';

import type { LocalizedString } from '@/services/domain/locale-fallback';

/**
 * Reusable AR / TR / EN input group with directionality and fallback notice.
 */
export function LocalizedFieldGroup({
  label,
  value,
  onChange,
  multiline = false,
  maxLength = 500,
}: {
  label: string;
  value: LocalizedString;
  onChange: (next: LocalizedString) => void;
  multiline?: boolean;
  maxLength?: number;
}) {
  const locales = [
    { key: 'ar', label: 'AR (Fallback)', dir: 'rtl' },
    { key: 'tr', label: 'TR', dir: 'ltr' },
    { key: 'en', label: 'EN', dir: 'ltr' },
  ] as const;

  return (
    <fieldset className="space-y-2 rounded-lg border border-border-subtle p-3">
      <legend className="px-1 text-xs font-semibold text-navy-900">
        {label}
      </legend>
      {locales.map((locale) => (
        <div key={locale.key}>
          <label className="mb-1 block text-[11px] font-medium text-navy-800/75">
            {locale.label}
          </label>
          {multiline ? (
            <textarea
              dir={locale.dir}
              rows={2}
              maxLength={maxLength}
              value={value[locale.key] ?? ''}
              onChange={(e) =>
                onChange({ ...value, [locale.key]: e.target.value })
              }
              className="w-full rounded-md border border-border-subtle px-3 py-1.5 text-sm"
            />
          ) : (
            <input
              type="text"
              dir={locale.dir}
              maxLength={maxLength}
              value={value[locale.key] ?? ''}
              onChange={(e) =>
                onChange({ ...value, [locale.key]: e.target.value })
              }
              className="w-full rounded-md border border-border-subtle px-3 py-1.5 text-sm"
            />
          )}
        </div>
      ))}
    </fieldset>
  );
}
