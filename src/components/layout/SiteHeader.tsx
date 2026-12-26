'use client';

import { ArrowRight, Menu, MessageSquare, X } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useEffect, useState } from 'react';
import { LanguageSwitcher } from '@/components/layout/LanguageSwitcher';
import { GeometricPatternBg } from '@/components/ui/ornaments';
import { Link, usePathname } from '@/i18n/navigation';
import { cn } from '@/lib/utils';

const SCROLL_THRESHOLD = 40;
const FOCUS_RING =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 focus-visible:ring-offset-2 focus-visible:ring-offset-surface';

/**
 * Fixed scroll-morphing floating pill navbar adapted from ismail-yahya's
 * Navbar design to Hamza Mosque's navy/gold/ivory palette and RTL/LTR routing.
 */
export function SiteHeader() {
  const t = useTranslations('nav');
  const m = useTranslations('media');
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const links = [
    { href: '/', label: t('home') },
    { href: '/programs', label: t('programs') },
    { href: '/services', label: t('services') },
    { href: '/about', label: t('about') },
    { href: '/links', label: t('links') },
  ] as const;

  const isRouteActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href);

  useEffect(() => {
    const handleScroll = (): void => {
      setScrolled(window.scrollY > SCROLL_THRESHOLD);
    };

    const rafId = window.requestAnimationFrame(handleScroll);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) {
      return;
    }
    const handleKeyDown = (event: KeyboardEvent): void => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 motion-safe:transition-all motion-safe:duration-500 motion-safe:ease-cinematic">
      {/* ========================================================================= */}
      {/* DESKTOP & TABLET NAVBAR                                                   */}
      {/* ========================================================================= */}
      <div className="pointer-events-auto hidden w-full lg:block">
        <div
          className={cn(
            'mx-auto motion-safe:transition-all motion-safe:duration-500 motion-safe:ease-cinematic',
            scrolled
              ? 'mt-4 w-[92%] max-w-6xl rounded-full border border-gold-500/30 bg-white/90 px-6 py-2.5 shadow-xl backdrop-blur-xl'
              : 'w-full max-w-7xl bg-transparent px-8 py-5',
          )}
        >
          <div className="flex items-center justify-between gap-4">
            {/* Brand Logo & Title */}
            <Link
              href="/"
              className={cn(
                'group flex items-center gap-3 rounded-xl motion-safe:transition-transform motion-safe:duration-300 hover:scale-[1.02]',
                FOCUS_RING,
              )}
            >
              <img
                src="/images/logo.webp"
                alt={m('logoAlt')}
                className={cn(
                  'shrink-0 rounded-xl bg-navy-950 object-contain shadow-sm ring-1 ring-gold-500/50 motion-safe:transition-all motion-safe:duration-500',
                  scrolled ? 'h-9 w-9 p-1' : 'h-11 w-11 p-1.5',
                )}
              />

              <div className="flex flex-col text-start">
                <span className="flex items-center gap-1.5 text-base font-extrabold tracking-tight text-navy-950">
                  {t('brandShort')}
                  <span className="inline-block h-2 w-2 rounded-full bg-gold-500 motion-safe:animate-pulse" />
                </span>
                {!scrolled && (
                  <span className="text-[11px] font-semibold text-navy-950/65 motion-safe:transition-all motion-safe:duration-300">
                    {t('brandLocation')}
                  </span>
                )}
              </div>
            </Link>

            {/* Navigation Links Pill Bar */}
            <nav
              aria-label={t('navigationLabel')}
              className={cn(
                'flex items-center gap-0.5 rounded-full motion-safe:transition-all motion-safe:duration-500',
                scrolled
                  ? 'border border-border-subtle bg-surface p-1'
                  : 'border border-border-subtle bg-white/80 px-2 py-1.5 shadow-sm backdrop-blur-md',
              )}
            >
              {links.map((item) => {
                const isActive = isRouteActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={isActive ? 'page' : undefined}
                    className={cn(
                      'relative rounded-full px-3.5 py-1.5 text-xs font-bold motion-safe:transition-all motion-safe:duration-300',
                      FOCUS_RING,
                      isActive
                        ? 'bg-navy-950 text-gold-400 shadow-sm'
                        : 'text-navy-950 hover:bg-surface hover:text-gold-600',
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            {/* Action CTA Button & Language Switcher */}
            <div className="flex items-center gap-2.5">
              <Link
                href="/contact"
                className={cn(
                  'group inline-flex items-center gap-2 rounded-full bg-gold-500 font-bold text-navy-950 shadow-md motion-safe:transition-all motion-safe:duration-300 hover:-translate-y-0.5 hover:bg-gold-400 hover:shadow-lg',
                  FOCUS_RING,
                  scrolled ? 'px-4 py-2 text-xs' : 'px-5 py-2.5 text-xs',
                )}
              >
                <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t('contact')}</span>
                <ArrowRight
                  className="h-3.5 w-3.5 motion-safe:transition-transform group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
              <LanguageSwitcher variant="dropdown" tone="light" />
            </div>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* MOBILE NAVBAR & FLOATING PILL                                             */}
      {/* ========================================================================= */}
      <div className="pointer-events-auto block w-full px-4 lg:hidden">
        {/* 1. UNSCROLLED MOBILE STATE */}
        {!scrolled && (
          <div className="flex w-full items-center justify-between gap-2 py-4 motion-safe:transition-all motion-safe:duration-500">
            <Link
              href="/"
              className={cn('flex min-w-0 items-center gap-2.5 rounded-xl', FOCUS_RING)}
            >
              <img
                src="/images/logo.webp"
                alt={m('logoAlt')}
                className="h-10 w-10 shrink-0 rounded-xl bg-navy-950 object-contain p-1.5 shadow-sm ring-1 ring-gold-500/50"
              />
              <div className="flex min-w-0 flex-col text-start">
                <span className="flex items-center gap-1 truncate text-sm font-extrabold text-navy-950">
                  <span className="truncate">{t('brandShort')}</span>
                  <span className="inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-gold-500 motion-safe:animate-pulse" />
                </span>
                <span className="truncate text-[10px] font-semibold text-navy-950/65">
                  {t('brandLocation')}
                </span>
              </div>
            </Link>

            <div className="flex shrink-0 items-center gap-1.5">
              <Link
                href="/contact"
                className={cn(
                  'inline-flex h-9 items-center rounded-full bg-gold-500 px-3 text-xs font-bold text-navy-950 shadow-sm hover:bg-gold-400',
                  FOCUS_RING,
                )}
              >
                <span>{t('contact')}</span>
              </Link>

              <LanguageSwitcher variant="dropdown" tone="light" compact />

              <button
                type="button"
                onClick={() => setMobileMenuOpen((isOpen) => !isOpen)}
                className={cn(
                  'flex h-10 w-10 items-center justify-center rounded-full border border-border-subtle bg-white text-navy-950 shadow-sm hover:text-gold-600',
                  FOCUS_RING,
                )}
                aria-label={mobileMenuOpen ? t('close') : t('menu')}
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-navigation"
              >
                {mobileMenuOpen ? (
                  <X className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Menu className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        )}

        {/* 2. SCROLLED MOBILE FLOATING PILL BADGE */}
        {scrolled && (
          <div className="fixed inset-x-4 top-3 z-50 mx-auto max-w-[92%] motion-safe:animate-fade-in lg:hidden">
            <div className="flex items-center justify-between gap-2 rounded-full border border-gold-500/40 bg-navy-950/95 px-3.5 py-2 text-white shadow-2xl backdrop-blur-xl">
              <Link
                href="/"
                className={cn('flex min-w-0 items-center gap-2 rounded-full', FOCUS_RING)}
              >
                <img
                  src="/images/logo.webp"
                  alt={m('logoAlt')}
                  className="h-7 w-7 shrink-0 rounded-full bg-navy-900 object-contain p-1 ring-1 ring-gold-400/50"
                />
                <span className="truncate text-xs font-bold tracking-tight">
                  {t('brandShort')}
                </span>
              </Link>

              <div className="flex shrink-0 items-center gap-1.5">
                <Link
                  href="/contact"
                  className={cn(
                    'rounded-full bg-gold-500 px-3 py-1.5 text-[11px] font-bold text-navy-950 shadow-sm hover:bg-gold-400',
                    FOCUS_RING,
                  )}
                >
                  {t('contact')}
                </Link>

                <LanguageSwitcher variant="dropdown" tone="dark" compact />

                <button
                  type="button"
                  onClick={() => setMobileMenuOpen((isOpen) => !isOpen)}
                  className={cn(
                    'flex h-8 w-8 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25',
                    FOCUS_RING,
                  )}
                  aria-label={mobileMenuOpen ? t('close') : t('menu')}
                  aria-expanded={mobileMenuOpen}
                  aria-controls="mobile-navigation"
                >
                  {mobileMenuOpen ? (
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <Menu className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* ========================================================================= */}
      {/* MOBILE DRAWER MODAL MENU                                                  */}
      {/* ========================================================================= */}
      {mobileMenuOpen && (
        <>
          <div
            aria-hidden="true"
            onClick={() => setMobileMenuOpen(false)}
            className="pointer-events-auto fixed inset-0 z-40 bg-navy-950/35 backdrop-blur-xs lg:hidden"
          />

          <div
            id="mobile-navigation"
            className="pointer-events-auto fixed inset-x-4 top-18 z-50 overflow-hidden rounded-3xl border border-gold-500/25 bg-white/95 p-5 shadow-2xl backdrop-blur-2xl motion-safe:animate-fade-in lg:hidden"
          >
            <GeometricPatternBg
              pattern="octagram"
              opacity={0.04}
              fade="radial"
              className="text-gold-500"
            />

            <div className="relative z-10">
              {/* Drawer Header */}
              <div className="mb-4 flex items-center justify-between border-b border-border-subtle pb-4">
                <div className="flex min-w-0 items-center gap-2.5">
                  <img
                    src="/images/logo.webp"
                    alt={m('logoAlt')}
                    className="h-9 w-9 shrink-0 rounded-xl bg-navy-950 object-contain p-1.5 ring-1 ring-gold-500/50"
                  />
                  <span className="truncate text-sm font-extrabold text-navy-950">
                    {t('brandShort')}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    'flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-surface text-navy-950 hover:text-gold-600',
                    FOCUS_RING,
                  )}
                  aria-label={t('close')}
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              {/* Drawer Links */}
              <nav aria-label={t('navigationLabel')} className="flex flex-col gap-2">
                {links.map((item) => {
                  const isActive = isRouteActive(item.href);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      aria-current={isActive ? 'page' : undefined}
                      className={cn(
                        'flex min-h-11 items-center justify-between rounded-xl px-4 py-3 text-sm font-bold transition-colors',
                        FOCUS_RING,
                        isActive
                          ? 'bg-navy-950 text-gold-400 shadow-sm'
                          : 'text-navy-950 hover:bg-surface hover:text-gold-600',
                      )}
                    >
                      <span>{item.label}</span>
                      <ArrowRight
                        className="h-4 w-4 rtl:rotate-180"
                        aria-hidden="true"
                      />
                    </Link>
                  );
                })}

                <Link
                  href="/contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    'mt-3 flex min-h-12 items-center justify-center gap-2 rounded-xl bg-gold-500 p-3.5 text-sm font-bold text-navy-950 shadow-md hover:bg-gold-400',
                    FOCUS_RING,
                  )}
                >
                  <MessageSquare className="h-4 w-4" aria-hidden="true" />
                  <span>{t('contact')}</span>
                  <ArrowRight
                    className="h-4 w-4 rtl:rotate-180"
                    aria-hidden="true"
                  />
                </Link>
              </nav>

              <div className="mt-4 border-t border-border-subtle pt-4">
                <p className="mb-2 text-xs font-semibold text-navy-950/65">
                  {t('languageLabel')}
                </p>
                <LanguageSwitcher
                  variant="segmented"
                  tone="light"
                  onSelect={() => setMobileMenuOpen(false)}
                />
              </div>
            </div>
          </div>
        </>
      )}
    </header>
  );
}
