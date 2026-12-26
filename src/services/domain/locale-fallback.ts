import { z } from 'zod';

/** Supported application locales in deterministic fallback order. */
export type SupportedLocale = 'ar' | 'tr' | 'en';

/** Localized text object stored as JSON in SQLite. */
export interface LocalizedString {
  ar?: string;
  tr?: string;
  en?: string;
}

const FALLBACK_ORDER: readonly SupportedLocale[] = ['ar', 'tr', 'en'];

/**
 * Resolves a localized string deterministically: `activeLocale -> ar -> tr -> en`.
 */
export function resolveLocaleText(
  field: LocalizedString,
  activeLocale: SupportedLocale,
): string {
  const active = field[activeLocale]?.trim();
  if (active) {
    return active;
  }

  for (const locale of FALLBACK_ORDER) {
    const value = field[locale]?.trim();
    if (value) {
      return value;
    }
  }

  return '';
}

/**
 * Validates that a URL uses only `http://` or `https://`.
 */
export const SafeHttpUrlSchema = z
  .string()
  .trim()
  .url('Must be a valid URL')
  .refine(
    (value) => value.startsWith('http://') || value.startsWith('https://'),
    'URL must start with http:// or https://',
  );

/**
 * Validates a localized string requiring at least one non-empty locale.
 */
export const LocalizedStringSchema = z
  .object({
    ar: z.string().trim().max(500).optional(),
    tr: z.string().trim().max(500).optional(),
    en: z.string().trim().max(500).optional(),
  })
  .refine(
    (value) =>
      Boolean(value.ar?.length) ||
      Boolean(value.tr?.length) ||
      Boolean(value.en?.length),
    'At least one locale value is required',
  );
