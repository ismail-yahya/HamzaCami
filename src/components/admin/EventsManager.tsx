'use client';

import { useState, type FormEvent } from 'react';
import { ImageUploader } from '@/components/admin/ImageUploader';
import { LocalizedFieldGroup } from '@/components/admin/LocalizedFieldGroup';
import type { GuestEvent } from '@/db/repositories/events-repo';
import type { LocalizedString } from '@/services/domain/locale-fallback';

/**
 * Mobile-friendly CRUD manager for Guest Events.
 */
export function EventsManager({
  initialEvents,
}: {
  initialEvents: GuestEvent[];
}) {
  const [events, setEvents] = useState<GuestEvent[]>(initialEvents);
  const [title, setTitle] = useState<LocalizedString>({});
  const [speakerName, setSpeakerName] = useState<LocalizedString>({});
  const [shortNote, setShortNote] = useState<LocalizedString>({});
  const [speakerImage, setSpeakerImage] = useState<string | null>(null);
  const [startsAtLocal, setStartsAtLocal] = useState('');
  const [recordedVideoUrl, setRecordedVideoUrl] = useState('');
  const [isPublished, setIsPublished] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  async function refresh() {
    const res = await fetch('/api/admin/events');
    if (res.ok) {
      const data = (await res.json()) as { events: GuestEvent[] };
      setEvents(data.events);
    }
  }

  async function handleCreate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setSaving(true);

    try {
      const startsAtIso = `${startsAtLocal}:00+03:00`;
      const response = await fetch('/api/admin/events', {
        method: 'POST',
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
      });

      if (!response.ok) {
        setError('Failed to create event. Check all required fields.');
        return;
      }

      setTitle({});
      setSpeakerName({});
      setShortNote({});
      setSpeakerImage(null);
      setStartsAtLocal('');
      setRecordedVideoUrl('');
      await refresh();
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    if (!window.confirm('Delete this event permanently?')) {
      return;
    }
    const response = await fetch(`/api/admin/events/${id}`, {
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
        <h2 className="text-lg font-semibold text-navy-950">Add Guest Event</h2>
        <LocalizedFieldGroup label="Title" value={title} onChange={setTitle} />
        <LocalizedFieldGroup
          label="Speaker Name"
          value={speakerName}
          onChange={setSpeakerName}
        />
        <LocalizedFieldGroup
          label="Short Note"
          value={shortNote}
          onChange={setShortNote}
          multiline
        />
        <ImageUploader
          label="Speaker Image"
          value={speakerImage}
          onChange={setSpeakerImage}
        />
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-sm font-medium text-navy-900">
              Start Date & Time (Istanbul)
            </label>
            <input
              type="datetime-local"
              required
              value={startsAtLocal}
              onChange={(e) => setStartsAtLocal(e.target.value)}
              className="mt-1 w-full rounded-md border border-border-subtle px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-navy-900">
              Recorded Video URL (Optional)
            </label>
            <input
              type="url"
              value={recordedVideoUrl}
              onChange={(e) => setRecordedVideoUrl(e.target.value)}
              className="mt-1 w-full rounded-md border border-border-subtle px-3 py-2 text-sm"
            />
          </div>
        </div>
        <label className="flex items-center gap-2 text-sm text-navy-900">
          <input
            type="checkbox"
            checked={isPublished}
            onChange={(e) => setIsPublished(e.target.checked)}
          />
          Published
        </label>
        {error && <p className="text-sm text-red-700">{error}</p>}
        <button
          type="submit"
          disabled={saving}
          className="rounded-md bg-navy-900 px-4 py-2 text-sm font-semibold text-white disabled:opacity-50"
        >
          {saving ? 'Saving...' : 'Create Event'}
        </button>
      </form>

      <div className="space-y-3">
        {events.map((item) => (
          <div
            key={item.id}
            className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border-subtle bg-white p-4"
          >
            <div>
              <p className="font-semibold text-navy-950">
                {item.title.ar ?? item.title.tr ?? item.title.en ?? item.id}
              </p>
              <p className="text-xs text-navy-800/75">
                {item.startsAtIso} · {item.isPublished ? 'Published' : 'Draft'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => handleDelete(item.id)}
              className="rounded border border-red-200 px-3 py-1.5 text-xs font-medium text-red-700 hover:bg-red-50"
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
