import {
  Accessibility,
  BookOpen,
  Building2,
  Camera,
  Car,
  Clock,
  Compass,
  Droplets,
  GraduationCap,
  HeartHandshake,
  History,
  MapPin,
  Maximize2,
  ShieldCheck,
  Sun,
  Target,
  User,
  Users,
  Utensils,
} from 'lucide-react';
import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import {
  CornerFiligree,
  GeometricBorderBand,
  GeometricPatternBg,
  OrnamentDivider,
  OrnamentHalo,
  RosetteMedallion,
  StarBadge,
} from '@/components/ui/ornaments';
import { cn } from '@/lib/utils';

const TIMELINE_KEYS = ['y2014', 'y2017', 'y2021', 'y2026'] as const;
const VALUE_KEYS = ['v1', 'v2', 'v3', 'v4', 'v5', 'v6', 'v7'] as const;

const STAT_ITEMS = [
  { key: 'capacity', icon: Users },
  { key: 'area', icon: Maximize2 },
  { key: 'students', icon: GraduationCap },
  { key: 'languages', icon: Building2 },
  { key: 'years', icon: Clock },
  { key: 'programs', icon: Utensils },
] as const;

const FACILITY_ITEMS = [
  { key: 'f1', icon: HeartHandshake },
  { key: 'f2', icon: Accessibility },
  { key: 'f3', icon: Car },
  { key: 'f4', icon: BookOpen },
  { key: 'f5', icon: Droplets },
  { key: 'f6', icon: Sun },
] as const;

const GALLERY_ITEMS = [
  { key: 'youthCircles', src: '/images/youth-study-circles-overhead.webp' },
  { key: 'quranDay', src: '/images/quran-day-banner.webp' },
  { key: 'taraweeh', src: '/images/taraweeh-rows-overhead.webp' },
  { key: 'volunteersTea', src: '/images/volunteers-refreshments-night.webp' },
  { key: 'terrace', src: '/images/terrace-valley-view.webp' },
  { key: 'officialPlaque', src: '/images/plaque-official-sign.webp' },
] as const;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'about' });
  return {
    title: t('metaTitle'),
    description: t('metaDescription'),
  };
}

/**
 * About the Foundation page presenting history, timeline, stats, values,
 * facilities, architectural gallery, leadership, and official legal entity card.
 */
export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('about');
  const g = await getTranslations('gallery');
  const m = await getTranslations('media');

  const quickLinks = [
    { href: '#stats', label: t('navStory') },
    { href: '#timeline', label: t('navTimeline') },
    { href: '#values', label: t('navValues') },
    { href: '#facilities', label: t('navFacilities') },
    { href: '#gallery', label: t('navGallery') },
    { href: '#legal', label: t('navLegal') },
  ];

  return (
    <>
      {/* Editorial Split Hero */}
      <header className="border-border-subtle/80 relative overflow-hidden border-b bg-white/75">
        <GeometricPatternBg
          pattern="octagram"
          opacity={0.035}
          fade="radial"
          className="text-gold-600"
        />
        <RosetteMedallion
          variant="shamsa-16"
          size={240}
          className="text-gold-500/12 pointer-events-none absolute -end-20 -top-16 hidden md:block"
        />
        <GeometricBorderBand
          variant="diamonds"
          height={6}
          className="text-gold-500/25 absolute inset-x-0 bottom-0"
        />

        <div className="relative z-10 mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="space-y-5 text-start lg:col-span-7">
              <span className="border-gold-500/35 text-navy-950 inline-flex items-center gap-2 rounded-full border bg-white px-4 py-1.5 text-xs font-bold shadow-xs">
                <Building2
                  className="text-gold-600 h-4 w-4"
                  aria-hidden="true"
                />
                <span>{t('badge')}</span>
              </span>

              <h1 className="text-navy-950 text-3xl font-black tracking-tight sm:text-4xl lg:text-5xl">
                {t('title')}
              </h1>

              <p className="text-navy-950/75 text-base leading-relaxed sm:text-lg">
                {t('story')}
              </p>

              <nav
                aria-label={t('title')}
                className="flex flex-wrap items-center gap-2.5 pt-1"
              >
                {quickLinks.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    className="border-border-subtle text-navy-950 hover:border-navy-950 hover:bg-navy-950 inline-flex min-h-11 items-center rounded-full border bg-white px-4 text-xs font-bold transition hover:text-white"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
            </div>

            <div className="lg:col-span-5">
              <div className="border-gold-500/35 bg-navy-950 relative overflow-hidden rounded-3xl border shadow-[0_20px_50px_-20px_rgba(10,22,40,0.22)]">
                <img
                  src="/images/portico-arcade.webp"
                  alt={m('heroMosqueAlt')}
                  className="aspect-[4/3] w-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="from-navy-950/75 pointer-events-none absolute inset-0 bg-gradient-to-t via-transparent to-transparent"
                />
                <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-2">
                  <span
                    dir="ltr"
                    className="border-gold-400/35 bg-navy-950/90 text-gold-400 inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold tabular-nums"
                  >
                    <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>34-206-146</span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-6xl space-y-14 px-4 py-10 sm:px-6 sm:py-12">
        {/* 1. Royal Navy Mosque-in-Numbers Bento */}
        <section
          id="stats"
          className="border-gold-500/35 bg-navy-950 relative scroll-mt-28 overflow-hidden rounded-3xl border p-6 text-start text-white shadow-[0_20px_50px_-20px_rgba(10,22,40,0.28)] sm:p-9"
        >
          <GeometricBorderBand
            variant="diamonds"
            height={5}
            className="text-gold-400/35"
          />
          <GeometricPatternBg
            pattern="girih-hex"
            opacity={0.05}
            fade="radial"
            className="text-gold-400"
          />
          <RosetteMedallion
            variant="shamsa-12"
            size={220}
            className="text-gold-400/10 pointer-events-none absolute -end-16 -bottom-16 hidden md:block"
          />

          <div className="relative z-10 space-y-6">
            <h2 className="text-2xl font-black text-white sm:text-3xl">
              {t('statsTitle')}
            </h2>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {STAT_ITEMS.map((stat) => {
                const Icon = stat.icon;
                return (
                  <div
                    key={stat.key}
                    className="bg-navy-900/80 hover:border-gold-400/45 rounded-2xl border border-white/10 p-5 transition"
                  >
                    <span className="bg-gold-500/15 text-gold-400 inline-flex h-10 w-10 items-center justify-center rounded-xl">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <p className="text-gold-400 mt-3 text-3xl font-black tabular-nums">
                      {t(`stats.${stat.key}.value`)}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-white/80">
                      {t(`stats.${stat.key}.label`)}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 2. Heritage Timeline */}
        <section id="timeline" className="scroll-mt-28 space-y-6 text-start">
          <div className="flex items-start gap-3.5">
            <StarBadge
              size={44}
              variant="double-ring"
              className="text-gold-500 mt-0.5"
              contentClassName="text-navy-950"
            >
              <History className="h-4 w-4" aria-hidden="true" />
            </StarBadge>
            <h2 className="text-navy-950 pt-1.5 text-2xl font-black tracking-tight sm:text-3xl">
              {t('timeline.title')}
            </h2>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {TIMELINE_KEYS.map((key, index) => (
              <article
                key={key}
                className="border-border-subtle relative overflow-hidden rounded-3xl border bg-white p-5 shadow-[0_10px_30px_-15px_rgba(10,22,40,0.08)] sm:p-6"
              >
                <CornerFiligree
                  corners="diagonal"
                  variant="geometric"
                  size={18}
                  className="text-gold-500/25"
                />
                <div className="relative z-10 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <StarBadge
                      size={38}
                      variant="double-ring"
                      className="text-gold-500"
                      contentClassName="text-xs font-black text-navy-950"
                    >
                      {index + 1}
                    </StarBadge>
                    <span className="bg-navy-950 text-gold-400 rounded-full px-3 py-1 text-xs font-bold">
                      {t(`timeline.${key}.year`)}
                    </span>
                  </div>
                  <p className="text-navy-950/80 text-sm leading-relaxed">
                    {t(`timeline.${key}.text`)}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 3. Vision, Mission, Covenant & Seven Values */}
        <section id="values" className="scroll-mt-28 space-y-6 text-start">
          <div className="grid gap-5 md:grid-cols-2">
            <article className="border-border-subtle relative overflow-hidden rounded-3xl border bg-white p-6 shadow-[0_10px_30px_-15px_rgba(10,22,40,0.08)] sm:p-7">
              <CornerFiligree
                corners="diagonal"
                variant="geometric"
                size={20}
                className="text-gold-500/25"
              />
              <div className="relative z-10 space-y-3">
                <span className="bg-navy-950 text-gold-400 flex h-11 w-11 items-center justify-center rounded-2xl">
                  <Compass className="h-5 w-5" aria-hidden="true" />
                </span>
                <h2 className="text-navy-950 text-xl font-black">
                  {t('vision.title')}
                </h2>
                <p className="text-navy-950/75 text-sm leading-relaxed">
                  {t('vision.body')}
                </p>
              </div>
            </article>

            <article className="border-border-subtle relative overflow-hidden rounded-3xl border bg-white p-6 shadow-[0_10px_30px_-15px_rgba(10,22,40,0.08)] sm:p-7">
              <CornerFiligree
                corners="diagonal"
                variant="geometric"
                size={20}
                className="text-gold-500/25"
              />
              <div className="relative z-10 space-y-3">
                <span className="bg-navy-950 text-gold-400 flex h-11 w-11 items-center justify-center rounded-2xl">
                  <Target className="h-5 w-5" aria-hidden="true" />
                </span>
                <h2 className="text-navy-950 text-xl font-black">
                  {t('mission.title')}
                </h2>
                <p className="text-navy-950/75 text-sm leading-relaxed">
                  {t('mission.body')}
                </p>
              </div>
            </article>
          </div>

          {/* Covenant Manifesto Band */}
          <div className="border-gold-500/45 bg-gold-100/65 relative overflow-hidden rounded-3xl border p-6 sm:p-8">
            <CornerFiligree
              corners="all"
              variant="geometric"
              size={22}
              className="text-gold-500/40"
            />
            <div className="relative z-10 flex flex-col gap-4 sm:flex-row sm:items-center">
              <StarBadge
                size={46}
                variant="filled"
                className="text-navy-950"
                contentClassName="text-gold-400"
              >
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              </StarBadge>
              <div className="space-y-1">
                <h2 className="text-navy-950 text-xl font-black">
                  {t('covenant.title')}
                </h2>
                <p className="text-navy-950/85 text-sm leading-relaxed sm:text-base">
                  {t('covenant.body')}
                </p>
              </div>
            </div>
          </div>

          {/* Seven Values Grid (v7 spans cleanly so no orphan slot) */}
          <div className="space-y-4 pt-2">
            <div>
              <h2 className="text-navy-950 text-2xl font-black tracking-tight sm:text-3xl">
                {t('values.title')}
              </h2>
              <p className="text-navy-950/70 mt-1 text-sm">
                {t('valuesSubtitle')}
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {VALUE_KEYS.map((key, index) => (
                <article
                  key={key}
                  className={cn(
                    'relative overflow-hidden rounded-3xl border p-5 shadow-[0_10px_30px_-15px_rgba(10,22,40,0.08)] sm:p-6',
                    index === 6
                      ? 'border-gold-500/40 bg-gold-100/45 sm:col-span-2 lg:col-span-3'
                      : 'border-border-subtle bg-white',
                  )}
                >
                  <div className="flex items-center gap-3">
                    <span className="bg-navy-950 text-gold-400 inline-flex h-7 items-center justify-center rounded-full px-2.5 text-xs font-bold tabular-nums">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <h3 className="text-navy-950 text-base font-extrabold">
                      {t(`values.${key}.title`)}
                    </h3>
                  </div>
                  <p className="text-navy-950/75 mt-2.5 text-sm leading-relaxed">
                    {t(`values.${key}.body`)}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <OrnamentDivider motif="rub-el-hizb" className="text-gold-500/45" />

        {/* 4. Available Facilities */}
        <section id="facilities" className="scroll-mt-28 space-y-6 text-start">
          <div className="flex items-start gap-3.5">
            <StarBadge
              size={44}
              variant="double-ring"
              className="text-gold-500 mt-0.5"
              contentClassName="text-navy-950"
            >
              <Building2 className="h-4 w-4" aria-hidden="true" />
            </StarBadge>
            <div>
              <h2 className="text-navy-950 text-2xl font-black tracking-tight sm:text-3xl">
                {t('facilities.title')}
              </h2>
              <p className="text-navy-950/70 mt-1 text-sm">
                {t('facilitiesSubtitle')}
              </p>
            </div>
          </div>

          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {FACILITY_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <li
                  key={item.key}
                  className="border-border-subtle flex items-start gap-3.5 rounded-3xl border bg-white p-5 shadow-[0_10px_30px_-15px_rgba(10,22,40,0.08)]"
                >
                  <span className="bg-navy-950 text-gold-400 flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="text-navy-950 text-sm leading-relaxed font-medium">
                    {t(`facilities.${item.key}`)}
                  </span>
                </li>
              );
            })}
          </ul>
        </section>

        {/* 5. Architectural Photo Gallery */}
        <section id="gallery" className="scroll-mt-28 space-y-6 text-start">
          <div className="flex items-start gap-3.5">
            <StarBadge
              size={44}
              variant="double-ring"
              className="text-gold-500 mt-0.5"
              contentClassName="text-navy-950"
            >
              <Camera className="h-4 w-4" aria-hidden="true" />
            </StarBadge>
            <div>
              <h2 className="text-navy-950 text-2xl font-black tracking-tight sm:text-3xl">
                {g('title')}
              </h2>
              <p className="text-navy-950/70 mt-1 max-w-2xl text-sm">
                {g('subtitle')}
              </p>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {GALLERY_ITEMS.map((item, index) => (
              <figure
                key={item.key}
                className="group border-border-subtle hover:border-gold-500/60 overflow-hidden rounded-3xl border bg-white shadow-[0_10px_30px_-15px_rgba(10,22,40,0.08)] transition hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-18px_rgba(10,22,40,0.16)]"
              >
                <div className="bg-navy-950 relative overflow-hidden">
                  <img
                    src={item.src}
                    alt={g(`${item.key}.alt`)}
                    loading="lazy"
                    className="h-52 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="bg-navy-950/85 text-gold-400 absolute start-3 top-3 inline-flex h-7 items-center justify-center rounded-full border border-white/15 px-2.5 text-xs font-bold tabular-nums">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>
                <figcaption className="space-y-1.5 p-5">
                  <p className="text-navy-950 text-sm font-extrabold">
                    {g(`${item.key}.title`)}
                  </p>
                  <p className="text-navy-950/75 text-xs leading-relaxed">
                    {g(`${item.key}.caption`)}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <OrnamentDivider motif="rub-el-hizb" className="text-gold-500/45" />

        {/* 6. Leadership & Official Legal Entity Card */}
        <section
          id="legal"
          className="grid scroll-mt-28 gap-6 text-start lg:grid-cols-12"
        >
          <div className="space-y-4 lg:col-span-6">
            <div className="flex items-start gap-3.5">
              <StarBadge
                size={44}
                variant="double-ring"
                className="text-gold-500 mt-0.5"
                contentClassName="text-navy-950"
              >
                <Users className="h-4 w-4" aria-hidden="true" />
              </StarBadge>
              <h2 className="text-navy-950 pt-1.5 text-2xl font-black tracking-tight">
                {t('leadership.title')}
              </h2>
            </div>

            <article className="border-border-subtle flex items-start gap-4 rounded-3xl border bg-white p-5 shadow-[0_10px_30px_-15px_rgba(10,22,40,0.08)] sm:p-6">
              <OrnamentHalo
                size={64}
                innerScale={0.82}
                className="text-gold-500/65"
              >
                <div className="bg-navy-950 text-gold-400 flex h-11 w-11 items-center justify-center rounded-full">
                  <User className="h-5 w-5" aria-hidden="true" />
                </div>
              </OrnamentHalo>
              <p className="text-navy-950/85 text-sm leading-relaxed">
                {t('leadership.imam')}
              </p>
            </article>

            <article className="border-border-subtle flex items-start gap-4 rounded-3xl border bg-white p-5 shadow-[0_10px_30px_-15px_rgba(10,22,40,0.08)] sm:p-6">
              <OrnamentHalo
                size={64}
                innerScale={0.82}
                className="text-gold-500/65"
              >
                <div className="bg-navy-950 text-gold-400 flex h-11 w-11 items-center justify-center rounded-full">
                  <User className="h-5 w-5" aria-hidden="true" />
                </div>
              </OrnamentHalo>
              <p className="text-navy-950/85 text-sm leading-relaxed">
                {t('leadership.founder')}
              </p>
            </article>
          </div>

          <div className="lg:col-span-6">
            <div className="border-gold-500/45 bg-navy-950 relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border p-6 text-start text-white shadow-[0_20px_50px_-20px_rgba(10,22,40,0.28)] sm:p-7">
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

              <div className="relative z-10 space-y-4">
                <span className="border-gold-400/35 bg-gold-500/15 text-gold-400 inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-xs font-bold">
                  <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t('legal.title')}</span>
                </span>

                <p
                  dir="ltr"
                  className="text-start text-lg font-black text-white sm:text-xl"
                >
                  {t('legal.name')}
                </p>

                <span
                  dir="ltr"
                  className="border-gold-400/35 text-gold-400 inline-flex w-fit items-center rounded-full border bg-white/10 px-3.5 py-1 text-xs font-bold tabular-nums"
                >
                  {t('legal.regNumber')}: 34-206-146
                </span>

                <p className="text-sm leading-relaxed text-white/80">
                  {t('legalClassification')}
                </p>

                <p className="flex items-start gap-2 text-xs leading-relaxed text-white/75">
                  <MapPin
                    className="text-gold-400 mt-0.5 h-4 w-4 shrink-0"
                    aria-hidden="true"
                  />
                  <span dir="ltr" className="text-start">
                    {t('legal.address')}
                  </span>
                </p>
              </div>

              <div className="relative z-10 mt-6 inline-flex w-fit flex-wrap items-center gap-3 rounded-2xl bg-white p-3 shadow-sm">
                <img
                  src="/images/icisleri-bakanligi-muhur.svg"
                  alt={m('interiorMinistrySealAlt')}
                  className="h-12 w-12 object-contain"
                />
                <img
                  src="/images/sivil-toplum-yatay.svg"
                  alt={m('civilSocietyLogoAlt')}
                  className="h-12 w-auto object-contain"
                />
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
