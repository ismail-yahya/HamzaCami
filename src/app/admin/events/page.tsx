import { redirect } from 'next/navigation';
import { EventsManager } from '@/components/admin/EventsManager';
import * as eventsRepo from '@/db/repositories/events-repo';
import { getAdminLocale, getAdminTranslator } from '@/lib/admin-locale';
import { isAdminAuthenticated } from '@/services/auth/admin-auth';

export const dynamic = 'force-dynamic';

/**
 * Localized Admin Guest Events management page.
 */
export default async function AdminEventsPage() {
  if (!(await isAdminAuthenticated())) {
    redirect('/admin/login');
  }

  const locale = await getAdminLocale();
  const t = getAdminTranslator(locale);

  let initialEvents: eventsRepo.GuestEvent[] = [];
  try {
    initialEvents = eventsRepo.findAll();
  } catch {
    initialEvents = [];
  }

  return (
    <div className="space-y-6">
      <div className="space-y-1 text-start">
        <h1 className="text-navy-950 text-2xl font-bold sm:text-3xl">
          {t('events.pageTitle')}
        </h1>
        <p className="text-navy-800/70 text-sm">{t('events.pageSubtitle')}</p>
      </div>
      <EventsManager initialEvents={initialEvents} />
    </div>
  );
}
