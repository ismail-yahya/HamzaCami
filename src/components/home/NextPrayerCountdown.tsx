'use client';

import { Clock } from 'lucide-react';
import { useEffect, useState } from 'react';

export interface PrayerTargetEpoch {
  key: string;
  label: string;
  epochMs: number;
}

function formatRemaining(ms: number): string {
  const totalSeconds = Math.max(0, Math.floor(ms / 1000));
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

/**
 * Live UTC-epoch countdown island displaying time until the next Istanbul prayer.
 */
export function NextPrayerCountdown({
  targets,
  nextLabel,
}: {
  targets: PrayerTargetEpoch[];
  nextLabel: string;
}) {
  const [nowMs, setNowMs] = useState<number | null>(null);

  useEffect(() => {
    const initId = window.setTimeout(() => {
      setNowMs(Date.now());
    }, 0);
    const id = window.setInterval(() => {
      setNowMs(Date.now());
    }, 1000);
    return () => {
      window.clearTimeout(initId);
      window.clearInterval(id);
    };
  }, []);

  if (nowMs === null) {
    return null;
  }

  const next = targets.find((target) => target.epochMs > nowMs) ?? null;
  if (!next) {
    return null;
  }

  return (
    <div className="inline-flex items-center gap-2.5 rounded-full border border-gold-400/40 bg-gold-500/15 px-4 py-2 text-xs font-semibold text-gold-400 shadow-xs sm:text-sm">
      <Clock className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span>
        {nextLabel}: {next.label}
      </span>
      <span dir="ltr" className="font-mono tabular-nums">
        {formatRemaining(next.epochMs - nowMs)}
      </span>
    </div>
  );
}
