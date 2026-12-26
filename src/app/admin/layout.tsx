import type { ReactNode } from 'react';
import { AdminNav } from '@/components/admin/AdminNav';
import '@/app/globals.css';

export const metadata = {
  title: 'Hamza Mosque Admin',
};

/**
 * Root shell layout for the `/admin` console outside `[locale]` routing.
 */
export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" dir="ltr">
      <body className="min-h-screen bg-surface text-navy-950">
        <AdminNav />
        <main className="mx-auto max-w-6xl px-4 py-6">{children}</main>
      </body>
    </html>
  );
}
