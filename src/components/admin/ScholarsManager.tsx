'use client';

import { useState, type FormEvent } from 'react';
import { ImageUploader } from '@/components/admin/ImageUploader';
import { LocalizedFieldGroup } from '@/components/admin/LocalizedFieldGroup';
import type { GuestScholar } from '@/db/repositories/scholars-repo';
import type { LocalizedString } from '@/services/domain/locale-fallback';

function resolveImageSrc(image: string): string {
  return image.startsWith('/') || image.startsWith('http')
    ? image
    : `/api/uploads/${image}`;
}

/**
 * Mobile-friendly Admin CRUD manager for visiting guest scholars
 * (guest name and guest photo only).
 */
export function ScholarsManager({
  initialScholars,
}: {
  initialScholars: GuestScholar[];
}) {
  const [scholars, setScholars] = useState<GuestScholar[]>(initialScholars);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [name, setName] = useState<LocalizedString>({ ar: '', tr: '', en: '' });
  const [image, setImage] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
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
    setError(null);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setSaving(true);

    const payload = {
      name,
      image,
    };

    try {
      const response = await fetch(
        editingId ? `/api/admin/scholars/${editingId}` : '/api/admin/scholars',
        {
          method: editingId ? 'PATCH' : 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        },
      );

      const data = (await response.json()) as {
        scholar?: GuestScholar;
        error?: { message?: string };
      };

      if (!response.ok || !data.scholar) {
        setError(data.error?.message ?? 'Failed to save guest scholar');
        return;
      }

      const saved = data.scholar;
      setScholars((prev) =>
        editingId
          ? prev.map((item) => (item.id === editingId ? saved : item))
          : [...prev, saved],
      );
      resetForm();
    } catch {
      setError('Unable to save guest scholar');
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    setError(null);
    try {
      const response = await fetch(`/api/admin/scholars/${id}`, {
        method: 'DELETE',
      });
      if (!response.ok) {
        setError('Failed to delete guest scholar');
        return;
      }
      setScholars((prev) => prev.filter((item) => item.id !== id));
      if (editingId === id) {
        resetForm();
      }
    } catch {
      setError('Unable to delete guest scholar');
    }
  }

  return (
    <div className="space-y-8">
      <form
        onSubmit={handleSubmit}
        className="border-border-subtle space-y-4 rounded-xl border bg-white p-5 shadow-xs"
      >
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-navy-950 text-lg font-semibold">
            {editingId ? 'Edit Guest Scholar' : 'Add Guest Scholar'}
          </h2>
          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="border-border-subtle text-navy-900 hover:bg-surface rounded border px-3 py-1 text-xs font-medium"
            >
              Cancel Edit
            </button>
          )}
        </div>

        <LocalizedFieldGroup
          label="Guest Name"
          value={name}
          onChange={setName}
          maxLength={120}
        />

        <ImageUploader label="Guest Photo" value={image} onChange={setImage} />

        {error && (
          <p
            role="alert"
            className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-700"
          >
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={saving}
          className="bg-navy-900 hover:bg-navy-800 rounded-md px-5 py-2 text-sm font-semibold text-white transition disabled:opacity-50"
        >
          {saving ? 'Saving...' : editingId ? 'Update Scholar' : 'Add Scholar'}
        </button>
      </form>

      <div className="space-y-3">
        <h2 className="text-navy-950 text-lg font-semibold">
          Saved Scholars ({scholars.length})
        </h2>

        {scholars.length === 0 ? (
          <p className="border-border-subtle text-navy-800/75 rounded-xl border bg-white p-6 text-sm">
            No guest scholars added yet.
          </p>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {scholars.map((scholar) => {
              const displayName =
                scholar.name.ar || scholar.name.tr || scholar.name.en || '—';
              return (
                <article
                  key={scholar.id}
                  className="border-border-subtle flex items-center justify-between gap-3 rounded-xl border bg-white p-4"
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
                    <div className="min-w-0">
                      <p className="text-navy-950 truncate text-sm font-semibold">
                        {displayName}
                      </p>
                      {(scholar.name.tr || scholar.name.en) && (
                        <p className="text-navy-800/65 truncate text-xs">
                          {[scholar.name.tr, scholar.name.en]
                            .filter(Boolean)
                            .join(' • ')}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => startEdit(scholar)}
                      className="border-border-subtle text-navy-900 hover:bg-surface rounded border px-2.5 py-1 text-xs font-medium"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(scholar.id)}
                      className="rounded border border-red-200 px-2.5 py-1 text-xs font-medium text-red-700 hover:bg-red-50"
                    >
                      Delete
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
