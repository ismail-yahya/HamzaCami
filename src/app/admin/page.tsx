import {
  ArrowUpRight,
  BookOpen,
  Calendar,
  Inbox,
  Plus,
  Settings,
  Users,
} from 'lucide-react';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { GeometricPatternBg } from '@/components/ui/ornaments';
import * as eventsRepo from '@/db/repositories/events-repo';
import * as scholarsRepo from '@/db/repositories/scholars-repo';
import * as seriesRepo from '@/db/repositories/series-repo';
import * as submissionsRepo from '@/db/repositories/submissions-repo';
import { getAdminLocale, getAdminTranslator } from '@/lib/admin-locale';
import { cn } from '@/lib/utils';
import { isAdminAuthenticated } from '@/services/auth/admin-auth';
import {
  formatIstanbulDateTime,
  ISTANBUL_TIME_ZONE,
} from '@/services/domain/event-lifecycle';
import { resolveLocaleText } from '@/services/domain/locale-fallback';

export const dynamic = 'force-dynamic';

const STATUS_STYLES: Record<string, string> = {
  New: 'bg-amber-100 text-amber-800 border-amber-200',
  Contacted: 'bg-blue-100 text-blue-800 border-blue-200',
  Resolved: 'bg-emerald-100 text-emerald-800 border-emerald-200',
  Archived: 'bg-slate-100 text-slate-700 border-slate-200',
};

const CATEGORY_KEYS = {
  QuranCircles: 'submissions.categoryQuranCircles',
  Ijazah: 'submissions.categoryIjazah',
  LifeEvents: 'submissions.categoryLifeEvents',
  Volunteering: 'submissions.categoryVolunteering',
  GeneralInquiry: 'submissions.categoryGeneralInquiry',
} as const;

const STATUS_KEYS = {
  New: 'submissions.statusNew',
  Contacted: 'submissions.statusContacted',
  Resolved: 'submissions.statusResolved',
  Archived: 'submissions.statusArchived',
} as const;

/**
 * Localized Admin Dashboard Overview with live SQLite metrics, quick actions,
 * upcoming events preview, and recent submissions preview.
 */
export default async function AdminOverviewPage() {
  if (!(await isAdminAuthenticated())) {
    redirect('/admin/login');
  }

  const locale = await getAdminLocale();
  const t = getAdminTranslator(locale);

  let allEvents: eventsRepo.GuestEvent[] = [];
  let upcomingEvents: eventsRepo.GuestEvent[] = [];
  let allSeries: seriesRepo.LectureSeries[] = [];
  let visibleSeriesCount = 0;
  let scholarsCount = 0;
  let allSubmissions: submissionsRepo.RegistrationSubmission[] = [];
  let newSubmissionsCount = 0;

  try {
    allEvents = eventsRepo.findAll();
    upcomingEvents = eventsRepo.findUpcomingPublished();
    allSeries = seriesRepo.findAll();
    visibleSeriesCount = seriesRepo.findPublicVisible().length;
    scholarsCount = scholarsRepo.findAll().length;
    allSubmissions = submissionsRepo.findFiltered({});
    newSubmissionsCount = allSubmissions.filter(
      (item) => item.status === 'New',
    ).length;
  } catch {
    // Database may not be migrated yet in fresh environments.
  }

  const localeTag =
    locale === 'ar' ? 'ar-SA' : locale === 'tr' ? 'tr-TR' : 'en-GB';
  const todayFormatted = new Intl.DateTimeFormat(localeTag, {
    timeZone: ISTANBUL_TIME_ZONE,
    dateStyle: 'full',
  }).format(new Date());

  const kpiCards = [
    {
      href: '/admin/events',
      label: t('dashboard.upcomingEvents'),
      sublabel: t('dashboard.totalEventsCount', { count: allEvents.length }),
      value: upcomingEvents.length,
      icon: Calendar,
      highlight: false,
    },
    {
      href: '/admin/series',
      label: t('dashboard.visibleSeries'),
      sublabel: t('dashboard.totalSeriesCount', { count: allSeries.length }),
      value: visibleSeriesCount,
      icon: BookOpen,
      highlight: false,
    },
    {
      href: '/admin/scholars',
      label: t('dashboard.guestScholars'),
      sublabel: t('nav.scholars'),
      value: scholarsCount,
      icon: Users,
      highlight: false,
    },
    {
      href: '/admin/submissions',
      label: t('dashboard.newSubmissions'),
      sublabel: t('dashboard.totalSubmissionsCount', {
        count: allSubmissions.length,
      }),
      value: newSubmissionsCount,
      icon: Inbox,
      highlight: newSubmissionsCount > 0,
    },
  ] as const;

  const quickActions = [
    { href: '/admin/events', label: t('dashboard.newEvent'), icon: Plus },
    { href: '/admin/series', label: t('dashboard.newSeries'), icon: Plus },
    {
      href: '/admin/scholars',
      label: t('dashboard.manageScholars'),
      icon: Users,
    },
    {
      href: '/admin/settings',
      label: t('dashboard.openSettings'),
      icon: Settings,
    },
  ] as const;

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <section className="border-gold-500/20 bg-navy-950 relative overflow-hidden rounded-3xl border p-6 text-white shadow-lg sm:p-8">
        <GeometricPatternBg
          pattern="girih-hex"
          opacity={0.05}
          fade="radial"
          className="text-gold-400"
        />
        <div className="relative z-10 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-1.5 text-start">
            <p className="text-gold-400 text-xs font-semibold">
              {todayFormatted}
            </p>
            <h1 className="text-2xl font-bold sm:text-3xl">
              {t('dashboard.title')}
            </h1>
            <p className="max-w-2xl text-sm text-white/75">
              {t('dashboard.subtitle')}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {quickActions.map((action) => {
              const Icon = action.icon;
              return (
                <Link
                  key={action.href}
                  href={action.href}
                  className="hover:border-gold-400 hover:bg-gold-500 hover:text-navy-950 inline-flex min-h-10 items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-4 text-xs font-semibold text-white transition"
                >
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{action.label}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* KPI Cards */}
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {kpiCards.map((card) => {
          const Icon = card.icon;
          return (
            <Link
              key={card.href}
              href={card.href}
              className={cn(
                'group flex flex-col justify-between rounded-2xl border bg-white p-5 shadow-xs transition hover:-translate-y-0.5 hover:shadow-md',
                card.highlight
                  ? 'border-gold-500/60 ring-gold-500/20 ring-1'
                  : 'border-border-subtle hover:border-gold-500/50',
              )}
            >
              <div className="flex items-start justify-between gap-2">
                <span
                  className={cn(
                    'flex h-10 w-10 items-center justify-center rounded-xl',
                    card.highlight
                      ? 'bg-gold-500/20 text-gold-600'
                      : 'bg-navy-950/5 text-navy-900',
                  )}
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <ArrowUpRight
                  className="text-navy-800/35 group-hover:text-gold-600 h-4 w-4 transition rtl:-scale-x-100"
                  aria-hidden="true"
                />
              </div>
              <div className="mt-4 text-start">
                <p className="text-navy-800/75 text-xs font-semibold">
                  {card.label}
                </p>
                <p className="text-navy-950 mt-1 text-3xl font-bold tabular-nums">
                  {card.value}
                </p>
                <p className="text-navy-800/55 mt-1 text-[11px]">
                  {card.sublabel}
                </p>
              </div>
            </Link>
          );
        })}
      </section>

      {/* Two-Column Previews */}
      <section className="grid gap-6 lg:grid-cols-2">
        {/* Next Upcoming Events */}
        <div className="border-border-subtle flex flex-col rounded-2xl border bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between gap-2 border-b border-border-subtle pb-3">
            <h2 className="text-navy-950 flex items-center gap-2 text-base font-bold">
              <Calendar className="text-gold-600 h-4 w-4" aria-hidden="true" />
              <span>{t('dashboard.nextUpcomingEvents')}</span>
            </h2>
            <Link
              href="/admin/events"
              className="text-gold-600 text-xs font-semibold hover:underline"
            >
              {t('dashboard.manageAll')}
            </Link>
          </div>

          <div className="mt-4 flex-1 space-y-3">
            {upcomingEvents.length === 0 ? (
              <p className="bg-surface text-navy-800/65 rounded-xl p-5 text-center text-sm">
                {t('dashboard.noUpcomingEvents')}
              </p>
            ) : (
              upcomingEvents.slice(0, 4).map((event) => (
                <div
                  key={event.id}
                  className="border-border-subtle/80 flex items-center justify-between gap-3 rounded-xl border bg-surface/50 p-3.5"
                >
                  <div className="min-w-0 text-start">
                    <p className="text-navy-950 truncate text-sm font-semibold">
                      {resolveLocaleText(event.title, locale) || event.id}
                    </p>
                    <p className="text-navy-800/65 truncate text-xs">
                      {resolveLocaleText(event.speakerName, locale)}
                    </p>
                  </div>
                  <span
                    dir="ltr"
                    className="bg-navy-950/5 text-navy-900 shrink-0 rounded-lg px-2.5 py-1 text-[11px] font-semibold tabular-nums"
                  >
                    {formatIstanbulDateTime(event.startsAtEpoch, locale)}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Recent Submissions */}
        <div className="border-border-subtle flex flex-col rounded-2xl border bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between gap-2 border-b border-border-subtle pb-3">
            <h2 className="text-navy-950 flex items-center gap-2 text-base font-bold">
              <Inbox className="text-gold-600 h-4 w-4" aria-hidden="true" />
              <span>{t('dashboard.recentSubmissions')}</span>
            </h2>
            <Link
              href="/admin/submissions"
              className="text-gold-600 text-xs font-semibold hover:underline"
            >
              {t('dashboard.manageAll')}
            </Link>
          </div>

          <div className="mt-4 flex-1 space-y-3">
            {allSubmissions.length === 0 ? (
              <p className="bg-surface text-navy-800/65 rounded-xl p-5 text-center text-sm">
                {t('dashboard.noRecentSubmissions')}
              </p>
            ) : (
              allSubmissions.slice(0, 4).map((item) => {
                const statusKey =
                  STATUS_KEYS[item.status as keyof typeof STATUS_KEYS];
                const categoryKey =
                  CATEGORY_KEYS[
                    item.requestCategory as keyof typeof CATEGORY_KEYS
                  ];
                return (
                  <div
                    key={item.id}
                    className="border-border-subtle/80 flex items-center justify-between gap-3 rounded-xl border bg-surface/50 p-3.5"
                  >
                    <div className="min-w-0 text-start">
                      <p className="text-navy-950 truncate text-sm font-semibold">
                        {item.fullName}
                      </p>
                      <p className="text-navy-800/65 truncate text-xs">
                        {categoryKey ? t(categoryKey) : item.requestCategory} ·{' '}
                        {formatIstanbulDateTime(item.submittedAt, locale)}
                      </p>
                    </div>
                    <span
                      className={cn(
                        'shrink-0 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold',
                        STATUS_STYLES[item.status] ??
                          'border-slate-200 bg-slate-100 text-slate-700',
                      )}
                    >
                      {statusKey ? t(statusKey) : item.status}
                    </span>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
