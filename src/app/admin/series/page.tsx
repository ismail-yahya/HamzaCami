import { redirect } from 'next/navigation';
import { SeriesManager } from '@/components/admin/SeriesManager';
import * as seriesRepo from '@/db/repositories/series-repo';
import { getAdminLocale, getAdminTranslator } from '@/lib/admin-locale';
import { isAdminAuthenticated } from '@/services/auth/admin-auth';

export const dynamic = 'force-dynamic';

/**
 * Localized Admin Lecture Series management page.
 */
export default async function AdminSeriesPage() {
  if (!(await isAdminAuthenticated())) {
    redirect('/admin/login');
  }

  const locale = await getAdminLocale();
  const t = getAdminTranslator(locale);

  let initialSeries: seriesRepo.LectureSeries[] = [];
  try {
    initialSeries = seriesRepo.findAll();
  } catch {
    initialSeries = [];
  }

  return (
    <div className="space-y-6">
      <div className="space-y-1 text-start">
        <h1 className="text-navy-950 text-2xl font-bold sm:text-3xl">
          {t('series.pageTitle')}
        </h1>
        <p className="text-navy-800/70 text-sm">{t('series.pageSubtitle')}</p>
      </div>
      <SeriesManager initialSeries={initialSeries} />
    </div>
  );
}
