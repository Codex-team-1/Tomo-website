import { useState } from "react";
import { ArrowUpRight, Gift, MessageCircle, Sparkles, Users } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useTranslation } from "react-i18next";
import { IconScoutIcon } from "@/components/brand/TomoIllustrations";
import { Button, SpotlightCard } from "@/components/ui";
import { Reveal } from "@/components/ui/reveal";
import { TomoImage } from "@/components/ui/tomo-image";
import { buildWhatsAppUrl } from "@/data/site";
import { TOMO_DURATION, TOMO_EASE } from "@/lib/motion";
import { cn } from "@/lib/utils";

type OfferKey = "boxes" | "gifting" | "gatherings";

export function PrivateEventsSection() {
  const { t } = useTranslation();
  const prefersReducedMotion = useReducedMotion();
  const [selectedOffer, setSelectedOffer] = useState<OfferKey>("boxes");

  const waHref = buildWhatsAppUrl(t(`home.privateEvents.prefills.${selectedOffer}`));

  const highlights: Array<{
    key: OfferKey;
    icon: JSX.Element;
  }> = [
    {
      key: "boxes",
      icon: <IconScoutIcon name="takeaway-bag" size={20} />,
    },
    {
      key: "gifting",
      icon: (
        <Gift
          className="h-5 w-5 text-accent"
          strokeWidth={1.75}
          aria-hidden="true"
        />
      ),
    },
    {
      key: "gatherings",
      icon: (
        <Users
          className="h-5 w-5 text-accent"
          strokeWidth={1.75}
          aria-hidden="true"
        />
      ),
    },
  ];

  return (
    <section id="events" className="container scroll-mt-24 py-10 md:py-16">
      <Reveal>
        <SpotlightCard>
          <div className="relative overflow-hidden rounded-sheet border border-border bg-surface p-6 text-primary shadow-cocoa-sm md:p-10 lg:p-12">
            {/* Subtle warm Caramel & Sand ambient glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -end-24 -top-24 h-72 w-72 rounded-full bg-accent/15 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -start-24 h-64 w-64 rounded-full bg-decor/20 blur-3xl"
            />

            <div className="relative z-10 grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
              {/* Editorial Copy & Interactive Inquiry Selector */}
              <div className="space-y-6 lg:col-span-7">
                <div className="inline-flex items-center gap-2 rounded-pill border border-border bg-bg px-3.5 py-1.5 text-label uppercase text-accent shadow-cocoa-sm">
                  <Sparkles
                    className="h-3.5 w-3.5"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <span>{t("home.privateEvents.eyebrow")}</span>
                </div>

                <div className="space-y-3">
                  <h2 className="font-display text-h1-mobile text-primary md:text-h1-desktop">
                    {t("home.privateEvents.title")}
                  </h2>
                  <p className="max-w-xl text-body-l text-secondary">
                    {t("home.privateEvents.desc")}
                  </p>
                </div>

                {/* 3 interactive inquiry cards dynamically tailoring the WhatsApp prefill */}
                <div
                  role="tablist"
                  aria-label={t("home.privateEvents.offersLabel")}
                  className="grid gap-3 sm:grid-cols-3"
                >
                  {highlights.map((item) => {
                    const isSelected = selectedOffer === item.key;
                    return (
                      <motion.button
                        key={item.key}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        onClick={() => setSelectedOffer(item.key)}
                        whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                        whileTap={
                          prefersReducedMotion ? undefined : { scale: 0.985 }
                        }
                        transition={{ duration: TOMO_DURATION.fast, ease: TOMO_EASE }}
                        className={cn(
                          "relative flex items-start gap-3 overflow-hidden rounded-card border p-3.5 text-start transition-[background-color,border-color,box-shadow] duration-fast ease-tomo",
                          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface",
                          isSelected
                            ? "border-accent bg-bg shadow-cocoa-md"
                            : "border-border/80 bg-bg/75 shadow-cocoa-sm hover:border-decor hover:bg-bg"
                        )}
                      >
                        {isSelected ? (
                          <motion.span
                            layoutId={
                              prefersReducedMotion ? undefined : "events-offer-pill"
                            }
                            transition={{ duration: 0.22, ease: TOMO_EASE }}
                            aria-hidden="true"
                            className="absolute inset-x-3 bottom-0 h-[2.5px] rounded-t-full bg-accent"
                          />
                        ) : null}
                        <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-border/70 bg-surface">
                          {item.icon}
                        </span>
                        <div className="min-w-0 space-y-0.5">
                          <p className="text-body-s font-semibold text-primary">
                            {t(`home.privateEvents.highlights.${item.key}.title`)}
                          </p>
                          <p className="text-caption text-secondary">
                            {t(`home.privateEvents.highlights.${item.key}.sub`)}
                          </p>
                        </div>
                      </motion.button>
                    );
                  })}
                </div>

                <div className="pt-1">
                  <Button
                    asChild
                    size="lg"
                    className="tomo-shimmer-btn group w-full sm:w-auto"
                  >
                    <a href={waHref} target="_blank" rel="noopener noreferrer">
                      <MessageCircle
                        className="relative z-10 h-5 w-5 text-success"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                      <span className="relative z-10">
                        {t("home.privateEvents.cta")} ·{" "}
                        {t(`home.privateEvents.highlights.${selectedOffer}.title`)}
                      </span>
                      <ArrowUpRight
                        className="rtl-flip relative z-10 h-4 w-4 transition-transform duration-fast group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                    </a>
                  </Button>
                </div>
              </div>

              {/* Staggered Two-Photo Editorial Showcase */}
              <div className="grid grid-cols-2 items-start gap-3 lg:col-span-5">
                <motion.div
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                  transition={{ duration: TOMO_DURATION.base, ease: TOMO_EASE }}
                  className="overflow-hidden rounded-blob-card border border-border shadow-cocoa-md"
                >
                  <TomoImage
                    src="/images/tomo/assorted-toasts.jpg"
                    alt={t("home.privateEvents.highlights.boxes.title")}
                    width={1200}
                    height={1600}
                    sizes="(max-width: 1024px) 45vw, 22vw"
                    className="aspect-[3/4] w-full"
                  />
                </motion.div>

                <motion.div
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                  transition={{
                    duration: TOMO_DURATION.base,
                    delay: prefersReducedMotion ? 0 : 0.08,
                    ease: TOMO_EASE,
                  }}
                  className="mt-6 overflow-hidden rounded-blob-card border border-border shadow-cocoa-md"
                >
                  <TomoImage
                    src="/images/tomo/window-seating.jpg"
                    alt={t("home.privateEvents.highlights.gatherings.title")}
                    width={1200}
                    height={1600}
                    sizes="(max-width: 1024px) 45vw, 22vw"
                    className="aspect-[3/4] w-full"
                  />
                </motion.div>
              </div>
            </div>
          </div>
        </SpotlightCard>
      </Reveal>
    </section>
  );
}
