'use client';

import { useState, type ChangeEvent } from 'react';

/**
 * Reusable mobile-friendly WebP image uploader wired to `POST /api/admin/uploads`.
 */
export function ImageUploader({
  value,
  onChange,
  label = 'Image',
}: {
  value: string | null;
  onChange: (filename: string | null) => void;
  label?: string;
}) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }

    setError(null);
    setUploading(true);

    try {
      const formData = new FormData();
      formData.append('file', file);
      const response = await fetch('/api/admin/uploads', {
        method: 'POST',
        body: formData,
      });

      const data = (await response.json()) as {
        filename?: string;
        error?: { message?: string };
      };

      if (!response.ok || !data.filename) {
        setError(data.error?.message ?? 'Image upload failed');
        return;
      }

      onChange(data.filename);
    } catch {
      setError('Unable to upload image');
    } finally {
      setUploading(false);
    }
  }

  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-navy-900">{label}</label>
      {value && (
        <div className="flex items-center gap-3">
          <img
            src={`/api/uploads/${value}`}
            alt={label}
            className="h-16 w-16 rounded-lg object-cover ring-1 ring-border-subtle"
          />
          <button
            type="button"
            onClick={() => onChange(null)}
            className="rounded border border-red-200 px-2.5 py-1 text-xs font-medium text-red-700 hover:bg-red-50"
          >
            Remove
          </button>
        </div>
      )}
      <input
        type="file"
        accept="image/*"
        disabled={uploading}
        onChange={handleFileChange}
        className="block w-full text-xs text-navy-800 file:me-3 file:rounded file:border-0 file:bg-navy-900 file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-white"
      />
      {uploading && <p className="text-xs text-navy-800/70">Uploading...</p>}
      {error && <p className="text-xs text-red-700">{error}</p>}
    </div>
  );
}
