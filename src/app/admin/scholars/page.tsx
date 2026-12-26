import { redirect } from 'next/navigation';
import { ScholarsManager } from '@/components/admin/ScholarsManager';
import * as scholarsRepo from '@/db/repositories/scholars-repo';
import { getAdminLocale, getAdminTranslator } from '@/lib/admin-locale';
import { isAdminAuthenticated } from '@/services/auth/admin-auth';

export const dynamic = 'force-dynamic';

/**
 * Localized Admin Guest Scholars management page (name and photo only).
 */
export default async function AdminScholarsPage() {
  if (!(await isAdminAuthenticated())) {
    redirect('/admin/login');
  }

  const locale = await getAdminLocale();
  const t = getAdminTranslator(locale);

  let initialScholars: scholarsRepo.GuestScholar[] = [];
  try {
    initialScholars = scholarsRepo.findAll();
  } catch {
    initialScholars = [];
  }

  return (
    <div className="space-y-6">
      <div className="space-y-1 text-start">
        <h1 className="text-navy-950 text-2xl font-bold sm:text-3xl">
          {t('scholars.pageTitle')}
        </h1>
        <p className="text-navy-800/70 text-sm">{t('scholars.pageSubtitle')}</p>
      </div>
      <ScholarsManager initialScholars={initialScholars} />
    </div>
  );
}
