import type { SupportedLocale } from '@/services/domain/locale-fallback';

/** Cookie name storing the active admin console language (`ar` | `tr` | `en`). */
export const ADMIN_LOCALE_COOKIE_NAME = 'hamza_admin_locale';

/** Default admin console locale (Arabic RTL). */
export const DEFAULT_ADMIN_LOCALE: SupportedLocale = 'ar';

/** Supported admin console locales. */
export const ADMIN_LOCALES: readonly SupportedLocale[] = ['ar', 'tr', 'en'];

/** Type guard verifying whether a value is a supported admin locale. */
export function isSupportedAdminLocale(
  value: string | undefined,
): value is SupportedLocale {
  return value === 'ar' || value === 'tr' || value === 'en';
}

/** Returns the HTML text direction for an admin locale. */
export function getAdminLocaleDir(locale: SupportedLocale): 'rtl' | 'ltr' {
  return locale === 'ar' ? 'rtl' : 'ltr';
}
