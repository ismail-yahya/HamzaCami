import { ArrowRight, BookOpen, Calendar, MapPin } from 'lucide-react';
import { HeroBackdrop } from '@/components/home/HeroBackdrop';
import { MihrabFrame, OrnamentHalo } from '@/components/ui/ornaments';
import { Link } from '@/i18n/navigation';

interface HomeHeroProps {
  badge: string;
  titleLine1: string;
  titleLine2: string;
  subtitle: string;
  primaryCta: string;
  secondaryCta: string;
  mosqueAlt: string;
  pillLive: string;
  pillFree: string;
  proof: {
    followersValue: string;
    followersLabel: string;
    studentsValue: string;
    studentsLabel: string;
    fridayValue: string;
    fridayLabel: string;
  };
}

/**
 * Daylight editorial Hero adapted from owais.media's HeroSection:
 * oversized two-tone typography, social proof strip, outlined backdrop type,
 * rotating OrnamentHalo, and an Ottoman MihrabFrame showcasing Hamza Mosque.
 */
export function HomeHero({
  badge,
  titleLine1,
  titleLine2,
  subtitle,
  primaryCta,
  secondaryCta,
  mosqueAlt,
  pillLive,
  pillFree,
  proof,
}: HomeHeroProps) {
  return (
    <section
      id="hero"
      className="relative -mt-20 flex min-h-[86vh] w-full items-center overflow-hidden border-b border-border-subtle/70 bg-surface pt-28 pb-16 lg:-mt-24 lg:min-h-[92vh] lg:pt-32"
    >
      <HeroBackdrop />

      {/* Architectural Hairlines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/4 end-0 z-10 hidden h-px w-1/3 bg-border-subtle sm:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-1/4 start-0 z-10 hidden h-px w-1/4 bg-gold-500/35 sm:block"
      />

      <div className="relative z-20 mx-auto w-full max-w-7xl px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Start Column: Oversized Editorial Copy & CTA */}
          <div className="order-1 space-y-6 text-start lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-gold-500/30 bg-gold-500/10 px-4 py-1.5 text-xs font-bold text-navy-950 sm:text-sm">
              <MapPin
                className="h-4 w-4 shrink-0 text-gold-600"
                aria-hidden="true"
              />
              <span>{badge}</span>
            </div>

            <h1 className="text-[clamp(2.6rem,5.5vw,5rem)] font-black leading-[1.08] tracking-tight text-navy-950">
              {titleLine1}
              <br />
              <span className="text-gold-600">{titleLine2}</span>
            </h1>

            <p className="max-w-xl text-base leading-relaxed font-normal text-navy-950/75 sm:text-xl">
              {subtitle}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/programs"
                className="group inline-flex min-h-13 items-center gap-3 rounded-xl bg-navy-950 px-7 py-3.5 text-base font-bold text-white shadow-md transition-all duration-300 hover:bg-navy-800"
              >
                <Calendar className="h-5 w-5 text-gold-400" aria-hidden="true" />
                <span>{primaryCta}</span>
                <ArrowRight
                  className="h-5 w-5 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1"
                  aria-hidden="true"
                />
              </Link>
              <Link
                href="/contact"
                className="inline-flex min-h-13 items-center gap-2.5 rounded-xl border-2 border-navy-950 px-7 py-3.5 text-base font-bold text-navy-950 transition-all duration-300 hover:bg-navy-950 hover:text-white"
              >
                <MapPin className="h-5 w-5" aria-hidden="true" />
                <span>{secondaryCta}</span>
              </Link>
            </div>

            {/* Minimal Social Proof Bar */}
            <div className="flex flex-wrap items-center gap-5 border-t border-border-subtle pt-6 text-xs font-bold text-navy-950/70 sm:gap-6 sm:text-sm">
              <div className="flex items-center gap-2">
                <bdi className="text-sm font-black text-gold-600 sm:text-base">
                  {proof.followersValue}
                </bdi>
                <span>{proof.followersLabel}</span>
              </div>
              <div className="h-3.5 w-px bg-border-subtle" aria-hidden="true" />
              <div className="flex items-center gap-2">
                <bdi className="text-sm font-black text-gold-600 sm:text-base">
                  {proof.studentsValue}
                </bdi>
                <span>{proof.studentsLabel}</span>
              </div>
              <div className="h-3.5 w-px bg-border-subtle" aria-hidden="true" />
              <div className="flex items-center gap-2">
                <bdi className="text-sm font-black text-gold-600 sm:text-base">
                  {proof.fridayValue}
                </bdi>
                <span>{proof.fridayLabel}</span>
              </div>
            </div>
          </div>

          {/* End Column: Outlined Backdrop Type + OrnamentHalo + MihrabFrame */}
          <div className="relative order-2 flex items-center justify-center lg:col-span-5">
            <div className="relative flex aspect-[4/5] w-full max-w-md items-center justify-center">
              {/* Outlined Architectural Backdrop Text */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-2 left-1/2 z-0 w-full -translate-x-1/2 select-none text-center"
              >
                <span className="block text-6xl font-black leading-none tracking-widest text-transparent uppercase [-webkit-text-stroke:1.5px_rgba(10,22,40,0.12)] sm:text-7xl">
                  HAMZA
                </span>
                <span className="-mt-1 block text-4xl font-black tracking-wider text-transparent uppercase [-webkit-text-stroke:1.2px_rgba(176,133,42,0.24)] sm:text-5xl">
                  CAMİİ
                </span>
              </div>

              {/* Rotating Islamic Geometric Halo */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center"
              >
                <div className="h-[19rem] w-[19rem] rounded-full border border-dashed border-gold-500/25 sm:h-[23rem] sm:w-[23rem]" />
                <div className="absolute">
                  <OrnamentHalo size={340} className="text-gold-500/45" />
                </div>
              </div>

              {/* Mosque Photo inside Ottoman Mihrab Frame */}
              <MihrabFrame
                variant="ottoman"
                className="relative z-10 aspect-[4/5] w-[82%] drop-shadow-2xl"
                accentClassName="text-gold-500"
              >
                <img
                  src="/images/hero-mosque.webp"
                  alt={mosqueAlt}
                  className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                />
              </MihrabFrame>

              {/* Floating Overlay Pill Badges */}
              <div className="absolute -bottom-2 z-20 flex w-full flex-wrap items-center justify-center gap-2.5 px-2">
                <div className="flex items-center gap-2 rounded-full border border-gold-500/30 bg-navy-950 px-4 py-2 text-xs font-bold text-white shadow-lg backdrop-blur-md sm:text-sm">
                  <span
                    className="h-2 w-2 rounded-full bg-gold-400 motion-safe:animate-pulse"
                    aria-hidden="true"
                  />
                  <span>{pillLive}</span>
                </div>

                <div className="flex items-center gap-2 rounded-full border border-border-subtle bg-white/95 px-4 py-2 text-xs font-bold text-navy-950 shadow-md backdrop-blur-md transition-colors hover:border-gold-500 sm:text-sm">
                  <BookOpen
                    className="h-3.5 w-3.5 text-gold-600"
                    aria-hidden="true"
                  />
                  <span>{pillFree}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
