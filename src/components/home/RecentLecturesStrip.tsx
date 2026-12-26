import {
  ArrowRight,
  Calendar,
  ExternalLink,
  Eye,
  Play,
  PlayCircle,
  Sparkles,
  User,
  Video,
} from 'lucide-react';
import { getTranslations } from 'next-intl/server';
import { GuestScholarsCard } from '@/components/home/GuestScholarsCard';
import {
  CornerFiligree,
  GeometricBorderBand,
  GeometricPatternBg,
  OrnamentHalo,
  StarBadge,
} from '@/components/ui/ornaments';
import type { GuestScholar } from '@/db/repositories/scholars-repo';
import { Link } from '@/i18n/navigation';
import type { SupportedLocale } from '@/services/domain/locale-fallback';
import type { RecentVideoItem } from '@/services/integrations/youtube-rss-adapter';

interface ParsedVideoTitle {
  mainTitle: string;
  speaker: string | null;
  seriesTag: string | null;
}

function parseVideoTitle(rawTitle: string): ParsedVideoTitle {
  const parts = rawTitle
    .split('|')
    .map((part) => part.trim())
    .filter((part) => part.length > 0);

  if (parts.length >= 2) {
    const mainTitle = parts[0]!;
    const speaker = parts[1]!;
    const third = parts[2];
    const seriesTag = third && !/^\d+$/.test(third) ? third : null;
    return { mainTitle, speaker, seriesTag };
  }

  return {
    mainTitle: rawTitle.trim(),
    speaker: null,
    seriesTag: null,
  };
}

function formatVideoDate(
  isoDate: string,
  locale: SupportedLocale,
): string | null {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) {
    return null;
  }

  const intlLocale =
    locale === 'ar' ? 'ar-EG' : locale === 'tr' ? 'tr-TR' : 'en-US';
  return new Intl.DateTimeFormat(intlLocale, {
    day: 'numeric',
    month: 'short',
    timeZone: 'Europe/Istanbul',
  }).format(date);
}

function buildFeaturedSearchUrl(channelUrl: string): string {
  const trimmed = channelUrl.replace(/\/+$/, '');
  if (/youtube\.com/i.test(trimmed)) {
    return `${trimmed}/search?query=${encodeURIComponent('سكرات الموت أحمد شاكر')}`;
  }
  return channelUrl;
}

/**
 * Recent recorded lectures section (Direction 1: Editorial 2x2 YouTube Video Cards
 * + Royal Navy Featured Spotlight + Harmonized Guest Scholars Strip).
 */
export async function RecentLecturesStrip({
  items,
  locale,
  scholars = [],
  youtubeChannelUrl = 'https://www.youtube.com/@hamzacami',
}: {
  items: RecentVideoItem[];
  locale: SupportedLocale;
  scholars?: GuestScholar[];
  youtubeChannelUrl?: string;
}) {
  const t = await getTranslations({ locale, namespace: 'home.lectures' });
  const featuredUrl = buildFeaturedSearchUrl(youtubeChannelUrl);

  return (
    <section className="space-y-6 text-start">
      {/* 1. Editorial Section Header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex items-start gap-3.5">
          <StarBadge
            size={44}
            variant="double-ring"
            className="text-gold-500 mt-0.5"
            contentClassName="text-navy-950"
          >
            <Video className="h-4 w-4" aria-hidden="true" />
          </StarBadge>
          <div>
            <h2 className="text-navy-950 text-2xl font-black tracking-tight sm:text-3xl">
              {t('heading')}
            </h2>
            <p className="text-navy-950/70 mt-1 max-w-2xl text-sm">
              {t('subtitle')}
            </p>
          </div>
        </div>

        <Link
          href="/programs#archive"
          className="border-navy-950/15 text-navy-950 hover:border-navy-950 hover:bg-navy-950 inline-flex min-h-11 items-center gap-2 rounded-full border-2 bg-white px-5 text-sm font-bold shadow-xs transition hover:text-white"
        >
          <span>{t('archiveCta')}</span>
          <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
        </Link>
      </div>

      {/* 2. Royal Navy Featured Lecture Spotlight */}
      <article className="border-gold-500/40 bg-navy-950 relative overflow-hidden rounded-3xl border text-white shadow-[0_20px_50px_-20px_rgba(10,22,40,0.28)]">
        <GeometricBorderBand
          variant="diamonds"
          height={5}
          className="text-gold-400/35"
        />
        <GeometricPatternBg
          pattern="mashrabiya"
          opacity={0.05}
          fade="radial"
          className="text-gold-400"
        />
        <CornerFiligree
          corners="diagonal"
          variant="geometric"
          size={24}
          className="text-gold-400/35"
        />

        <div className="relative z-10 flex flex-col gap-5 p-5 sm:p-7 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-4 sm:gap-5">
            <OrnamentHalo
              size={72}
              innerScale={0.82}
              className="text-gold-400/65"
            >
              <div className="bg-gold-500 text-navy-950 flex h-11 w-11 items-center justify-center rounded-full shadow-lg">
                <Play className="h-5 w-5 fill-current" aria-hidden="true" />
              </div>
            </OrnamentHalo>

            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="border-gold-400/35 bg-gold-500/15 text-gold-400 inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t('featuredBadge')}</span>
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-semibold text-white/90">
                  <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t('featuredViews')}</span>
                </span>
              </div>

              <h3 className="text-lg leading-snug font-black text-white sm:text-xl">
                {t('featuredTitle')}
              </h3>

              <p className="flex items-center gap-2 text-sm font-medium text-white/80">
                <User
                  className="text-gold-400 h-4 w-4 shrink-0"
                  aria-hidden="true"
                />
                <span>{t('featuredSpeaker')}</span>
              </p>
            </div>
          </div>

          <a
            href={featuredUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gold-500 text-navy-950 hover:bg-gold-400 inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-full px-6 text-sm font-bold shadow-sm transition hover:-translate-y-0.5"
          >
            <Play className="h-4 w-4 fill-current" aria-hidden="true" />
            <span>{t('featuredCta')}</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </article>

      {/* 3. Editorial 2x2 YouTube Video Cards */}
      {items.length > 0 && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            <p className="text-navy-950/80 text-sm font-bold">
              {t('latestLabel')}
            </p>
            <a
              href={youtubeChannelUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="border-border-subtle text-navy-950 hover:border-navy-950 hover:bg-navy-950 hover:text-gold-400 inline-flex min-h-10 items-center gap-1.5 rounded-full border bg-white px-4 text-xs font-bold transition"
            >
              <span>{t('channelCta')}</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {items.map((video) => {
              const parsed = parseVideoTitle(video.title);
              const publishedDate = formatVideoDate(video.publishedAt, locale);

              return (
                <a
                  key={video.id}
                  href={video.videoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group border-border-subtle hover:border-gold-500/60 relative flex flex-col overflow-hidden rounded-3xl border bg-white text-start shadow-[0_10px_30px_-15px_rgba(10,22,40,0.08)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_44px_-18px_rgba(10,22,40,0.18)]"
                >
                  {/* Thumbnail Stage */}
                  <div className="bg-navy-950 relative aspect-video w-full overflow-hidden">
                    <img
                      src={video.thumbnailUrl}
                      alt={video.title}
                      loading="lazy"
                      className="h-full w-full scale-[1.03] object-cover transition-transform duration-500 group-hover:scale-[1.08]"
                    />
                    <div
                      aria-hidden="true"
                      className="from-navy-950/70 via-navy-950/15 to-navy-950/25 pointer-events-none absolute inset-0 bg-gradient-to-t"
                    />

                    {/* Top-start YouTube Pill */}
                    <span className="bg-navy-950/85 absolute start-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1 text-xs font-bold text-white">
                      <Play
                        className="fill-gold-400 text-gold-400 h-3 w-3"
                        aria-hidden="true"
                      />
                      <span>{t('youtubeTag')}</span>
                    </span>

                    {/* Top-end Published Date Pill */}
                    {publishedDate && (
                      <span className="border-gold-400/25 bg-navy-950/85 text-gold-400 absolute end-3 top-3 inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold tabular-nums">
                        <Calendar className="h-3 w-3" aria-hidden="true" />
                        <span>{publishedDate}</span>
                      </span>
                    )}

                    {/* Always-visible Play Cue */}
                    <span className="bg-gold-500 text-navy-950 ring-navy-950/40 group-hover:bg-gold-400 absolute end-3 bottom-3 flex h-12 w-12 items-center justify-center rounded-full shadow-lg ring-4 transition-transform duration-300 group-hover:scale-110">
                      <Play
                        className="h-5 w-5 fill-current"
                        aria-hidden="true"
                      />
                    </span>

                    {/* Bottom Gold Hairline */}
                    <div
                      aria-hidden="true"
                      className="via-gold-400/70 pointer-events-none absolute inset-x-0 bottom-0 h-0.5 bg-gradient-to-r from-transparent to-transparent"
                    />
                  </div>

                  {/* Editorial Content Body */}
                  <div className="relative flex flex-1 flex-col justify-between gap-4 p-5 sm:p-6">
                    <CornerFiligree
                      corners="diagonal"
                      variant="geometric"
                      size={20}
                      className="text-gold-500/20 group-hover:text-gold-500/45 transition"
                    />

                    <div className="relative z-10 space-y-2.5">
                      {(parsed.speaker || parsed.seriesTag) && (
                        <div className="flex flex-wrap items-center gap-2">
                          {parsed.speaker && (
                            <span className="border-gold-500/35 bg-gold-100/80 text-navy-950 inline-flex max-w-full items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold">
                              <User
                                className="text-gold-600 h-3.5 w-3.5 shrink-0"
                                aria-hidden="true"
                              />
                              <span className="truncate">{parsed.speaker}</span>
                            </span>
                          )}
                          {parsed.seriesTag && (
                            <span className="border-border-subtle bg-surface text-navy-950/75 inline-flex max-w-full items-center rounded-full border px-3 py-1 text-xs font-semibold">
                              <span className="truncate">
                                {parsed.seriesTag}
                              </span>
                            </span>
                          )}
                        </div>
                      )}

                      <h3 className="text-navy-950 group-hover:text-navy-700 line-clamp-2 text-base leading-snug font-extrabold transition-colors sm:text-lg">
                        {parsed.mainTitle}
                      </h3>
                    </div>

                    <div className="border-border-subtle/80 relative z-10 flex items-center justify-between gap-3 border-t pt-3.5">
                      <span className="text-navy-950 inline-flex items-center gap-2 text-xs font-bold">
                        <PlayCircle
                          className="text-gold-600 h-4 w-4"
                          aria-hidden="true"
                        />
                        <span>{t('watchOnYoutube')}</span>
                      </span>
                      <span className="bg-surface text-navy-950 group-hover:bg-navy-950 group-hover:text-gold-400 flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition">
                        <ExternalLink
                          className="h-3.5 w-3.5"
                          aria-hidden="true"
                        />
                      </span>
                    </div>
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      )}

      {/* 4. Harmonized Guest Scholars Strip */}
      <GuestScholarsCard
        locale={locale}
        scholars={scholars}
        heading={t('scholarsHeading')}
      />
    </section>
  );
}
