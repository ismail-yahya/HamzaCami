import { redirect } from 'next/navigation';
import { SettingsForm } from '@/components/admin/SettingsForm';
import { getSettings, type SiteSettings } from '@/db/repositories/settings-repo';
import { getAdminLocale, getAdminTranslator } from '@/lib/admin-locale';
import { isAdminAuthenticated } from '@/services/auth/admin-auth';

export const dynamic = 'force-dynamic';

/**
 * Localized Admin Site Settings management page.
 */
export default async function AdminSettingsPage() {
  if (!(await isAdminAuthenticated())) {
    redirect('/admin/login');
  }

  const locale = await getAdminLocale();
  const t = getAdminTranslator(locale);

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
      <div className="space-y-1 text-start">
        <h1 className="text-navy-950 text-2xl font-bold sm:text-3xl">
          {t('settings.pageTitle')}
        </h1>
        <p className="text-navy-800/70 text-sm">{t('settings.pageSubtitle')}</p>
      </div>
      <SettingsForm initialSettings={settings} />
    </div>
  );
}
