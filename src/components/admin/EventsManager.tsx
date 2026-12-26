'use client';

import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  Eye,
  EyeOff,
  Pencil,
  Trash2,
  Video,
  X,
} from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { useState, type FormEvent } from 'react';
import { ImageUploader } from '@/components/admin/ImageUploader';
import { LocalizedFieldGroup } from '@/components/admin/LocalizedFieldGroup';
import type { GuestEvent } from '@/db/repositories/events-repo';
import { cn } from '@/lib/utils';
import {
  formatIstanbulDateTime,
  isEventUpcoming,
  ISTANBUL_TIME_ZONE,
} from '@/services/domain/event-lifecycle';
import {
  resolveLocaleText,
  type LocalizedString,
  type SupportedLocale,
} from '@/services/domain/locale-fallback';

type EventFilter = 'all' | 'upcoming' | 'archived' | 'drafts';

function toIstanbulDateTimeLocal(epoch: number): string {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: ISTANBUL_TIME_ZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(new Date(epoch));
  const get = (type: string) =>
    parts.find((p) => p.type === type)?.value ?? '00';
  return `${get('year')}-${get('month')}-${get('day')}T${get('hour')}:${get('minute')}`;
}

function resolveImageSrc(image: string): string {
  return image.startsWith('/') || image.startsWith('http')
    ? image
    : `/api/uploads/${image}`;
}

/**
 * Localized, mobile-friendly CRUD manager for Guest Events with editing,
 * publish/draft toggle, and Upcoming/Archived/Draft filter pills.
 */
export function EventsManager({
  initialEvents,
}: {
  initialEvents: GuestEvent[];
}) {
  const locale = useLocale() as SupportedLocale;
  const t = useTranslations('admin.events');
  const tCommon = useTranslations('admin.common');

  const [events, setEvents] = useState<GuestEvent[]>(initialEvents);
  const [filter, setFilter] = useState<EventFilter>('all');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState<LocalizedString>({});
  const [speakerName, setSpeakerName] = useState<LocalizedString>({});
  const [shortNote, setShortNote] = useState<LocalizedString>({});
  const [speakerImage, setSpeakerImage] = useState<string | null>(null);
  const [startsAtLocal, setStartsAtLocal] = useState('');
  const [recordedVideoUrl, setRecordedVideoUrl] = useState('');
  const [isPublished, setIsPublished] = useState(true);
  const [success, setSuccess] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  function resetForm() {
    setEditingId(null);
    setTitle({});
    setSpeakerName({});
    setShortNote({});
    setSpeakerImage(null);
    setStartsAtLocal('');
    setRecordedVideoUrl('');
    setIsPublished(true);
    setError(null);
  }

  function startEdit(item: GuestEvent) {
    setEditingId(item.id);
    setTitle({ ...item.title });
    setSpeakerName({ ...item.speakerName });
    setShortNote({ ...item.shortNote });
    setSpeakerImage(item.speakerImage);
    setStartsAtLocal(toIstanbulDateTimeLocal(item.startsAtEpoch));
    setRecordedVideoUrl(item.recordedVideoUrl ?? '');
    setIsPublished(item.isPublished);
    setSuccess(null);
    setError(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  async function refresh() {
    const res = await fetch('/api/admin/events');
    if (res.ok) {
      const data = (await res.json()) as { events: GuestEvent[] };
      setEvents(data.events);
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setSuccess(null);
    setSaving(true);

    try {
      const startsAtIso = `${startsAtLocal}:00+03:00`;
      const response = await fetch(
        editingId ? `/api/admin/events/${editingId}` : '/api/admin/events',
        {
          method: editingId ? 'PATCH' : 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            title,
            speakerName,
            shortNote,
            speakerImage,
            startsAtIso,
            recordedVideoUrl: recordedVideoUrl.trim() || null,
            isPublished,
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

  async function handleTogglePublish(item: GuestEvent) {
    setError(null);
    setSuccess(null);
    const response = await fetch(`/api/admin/events/${item.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ isPublished: !item.isPublished }),
    });
    if (response.ok) {
      await refresh();
    } else {
      setError(t('saveError'));
    }
  }

  async function handleDelete(id: string) {
    if (!window.confirm(t('deleteConfirm'))) {
      return;
    }
    setError(null);
    setSuccess(null);
    const response = await fetch(`/api/admin/events/${id}`, {
      method: 'DELETE',
    });
    if (response.ok) {
      if (editingId === id) {
        resetForm();
      }
      await refresh();
    } else {
      setError(t('deleteError'));
    }
  }

  const filteredEvents = events.filter((item) => {
    const upcoming = isEventUpcoming(item.startsAtEpoch);
    if (filter === 'upcoming') {
      return upcoming;
    }
    if (filter === 'archived') {
      return !upcoming;
    }
    if (filter === 'drafts') {
      return !item.isPublished;
    }
    return true;
  });

  const filters: Array<{ key: EventFilter; label: string }> = [
    { key: 'all', label: t('filterAll') },
    { key: 'upcoming', label: t('filterUpcoming') },
    { key: 'archived', label: t('filterArchived') },
    { key: 'drafts', label: t('filterDrafts') },
  ];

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
          label={t('speakerNameLabel')}
          value={speakerName}
          onChange={setSpeakerName}
          required
        />
        <LocalizedFieldGroup
          label={t('shortNoteLabel')}
          value={shortNote}
          onChange={setShortNote}
          multiline
          required
        />
        <ImageUploader
          label={t('speakerImageLabel')}
          value={speakerImage}
          onChange={setSpeakerImage}
        />

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="text-navy-950 block text-xs font-bold">
              {t('startDateTimeLabel')}
            </label>
            <input
              type="datetime-local"
              dir="ltr"
              required
              value={startsAtLocal}
              onChange={(e) => setStartsAtLocal(e.target.value)}
              className="border-border-subtle text-navy-950 focus:border-gold-500 focus:ring-gold-500/20 mt-1.5 w-full rounded-xl border bg-white px-3 py-2 text-sm transition focus:ring-2 focus:outline-none"
            />
          </div>
          <div>
            <label className="text-navy-950 block text-xs font-bold">
              {t('recordedVideoUrlLabel')}
            </label>
            <input
              type="url"
              dir="ltr"
              placeholder={t('videoUrlPlaceholder')}
              value={recordedVideoUrl}
              onChange={(e) => setRecordedVideoUrl(e.target.value)}
              className="border-border-subtle text-navy-950 focus:border-gold-500 focus:ring-gold-500/20 mt-1.5 w-full rounded-xl border bg-white px-3 py-2 text-sm transition focus:ring-2 focus:outline-none"
            />
          </div>
        </div>

        <label className="border-border-subtle flex cursor-pointer items-start gap-3 rounded-xl border bg-surface/50 p-3.5">
          <input
            type="checkbox"
            checked={isPublished}
            onChange={(e) => setIsPublished(e.target.checked)}
            className="mt-0.5 h-4 w-4 rounded accent-navy-950"
          />
          <span className="text-start">
            <span className="text-navy-950 block text-sm font-semibold">
              {t('publishedLabel')}
            </span>
            <span className="text-navy-800/65 block text-xs">
              {t('publishedHint')}
            </span>
          </span>
        </label>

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

      {/* Filter & List */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-navy-950 text-lg font-bold">
            {t('savedCount', { count: filteredEvents.length })}
          </h2>

          <div className="flex flex-wrap gap-1.5">
            {filters.map((item) => {
              const active = filter === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setFilter(item.key)}
                  className={cn(
                    'rounded-full border px-3.5 py-1.5 text-xs font-semibold transition',
                    active
                      ? 'border-navy-950 bg-navy-950 text-gold-400'
                      : 'border-border-subtle text-navy-900 hover:border-gold-500 bg-white',
                  )}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        {filteredEvents.length === 0 ? (
          <p className="border-border-subtle text-navy-800/70 rounded-2xl border bg-white p-8 text-center text-sm">
            {t('empty')}
          </p>
        ) : (
          <div className="space-y-3">
            {filteredEvents.map((item) => {
              const upcoming = isEventUpcoming(item.startsAtEpoch);
              const displayTitle =
                resolveLocaleText(item.title, locale) || item.id;
              const displaySpeaker = resolveLocaleText(
                item.speakerName,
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
                    {item.speakerImage ? (
                      <img
                        src={resolveImageSrc(item.speakerImage)}
                        alt={displayTitle}
                        className="ring-gold-500/35 h-14 w-14 shrink-0 rounded-xl object-cover ring-1"
                      />
                    ) : (
                      <div className="bg-navy-950/5 text-navy-800/45 flex h-14 w-14 shrink-0 items-center justify-center rounded-xl">
                        <Calendar className="h-6 w-6" aria-hidden="true" />
                      </div>
                    )}

                    <div className="min-w-0 space-y-1 text-start">
                      <p className="text-navy-950 truncate text-sm font-bold sm:text-base">
                        {displayTitle}
                      </p>
                      <p className="text-navy-800/70 truncate text-xs">
                        {displaySpeaker}
                        {displaySpeaker ? ' · ' : ''}
                        <span dir="ltr">
                          {formatIstanbulDateTime(item.startsAtEpoch, locale)}
                        </span>
                      </p>
                      <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                        <span
                          className={cn(
                            'rounded-full border px-2 py-0.5 text-[10px] font-bold',
                            upcoming
                              ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                              : 'border-slate-200 bg-slate-100 text-slate-600',
                          )}
                        >
                          {upcoming ? t('badgeUpcoming') : t('badgeArchived')}
                        </span>
                        <span
                          className={cn(
                            'rounded-full border px-2 py-0.5 text-[10px] font-bold',
                            item.isPublished
                              ? 'border-gold-500/40 bg-gold-100 text-navy-950'
                              : 'border-amber-200 bg-amber-50 text-amber-800',
                          )}
                        >
                          {item.isPublished
                            ? t('badgePublished')
                            : t('badgeDraft')}
                        </span>
                        {item.recordedVideoUrl && (
                          <span className="inline-flex items-center gap-1 rounded-full border border-blue-200 bg-blue-50 px-2 py-0.5 text-[10px] font-bold text-blue-800">
                            <Video className="h-3 w-3" aria-hidden="true" />
                            <span>{t('videoAttached')}</span>
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex shrink-0 flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleTogglePublish(item)}
                      className="border-border-subtle text-navy-900 hover:bg-surface inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition"
                    >
                      {item.isPublished ? (
                        <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : (
                        <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                      <span>
                        {item.isPublished
                          ? t('toggleUnpublish')
                          : t('togglePublish')}
                      </span>
                    </button>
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
