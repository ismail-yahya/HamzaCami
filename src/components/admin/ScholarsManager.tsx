'use client';

import { AlertCircle, CheckCircle2, Pencil, Trash2, X } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { useState, type FormEvent } from 'react';
import { ImageUploader } from '@/components/admin/ImageUploader';
import { LocalizedFieldGroup } from '@/components/admin/LocalizedFieldGroup';
import type { GuestScholar } from '@/db/repositories/scholars-repo';
import { cn } from '@/lib/utils';
import {
  resolveLocaleText,
  type LocalizedString,
  type SupportedLocale,
} from '@/services/domain/locale-fallback';

function resolveImageSrc(image: string): string {
  return image.startsWith('/') || image.startsWith('http')
    ? image
    : `/api/uploads/${image}`;
}

/**
 * Localized, mobile-friendly Admin CRUD manager for visiting guest scholars
 * (guest name and guest photo only).
 */
export function ScholarsManager({
  initialScholars,
}: {
  initialScholars: GuestScholar[];
}) {
  const locale = useLocale() as SupportedLocale;
  const t = useTranslations('admin.scholars');
  const tCommon = useTranslations('admin.common');

  const [scholars, setScholars] = useState<GuestScholar[]>(initialScholars);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [name, setName] = useState<LocalizedString>({ ar: '', tr: '', en: '' });
  const [image, setImage] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  function resetForm() {
    setEditingId(null);
    setName({ ar: '', tr: '', en: '' });
    setImage(null);
    setError(null);
  }

  function startEdit(scholar: GuestScholar) {
    setEditingId(scholar.id);
    setName({
      ar: scholar.name.ar ?? '',
      tr: scholar.name.tr ?? '',
      en: scholar.name.en ?? '',
    });
    setImage(scholar.image);
    setSuccess(null);
    setError(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setSuccess(null);
    setSaving(true);

    try {
      const response = await fetch(
        editingId ? `/api/admin/scholars/${editingId}` : '/api/admin/scholars',
        {
          method: editingId ? 'PATCH' : 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name, image }),
        },
      );

      const data = (await response.json()) as {
        scholar?: GuestScholar;
        error?: { message?: string };
      };

      if (!response.ok || !data.scholar) {
        setError(data.error?.message ?? t('saveError'));
        return;
      }

      const saved = data.scholar;
      const message = editingId
        ? t('saveSuccessUpdate')
        : t('saveSuccessCreate');
      setScholars((prev) =>
        editingId
          ? prev.map((item) => (item.id === editingId ? saved : item))
          : [...prev, saved],
      );
      resetForm();
      setSuccess(message);
    } catch {
      setError(t('saveError'));
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    if (!window.confirm(t('deleteConfirm'))) {
      return;
    }
    setError(null);
    setSuccess(null);
    try {
      const response = await fetch(`/api/admin/scholars/${id}`, {
        method: 'DELETE',
      });
      if (!response.ok) {
        setError(t('deleteError'));
        return;
      }
      setScholars((prev) => prev.filter((item) => item.id !== id));
      if (editingId === id) {
        resetForm();
      }
    } catch {
      setError(t('deleteError'));
    }
  }

  return (
    <div className="space-y-8">
      <form
        onSubmit={handleSubmit}
        className="border-border-subtle space-y-5 rounded-2xl border bg-white p-5 shadow-xs sm:p-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-subtle pb-3">
          <h2 className="text-navy-950 text-lg font-bold">
            {editingId ? t('editTitle') : t('addTitle')}
          </h2>
          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="border-border-subtle text-navy-900 hover:bg-surface inline-flex items-center gap-1 rounded-lg border px-3 py-1.5 text-xs font-semibold"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{tCommon('cancelEdit')}</span>
            </button>
          )}
        </div>

        <LocalizedFieldGroup
          label={t('nameLabel')}
          value={name}
          onChange={setName}
          maxLength={120}
          required
        />

        <ImageUploader
          label={t('photoLabel')}
          value={image}
          onChange={setImage}
        />

        {success && (
          <p className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs font-semibold text-emerald-800">
            <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{success}</span>
          </p>
        )}

        {error && (
          <p
            role="alert"
            className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-semibold text-red-700"
          >
            <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{error}</span>
          </p>
        )}

        <button
          type="submit"
          disabled={saving}
          className="bg-navy-950 hover:bg-navy-800 inline-flex min-h-11 items-center justify-center rounded-xl px-6 text-sm font-bold text-white shadow-xs transition disabled:opacity-50"
        >
          {saving
            ? tCommon('saving')
            : editingId
              ? t('updateButton')
              : t('createButton')}
        </button>
      </form>

      <div className="space-y-4">
        <h2 className="text-navy-950 text-lg font-bold">
          {t('savedCount', { count: scholars.length })}
        </h2>

        {scholars.length === 0 ? (
          <p className="border-border-subtle text-navy-800/70 rounded-2xl border bg-white p-8 text-center text-sm">
            {t('empty')}
          </p>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {scholars.map((scholar) => {
              const displayName =
                resolveLocaleText(scholar.name, locale) || '—';
              const secondaryNames = (['ar', 'tr', 'en'] as const)
                .filter((code) => code !== locale && scholar.name[code]?.trim())
                .map((code) => scholar.name[code]?.trim())
                .filter(Boolean);

              return (
                <article
                  key={scholar.id}
                  className={cn(
                    'flex items-center justify-between gap-3 rounded-2xl border bg-white p-4 shadow-xs transition',
                    editingId === scholar.id
                      ? 'border-gold-500 ring-gold-500/30 ring-2'
                      : 'border-border-subtle',
                  )}
                >
                  <div className="flex min-w-0 items-center gap-3">
                    {scholar.image ? (
                      <img
                        src={resolveImageSrc(scholar.image)}
                        alt={displayName}
                        className="ring-gold-500/40 h-12 w-12 shrink-0 rounded-full object-cover ring-1"
                      />
                    ) : (
                      <div className="bg-navy-950 text-gold-400 flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-xs font-bold">
                        {displayName.slice(0, 2)}
                      </div>
                    )}
                    <div className="min-w-0 text-start">
                      <p className="text-navy-950 truncate text-sm font-bold">
                        {displayName}
                      </p>
                      {secondaryNames.length > 0 && (
                        <p className="text-navy-800/65 truncate text-xs">
                          {secondaryNames.join(' • ')}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => startEdit(scholar)}
                      aria-label={tCommon('edit')}
                      className="border-border-subtle text-navy-900 hover:bg-surface inline-flex h-8 w-8 items-center justify-center rounded-lg border transition"
                    >
                      <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(scholar.id)}
                      aria-label={tCommon('delete')}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-red-200 text-red-700 transition hover:bg-red-50"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
