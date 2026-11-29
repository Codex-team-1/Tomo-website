import {
  Clock,
  MapPin,
  Moon,
  Navigation,
  ParkingSquare,
  Phone,
  Sun,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useTranslation } from "react-i18next";
import { IconScoutIcon } from "@/components/brand/TomoIllustrations";
import { Button, Card } from "@/components/ui";
import { Reveal } from "@/components/ui/reveal";
import { TomoImage } from "@/components/ui/tomo-image";
import { SITE_INFO } from "@/data/site";
import { TOMO_DURATION, TOMO_EASE } from "@/lib/motion";
import { useAppStore } from "@/store/useAppStore";

export function VisitSection() {
  const { t } = useTranslation();
  const locale = useAppStore((s) => s.locale);
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="visit" className="container py-12 md:py-16">
      <Reveal className="space-y-8">
        {/* Aligned Section Header */}
        <div className="max-w-xl space-y-2">
          <p className="inline-flex items-center gap-1.5 text-label uppercase text-accent">
            <MapPin className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
            <span>{t("home.visit.eyebrow")}</span>
          </p>
          <h2 className="font-display text-h1-mobile text-primary md:text-h1-desktop">
            {t("home.visit.title")}
          </h2>
        </div>

        <div className="grid items-stretch gap-6 lg:grid-cols-12">
          {/* Left Bento Card: Clean Full-Bleed Storefront Photo + Two Floating Action Buttons */}
          <div className="group relative flex min-h-[380px] flex-col justify-end overflow-hidden rounded-sheet border border-border/80 bg-bg shadow-cocoa-md sm:min-h-[440px] lg:col-span-7 lg:min-h-full">
            {/* Full-bleed background storefront photo */}
            <TomoImage
              src="/images/tomo/storefront.jpg"
              alt={SITE_INFO.address[locale]}
              width={1200}
              height={1045}
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="absolute inset-0 h-full w-full"
              imgClassName="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            />

            {/* Subtle bottom vignette so floating buttons stay crisp over the photo */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-espresso-950/60 via-espresso-950/10 to-transparent"
            />

            {/* Clickable photo backdrop link to Google Maps */}
            <a
              href={SITE_INFO.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t("home.visit.mapAria")}
              className="absolute inset-0 z-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent"
            />

            {/* Floating Call & Directions Buttons */}
            <div className="pointer-events-none relative z-10 mt-auto grid grid-cols-2 gap-3 p-4 sm:p-6">
              <Button
                asChild
                size="lg"
                className="pointer-events-auto min-w-0 px-4 text-body-s shadow-cocoa-lg ring-1 ring-white/15 backdrop-blur-sm sm:px-6 sm:text-button"
              >
                <a href={SITE_INFO.phoneHref}>
                  <Phone className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                  <span className="truncate">{t("footer.call")}</span>
                </a>
              </Button>
              <Button
                asChild
                variant="secondary"
                size="lg"
                className="pointer-events-auto min-w-0 px-4 text-body-s shadow-cocoa-lg ring-1 ring-white/15 backdrop-blur-sm sm:px-6 sm:text-button"
              >
                <a
                  href={SITE_INFO.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Navigation
                    className="h-4 w-4 shrink-0"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <span className="truncate">{t("footer.directions")}</span>
                </a>
              </Button>
            </div>
          </div>

          {/* Right Bento Column: Address/Info Card + Opening Hours Card */}
          <div className="flex flex-col justify-between gap-4 lg:col-span-5">
            <Card radius="sheet" className="bg-bg p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-pill border border-border/80 bg-surface px-3 py-1 text-caption font-semibold text-primary">
                  <span aria-hidden="true" className="h-2 w-2 rounded-full bg-success" />
                  <span>{t("brand.location")}</span>
                </span>

                <a
                  href={SITE_INFO.phoneHref}
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-pill border border-border/80 bg-surface px-3 py-1 text-caption font-semibold text-primary transition-colors duration-fast hover:border-accent hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <Phone className="h-3.5 w-3.5 shrink-0 text-accent" strokeWidth={1.75} aria-hidden="true" />
                  <span dir="ltr">{SITE_INFO.phoneDisplay}</span>
                </a>
              </div>

              <div className="mt-4 flex items-center gap-3">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-border/80 bg-surface text-accent shadow-cocoa-sm">
                  <MapPin className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                </span>
                <p className="min-w-0 text-body-m font-semibold leading-snug text-primary">
                  {SITE_INFO.address[locale]}
                </p>
              </div>

              <div className="mt-3.5 flex items-center gap-2.5 border-t border-border/70 pt-3 text-body-s text-secondary">
                <ParkingSquare
                  className="h-4 w-4 shrink-0 text-accent"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span>{SITE_INFO.parkingNote[locale]}</span>
              </div>
            </Card>

            <Card radius="sheet" className="flex-1 p-5 sm:p-6">
              <div className="mb-5 flex items-center justify-between gap-3">
                <div className="space-y-0.5">
                  <p className="flex items-center gap-1.5 text-label uppercase text-accent">
                    <Clock
                      className="h-3.5 w-3.5"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span>{t("footer.hoursTitle")}</span>
                  </p>
                  <p className="font-display text-h3-mobile font-semibold text-primary">
                    Tomo Hydra
                  </p>
                </div>
                <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-border bg-bg shadow-cocoa-sm">
                  <IconScoutIcon name="cafe-sign" size={26} />
                </span>
              </div>

              <dl className="space-y-2.5 text-body-m">
                {SITE_INFO.hours.map((row) => (
                  <motion.div
                    key={row.id}
                    whileHover={prefersReducedMotion ? undefined : { x: 2 }}
                    transition={{ duration: TOMO_DURATION.fast, ease: TOMO_EASE }}
                    className="flex items-center justify-between gap-3 rounded-card border border-border/80 bg-bg px-4 py-3 shadow-cocoa-sm"
                  >
                    <dt className="flex items-center gap-2.5 text-primary">
                      {row.id === "ramadan" ? (
                        <Moon
                          className="h-4 w-4 shrink-0 text-accent"
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                      ) : (
                        <Sun
                          className="h-4 w-4 shrink-0 text-accent"
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                      )}
                      <span className="font-medium">{t(`footer.${row.id}`)}</span>
                    </dt>
                    <dd
                      dir="ltr"
                      className="rounded-pill bg-surface px-3 py-1 text-body-s font-semibold tabular-nums text-primary"
                    >
                      {row.hours}
                    </dd>
                  </motion.div>
                ))}
              </dl>
            </Card>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
