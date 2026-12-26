import { Play, Video } from 'lucide-react';
import { GuestScholarsCard } from '@/components/home/GuestScholarsCard';
import { StarBadge } from '@/components/ui/ornaments';
import { Link } from '@/i18n/navigation';
import type { SupportedLocale } from '@/services/domain/locale-fallback';
import type { RecentVideoItem } from '@/services/integrations/youtube-rss-adapter';

/**
 * Recent recorded lectures strip (Editorial Video Shelf) with featured
 * spotlight and graceful degradation when the RSS feed is empty.
 */
export function RecentLecturesStrip({
  items,
  locale,
}: {
  items: RecentVideoItem[];
  locale: SupportedLocale;
}) {
  const heading =
    locale === 'ar'
      ? 'منبرٌ علميّ يلتقي فيه العلماء وطلبة العلم'
      : locale === 'tr'
        ? 'Alimlerin ve İlim Talebelerinin Buluştuğu Kürsü'
        : 'A Scholarly Platform Where Scholars & Students Meet';
  const featuredLabel =
    locale === 'ar'
      ? 'محاضرة مختارة'
      : locale === 'tr'
        ? 'Öne Çıkan Sohbet'
        : 'Featured Lecture';
  const featuredText =
    locale === 'ar'
      ? 'درس «سكرات الموت» — د. أحمد شاكر (أكثر من 160 ألف مشاهدة على يوتيوب)'
      : locale === 'tr'
        ? '«Sekerât-ı Mevt» Sohbeti — Dr. Ahmed Şakir (YouTube’da 160 bini aşkın izlenme)'
        : '"Sakarat al-Mawt" Lecture — Dr. Ahmad Shaker (160K+ views on YouTube)';
  const cta =
    locale === 'ar'
      ? 'تصفّح أرشيف المحاضرات والاستضافات القادمة ←'
      : locale === 'tr'
        ? 'Sohbet arşivini ve yaklaşan konukları incele ←'
        : 'Browse lecture archive & upcoming guests ←';

  return (
    <section className="space-y-6 text-start">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gold-100 text-gold-600">
            <Video className="h-5 w-5" aria-hidden="true" />
          </span>
          <h2 className="text-2xl font-semibold text-navy-950">{heading}</h2>
        </div>
        <Link
          href="/programs#archive"
          className="inline-flex min-h-11 items-center text-sm font-semibold text-gold-600 hover:underline"
        >
          {cta}
        </Link>
      </div>

      <div className="flex items-center gap-4 rounded-2xl border border-gold-500/40 bg-gold-100/70 p-4 text-sm text-navy-950 sm:p-5">
        <StarBadge
          size={42}
          variant="filled"
          className="text-gold-500"
          contentClassName="text-navy-950"
        >
          <Play className="h-4 w-4 fill-current" aria-hidden="true" />
        </StarBadge>
        <p className="leading-relaxed">
          <span className="font-bold text-navy-950">{featuredLabel}: </span>
          <span>{featuredText}</span>
        </p>
      </div>

      {items.length > 0 && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((video) => (
            <a
              key={video.id}
              href={video.videoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group overflow-hidden rounded-2xl border border-border-subtle bg-white transition hover:-translate-y-0.5 hover:border-gold-500/60 hover:shadow-md"
            >
              <div className="relative overflow-hidden">
                <img
                  src={video.thumbnailUrl}
                  alt={video.title}
                  className="aspect-video w-full object-cover transition duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-navy-950/20 opacity-0 transition group-hover:opacity-100">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gold-500 text-navy-950 shadow-md">
                    <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                  </span>
                </div>
              </div>
              <p className="line-clamp-2 p-3.5 text-sm font-medium text-navy-950 group-hover:text-gold-600">
                {video.title}
              </p>
            </a>
          ))}
        </div>
      )}

      <GuestScholarsCard locale={locale} />
    </section>
  );
}
