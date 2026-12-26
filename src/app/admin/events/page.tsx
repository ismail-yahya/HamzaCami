import { redirect } from 'next/navigation';
import { EventsManager } from '@/components/admin/EventsManager';
import * as eventsRepo from '@/db/repositories/events-repo';
import { isAdminAuthenticated } from '@/services/auth/admin-auth';

export const dynamic = 'force-dynamic';

/**
 * Admin Guest Events management page.
 */
export default async function AdminEventsPage() {
  if (!(await isAdminAuthenticated())) {
    redirect('/admin/login');
  }

  let initialEvents: eventsRepo.GuestEvent[] = [];
  try {
    initialEvents = eventsRepo.findAll();
  } catch {
    initialEvents = [];
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-navy-950">Guest Events</h1>
      <EventsManager initialEvents={initialEvents} />
    </div>
  );
}
