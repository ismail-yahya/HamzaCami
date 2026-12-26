'use client';

import { Check, ChevronDown, Globe } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { usePathname, useRouter } from '@/i18n/navigation';
import { cn } from '@/lib/utils';

const LOCALE_OPTIONS = [
  { code: 'ar', short: 'عربي', native: 'العربية' },
  { code: 'tr', short: 'TR', native: 'Türkçe' },
  { code: 'en', short: 'EN', native: 'English' },
] as const;

interface LanguageSwitcherProps {
  variant?: 'dropdown' | 'segmented';
  tone?: 'light' | 'dark';
  compact?: boolean;
  onSelect?: () => void;
  className?: string;
}

/**
 * Accessible AR | TR | EN language switcher using native exonyms (no flags)
 * and preserving the current route path across switches.
 */
export function LanguageSwitcher({
  variant = 'dropdown',
  tone = 'light',
  compact = false,
  onSelect,
  className,
}: LanguageSwitcherProps) {
  const activeLocale = useLocale();
  const t = useTranslations('nav');
  const pathname = usePathname();
  const router = useRouter();

  const currentOption =
    LOCALE_OPTIONS.find((opt) => opt.code === activeLocale) ??
    LOCALE_OPTIONS[0];

  const handleSelect = (code: (typeof LOCALE_OPTIONS)[number]['code']) => {
    router.replace(pathname, { locale: code });
    onSelect?.();
  };

  if (variant === 'segmented') {
    return (
      <div
        role="group"
        aria-label={t('languageLabel')}
        className={cn(
          'grid grid-cols-3 gap-1 rounded-xl border p-1',
          tone === 'light'
            ? 'border-border-subtle bg-surface'
            : 'border-white/15 bg-navy-900/70',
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
                'flex min-h-11 items-center justify-center rounded-lg px-2 text-sm font-medium transition',
                tone === 'light'
                  ? isActive
                    ? 'bg-navy-950 font-semibold text-gold-400 shadow-xs'
                    : 'text-navy-950/80 hover:bg-white hover:text-navy-950'
                  : isActive
                    ? 'bg-gold-500 font-semibold text-navy-950'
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
            'inline-flex items-center gap-1.5 rounded-full border text-xs font-semibold transition focus-visible:outline-2 focus-visible:outline-gold-500',
            tone === 'light'
              ? compact
                ? 'h-9 border-border-subtle bg-white/90 px-2.5 text-navy-950 shadow-xs hover:border-gold-500 hover:text-gold-600'
                : 'h-10 border-border-subtle bg-white/90 px-3 text-navy-950 shadow-xs hover:border-gold-500 hover:text-gold-600'
              : compact
                ? 'h-8 border-white/20 bg-white/15 px-2 text-white hover:bg-white/25'
                : 'h-10 border-white/20 bg-white/15 px-3 text-white hover:bg-white/25',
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
        className="border-border-subtle bg-white text-navy-950 shadow-xl"
      >
        {LOCALE_OPTIONS.map((option) => {
          const isActive = activeLocale === option.code;
          return (
            <DropdownMenuItem
              key={option.code}
              onSelect={() => handleSelect(option.code)}
              className={cn(
                'text-navy-950 hover:bg-surface focus:bg-surface focus:text-gold-600',
                isActive && 'bg-navy-950 font-semibold text-gold-400 hover:bg-navy-950 focus:bg-navy-950 focus:text-gold-400',
              )}
            >
              <span>{option.native}</span>
              {isActive && (
                <Check className="h-4 w-4 text-gold-400" aria-hidden="true" />
              )}
            </DropdownMenuItem>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
