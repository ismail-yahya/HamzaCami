'use client';

import {
  ArrowRight,
  Award,
  BookOpen,
  BookOpenCheck,
  CalendarDays,
  Clock,
  GraduationCap,
  HeartHandshake,
  Languages,
  MoonStar,
  ShieldCheck,
  Sparkles,
  Sun,
  Users,
  Utensils,
  Video,
} from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useEffect, useState } from 'react';
import {
  CornerFiligree,
  GeometricBorderBand,
  GeometricPatternBg,
  OrnamentDivider,
  OrnamentHalo,
  StarBadge,
} from '@/components/ui/ornaments';
import { Link } from '@/i18n/navigation';
import { cn } from '@/lib/utils';

const TAB_KEYS = ['daily', 'weekly', 'lifeEvents', 'yearly'] as const;
type TabKey = (typeof TAB_KEYS)[number];

const TAB_ICONS = {
  daily: Sun,
  weekly: CalendarDays,
  lifeEvents: HeartHandshake,
  yearly: MoonStar,
} as const;

const SERVICE_ITEMS = {
  daily: [
    {
      key: 'prayers',
      icon: Clock,
      image: '/images/prayer-rows-behind.webp',
    },
    {
      key: 'library',
      icon: BookOpen,
      image: '/images/library-wide.webp',
    },
    {
      key: 'imam',
      icon: Users,
      image: '/images/interior-mihrab-minbar.webp',
    },
  ],
  weekly: [
    {
      key: 'friday',
      icon: Languages,
      image: '/images/lecture-hall-packed.webp',
    },
    {
      key: 'youthQuran',
      icon: BookOpenCheck,
      image: '/images/youth-circle-sunbeam.webp',
    },
    {
      key: 'adultQuran',
      icon: GraduationCap,
      image: '/images/hall-through-star-screen.webp',
    },
    {
      key: 'series',
      icon: Video,
      image: '/images/lecture-recorded-camera.webp',
      href: '/programs',
    },
  ],
  lifeEvents: [
    { key: 'nikah', icon: HeartHandshake },
    { key: 'funeral', icon: ShieldCheck },
    { key: 'shahadah', icon: Sparkles },
  ],
  yearly: [
    {
      key: 'ramadan',
      icon: Utensils,
      image: '/images/iftar-outdoor-dusk.webp',
    },
    {
      key: 'taraweeh',
      icon: MoonStar,
      image: '/images/taraweeh-rows-overhead.webp',
    },
    {
      key: 'dhulHijjah',
      icon: CalendarDays,
      image: '/images/dome-calligraphy-below.webp',
    },
    {
      key: 'eids',
      icon: Sparkles,
      image: '/images/eid-crowd-balcony.webp',
    },
  ],
} as const;

/**
 * Mosque Services jump-navigation bar paired with all 4 service sections
 * stacked sequentially for effortless scrolling, plus Ijazah and Life Events CTAs.
 */
export function ServicesTabs() {
  const t = useTranslations('services');
  const [activeSection, setActiveSection] = useState<TabKey>('daily');

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const id = entry.target.id.replace('service-', '') as TabKey;
            if (TAB_KEYS.includes(id)) {
              setActiveSection(id);
            }
          }
        }
      },
      { rootMargin: '-25% 0px -60% 0px', threshold: 0 },
    );

    for (const key of TAB_KEYS) {
      const el = document.getElementById(`service-${key}`);
      if (el) {
        observer.observe(el);
      }
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div className="space-y-10">
      {/* Sticky Anchor-Jump Navigation Bar */}
      <nav
        aria-label={t('tabsLabel')}
        className="border-border-subtle grid grid-cols-2 gap-2 rounded-3xl border bg-white/95 p-2 shadow-[0_10px_30px_-15px_rgba(10,22,40,0.08)] backdrop-blur-md sm:grid-cols-4 md:sticky md:top-24 md:z-30"
      >
        {TAB_KEYS.map((tabKey) => {
          const isSelected = activeSection === tabKey;
          const Icon = TAB_ICONS[tabKey];
          return (
            <a
              key={tabKey}
              href={`#service-${tabKey}`}
              onClick={() => setActiveSection(tabKey)}
              aria-current={isSelected ? 'location' : undefined}
              className={cn(
                'flex min-h-12 items-center justify-center gap-2 rounded-2xl px-3.5 py-2.5 text-xs font-bold transition sm:text-sm',
                isSelected
                  ? 'bg-navy-950 text-white shadow-sm'
                  : 'bg-surface/75 text-navy-950 hover:bg-gold-100/70',
              )}
            >
              <Icon
                className={cn(
                  'h-4 w-4 shrink-0',
                  isSelected ? 'text-gold-400' : 'text-gold-600',
                )}
                aria-hidden="true"
              />
              <span>{t(`tabs.${tabKey}.label`)}</span>
            </a>
          );
        })}
      </nav>

      {/* All 4 Service Sections Stacked Sequentially */}
      <div className="space-y-14">
        {TAB_KEYS.map((tabKey, sectionIndex) => {
          const SectionIcon = TAB_ICONS[tabKey];
          const items = SERVICE_ITEMS[tabKey];
          const gridCols =
            items.length === 3 ? 'md:grid-cols-3' : 'md:grid-cols-2';

          return (
            <div key={tabKey} className="space-y-14">
              <section
                id={`service-${tabKey}`}
                className="scroll-mt-28 space-y-6 md:scroll-mt-44"
              >
                {/* Section Intro Header */}
                <div className="flex items-start gap-3.5 text-start">
                  <StarBadge
                    size={44}
                    variant="double-ring"
                    className="text-gold-500 mt-0.5"
                    contentClassName="text-navy-950"
                  >
                    <SectionIcon className="h-4 w-4" aria-hidden="true" />
                  </StarBadge>
                  <div>
                    <h2 className="text-navy-950 text-2xl font-black tracking-tight sm:text-3xl">
                      {t(`tabs.${tabKey}.title`)}
                    </h2>
                    <p className="text-navy-950/75 mt-1 max-w-3xl text-sm leading-relaxed">
                      {t(`tabs.${tabKey}.body`)}
                    </p>
                  </div>
                </div>

                {/* Service Bento Cards */}
                <div className={cn('grid gap-4', gridCols)}>
                  {items.map((item) => {
                    const Icon = item.icon;
                    const hasLink = 'href' in item && item.href;
                    const hasImage = 'image' in item && item.image;
                    const imageHeight = items.length === 3 ? 'h-36' : 'h-40';

                    return (
                      <article
                        key={item.key}
                        className={cn(
                          'group border-border-subtle hover:border-gold-500/60 relative flex flex-col justify-between overflow-hidden rounded-3xl border bg-white text-start shadow-[0_10px_30px_-15px_rgba(10,22,40,0.08)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-18px_rgba(10,22,40,0.16)]',
                          !hasImage && 'gap-4 p-5 sm:p-6',
                        )}
                      >
                        {hasImage ? (
                          <>
                            <div
                              className={cn(
                                'bg-navy-950 relative w-full overflow-hidden',
                                imageHeight,
                              )}
                            >
                              <img
                                src={item.image}
                                alt={t(`items.${tabKey}.${item.key}.title`)}
                                loading="lazy"
                                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                              />
                              <div
                                aria-hidden="true"
                                className="from-navy-950/65 via-navy-950/10 to-navy-950/50 pointer-events-none absolute inset-0 bg-gradient-to-b"
                              />
                              <div className="absolute inset-x-3 top-3 flex items-center justify-between gap-2">
                                <span className="border-gold-400/35 bg-navy-950/90 text-gold-400 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border shadow-sm">
                                  <Icon
                                    className="h-4 w-4"
                                    aria-hidden="true"
                                  />
                                </span>
                                <span className="bg-navy-950/85 text-gold-400 rounded-full border border-white/15 px-3 py-1 text-xs font-bold">
                                  {t(`items.${tabKey}.${item.key}.tag`)}
                                </span>
                              </div>
                            </div>

                            <div className="relative flex flex-1 flex-col justify-between gap-3 p-5 sm:p-6">
                              <CornerFiligree
                                corners="diagonal"
                                variant="geometric"
                                size={18}
                                className="text-gold-500/20 group-hover:text-gold-500/45 transition"
                              />

                              <div className="relative z-10 space-y-2">
                                <h3 className="text-navy-950 text-lg font-extrabold">
                                  {t(`items.${tabKey}.${item.key}.title`)}
                                </h3>
                                <p className="text-navy-950/75 text-sm leading-relaxed">
                                  {t(`items.${tabKey}.${item.key}.body`)}
                                </p>
                              </div>

                              {hasLink && (
                                <div className="relative z-10 pt-1">
                                  <Link
                                    href={item.href}
                                    className="border-navy-950/15 bg-surface text-navy-950 hover:border-navy-950 hover:bg-navy-950 inline-flex min-h-11 items-center gap-2 rounded-full border px-4 text-xs font-bold transition hover:text-white"
                                  >
                                    <span>{t('weeklySeriesLink')}</span>
                                    <ArrowRight
                                      className="h-3.5 w-3.5 rtl:rotate-180"
                                      aria-hidden="true"
                                    />
                                  </Link>
                                </div>
                              )}
                            </div>
                          </>
                        ) : (
                          <>
                            <CornerFiligree
                              corners="diagonal"
                              variant="geometric"
                              size={18}
                              className="text-gold-500/25 group-hover:text-gold-500/50 transition"
                            />

                            <div className="relative z-10 space-y-3">
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <span className="bg-navy-950 text-gold-400 flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl shadow-xs">
                                  <Icon
                                    className="h-5 w-5"
                                    aria-hidden="true"
                                  />
                                </span>
                                <span className="border-gold-500/35 bg-gold-100/75 text-navy-950 rounded-full border px-3 py-1 text-xs font-bold">
                                  {t(`items.${tabKey}.${item.key}.tag`)}
                                </span>
                              </div>

                              <h3 className="text-navy-950 text-lg font-extrabold">
                                {t(`items.${tabKey}.${item.key}.title`)}
                              </h3>

                              <p className="text-navy-950/75 text-sm leading-relaxed">
                                {t(`items.${tabKey}.${item.key}.body`)}
                              </p>
                            </div>
                          </>
                        )}
                      </article>
                    );
                  })}
                </div>

                {/* Ijazah Spotlight (Weekly Section) */}
                {tabKey === 'weekly' && (
                  <div className="border-gold-500/45 bg-navy-950 relative overflow-hidden rounded-3xl border text-start text-white shadow-[0_20px_50px_-20px_rgba(10,22,40,0.28)]">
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
                      size={22}
                      className="text-gold-400/35"
                    />

                    <div className="relative z-10 flex flex-col gap-5 p-6 sm:p-7 md:flex-row md:items-center md:justify-between">
                      <div className="flex items-center gap-4 sm:gap-5">
                        <OrnamentHalo
                          size={74}
                          innerScale={0.82}
                          className="text-gold-400/65"
                        >
                          <div className="bg-gold-500 text-navy-950 flex h-12 w-12 items-center justify-center rounded-full shadow-lg">
                            <Award className="h-5 w-5" aria-hidden="true" />
                          </div>
                        </OrnamentHalo>

                        <div className="space-y-1.5">
                          <span className="border-gold-400/35 bg-gold-500/15 text-gold-400 inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold">
                            <Sparkles className="h-3 w-3" aria-hidden="true" />
                            <span>{t('ijazah.badge')}</span>
                          </span>
                          <h3 className="text-lg font-black text-white sm:text-xl">
                            {t('ijazah.title')}
                          </h3>
                          <p className="max-w-2xl text-sm leading-relaxed text-white/80">
                            {t('ijazah.description')}
                          </p>
                        </div>
                      </div>

                      <Link
                        href="/contact?category=Ijazah"
                        className="bg-gold-500 text-navy-950 hover:bg-gold-400 inline-flex min-h-11 shrink-0 items-center justify-center rounded-full px-6 text-sm font-bold shadow-sm transition hover:-translate-y-0.5"
                      >
                        {t('ijazah.cta')}
                      </Link>
                    </div>
                  </div>
                )}

                {/* Life Events Contact Callout */}
                {tabKey === 'lifeEvents' && (
                  <div className="border-gold-500/40 bg-gold-100/60 relative flex flex-col gap-4 overflow-hidden rounded-3xl border p-5 text-start sm:flex-row sm:items-center sm:justify-between sm:p-6">
                    <CornerFiligree
                      corners="diagonal"
                      variant="geometric"
                      size={20}
                      className="text-gold-500/35"
                    />
                    <p className="text-navy-950 relative z-10 max-w-2xl text-sm leading-relaxed font-medium">
                      {t('lifeEventsNote')}
                    </p>
                    <Link
                      href="/contact?category=LifeEvents"
                      className="bg-navy-950 hover:bg-navy-800 relative z-10 inline-flex min-h-11 shrink-0 items-center justify-center rounded-full px-6 text-sm font-bold text-white shadow-xs transition"
                    >
                      {t('lifeEventsCta')}
                    </Link>
                  </div>
                )}
              </section>

              {sectionIndex < TAB_KEYS.length - 1 && (
                <OrnamentDivider
                  motif="rub-el-hizb"
                  className="text-gold-500/35"
                />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
