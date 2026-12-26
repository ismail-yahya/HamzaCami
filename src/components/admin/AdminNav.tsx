'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useState } from 'react';

const NAV_ITEMS = [
  { href: '/admin', label: 'Overview' },
  { href: '/admin/events', label: 'Events' },
  { href: '/admin/series', label: 'Series' },
  { href: '/admin/scholars', label: 'Scholars' },
  { href: '/admin/settings', label: 'Settings' },
  { href: '/admin/submissions', label: 'Submissions' },
] as const;

/**
 * Mobile-friendly admin navigation bar with logout action.
 */
export function AdminNav() {
  const pathname = usePathname();
  const router = useRouter();
  const [loggingOut, setLoggingOut] = useState(false);

  if (pathname === '/admin/login') {
    return null;
  }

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
    <header className="bg-navy-950 border-b border-white/10 text-white">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-gold-400 me-3 text-sm font-semibold">
            Hamza Admin
          </span>
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded px-2.5 py-1.5 text-xs font-medium transition sm:text-sm ${
                  isActive
                    ? 'bg-gold-500 text-navy-950'
                    : 'text-white/80 hover:bg-white/10 hover:text-white'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <Link
            href="/"
            className="rounded border border-white/20 px-2.5 py-1.5 text-xs text-white/90 hover:bg-white/10"
          >
            View Site
          </Link>
          <button
            type="button"
            disabled={loggingOut}
            onClick={handleLogout}
            className="rounded bg-white/10 px-2.5 py-1.5 text-xs font-medium text-white hover:bg-white/20 disabled:opacity-50"
          >
            {loggingOut ? 'Signing out...' : 'Logout'}
          </button>
        </div>
      </div>
    </header>
  );
}
