'use client';

import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Phone,
  Save,
  Share2,
} from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useState, type FormEvent } from 'react';
import type { SiteSettings } from '@/db/repositories/settings-repo';

const SOCIAL_KEYS = [
  'youtube',
  'instagram',
  'facebook',
  'tiktok',
  'telegram',
  'liveTranslation',
] as const;

type SocialKey = (typeof SOCIAL_KEYS)[number];

/**
 * Localized Admin Site Settings editor for Iqama offsets, official contact
 * details, social media links, and live translation URL.
 */
export function SettingsForm({
  initialSettings,
}: {
  initialSettings: SiteSettings;
}) {
  const t = useTranslations('admin.settings');
  const tCommon = useTranslations('admin.common');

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

  const [socialLinks, setSocialLinks] = useState<Record<SocialKey, string>>({
    youtube: initialSettings.socialLinks.youtube ?? '',
    instagram: initialSettings.socialLinks.instagram ?? '',
    facebook: initialSettings.socialLinks.facebook ?? '',
    tiktok: initialSettings.socialLinks.tiktok ?? '',
    telegram: initialSettings.socialLinks.telegram ?? '',
    liveTranslation: initialSettings.socialLinks.liveTranslation ?? '',
  });

  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage(null);
    setError(null);
    setSaving(true);

    const cleanedSocialLinks: Record<string, string> = {};
    for (const [key, value] of Object.entries(initialSettings.socialLinks)) {
      if (!(SOCIAL_KEYS as readonly string[]).includes(key) && value.trim()) {
        cleanedSocialLinks[key] = value.trim();
      }
    }
    for (const key of SOCIAL_KEYS) {
      const trimmed = socialLinks[key].trim();
      if (trimmed) {
        cleanedSocialLinks[key] = trimmed;
      }
    }

    try {
      const response = await fetch('/api/admin/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          socialLinks: cleanedSocialLinks,
        }),
      });
      if (!response.ok) {
        setError(t('saveError'));
        return;
      }
      setMessage(t('saveSuccess'));
    } catch {
      setError(t('saveError'));
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Iqama Offsets */}
      <section className="border-border-subtle rounded-2xl border bg-white p-5 shadow-xs sm:p-6">
        <div className="flex items-start gap-3 border-b border-border-subtle pb-4">
          <span className="bg-navy-950/5 text-navy-900 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl">
            <Clock className="h-5 w-5" aria-hidden="true" />
          </span>
          <div className="text-start">
            <h2 className="text-navy-950 text-base font-bold">
              {t('iqamaSectionTitle')}
            </h2>
            <p className="text-navy-800/65 text-xs">
              {t('iqamaSectionSubtitle')}
            </p>
          </div>
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {(
            [
              ['fajrIqamaOffset', 'fajr', 90],
              ['dhuhrIqamaOffset', 'dhuhr', 60],
              ['asrIqamaOffset', 'asr', 60],
              ['maghribIqamaOffset', 'maghrib', 60],
              ['ishaIqamaOffset', 'isha', 60],
            ] as const
          ).map(([key, labelKey, max]) => (
            <div key={key}>
              <label className="text-navy-950 block text-xs font-bold">
                {t(labelKey)}
              </label>
              <div className="relative mt-1.5">
                <input
                  type="number"
                  dir="ltr"
                  min={0}
                  max={max}
                  required
                  value={form[key]}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      [key]: Number(e.target.value),
                    }))
                  }
                  className="border-border-subtle text-navy-950 focus:border-gold-500 focus:ring-gold-500/20 w-full rounded-xl border bg-white py-2 ps-3 pe-12 text-sm tabular-nums transition focus:ring-2 focus:outline-none"
                />
                <span className="text-navy-800/50 pointer-events-none absolute end-3 top-1/2 -translate-y-1/2 text-[11px] font-medium">
                  {t('minutesSuffix')}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Details */}
      <section className="border-border-subtle rounded-2xl border bg-white p-5 shadow-xs sm:p-6">
        <div className="flex items-start gap-3 border-b border-border-subtle pb-4">
          <span className="bg-navy-950/5 text-navy-900 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl">
            <Phone className="h-5 w-5" aria-hidden="true" />
          </span>
          <div className="text-start">
            <h2 className="text-navy-950 text-base font-bold">
              {t('contactSectionTitle')}
            </h2>
            <p className="text-navy-800/65 text-xs">
              {t('contactSectionSubtitle')}
            </p>
          </div>
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          <div>
            <label className="text-navy-950 block text-xs font-bold">
              {t('phoneNumber')}
            </label>
            <input
              type="text"
              dir="ltr"
              value={form.phoneNumber}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, phoneNumber: e.target.value }))
              }
              className="border-border-subtle text-navy-950 focus:border-gold-500 focus:ring-gold-500/20 mt-1.5 w-full rounded-xl border bg-white px-3 py-2 text-sm transition focus:ring-2 focus:outline-none"
            />
          </div>
          <div>
            <label className="text-navy-950 block text-xs font-bold">
              {t('whatsappUrl')}
            </label>
            <input
              type="url"
              dir="ltr"
              placeholder="https://whatsapp.com/channel/..."
              value={form.whatsappUrl}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, whatsappUrl: e.target.value }))
              }
              className="border-border-subtle text-navy-950 focus:border-gold-500 focus:ring-gold-500/20 mt-1.5 w-full rounded-xl border bg-white px-3 py-2 text-sm transition focus:ring-2 focus:outline-none"
            />
          </div>
          <div>
            <label className="text-navy-950 block text-xs font-bold">
              {t('email')}
            </label>
            <input
              type="email"
              dir="ltr"
              placeholder="info@hamzacami.com"
              value={form.email}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, email: e.target.value }))
              }
              className="border-border-subtle text-navy-950 focus:border-gold-500 focus:ring-gold-500/20 mt-1.5 w-full rounded-xl border bg-white px-3 py-2 text-sm transition focus:ring-2 focus:outline-none"
            />
          </div>
        </div>
      </section>

      {/* Social Media & Live Translation */}
      <section className="border-border-subtle rounded-2xl border bg-white p-5 shadow-xs sm:p-6">
        <div className="flex items-start gap-3 border-b border-border-subtle pb-4">
          <span className="bg-navy-950/5 text-navy-900 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl">
            <Share2 className="h-5 w-5" aria-hidden="true" />
          </span>
          <div className="text-start">
            <h2 className="text-navy-950 text-base font-bold">
              {t('socialSectionTitle')}
            </h2>
            <p className="text-navy-800/65 text-xs">
              {t('socialSectionSubtitle')}
            </p>
          </div>
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {SOCIAL_KEYS.map((key) => (
            <div key={key}>
              <label className="text-navy-950 block text-xs font-bold">
                {t(key)}
              </label>
              <input
                type="url"
                dir="ltr"
                placeholder="https://..."
                value={socialLinks[key]}
                onChange={(e) =>
                  setSocialLinks((prev) => ({ ...prev, [key]: e.target.value }))
                }
                className="border-border-subtle text-navy-950 focus:border-gold-500 focus:ring-gold-500/20 mt-1.5 w-full rounded-xl border bg-white px-3 py-2 text-sm transition focus:ring-2 focus:outline-none"
              />
              {key === 'liveTranslation' && (
                <p className="text-navy-800/55 mt-1 text-[11px]">
                  {t('liveTranslationHint')}
                </p>
              )}
            </div>
          ))}
        </div>
      </section>

      {message && (
        <p className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-800">
          <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{message}</span>
        </p>
      )}
      {error && (
        <p
          role="alert"
          className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700"
        >
          <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </p>
      )}

      <button
        type="submit"
        disabled={saving}
        className="bg-navy-950 hover:bg-navy-800 inline-flex min-h-11 items-center gap-2 rounded-xl px-6 text-sm font-bold text-white shadow-xs transition disabled:opacity-50"
      >
        <Save className="text-gold-400 h-4 w-4" aria-hidden="true" />
        <span>{saving ? tCommon('saving') : t('saveButton')}</span>
      </button>
    </form>
  );
}
