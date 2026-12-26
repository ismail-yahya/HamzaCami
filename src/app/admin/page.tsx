import Link from 'next/link';
import { redirect } from 'next/navigation';
import * as eventsRepo from '@/db/repositories/events-repo';
import * as scholarsRepo from '@/db/repositories/scholars-repo';
import * as seriesRepo from '@/db/repositories/series-repo';
import * as submissionsRepo from '@/db/repositories/submissions-repo';
import { isAdminAuthenticated } from '@/services/auth/admin-auth';

export const dynamic = 'force-dynamic';

/**
 * Admin dashboard overview page with live SQLite counts.
 */
export default async function AdminOverviewPage() {
  if (!(await isAdminAuthenticated())) {
    redirect('/admin/login');
  }

  let upcomingCount = 0;
  let seriesCount = 0;
  let scholarsCount = 0;
  let newSubmissionsCount = 0;

  try {
    upcomingCount = eventsRepo.findUpcomingPublished().length;
    seriesCount = seriesRepo.findPublicVisible().length;
    scholarsCount = scholarsRepo.findAll().length;
    newSubmissionsCount = submissionsRepo.findFiltered({
      status: 'New',
    }).length;
  } catch {
    // Database may not be migrated yet in fresh environments.
  }

  const cards = [
    {
      href: '/admin/events',
      label: 'Upcoming Events',
      count: upcomingCount,
    },
    {
      href: '/admin/series',
      label: 'Visible Series',
      count: seriesCount,
    },
    {
      href: '/admin/scholars',
      label: 'Guest Scholars',
      count: scholarsCount,
    },
    {
      href: '/admin/submissions',
      label: 'New Submissions',
      count: newSubmissionsCount,
    },
    {
      href: '/admin/settings',
      label: 'Site Settings',
      count: 'Edit',
    },
  ] as const;

  return (
    <div className="space-y-6">
      <h1 className="text-navy-950 text-2xl font-bold">Dashboard Overview</h1>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((card) => (
          <Link
            key={card.href}
            href={card.href}
            className="border-border-subtle hover:border-gold-500 rounded-xl border bg-white p-5 transition"
          >
            <p className="text-navy-800/75 text-sm font-medium">{card.label}</p>
            <p className="text-navy-950 mt-2 text-3xl font-bold">
              {card.count}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}
