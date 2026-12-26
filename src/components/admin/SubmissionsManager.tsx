'use client';

import { Search, ShieldAlert, Trash2 } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { useState } from 'react';
import type {
  RegistrationSubmission,
  SubmissionStatus,
} from '@/db/repositories/submissions-repo';
import { cn } from '@/lib/utils';
import { formatIstanbulDateTime } from '@/services/domain/event-lifecycle';
import type { SupportedLocale } from '@/services/domain/locale-fallback';

const STATUSES: SubmissionStatus[] = [
  'New',
  'Contacted',
  'Resolved',
  'Archived',
];

const CATEGORIES = [
  'QuranCircles',
  'Ijazah',
  'LifeEvents',
  'Volunteering',
  'GeneralInquiry',
] as const;

const STATUS_STYLES: Record<SubmissionStatus, string> = {
  New: 'border-amber-200 bg-amber-50 text-amber-800',
  Contacted: 'border-blue-200 bg-blue-50 text-blue-800',
  Resolved: 'border-emerald-200 bg-emerald-50 text-emerald-800',
  Archived: 'border-slate-200 bg-slate-100 text-slate-700',
};

const STATUS_KEYS: Record<SubmissionStatus, string> = {
  New: 'statusNew',
  Contacted: 'statusContacted',
  Resolved: 'statusResolved',
  Archived: 'statusArchived',
};

const CATEGORY_KEYS: Record<(typeof CATEGORIES)[number], string> = {
  QuranCircles: 'categoryQuranCircles',
  Ijazah: 'categoryIjazah',
  LifeEvents: 'categoryLifeEvents',
  Volunteering: 'categoryVolunteering',
  GeneralInquiry: 'categoryGeneralInquiry',
};

/**
 * Localized Admin Registration Submissions manager with search, category/status
 * filters, workflow status updates, and KVKK permanent deletion.
 */
export function SubmissionsManager({
  initialSubmissions,
}: {
  initialSubmissions: RegistrationSubmission[];
}) {
  const locale = useLocale() as SupportedLocale;
  const t = useTranslations('admin.submissions');
  const tCommon = useTranslations('admin.common');

  const [submissions, setSubmissions] =
    useState<RegistrationSubmission[]>(initialSubmissions);
  const [statusFilter, setStatusFilter] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  async function applyFilters(nextStatus: string, nextCategory: string) {
    const params = new URLSearchParams();
    if (nextStatus) {
      params.set('status', nextStatus);
    }
    if (nextCategory) {
      params.set('category', nextCategory);
    }
    const res = await fetch(`/api/admin/submissions?${params.toString()}`);
    if (res.ok) {
      const data = (await res.json()) as {
        submissions: RegistrationSubmission[];
      };
      setSubmissions(data.submissions);
    }
  }

  async function handleStatusUpdate(id: string, status: SubmissionStatus) {
    const res = await fetch(`/api/admin/submissions/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      await applyFilters(statusFilter, categoryFilter);
    }
  }

  async function handleDelete(id: string) {
    if (!window.confirm(t('deleteConfirm'))) {
      return;
    }
    const res = await fetch(`/api/admin/submissions/${id}`, {
      method: 'DELETE',
    });
    if (res.ok) {
      await applyFilters(statusFilter, categoryFilter);
    }
  }

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const visibleSubmissions = normalizedQuery
    ? submissions.filter(
        (item) =>
          item.fullName.toLowerCase().includes(normalizedQuery) ||
          item.contactInfo.toLowerCase().includes(normalizedQuery) ||
          item.message.toLowerCase().includes(normalizedQuery),
      )
    : submissions;

  return (
    <div className="space-y-5">
      {/* KVKK Notice */}
      <div className="border-gold-500/40 bg-gold-100/60 text-navy-950 flex items-start gap-3 rounded-2xl border p-4 text-xs leading-relaxed">
        <ShieldAlert
          className="text-gold-600 mt-0.5 h-4 w-4 shrink-0"
          aria-hidden="true"
        />
        <p>{t('kvkkNotice')}</p>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 sm:max-w-sm">
          <Search
            className="text-navy-800/45 pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t('searchPlaceholder')}
            className="border-border-subtle text-navy-950 focus:border-gold-500 focus:ring-gold-500/20 w-full rounded-xl border bg-white py-2 ps-9 pe-3 text-sm transition focus:ring-2 focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            value={statusFilter}
            onChange={(e) => {
              const val = e.target.value;
              setStatusFilter(val);
              void applyFilters(val, categoryFilter);
            }}
            className="border-border-subtle text-navy-950 rounded-xl border bg-white px-3 py-2 text-xs font-semibold"
          >
            <option value="">{t('allStatuses')}</option>
            {STATUSES.map((status) => (
              <option key={status} value={status}>
                {t(STATUS_KEYS[status])}
              </option>
            ))}
          </select>

          <select
            value={categoryFilter}
            onChange={(e) => {
              const val = e.target.value;
              setCategoryFilter(val);
              void applyFilters(statusFilter, val);
            }}
            className="border-border-subtle text-navy-950 rounded-xl border bg-white px-3 py-2 text-xs font-semibold"
          >
            <option value="">{t('allCategories')}</option>
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {t(CATEGORY_KEYS[cat])}
              </option>
            ))}
          </select>

          <span className="text-navy-800/65 text-xs font-semibold tabular-nums">
            {t('totalCount', { count: visibleSubmissions.length })}
          </span>
        </div>
      </div>

      {/* Submissions List */}
      <div className="space-y-3">
        {visibleSubmissions.length === 0 ? (
          <p className="border-border-subtle text-navy-800/70 rounded-2xl border bg-white p-8 text-center text-sm">
            {t('empty')}
          </p>
        ) : (
          visibleSubmissions.map((item) => {
            const categoryKey =
              CATEGORY_KEYS[item.requestCategory as keyof typeof CATEGORY_KEYS];
            return (
              <article
                key={item.id}
                className="border-border-subtle space-y-3 rounded-2xl border bg-white p-5 shadow-xs"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0 space-y-1 text-start">
                    <h3 className="text-navy-950 text-base font-bold">
                      {item.fullName}
                    </h3>
                    <div className="flex flex-wrap items-center gap-1.5 text-xs">
                      <span
                        dir="ltr"
                        className="text-navy-800/80 font-medium"
                      >
                        {item.contactInfo}
                      </span>
                      <span className="bg-navy-950/5 text-navy-900 rounded-full px-2 py-0.5 text-[10px] font-bold">
                        {categoryKey ? t(categoryKey) : item.requestCategory}
                      </span>
                      <span className="border-border-subtle text-navy-800/70 rounded-full border px-2 py-0.5 text-[10px] font-bold uppercase">
                        {item.submittedLocale}
                      </span>
                      <span
                        dir="ltr"
                        className="text-navy-800/55 text-[11px] tabular-nums"
                      >
                        {formatIstanbulDateTime(item.submittedAt, locale)}
                      </span>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-2">
                    <select
                      aria-label={t('allStatuses')}
                      value={item.status}
                      onChange={(e) =>
                        handleStatusUpdate(
                          item.id,
                          e.target.value as SubmissionStatus,
                        )
                      }
                      className={cn(
                        'rounded-lg border px-2.5 py-1.5 text-xs font-bold',
                        STATUS_STYLES[item.status],
                      )}
                    >
                      {STATUSES.map((status) => (
                        <option key={status} value={status}>
                          {t(STATUS_KEYS[status])}
                        </option>
                      ))}
                    </select>
                    <button
                      type="button"
                      onClick={() => handleDelete(item.id)}
                      className="inline-flex items-center gap-1 rounded-lg border border-red-200 px-2.5 py-1.5 text-xs font-semibold text-red-700 transition hover:bg-red-50"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{tCommon('delete')}</span>
                    </button>
                  </div>
                </div>

                <p className="bg-surface text-navy-900 rounded-xl p-3.5 text-start text-sm leading-relaxed whitespace-pre-wrap">
                  {item.message}
                </p>
              </article>
            );
          })
        )}
      </div>
    </div>
  );
}
