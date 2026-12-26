'use client';

import { useState, type FormEvent } from 'react';
import { ImageUploader } from '@/components/admin/ImageUploader';
import { LocalizedFieldGroup } from '@/components/admin/LocalizedFieldGroup';
import type {
  LectureSeries,
  SeriesStatus,
  SeriesTimingMode,
} from '@/db/repositories/series-repo';
import type { LocalizedString } from '@/services/domain/locale-fallback';

/**
 * Mobile-friendly CRUD manager for weekly Lecture Series.
 */
export function SeriesManager({
  initialSeries,
}: {
  initialSeries: LectureSeries[];
}) {
  const [seriesList, setSeriesList] = useState<LectureSeries[]>(initialSeries);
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
  const [error, setError] = useState<string | null>(null);

  async function refresh() {
    const res = await fetch('/api/admin/series');
    if (res.ok) {
      const data = (await res.json()) as { series: LectureSeries[] };
      setSeriesList(data.series);
    }
  }

  async function handleCreate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setSaving(true);
    try {
      const response = await fetch('/api/admin/series', {
        method: 'POST',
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
      });
      if (!response.ok) {
        setError('Failed to create lecture series. Check required fields.');
        return;
      }
      setTitle({});
      setTeacherName({});
      setDescription({});
      setCoverImage(null);
      setFixedTime('');
      setPlaylistUrl('');
      await refresh();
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
    if (!window.confirm('Delete this lecture series permanently?')) {
      return;
    }
    const response = await fetch(`/api/admin/series/${id}`, {
      method: 'DELETE',
    });
    if (response.ok) {
      await refresh();
    }
  }

  return (
    <div className="space-y-8">
      <form
        onSubmit={handleCreate}
        className="space-y-4 rounded-xl border border-border-subtle bg-white p-5"
      >
        <h2 className="text-lg font-semibold text-navy-950">
          Add Lecture Series
        </h2>
        <LocalizedFieldGroup label="Title" value={title} onChange={setTitle} />
        <LocalizedFieldGroup
          label="Teacher Name"
          value={teacherName}
          onChange={setTeacherName}
        />
        <LocalizedFieldGroup
          label="Description"
          value={description}
          onChange={setDescription}
          multiline
        />
        <ImageUploader
          label="Cover Image"
          value={coverImage}
          onChange={setCoverImage}
        />
        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label className="block text-sm font-medium text-navy-900">
              Day of Week (0=Sun)
            </label>
            <input
              type="number"
              min={0}
              max={6}
              value={dayOfWeek}
              onChange={(e) => setDayOfWeek(Number(e.target.value))}
              className="mt-1 w-full rounded-md border border-border-subtle px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-navy-900">
              Timing Mode
            </label>
            <select
              value={timingMode}
              onChange={(e) =>
                setTimingMode(e.target.value as SeriesTimingMode)
              }
              className="mt-1 w-full rounded-md border border-border-subtle bg-white px-3 py-2 text-sm"
            >
              <option value="AfterMaghrib">After Maghrib</option>
              <option value="AfterIsha">After Isha</option>
              <option value="FixedTime">Fixed Time</option>
            </select>
          </div>
          {timingMode === 'FixedTime' && (
            <div>
              <label className="block text-sm font-medium text-navy-900">
                Fixed Time (HH:mm)
              </label>
              <input
                type="time"
                required
                value={fixedTime}
                onChange={(e) => setFixedTime(e.target.value)}
                className="mt-1 w-full rounded-md border border-border-subtle px-3 py-2 text-sm"
              />
            </div>
          )}
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label className="block text-sm font-medium text-navy-900">
              Playlist URL
            </label>
            <input
              type="url"
              value={playlistUrl}
              onChange={(e) => setPlaylistUrl(e.target.value)}
              className="mt-1 w-full rounded-md border border-border-subtle px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-navy-900">
              Status
            </label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as SeriesStatus)}
              className="mt-1 w-full rounded-md border border-border-subtle bg-white px-3 py-2 text-sm"
            >
              <option value="Active">Active</option>
              <option value="Paused">Paused</option>
              <option value="Hidden">Hidden</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-navy-900">
              Display Order
            </label>
            <input
              type="number"
              min={0}
              value={displayOrder}
              onChange={(e) => setDisplayOrder(Number(e.target.value))}
              className="mt-1 w-full rounded-md border border-border-subtle px-3 py-2 text-sm"
            />
          </div>
        </div>
        {error && <p className="text-sm text-red-700">{error}</p>}
        <button
          type="submit"
          disabled={saving}
          className="rounded-md bg-navy-900 px-4 py-2 text-sm font-semibold text-white disabled:opacity-50"
        >
          {saving ? 'Saving...' : 'Create Series'}
        </button>
      </form>

      <div className="space-y-3">
        {seriesList.map((item) => (
          <div
            key={item.id}
            className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border-subtle bg-white p-4"
          >
            <div>
              <p className="font-semibold text-navy-950">
                {item.title.ar ?? item.title.tr ?? item.title.en ?? item.id}
              </p>
              <p className="text-xs text-navy-800/75">
                Order: {item.displayOrder} · {item.timingMode}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <select
                value={item.status}
                onChange={(e) =>
                  handleStatusChange(item.id, e.target.value as SeriesStatus)
                }
                className="rounded border border-border-subtle bg-white px-2 py-1 text-xs"
              >
                <option value="Active">Active</option>
                <option value="Paused">Paused</option>
                <option value="Hidden">Hidden</option>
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
        ))}
      </div>
    </div>
  );
}
