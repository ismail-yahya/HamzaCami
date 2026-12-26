'use client';

import { useState, type FormEvent } from 'react';
import type { SiteSettings } from '@/db/repositories/settings-repo';

/**
 * Admin Site Settings editor for Iqama offsets and official contact links.
 */
export function SettingsForm({
  initialSettings,
}: {
  initialSettings: SiteSettings;
}) {
  const [form, setForm] = useState({
    fajrIqamaOffset: initialSettings.fajrIqamaOffset,
    dhuhrIqamaOffset: initialSettings.dhuhrIqamaOffset,
    asrIqamaOffset: initialSettings.asrIqamaOffset,
    maghribIqamaOffset: initialSettings.maghribIqamaOffset,
    ishaIqamaOffset: initialSettings.ishaIqamaOffset,
    phoneNumber: initialSettings.phoneNumber,
    whatsappUrl: initialSettings.whatsappUrl,
    email: initialSettings.email,
  });
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage(null);
    setError(null);
    setSaving(true);
    try {
      const response = await fetch('/api/admin/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (!response.ok) {
        setError('Failed to save settings. Verify offset ranges and URLs.');
        return;
      }
      setMessage('Settings saved successfully.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <section className="rounded-xl border border-border-subtle bg-white p-5">
        <h2 className="text-lg font-semibold text-navy-950">
          Iqama Offsets (Minutes)
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-5">
          {(
            [
              ['fajrIqamaOffset', 'Fajr (0-90)', 90],
              ['dhuhrIqamaOffset', 'Dhuhr (0-60)', 60],
              ['asrIqamaOffset', 'Asr (0-60)', 60],
              ['maghribIqamaOffset', 'Maghrib (0-60)', 60],
              ['ishaIqamaOffset', 'Isha (0-60)', 60],
            ] as const
          ).map(([key, label, max]) => (
            <div key={key}>
              <label className="block text-xs font-medium text-navy-900">
                {label}
              </label>
              <input
                type="number"
                min={0}
                max={max}
                required
                value={form[key]}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, [key]: Number(e.target.value) }))
                }
                className="mt-1 w-full rounded-md border border-border-subtle px-3 py-2 text-sm"
              />
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-xl border border-border-subtle bg-white p-5">
        <h2 className="text-lg font-semibold text-navy-950">
          Official Contact Details
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          <div>
            <label className="block text-xs font-medium text-navy-900">
              Phone Number
            </label>
            <input
              type="text"
              dir="ltr"
              value={form.phoneNumber}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, phoneNumber: e.target.value }))
              }
              className="mt-1 w-full rounded-md border border-border-subtle px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-navy-900">
              WhatsApp URL
            </label>
            <input
              type="url"
              dir="ltr"
              value={form.whatsappUrl}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, whatsappUrl: e.target.value }))
              }
              className="mt-1 w-full rounded-md border border-border-subtle px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-navy-900">
              Email
            </label>
            <input
              type="email"
              dir="ltr"
              value={form.email}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, email: e.target.value }))
              }
              className="mt-1 w-full rounded-md border border-border-subtle px-3 py-2 text-sm"
            />
          </div>
        </div>
      </section>

      {message && (
        <p className="rounded-md bg-green-50 px-3 py-2 text-sm text-green-800">
          {message}
        </p>
      )}
      {error && (
        <p className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={saving}
        className="rounded-md bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white disabled:opacity-50"
      >
        {saving ? 'Saving...' : 'Save Settings'}
      </button>
    </form>
  );
}
