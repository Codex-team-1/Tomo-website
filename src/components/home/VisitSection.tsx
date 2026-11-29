import { useMemo, useState } from "react";
import {
  Check,
  Clock,
  Copy,
  MapPin,
  Moon,
  Navigation,
  ParkingSquare,
  Phone,
  Sun,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import { IconScoutIcon } from "@/components/brand/TomoIllustrations";
import { Button, Card, SpotlightCard } from "@/components/ui";
import { Reveal } from "@/components/ui/reveal";
import { TomoImage } from "@/components/ui/tomo-image";
import { type OpeningHoursRow, SITE_INFO } from "@/data/site";
import { cn } from "@/lib/utils";
import { useAppStore } from "@/store/useAppStore";
import { useToastStore } from "@/store/useToastStore";

function getActiveHoursGroup(): OpeningHoursRow["id"] {
  const day = new Date().getDay(); // 0 = Sun ... 5 = Fri, 6 = Sat
  if (day === 5) return "fri";
  if (day === 0 || day === 6) return "satSun";
  return "monThu";
}

export function VisitSection() {
  const { t } = useTranslation();
  const locale = useAppStore((s) => s.locale);
  const showToast = useToastStore((s) => s.showToast);
  const [copied, setCopied] = useState(false);

  const todayGroup = useMemo(() => getActiveHoursGroup(), []);

  const handleCopyAddress = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(SITE_INFO.address[locale]);
        setCopied(true);
        showToast(t("home.visit.addressCopied"), "info");
        window.setTimeout(() => setCopied(false), 2200);
      }
    } catch {
      // Clipboard may be blocked inside strict frames
    }
  };

  return (
    <section id="visit" className="container scroll-mt-24 py-12 md:py-16">
      <Reveal className="space-y-8">
        {/* Clean Editorial Header with Neighborhood Anchor */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl space-y-2">
            <p className="inline-flex items-center gap-1.5 text-label uppercase text-accent">
              <MapPin className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
              <span>{t("home.visit.eyebrow")}</span>
            </p>
            <h2 className="font-display text-h1-mobile text-primary md:text-h1-desktop">
              {t("home.visit.title")}
            </h2>
          </div>

          <span className="inline-flex w-fit items-center gap-2 rounded-pill border border-border bg-surface px-3.5 py-1.5 text-body-s font-medium text-primary shadow-cocoa-sm">
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-success" />
            <span>{t("brand.location")}</span>
          </span>
        </div>

        {/* Balanced Architectural 50/50 Bento Grid */}
        <div className="grid items-stretch gap-6 lg:grid-cols-12">
          {/* Left Showcase: Full-Bleed Storefront Photo + Two Floating Action Buttons Only */}
          <div className="group relative flex min-h-[380px] flex-col justify-end overflow-hidden rounded-sheet border border-border/80 bg-bg shadow-cocoa-md sm:min-h-[430px] lg:col-span-6 lg:min-h-full">
            <TomoImage
              src="/images/tomo/storefront.jpg"
              alt={SITE_INFO.address[locale]}
              width={1200}
              height={1045}
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="absolute inset-0 h-full w-full"
              imgClassName="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-espresso-950/60 via-espresso-950/10 to-transparent"
            />

            <a
              href={SITE_INFO.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t("home.visit.mapAria")}
              className="absolute inset-0 z-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent"
            />

            <div className="pointer-events-none relative z-10 mt-auto grid grid-cols-2 gap-3 p-4 sm:p-5">
              <Button
                asChild
                size="lg"
                className="tomo-shimmer-btn pointer-events-auto min-w-0 px-4 text-body-s shadow-cocoa-lg ring-1 ring-white/15 backdrop-blur-sm sm:px-6 sm:text-button"
              >
                <a href={SITE_INFO.phoneHref}>
                  <Phone
                    className="relative z-10 h-4 w-4 shrink-0"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <span className="relative z-10 truncate">{t("footer.call")}</span>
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

          {/* Right Practical Panel: Single Cohesive Card for Address, Quick Info & Scannable Hours */}
          <div className="lg:col-span-6">
            <SpotlightCard className="h-full">
              <Card
                radius="sheet"
                className="flex h-full flex-col justify-between gap-6 p-5 sm:p-7"
              >
                {/* Address & One-Tap Copy */}
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1.5">
                      <p className="inline-flex items-center gap-1.5 text-label uppercase text-accent">
                        <MapPin
                          className="h-3.5 w-3.5"
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                        <span>{t("footer.visitTitle")}</span>
                      </p>
                      <h3 className="font-display text-h3-mobile font-semibold leading-snug text-primary sm:text-h4-desktop">
                        {SITE_INFO.address[locale]}
                      </h3>
                    </div>

                    <button
                      type="button"
                      onClick={() => void handleCopyAddress()}
                      aria-label={t("home.visit.copyAddress")}
                      className={cn(
                        "inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border bg-bg shadow-cocoa-sm transition-[border-color,color,transform,background-color] duration-fast ease-tomo active:scale-[0.96]",
                        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface",
                        copied
                          ? "border-success/60 text-success"
                          : "border-border text-secondary hover:border-accent hover:text-accent"
                      )}
                    >
                      {copied ? (
                        <Check className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                      ) : (
                        <Copy className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                      )}
                    </button>
                  </div>

                  {/* Quick Phone + Street Parking Metadata Row */}
                  <div className="grid gap-3 sm:grid-cols-2">
                    <a
                      href={SITE_INFO.phoneHref}
                      className="group flex min-h-[56px] items-center gap-3 rounded-card border border-border/80 bg-bg px-3.5 py-2.5 shadow-cocoa-sm transition-colors duration-fast hover:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    >
                      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-surface text-accent">
                        <Phone
                          className="h-4 w-4"
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                      </span>
                      <div className="min-w-0">
                        <p className="text-caption text-secondary">
                          {t("home.visit.phoneLabel")}
                        </p>
                        <p className="truncate text-body-s font-semibold tabular-nums text-primary transition-colors group-hover:text-accent">
                          <span dir="ltr" className="inline-block">
                            {SITE_INFO.phoneDisplay}
                          </span>
                        </p>
                      </div>
                    </a>

                    <div className="flex min-h-[56px] items-center gap-3 rounded-card border border-border/80 bg-bg px-3.5 py-2.5 shadow-cocoa-sm">
                      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-surface text-accent">
                        <ParkingSquare
                          className="h-4 w-4"
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                      </span>
                      <p className="min-w-0 text-body-s font-medium leading-snug text-primary">
                        {SITE_INFO.parkingNote[locale]}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Hairline Scannable Opening Hours List */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-3">
                    <p className="inline-flex items-center gap-1.5 text-label uppercase text-accent">
                      <Clock
                        className="h-3.5 w-3.5"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                      <span>{t("footer.hoursTitle")}</span>
                    </p>
                    <IconScoutIcon name="cafe-sign" size={24} />
                  </div>

                  <dl className="divide-y divide-border/75 rounded-card border border-border/80 bg-bg px-4 shadow-cocoa-sm">
                    {SITE_INFO.hours.map((row) => {
                      const isToday = row.id === todayGroup;
                      return (
                        <div
                          key={row.id}
                          className="flex items-center justify-between gap-3 py-3 text-body-m"
                        >
                          <dt className="flex min-w-0 items-center gap-2.5 text-primary">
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
                            <span
                              className={cn(
                                "truncate",
                                isToday ? "font-semibold" : "font-medium"
                              )}
                            >
                              {t(`footer.${row.id}`)}
                            </span>
                            {isToday ? (
                              <span className="inline-flex shrink-0 items-center gap-1 rounded-pill bg-surface px-2 py-0.5 text-[11px] font-semibold text-accent">
                                <span
                                  aria-hidden="true"
                                  className="h-1.5 w-1.5 rounded-full bg-accent"
                                />
                                <span>{t("home.visit.todayBadge")}</span>
                              </span>
                            ) : null}
                          </dt>
                          <dd
                            dir="ltr"
                            className="shrink-0 text-body-s font-semibold tabular-nums text-primary"
                          >
                            {row.hours}
                          </dd>
                        </div>
                      );
                    })}
                  </dl>
                </div>
              </Card>
            </SpotlightCard>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
