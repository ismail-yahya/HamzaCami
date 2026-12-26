'use client';

import {
  AlertCircle,
  ImageIcon,
  Loader2,
  Trash2,
  Upload,
} from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useRef, useState, type ChangeEvent } from 'react';

/**
 * Reusable mobile-friendly WebP image uploader wired to `POST /api/admin/uploads`.
 */
export function ImageUploader({
  value,
  onChange,
  label,
}: {
  value: string | null;
  onChange: (filename: string | null) => void;
  label: string;
}) {
  const t = useTranslations('admin.common');
  const inputRef = useRef<HTMLInputElement>(null);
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
        setError(data.error?.message ?? t('uploadFailed'));
        return;
      }

      onChange(data.filename);
    } catch {
      setError(t('uploadNetworkError'));
    } finally {
      setUploading(false);
      if (inputRef.current) {
        inputRef.current.value = '';
      }
    }
  }

  return (
    <div className="space-y-2">
      <label className="text-navy-950 block text-xs font-bold">{label}</label>
      <div className="border-border-subtle flex flex-wrap items-center gap-4 rounded-2xl border border-dashed bg-surface/50 p-4">
        {value ? (
          <img
            src={
              value.startsWith('/') || value.startsWith('http')
                ? value
                : `/api/uploads/${value}`
            }
            alt={label}
            className="ring-gold-500/40 h-20 w-20 shrink-0 rounded-xl object-cover ring-1"
          />
        ) : (
          <div className="bg-navy-950/5 text-navy-800/40 flex h-20 w-20 shrink-0 items-center justify-center rounded-xl">
            <ImageIcon className="h-7 w-7" aria-hidden="true" />
          </div>
        )}

        <div className="min-w-0 flex-1 space-y-2">
          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            disabled={uploading}
            onChange={handleFileChange}
            className="hidden"
          />
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              disabled={uploading}
              onClick={() => inputRef.current?.click()}
              className="bg-navy-950 hover:bg-navy-800 inline-flex min-h-9 items-center gap-1.5 rounded-lg px-3.5 text-xs font-semibold text-white transition disabled:opacity-50"
            >
              {uploading ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
              ) : (
                <Upload className="text-gold-400 h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span>
                {uploading
                  ? t('uploading')
                  : value
                    ? t('changeImage')
                    : t('uploadImage')}
              </span>
            </button>

            {value && (
              <button
                type="button"
                onClick={() => onChange(null)}
                className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-red-200 bg-white px-3 text-xs font-semibold text-red-700 transition hover:bg-red-50"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t('remove')}</span>
              </button>
            )}
          </div>
          <p className="text-navy-800/60 text-[11px]">{t('imageHint')}</p>
        </div>
      </div>

      {error && (
        <p
          role="alert"
          className="flex items-center gap-1.5 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700"
        >
          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </p>
      )}
    </div>
  );
}
