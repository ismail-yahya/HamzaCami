import { redirect } from 'next/navigation';
import { SettingsForm } from '@/components/admin/SettingsForm';
import { getSettings, type SiteSettings } from '@/db/repositories/settings-repo';
import { isAdminAuthenticated } from '@/services/auth/admin-auth';

export const dynamic = 'force-dynamic';

/**
 * Admin Site Settings management page.
 */
export default async function AdminSettingsPage() {
  if (!(await isAdminAuthenticated())) {
    redirect('/admin/login');
  }

  let settings: SiteSettings = {
    id: 1,
    fajrIqamaOffset: 30,
    dhuhrIqamaOffset: 10,
    asrIqamaOffset: 10,
    maghribIqamaOffset: 10,
    ishaIqamaOffset: 10,
    phoneNumber: '',
    whatsappUrl: '',
    email: '',
    socialLinks: {},
    impactStats: {},
    updatedAt: Date.now(),
  };

  try {
    settings = getSettings();
  } catch {
    // Use default values until database migration runs.
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-navy-950">Site Settings</h1>
      <SettingsForm initialSettings={settings} />
    </div>
  );
}
