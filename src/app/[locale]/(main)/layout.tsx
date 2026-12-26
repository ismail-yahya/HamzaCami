import type { ReactNode } from 'react';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { SiteHeader } from '@/components/layout/SiteHeader';

/**
 * Public route-group layout wrapping main pages with global header and footer.
 */
export default function MainPublicLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <>
      <SiteHeader />
      <main className="flex-1 pt-20 lg:pt-24">{children}</main>
      <SiteFooter />
    </>
  );
}
