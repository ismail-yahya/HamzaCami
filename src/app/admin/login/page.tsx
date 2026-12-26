'use client';

import {
  AlertCircle,
  ArrowLeft,
  Eye,
  EyeOff,
  Lock,
  LogIn,
  ShieldCheck,
  User,
} from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState, type FormEvent } from 'react';
import { AdminLanguageSwitcher } from '@/components/admin/AdminLanguageSwitcher';
import { GeometricPatternBg } from '@/components/ui/ornaments';

/**
 * Single-administrator localized login page wired to `POST /api/admin/auth/login`.
 */
export default function AdminLoginPage() {
  const router = useRouter();
  const locale = useLocale();
  const t = useTranslations('admin.login');
  const tCommon = useTranslations('admin.common');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const publicHomeHref = locale === 'ar' ? '/' : `/${locale}`;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const response = await fetch('/api/admin/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });

      if (!response.ok) {
        setError(t('invalidCredentials'));
        return;
      }

      router.replace('/admin');
      router.refresh();
    } catch {
      setError(t('networkError'));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="relative flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center py-6">
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <GeometricPatternBg
          pattern="octagram"
          opacity={0.04}
          fade="radial"
          className="text-gold-600"
        />
      </div>

      {/* Top utility bar */}
      <div className="mb-6 flex w-full max-w-md items-center justify-between gap-3">
        <Link
          href={publicHomeHref}
          className="text-navy-900 hover:text-gold-600 inline-flex items-center gap-1.5 text-xs font-semibold transition"
        >
          <ArrowLeft className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden="true" />
          <span>{tCommon('backToSite')}</span>
        </Link>
        <AdminLanguageSwitcher variant="dropdown" tone="light" />
      </div>

      {/* Login Card */}
      <div className="border-border-subtle w-full max-w-md overflow-hidden rounded-3xl border bg-white shadow-xl">
        <div className="bg-navy-950 relative overflow-hidden px-6 py-7 text-center text-white">
          <GeometricPatternBg
            pattern="girih-hex"
            opacity={0.06}
            fade="radial"
            className="text-gold-400"
          />
          <div className="relative z-10 flex flex-col items-center">
            <img
              src="/images/logo.webp"
              alt={t('title')}
              className="bg-navy-900 ring-gold-500/50 h-14 w-14 rounded-2xl object-contain p-2 shadow-md ring-1"
            />
            <span className="border-gold-500/35 bg-gold-500/10 text-gold-400 mt-4 inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-semibold">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t('badge')}</span>
            </span>
            <h1 className="mt-3 text-xl font-bold">{t('title')}</h1>
            <p className="mt-1.5 text-xs leading-relaxed text-white/75">
              {t('subtitle')}
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 p-6">
          <div>
            <label
              htmlFor="username"
              className="text-navy-900 block text-xs font-semibold"
            >
              {t('username')}
            </label>
            <div className="relative mt-1.5">
              <User
                className="text-navy-800/45 pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2"
                aria-hidden="true"
              />
              <input
                id="username"
                name="username"
                type="text"
                dir="ltr"
                required
                autoComplete="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="border-border-subtle text-navy-950 focus:border-gold-500 focus:ring-gold-500/20 w-full rounded-xl border bg-surface/50 py-2.5 ps-9 pe-3 text-sm transition focus:bg-white focus:ring-2 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="password"
              className="text-navy-900 block text-xs font-semibold"
            >
              {t('password')}
            </label>
            <div className="relative mt-1.5">
              <Lock
                className="text-navy-800/45 pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2"
                aria-hidden="true"
              />
              <input
                id="password"
                name="password"
                type={showPassword ? 'text' : 'password'}
                dir="ltr"
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="border-border-subtle text-navy-950 focus:border-gold-500 focus:ring-gold-500/20 w-full rounded-xl border bg-surface/50 py-2.5 ps-9 pe-10 text-sm transition focus:bg-white focus:ring-2 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? t('hidePassword') : t('showPassword')}
                className="text-navy-800/55 hover:text-navy-950 absolute end-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 transition"
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Eye className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          {error && (
            <p
              role="alert"
              className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-3 py-2.5 text-xs font-medium text-red-700"
            >
              <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{error}</span>
            </p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="bg-navy-950 hover:bg-navy-800 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold text-white shadow-sm transition disabled:opacity-50"
          >
            <LogIn className="text-gold-400 h-4 w-4" aria-hidden="true" />
            <span>{submitting ? t('signingIn') : t('signIn')}</span>
          </button>
        </form>
      </div>
    </div>
  );
}
