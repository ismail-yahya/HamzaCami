'use client';

import {
  BookOpen,
  Calendar,
  ExternalLink,
  Inbox,
  LayoutDashboard,
  LogOut,
  Menu,
  Settings,
  Users,
  X,
} from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useState } from 'react';
import { AdminLanguageSwitcher } from '@/components/admin/AdminLanguageSwitcher';
import { cn } from '@/lib/utils';

const NAV_ITEMS = [
  { href: '/admin', key: 'overview', icon: LayoutDashboard },
  { href: '/admin/events', key: 'events', icon: Calendar },
  { href: '/admin/series', key: 'series', icon: BookOpen },
  { href: '/admin/scholars', key: 'scholars', icon: Users },
  { href: '/admin/submissions', key: 'submissions', icon: Inbox },
  { href: '/admin/settings', key: 'settings', icon: Settings },
] as const;

/**
 * Sticky, mobile-friendly multilingual admin navigation bar with logout,
 * language switcher, and unread submissions badge.
 */
export function AdminNav({
  newSubmissionsCount = 0,
}: {
  newSubmissionsCount?: number;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const locale = useLocale();
  const t = useTranslations('admin.nav');
  const [loggingOut, setLoggingOut] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  if (pathname === '/admin/login') {
    return null;
  }

  const publicHomeHref = locale === 'ar' ? '/' : `/${locale}`;

  async function handleLogout() {
    setLoggingOut(true);
    try {
      await fetch('/api/admin/auth/logout', { method: 'POST' });
    } finally {
      router.replace('/admin/login');
      router.refresh();
    }
  }

  return (
    <header className="border-gold-500/20 bg-navy-950/95 sticky top-0 z-40 border-b text-white shadow-sm backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        {/* Brand */}
        <Link
          href="/admin"
          className="flex shrink-0 items-center gap-2.5 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-500"
        >
          <img
            src="/images/logo.webp"
            alt={t('brand')}
            className="bg-navy-900 ring-gold-500/50 h-9 w-9 shrink-0 rounded-xl object-contain p-1 ring-1"
          />
          <div className="flex flex-col text-start">
            <span className="text-gold-400 text-sm leading-tight font-bold">
              {t('brand')}
            </span>
            <span className="text-[11px] leading-tight text-white/60">
              {t('subtitle')}
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label={t('navigationLabel')}
          className="hidden items-center gap-1 lg:flex"
        >
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive =
              item.href === '/admin'
                ? pathname === '/admin'
                : pathname.startsWith(item.href);
            const showBadge =
              item.key === 'submissions' && newSubmissionsCount > 0;

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? 'page' : undefined}
                className={cn(
                  'inline-flex items-center gap-1.5 rounded-lg px-2.5 py-2 text-xs font-semibold transition',
                  isActive
                    ? 'bg-gold-500 text-navy-950 shadow-xs'
                    : 'text-white/80 hover:bg-white/10 hover:text-white',
                )}
              >
                <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{t(item.key)}</span>
                {showBadge && (
                  <span
                    className={cn(
                      'inline-flex min-w-5 items-center justify-center rounded-full px-1.5 py-0.5 text-[10px] font-bold tabular-nums',
                      isActive
                        ? 'bg-navy-950 text-gold-400'
                        : 'bg-gold-500 text-navy-950',
                    )}
                  >
                    {newSubmissionsCount}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-2 lg:flex">
          <AdminLanguageSwitcher variant="dropdown" tone="dark" />
          <Link
            href={publicHomeHref}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-white/20 px-3 text-xs font-medium text-white/90 transition hover:bg-white/10"
          >
            <span>{t('viewSite')}</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
          <button
            type="button"
            disabled={loggingOut}
            onClick={handleLogout}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-white/10 px-3 text-xs font-medium text-white transition hover:bg-white/20 disabled:opacity-50"
          >
            <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{loggingOut ? t('loggingOut') : t('logout')}</span>
          </button>
        </div>

        {/* Mobile Actions */}
        <div className="flex items-center gap-2 lg:hidden">
          <AdminLanguageSwitcher variant="dropdown" tone="dark" />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? t('close') : t('menu')}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/20 bg-white/10 text-white hover:bg-white/20"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Collapsible Drawer */}
      {mobileOpen && (
        <div className="border-t border-white/10 bg-navy-950 px-4 pt-3 pb-4 lg:hidden">
          <nav
            aria-label={t('navigationLabel')}
            className="grid gap-1.5 sm:grid-cols-2"
          >
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive =
                item.href === '/admin'
                  ? pathname === '/admin'
                  : pathname.startsWith(item.href);
              const showBadge =
                item.key === 'submissions' && newSubmissionsCount > 0;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  aria-current={isActive ? 'page' : undefined}
                  className={cn(
                    'flex min-h-11 items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-semibold transition',
                    isActive
                      ? 'bg-gold-500 text-navy-950'
                      : 'text-white/85 hover:bg-white/10 hover:text-white',
                  )}
                >
                  <span className="flex items-center gap-2.5">
                    <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{t(item.key)}</span>
                  </span>
                  {showBadge && (
                    <span
                      className={cn(
                        'inline-flex min-w-5 items-center justify-center rounded-full px-1.5 py-0.5 text-[11px] font-bold tabular-nums',
                        isActive
                          ? 'bg-navy-950 text-gold-400'
                          : 'bg-gold-500 text-navy-950',
                      )}
                    >
                      {newSubmissionsCount}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="mt-4 space-y-3 border-t border-white/10 pt-3">
            <AdminLanguageSwitcher
              variant="segmented"
              tone="dark"
              onSelect={() => setMobileOpen(false)}
            />
            <div className="grid grid-cols-2 gap-2">
              <Link
                href={publicHomeHref}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-10 items-center justify-center gap-1.5 rounded-lg border border-white/20 px-3 text-xs font-medium text-white hover:bg-white/10"
              >
                <span>{t('viewSite')}</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <button
                type="button"
                disabled={loggingOut}
                onClick={handleLogout}
                className="flex min-h-10 items-center justify-center gap-1.5 rounded-lg bg-white/10 px-3 text-xs font-medium text-white hover:bg-white/20 disabled:opacity-50"
              >
                <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{loggingOut ? t('loggingOut') : t('logout')}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
