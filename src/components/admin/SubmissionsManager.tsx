'use client';

import { useState } from 'react';
import type {
  RegistrationSubmission,
  SubmissionStatus,
} from '@/db/repositories/submissions-repo';

const STATUSES: SubmissionStatus[] = [
  'New',
  'Contacted',
  'Resolved',
  'Archived',
];

/**
 * Admin Registration Submissions manager with filtering, status updates, and KVKK hard deletion.
 */
export function SubmissionsManager({
  initialSubmissions,
}: {
  initialSubmissions: RegistrationSubmission[];
}) {
  const [submissions, setSubmissions] =
    useState<RegistrationSubmission[]>(initialSubmissions);
  const [statusFilter, setStatusFilter] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');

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
    if (
      !window.confirm(
        'Permanently delete this submission? This cannot be undone (KVKK).',
      )
    ) {
      return;
    }
    const res = await fetch(`/api/admin/submissions/${id}`, {
      method: 'DELETE',
    });
    if (res.ok) {
      await applyFilters(statusFilter, categoryFilter);
    }
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-3">
        <select
          value={statusFilter}
          onChange={(e) => {
            const val = e.target.value;
            setStatusFilter(val);
            void applyFilters(val, categoryFilter);
          }}
          className="rounded-md border border-border-subtle bg-white px-3 py-2 text-sm"
        >
          <option value="">All Statuses</option>
          {STATUSES.map((status) => (
            <option key={status} value={status}>
              {status}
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
          className="rounded-md border border-border-subtle bg-white px-3 py-2 text-sm"
        >
          <option value="">All Categories</option>
          <option value="QuranCircles">QuranCircles</option>
          <option value="Ijazah">Ijazah</option>
          <option value="LifeEvents">LifeEvents</option>
          <option value="Volunteering">Volunteering</option>
          <option value="GeneralInquiry">GeneralInquiry</option>
        </select>
      </div>

      <div className="space-y-3">
        {submissions.length === 0 ? (
          <p className="rounded-xl border border-border-subtle bg-white p-6 text-sm text-navy-800/70">
            No matching submissions found.
          </p>
        ) : (
          submissions.map((item) => (
            <article
              key={item.id}
              className="space-y-2 rounded-xl border border-border-subtle bg-white p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="font-semibold text-navy-950">
                    {item.fullName}
                  </h3>
                  <p dir="ltr" className="text-xs text-navy-800/75">
                    {item.contactInfo} · {item.requestCategory} ·{' '}
                    {item.submittedLocale.toUpperCase()}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <select
                    value={item.status}
                    onChange={(e) =>
                      handleStatusUpdate(
                        item.id,
                        e.target.value as SubmissionStatus,
                      )
                    }
                    className="rounded border border-border-subtle bg-white px-2 py-1 text-xs"
                  >
                    {STATUSES.map((status) => (
                      <option key={status} value={status}>
                        {status}
                      </option>
                    ))}
                  </select>
                  <button
                    type="button"
                    onClick={() => handleDelete(item.id)}
                    className="rounded border border-red-200 px-3 py-1 text-xs font-medium text-red-700 hover:bg-red-50"
                  >
                    Delete
                  </button>
                </div>
              </div>
              <p className="text-sm text-navy-900">{item.message}</p>
            </article>
          ))
        )}
      </div>
    </div>
  );
}
