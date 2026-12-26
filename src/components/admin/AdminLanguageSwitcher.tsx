'use client';

import { Check, ChevronDown, Globe } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { useRouter } from 'next/navigation';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  ADMIN_LOCALE_COOKIE_NAME,
  getAdminLocaleDir,
} from '@/lib/admin-locale-constants';
import { cn } from '@/lib/utils';
import type { SupportedLocale } from '@/services/domain/locale-fallback';

const LOCALE_OPTIONS = [
  { code: 'ar', short: 'عربي', native: 'العربية' },
  { code: 'tr', short: 'TR', native: 'Türkçe' },
  { code: 'en', short: 'EN', native: 'English' },
] as const;

interface AdminLanguageSwitcherProps {
  variant?: 'dropdown' | 'segmented';
  tone?: 'dark' | 'light';
  onSelect?: () => void;
  className?: string;
}

function applyAdminLocale(code: SupportedLocale) {
  document.cookie = `${ADMIN_LOCALE_COOKIE_NAME}=${code}; path=/; max-age=31536000; SameSite=Lax`;
  document.documentElement.lang = code;
  document.documentElement.dir = getAdminLocaleDir(code);
}

/**
 * Cookie-backed AR / TR / EN language switcher for the `/admin` console.
 */
export function AdminLanguageSwitcher({
  variant = 'dropdown',
  tone = 'dark',
  onSelect,
  className,
}: AdminLanguageSwitcherProps) {
  const activeLocale = useLocale() as SupportedLocale;
  const t = useTranslations('admin.nav');
  const router = useRouter();

  const currentOption =
    LOCALE_OPTIONS.find((opt) => opt.code === activeLocale) ??
    LOCALE_OPTIONS[0];

  function handleSelect(code: SupportedLocale) {
    applyAdminLocale(code);
    router.refresh();
    onSelect?.();
  }

  if (variant === 'segmented') {
    return (
      <div
        role="group"
        aria-label={t('languageLabel')}
        className={cn(
          'grid grid-cols-3 gap-1 rounded-xl border p-1',
          tone === 'light'
            ? 'border-border-subtle bg-surface'
            : 'bg-navy-900/70 border-white/15',
          className,
        )}
      >
        {LOCALE_OPTIONS.map((option) => {
          const isActive = activeLocale === option.code;
          return (
            <button
              key={option.code}
              type="button"
              onClick={() => handleSelect(option.code)}
              aria-current={isActive ? 'true' : undefined}
              className={cn(
                'flex min-h-10 items-center justify-center rounded-lg px-2 text-xs font-semibold transition',
                tone === 'light'
                  ? isActive
                    ? 'bg-navy-950 text-gold-400 shadow-xs'
                    : 'text-navy-950/80 hover:text-navy-950 hover:bg-white'
                  : isActive
                    ? 'bg-gold-500 text-navy-950'
                    : 'text-white/85 hover:bg-white/10 hover:text-white',
              )}
            >
              {option.native}
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          aria-label={t('languageLabel')}
          className={cn(
            'focus-visible:outline-gold-500 inline-flex h-9 items-center gap-1.5 rounded-full border px-3 text-xs font-semibold transition focus-visible:outline-2',
            tone === 'light'
              ? 'border-border-subtle text-navy-950 hover:border-gold-500 hover:text-gold-600 bg-white shadow-xs'
              : 'border-white/20 bg-white/10 text-white hover:bg-white/20',
            className,
          )}
        >
          <Globe
            className={cn(
              'h-3.5 w-3.5',
              tone === 'light' ? 'text-gold-600' : 'text-gold-400',
            )}
            aria-hidden="true"
          />
          <span>{currentOption.short}</span>
          <ChevronDown
            className={cn(
              'h-3 w-3',
              tone === 'light' ? 'text-navy-950/60' : 'text-white/75',
            )}
            aria-hidden="true"
          />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        className="border-border-subtle text-navy-950 bg-white shadow-xl"
      >
        {LOCALE_OPTIONS.map((option) => {
          const isActive = activeLocale === option.code;
          return (
            <DropdownMenuItem
              key={option.code}
              onSelect={() => handleSelect(option.code)}
              className={cn(
                'text-navy-950 hover:bg-surface focus:bg-surface focus:text-gold-600',
                isActive &&
                  'bg-navy-950 text-gold-400 hover:bg-navy-950 focus:bg-navy-950 focus:text-gold-400 font-semibold',
              )}
            >
              <span>{option.native}</span>
              {isActive && (
                <Check className="text-gold-400 h-4 w-4" aria-hidden="true" />
              )}
            </DropdownMenuItem>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
