import { redirect } from 'next/navigation';
import { SeriesManager } from '@/components/admin/SeriesManager';
import * as seriesRepo from '@/db/repositories/series-repo';
import { isAdminAuthenticated } from '@/services/auth/admin-auth';

export const dynamic = 'force-dynamic';

/**
 * Admin Lecture Series management page.
 */
export default async function AdminSeriesPage() {
  if (!(await isAdminAuthenticated())) {
    redirect('/admin/login');
  }

  let initialSeries: seriesRepo.LectureSeries[] = [];
  try {
    initialSeries = seriesRepo.findAll();
  } catch {
    initialSeries = [];
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-navy-950">Lecture Series</h1>
      <SeriesManager initialSeries={initialSeries} />
    </div>
  );
}
