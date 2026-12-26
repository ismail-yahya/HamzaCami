import fs from 'node:fs';
import path from 'node:path';
import { XMLParser } from 'fast-xml-parser';
import { z } from 'zod';
import { getEnv } from '@/lib/env';
import { logger } from '@/lib/logger';

const MEMORY_TTL_MS = 2 * 60 * 60 * 1000;

const VideoItemSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  thumbnailUrl: z.string().url(),
  videoUrl: z.string().url(),
  publishedAt: z.string().min(1),
});

/** Normalized recent video item from the mosque YouTube channel RSS feed. */
export type RecentVideoItem = z.infer<typeof VideoItemSchema>;

interface VideoCachePayload {
  fetchedAt: number;
  items: RecentVideoItem[];
}

let memoryCache: VideoCachePayload | null = null;

function getCacheFilePath(): string {
  const cacheDir = path.resolve(getEnv().CACHE_DIR);
  fs.mkdirSync(cacheDir, { recursive: true });
  return path.join(cacheDir, 'recent-videos.json');
}

function readDiskCache(): VideoCachePayload | null {
  try {
    const filePath = getCacheFilePath();
    if (!fs.existsSync(filePath)) {
      return null;
    }
    const raw = JSON.parse(
      fs.readFileSync(filePath, 'utf-8'),
    ) as VideoCachePayload;
    return Array.isArray(raw.items) ? raw : null;
  } catch {
    return null;
  }
}

function writeDiskCache(payload: VideoCachePayload): void {
  try {
    const filePath = getCacheFilePath();
    const tmpPath = `${filePath}.tmp`;
    fs.writeFileSync(tmpPath, JSON.stringify(payload), 'utf-8');
    fs.renameSync(tmpPath, filePath);
  } catch {
    logger.warn('youtube-rss', 'Failed to persist recent videos cache');
  }
}

interface RawAtomEntry {
  'yt:videoId'?: string;
  title?: string;
  published?: string;
  link?: { '@_href'?: string } | Array<{ '@_href'?: string }>;
}

function parseAtomFeed(xml: string): RecentVideoItem[] {
  const parser = new XMLParser({
    ignoreAttributes: false,
    attributeNamePrefix: '@_',
  });
  const doc = parser.parse(xml) as {
    feed?: { entry?: RawAtomEntry | RawAtomEntry[] };
  };
  const entries = doc.feed?.entry;
  if (!entries) {
    return [];
  }

  const list = Array.isArray(entries) ? entries : [entries];
  const items: RecentVideoItem[] = [];

  for (const entry of list.slice(0, 4)) {
    const videoId = entry['yt:videoId'];
    const title = entry.title;
    const publishedAt = entry.published ?? new Date().toISOString();
    const linkHref = Array.isArray(entry.link)
      ? entry.link[0]?.['@_href']
      : entry.link?.['@_href'];

    if (!videoId || !title) {
      continue;
    }

    const parsed = VideoItemSchema.safeParse({
      id: videoId,
      title,
      thumbnailUrl: `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
      videoUrl: linkHref ?? `https://www.youtube.com/watch?v=${videoId}`,
      publishedAt,
    });

    if (parsed.success) {
      items.push(parsed.data);
    }
  }

  return items;
}

/**
 * Fetches up to 4 latest videos from the YouTube Atom/RSS feed with 2h cache and disk fallback.
 */
export async function getRecentVideos(
  nowMs = Date.now(),
): Promise<{ items: RecentVideoItem[]; isStale: boolean }> {
  if (memoryCache && nowMs - memoryCache.fetchedAt < MEMORY_TTL_MS) {
    return { items: memoryCache.items, isStale: false };
  }

  let channelId = '';
  try {
    channelId = getEnv().YOUTUBE_CHANNEL_ID;
  } catch {
    return { items: [], isStale: true };
  }

  const url = `https://www.youtube.com/feeds/videos.xml?channel_id=${encodeURIComponent(channelId)}`;

  try {
    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        const response = await fetch(url, {
          signal: AbortSignal.timeout(5000),
        });
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }
        const xml = await response.text();
        const items = parseAtomFeed(xml);
        const payload: VideoCachePayload = { fetchedAt: nowMs, items };
        memoryCache = payload;
        writeDiskCache(payload);
        return { items, isStale: false };
      } catch (error) {
        if (attempt === 1) {
          throw error;
        }
      }
    }
  } catch {
    logger.warn(
      'youtube-rss',
      'Upstream YouTube RSS fetch failed; serving disk fallback',
    );
  }

  const fallback = memoryCache ?? readDiskCache();
  return { items: fallback?.items ?? [], isStale: true };
}
