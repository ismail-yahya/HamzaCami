import { redirect } from 'next/navigation';
import { SubmissionsManager } from '@/components/admin/SubmissionsManager';
import * as submissionsRepo from '@/db/repositories/submissions-repo';
import { isAdminAuthenticated } from '@/services/auth/admin-auth';

export const dynamic = 'force-dynamic';

/**
 * Admin Registration Submissions tracking page.
 */
export default async function AdminSubmissionsPage() {
  if (!(await isAdminAuthenticated())) {
    redirect('/admin/login');
  }

  let initialSubmissions: submissionsRepo.RegistrationSubmission[] = [];
  try {
    initialSubmissions = submissionsRepo.findFiltered({});
  } catch {
    initialSubmissions = [];
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-navy-950">
        Registration Submissions
      </h1>
      <SubmissionsManager initialSubmissions={initialSubmissions} />
    </div>
  );
}
