import { ArrowRight, Calendar, MapPin } from 'lucide-react';
import { HeroAmbientBackdrop } from '@/components/home/HeroAmbientBackdrop';
import {
  GeometricBorderBand,
  GeometricPatternBg,
  OrnamentHalo,
  RosetteMedallion,
} from '@/components/ui/ornaments';
import { Link } from '@/i18n/navigation';

interface HomeHeroProps {
  badge: string;
  title: string;
  subtitle: string;
  primaryCta: string;
  secondaryCta: string;
  mosqueImageAlt: string;
}

/**
 * Editorial split-grid Hero featuring a concentric circular mosque medallion
 * nested directly inside the rotating `OrnamentHalo`, sized so the header of
 * the prayer schedule peeks cleanly above the fold.
 */
export function HomeHero({
  badge,
  title,
  subtitle,
  primaryCta,
  secondaryCta,
  mosqueImageAlt,
}: HomeHeroProps) {
  return (
    <section
      id="hero"
      className="relative -mt-20 flex min-h-[75vh] w-full items-center overflow-hidden bg-surface pt-28 pb-14 lg:-mt-24 lg:min-h-[78vh] lg:pt-32 lg:pb-16"
    >
      {/* Ambient Grid & Glow Layer */}
      <HeroAmbientBackdrop />
      <GeometricPatternBg
        pattern="octagram"
        opacity={0.04}
        fade="radial"
        className="text-gold-600"
      />

      {/* Watermark Rosette */}
      <RosetteMedallion
        variant="shamsa-16"
        size={280}
        animate="spin"
        className="pointer-events-none absolute -bottom-24 -start-24 hidden text-gold-500/10 lg:block"
      />

      {/* Main Split-Grid Layout */}
      <div className="relative z-20 mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* START COLUMN: Editorial Typography & Pill CTAs */}
          <div className="order-1 space-y-5 text-start lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-gold-500/35 bg-white/90 px-4 py-1.5 text-xs font-bold text-navy-950 shadow-xs sm:text-sm">
              <MapPin className="h-4 w-4 text-gold-600" aria-hidden="true" />
              <span>{badge}</span>
            </div>

            <h1 className="text-[clamp(2.4rem,4.6vw,4rem)] leading-[1.12] font-black tracking-tight text-navy-950">
              {title}
            </h1>

            <p className="max-w-xl text-base leading-[1.8] font-normal text-navy-950/75 sm:text-lg">
              {subtitle}
            </p>

            <div className="flex flex-nowrap items-center gap-2.5 pt-1 sm:flex-wrap sm:gap-3.5">
              <Link
                href="/programs"
                className="group inline-flex min-h-12 flex-1 items-center justify-center gap-1.5 rounded-full bg-navy-950 px-4 py-3 text-xs font-bold whitespace-nowrap text-white shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-navy-800 hover:shadow-lg sm:flex-none sm:gap-2.5 sm:px-7 sm:py-3.5 sm:text-base"
              >
                <Calendar
                  className="h-4 w-4 shrink-0 text-gold-400 sm:h-5 sm:w-5"
                  aria-hidden="true"
                />
                <span>{primaryCta}</span>
                <ArrowRight
                  className="hidden h-4 w-4 transition-transform group-hover:translate-x-1 sm:block sm:h-5 sm:w-5 rtl:rotate-180 rtl:group-hover:-translate-x-1"
                  aria-hidden="true"
                />
              </Link>
              <Link
                href="/contact#visit-map"
                className="inline-flex min-h-12 flex-1 items-center justify-center gap-1.5 rounded-full border-2 border-navy-950 bg-white/70 px-4 py-3 text-xs font-bold whitespace-nowrap text-navy-950 transition-all duration-300 hover:bg-navy-950 hover:text-white sm:flex-none sm:gap-2 sm:px-7 sm:py-3.5 sm:text-base"
              >
                <MapPin className="h-4 w-4 shrink-0 sm:h-5 sm:w-5" aria-hidden="true" />
                <span>{secondaryCta}</span>
              </Link>
            </div>
          </div>

          {/* END COLUMN: Concentric Circular Mosque Medallion */}
          <div className="order-2 flex items-center justify-center lg:col-span-6">
            <div className="relative flex h-[320px] w-[320px] items-center justify-center sm:h-[420px] sm:w-[420px]">
              {/* Soft Radial Gold Aura */}
              <div
                aria-hidden="true"
                className="animate-ornament-pulse pointer-events-none absolute h-[280px] w-[280px] rounded-full bg-gold-500/15 blur-2xl sm:h-[360px] sm:w-[360px]"
              />

              {/* Concentric Rotating Geometric Halo + Circular Medallion */}
              <div className="scale-[0.76] sm:scale-100">
                <OrnamentHalo
                  size={420}
                  innerScale={0.88}
                  className="text-gold-500/65"
                >
                  <div className="h-[272px] w-[272px] rounded-full bg-white p-2 shadow-[0_24px_60px_-15px_rgba(10,22,40,0.28)] ring-1 ring-gold-500/60">
                    <div className="relative h-full w-full overflow-hidden rounded-full ring-1 ring-navy-950/10">
                      <img
                        src="/images/hero-mosque.webp"
                        alt={mosqueImageAlt}
                        className="h-full w-full scale-110 object-cover object-[52%_32%] transition-transform duration-700 hover:scale-[1.14]"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-b from-navy-950/12 via-transparent to-navy-950/30"
                      />
                    </div>
                  </div>
                </OrnamentHalo>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Edge Decorative Frieze */}
      <GeometricBorderBand
        variant="diamonds"
        height={8}
        className="absolute inset-x-0 bottom-0 z-10 text-gold-500/25"
      />
    </section>
  );
}
