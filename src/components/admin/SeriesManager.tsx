'use client';

import {
  AlertCircle,
  BookOpen,
  CheckCircle2,
  Clock,
  Pencil,
  Trash2,
  X,
} from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { useState, type FormEvent } from 'react';
import { ImageUploader } from '@/components/admin/ImageUploader';
import { LocalizedFieldGroup } from '@/components/admin/LocalizedFieldGroup';
import type {
  LectureSeries,
  SeriesStatus,
  SeriesTimingMode,
} from '@/db/repositories/series-repo';
import { cn } from '@/lib/utils';
import {
  resolveLocaleText,
  type LocalizedString,
  type SupportedLocale,
} from '@/services/domain/locale-fallback';

const DAY_INDICES = [0, 1, 2, 3, 4, 5, 6] as const;

const STATUS_SELECT_STYLES: Record<SeriesStatus, string> = {
  Active: 'border-emerald-200 bg-emerald-50 text-emerald-800',
  Paused: 'border-amber-200 bg-amber-50 text-amber-800',
  Hidden: 'border-slate-200 bg-slate-100 text-slate-700',
};

function resolveImageSrc(image: string): string {
  return image.startsWith('/') || image.startsWith('http')
    ? image
    : `/api/uploads/${image}`;
}

/**
 * Localized, mobile-friendly CRUD manager for weekly Lecture Series with
 * edit mode, localized Day-of-Week select, and inline status control.
 */
export function SeriesManager({
  initialSeries,
}: {
  initialSeries: LectureSeries[];
}) {
  const locale = useLocale() as SupportedLocale;
  const t = useTranslations('admin.series');
  const tCommon = useTranslations('admin.common');

  const [seriesList, setSeriesList] = useState<LectureSeries[]>(initialSeries);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState<LocalizedString>({});
  const [teacherName, setTeacherName] = useState<LocalizedString>({});
  const [description, setDescription] = useState<LocalizedString>({});
  const [coverImage, setCoverImage] = useState<string | null>(null);
  const [dayOfWeek, setDayOfWeek] = useState(5);
  const [timingMode, setTimingMode] =
    useState<SeriesTimingMode>('AfterMaghrib');
  const [fixedTime, setFixedTime] = useState('');
  const [playlistUrl, setPlaylistUrl] = useState('');
  const [status, setStatus] = useState<SeriesStatus>('Active');
  const [displayOrder, setDisplayOrder] = useState(0);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  function resetForm() {
    setEditingId(null);
    setTitle({});
    setTeacherName({});
    setDescription({});
    setCoverImage(null);
    setDayOfWeek(5);
    setTimingMode('AfterMaghrib');
    setFixedTime('');
    setPlaylistUrl('');
    setStatus('Active');
    setDisplayOrder(0);
    setError(null);
  }

  function startEdit(item: LectureSeries) {
    setEditingId(item.id);
    setTitle({ ...item.title });
    setTeacherName({ ...item.teacherName });
    setDescription({ ...item.description });
    setCoverImage(item.coverImage);
    setDayOfWeek(item.dayOfWeek);
    setTimingMode(item.timingMode);
    setFixedTime(item.fixedTime ?? '');
    setPlaylistUrl(item.playlistUrl ?? '');
    setStatus(item.status);
    setDisplayOrder(item.displayOrder);
    setSuccess(null);
    setError(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  async function refresh() {
    const res = await fetch('/api/admin/series');
    if (res.ok) {
      const data = (await res.json()) as { series: LectureSeries[] };
      setSeriesList(data.series);
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setSuccess(null);
    setSaving(true);

    try {
      const response = await fetch(
        editingId ? `/api/admin/series/${editingId}` : '/api/admin/series',
        {
          method: editingId ? 'PATCH' : 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            title,
            teacherName,
            description,
            coverImage,
            dayOfWeek,
            timingMode,
            fixedTime: timingMode === 'FixedTime' ? fixedTime : null,
            playlistUrl: playlistUrl.trim() || null,
            status,
            displayOrder,
          }),
        },
      );
      if (!response.ok) {
        setError(t('saveError'));
        return;
      }
      const message = editingId
        ? t('saveSuccessUpdate')
        : t('saveSuccessCreate');
      resetForm();
      setSuccess(message);
      await refresh();
    } catch {
      setError(t('saveError'));
    } finally {
      setSaving(false);
    }
  }

  async function handleStatusChange(id: string, nextStatus: SeriesStatus) {
    const response = await fetch(`/api/admin/series/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: nextStatus }),
    });
    if (response.ok) {
      await refresh();
    }
  }

  async function handleDelete(id: string) {
    if (!window.confirm(t('deleteConfirm'))) {
      return;
    }
    const response = await fetch(`/api/admin/series/${id}`, {
      method: 'DELETE',
    });
    if (response.ok) {
      if (editingId === id) {
        resetForm();
      }
      await refresh();
    }
  }

  function formatTimingLabel(item: LectureSeries): string {
    if (item.timingMode === 'AfterMaghrib') {
      return t('timingAfterMaghrib');
    }
    if (item.timingMode === 'AfterIsha') {
      return t('timingAfterIsha');
    }
    return item.fixedTime
      ? `${t('timingFixedTime')} (${item.fixedTime})`
      : t('timingFixedTime');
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
          label={t('titleLabel')}
          value={title}
          onChange={setTitle}
          required
        />
        <LocalizedFieldGroup
          label={t('teacherNameLabel')}
          value={teacherName}
          onChange={setTeacherName}
          required
        />
        <LocalizedFieldGroup
          label={t('descriptionLabel')}
          value={description}
          onChange={setDescription}
          multiline
          required
        />
        <ImageUploader
          label={t('coverImageLabel')}
          value={coverImage}
          onChange={setCoverImage}
        />

        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label className="text-navy-950 block text-xs font-bold">
              {t('dayOfWeekLabel')}
            </label>
            <select
              value={dayOfWeek}
              onChange={(e) => setDayOfWeek(Number(e.target.value))}
              className="border-border-subtle text-navy-950 focus:border-gold-500 focus:ring-gold-500/20 mt-1.5 w-full rounded-xl border bg-white px-3 py-2 text-sm transition focus:ring-2 focus:outline-none"
            >
              {DAY_INDICES.map((day) => (
                <option key={day} value={day}>
                  {t(`days.${day}`)}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-navy-950 block text-xs font-bold">
              {t('timingModeLabel')}
            </label>
            <select
              value={timingMode}
              onChange={(e) =>
                setTimingMode(e.target.value as SeriesTimingMode)
              }
              className="border-border-subtle text-navy-950 focus:border-gold-500 focus:ring-gold-500/20 mt-1.5 w-full rounded-xl border bg-white px-3 py-2 text-sm transition focus:ring-2 focus:outline-none"
            >
              <option value="AfterMaghrib">{t('timingAfterMaghrib')}</option>
              <option value="AfterIsha">{t('timingAfterIsha')}</option>
              <option value="FixedTime">{t('timingFixedTime')}</option>
            </select>
          </div>
          {timingMode === 'FixedTime' && (
            <div>
              <label className="text-navy-950 block text-xs font-bold">
                {t('fixedTimeLabel')}
              </label>
              <input
                type="time"
                dir="ltr"
                required
                value={fixedTime}
                onChange={(e) => setFixedTime(e.target.value)}
                className="border-border-subtle text-navy-950 focus:border-gold-500 focus:ring-gold-500/20 mt-1.5 w-full rounded-xl border bg-white px-3 py-2 text-sm transition focus:ring-2 focus:outline-none"
              />
            </div>
          )}
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label className="text-navy-950 block text-xs font-bold">
              {t('playlistUrlLabel')}
            </label>
            <input
              type="url"
              dir="ltr"
              placeholder={t('playlistPlaceholder')}
              value={playlistUrl}
              onChange={(e) => setPlaylistUrl(e.target.value)}
              className="border-border-subtle text-navy-950 focus:border-gold-500 focus:ring-gold-500/20 mt-1.5 w-full rounded-xl border bg-white px-3 py-2 text-sm transition focus:ring-2 focus:outline-none"
            />
          </div>
          <div>
            <label className="text-navy-950 block text-xs font-bold">
              {t('statusLabel')}
            </label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as SeriesStatus)}
              className="border-border-subtle text-navy-950 focus:border-gold-500 focus:ring-gold-500/20 mt-1.5 w-full rounded-xl border bg-white px-3 py-2 text-sm transition focus:ring-2 focus:outline-none"
            >
              <option value="Active">{t('statusActive')}</option>
              <option value="Paused">{t('statusPaused')}</option>
              <option value="Hidden">{t('statusHidden')}</option>
            </select>
          </div>
          <div>
            <label className="text-navy-950 block text-xs font-bold">
              {t('displayOrderLabel')}
            </label>
            <input
              type="number"
              min={0}
              value={displayOrder}
              onChange={(e) => setDisplayOrder(Number(e.target.value))}
              className="border-border-subtle text-navy-950 focus:border-gold-500 focus:ring-gold-500/20 mt-1.5 w-full rounded-xl border bg-white px-3 py-2 text-sm tabular-nums transition focus:ring-2 focus:outline-none"
            />
          </div>
        </div>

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
          {t('savedCount', { count: seriesList.length })}
        </h2>

        {seriesList.length === 0 ? (
          <p className="border-border-subtle text-navy-800/70 rounded-2xl border bg-white p-8 text-center text-sm">
            {t('empty')}
          </p>
        ) : (
          <div className="space-y-3">
            {seriesList.map((item) => {
              const displayTitle =
                resolveLocaleText(item.title, locale) || item.id;
              const displayTeacher = resolveLocaleText(
                item.teacherName,
                locale,
              );

              return (
                <article
                  key={item.id}
                  className={cn(
                    'flex flex-col gap-4 rounded-2xl border bg-white p-4 shadow-xs transition sm:flex-row sm:items-center sm:justify-between',
                    editingId === item.id
                      ? 'border-gold-500 ring-gold-500/30 ring-2'
                      : 'border-border-subtle',
                  )}
                >
                  <div className="flex min-w-0 items-center gap-3.5">
                    {item.coverImage ? (
                      <img
                        src={resolveImageSrc(item.coverImage)}
                        alt={displayTitle}
                        className="ring-gold-500/35 h-14 w-14 shrink-0 rounded-xl object-cover ring-1"
                      />
                    ) : (
                      <div className="bg-navy-950/5 text-navy-800/45 flex h-14 w-14 shrink-0 items-center justify-center rounded-xl">
                        <BookOpen className="h-6 w-6" aria-hidden="true" />
                      </div>
                    )}

                    <div className="min-w-0 space-y-1 text-start">
                      <p className="text-navy-950 truncate text-sm font-bold sm:text-base">
                        {displayTitle}
                      </p>
                      <p className="text-navy-800/70 truncate text-xs">
                        {displayTeacher}
                      </p>
                      <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                        <span className="bg-navy-950/5 text-navy-900 inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-bold">
                          {t(`days.${item.dayOfWeek}`)}
                        </span>
                        <span className="bg-gold-100 text-navy-950 inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-bold">
                          <Clock className="h-3 w-3" aria-hidden="true" />
                          <span>{formatTimingLabel(item)}</span>
                        </span>
                        <span className="border-border-subtle text-navy-800/65 rounded-full border px-2 py-0.5 text-[10px] font-semibold tabular-nums">
                          {t('orderPrefix')}: {item.displayOrder}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex shrink-0 flex-wrap items-center gap-2">
                    <select
                      aria-label={t('statusLabel')}
                      value={item.status}
                      onChange={(e) =>
                        handleStatusChange(
                          item.id,
                          e.target.value as SeriesStatus,
                        )
                      }
                      className={cn(
                        'rounded-lg border px-2.5 py-1.5 text-xs font-bold transition',
                        STATUS_SELECT_STYLES[item.status],
                      )}
                    >
                      <option value="Active">{t('statusActive')}</option>
                      <option value="Paused">{t('statusPaused')}</option>
                      <option value="Hidden">{t('statusHidden')}</option>
                    </select>
                    <button
                      type="button"
                      onClick={() => startEdit(item)}
                      className="border-border-subtle text-navy-900 hover:bg-surface inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition"
                    >
                      <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{tCommon('edit')}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(item.id)}
                      className="inline-flex items-center gap-1 rounded-lg border border-red-200 px-2.5 py-1.5 text-xs font-semibold text-red-700 transition hover:bg-red-50"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{tCommon('delete')}</span>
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
