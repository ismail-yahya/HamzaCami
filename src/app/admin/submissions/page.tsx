import { redirect } from 'next/navigation';
import { SubmissionsManager } from '@/components/admin/SubmissionsManager';
import * as submissionsRepo from '@/db/repositories/submissions-repo';
import { getAdminLocale, getAdminTranslator } from '@/lib/admin-locale';
import { isAdminAuthenticated } from '@/services/auth/admin-auth';

export const dynamic = 'force-dynamic';

/**
 * Localized Admin Registration Submissions tracking page.
 */
export default async function AdminSubmissionsPage() {
  if (!(await isAdminAuthenticated())) {
    redirect('/admin/login');
  }

  const locale = await getAdminLocale();
  const t = getAdminTranslator(locale);

  let initialSubmissions: submissionsRepo.RegistrationSubmission[] = [];
  try {
    initialSubmissions = submissionsRepo.findFiltered({});
  } catch {
    initialSubmissions = [];
  }

  return (
    <div className="space-y-6">
      <div className="space-y-1 text-start">
        <h1 className="text-navy-950 text-2xl font-bold sm:text-3xl">
          {t('submissions.pageTitle')}
        </h1>
        <p className="text-navy-800/70 text-sm">
          {t('submissions.pageSubtitle')}
        </p>
      </div>
      <SubmissionsManager initialSubmissions={initialSubmissions} />
    </div>
  );
}
