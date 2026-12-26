import { createTranslator } from 'next-intl';
import { cookies } from 'next/headers';
import arMessages from '../../messages/ar.json';
import enMessages from '../../messages/en.json';
import trMessages from '../../messages/tr.json';
import {
  ADMIN_LOCALE_COOKIE_NAME,
  DEFAULT_ADMIN_LOCALE,
  isSupportedAdminLocale,
} from '@/lib/admin-locale-constants';
import type { SupportedLocale } from '@/services/domain/locale-fallback';

const MESSAGES_BY_LOCALE = {
  ar: arMessages,
  tr: trMessages,
  en: enMessages,
} as const;

/** Reads the active admin locale from cookies, defaulting to Arabic (`ar`). */
export async function getAdminLocale(): Promise<SupportedLocale> {
  const cookieStore = await cookies();
  const raw = cookieStore.get(ADMIN_LOCALE_COOKIE_NAME)?.value;
  return isSupportedAdminLocale(raw) ? raw : DEFAULT_ADMIN_LOCALE;
}

/** Returns the full message dictionary for the given admin locale. */
export function getAdminMessages(locale: SupportedLocale) {
  return MESSAGES_BY_LOCALE[locale];
}

/** Returns a server-side `next-intl` translator scoped to the `admin` namespace. */
export function getAdminTranslator(locale: SupportedLocale) {
  return createTranslator({
    locale,
    messages: MESSAGES_BY_LOCALE[locale],
    namespace: 'admin',
  });
}
