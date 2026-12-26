import { redirect } from 'next/navigation';
import { ScholarsManager } from '@/components/admin/ScholarsManager';
import * as scholarsRepo from '@/db/repositories/scholars-repo';
import { isAdminAuthenticated } from '@/services/auth/admin-auth';

export const dynamic = 'force-dynamic';

/**
 * Admin Guest Scholars management page (name and photo only).
 */
export default async function AdminScholarsPage() {
  if (!(await isAdminAuthenticated())) {
    redirect('/admin/login');
  }

  let initialScholars: scholarsRepo.GuestScholar[] = [];
  try {
    initialScholars = scholarsRepo.findAll();
  } catch {
    initialScholars = [];
  }

  return (
    <div className="space-y-6">
      <h1 className="text-navy-950 text-2xl font-bold">Guest Scholars</h1>
      <ScholarsManager initialScholars={initialScholars} />
    </div>
  );
}
