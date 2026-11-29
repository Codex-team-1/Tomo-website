import { ArrowUpRight, Gift, MessageCircle, Sparkles, Users } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useTranslation } from "react-i18next";
import { IconScoutIcon } from "@/components/brand/TomoIllustrations";
import { Button } from "@/components/ui";
import { Reveal } from "@/components/ui/reveal";
import { TomoImage } from "@/components/ui/tomo-image";
import { buildWhatsAppUrl } from "@/data/site";
import { TOMO_DURATION, TOMO_EASE } from "@/lib/motion";

export function PrivateEventsSection() {
  const { t } = useTranslation();
  const prefersReducedMotion = useReducedMotion();
  const waHref = buildWhatsAppUrl(t("home.privateEvents.whatsappPrefill"));

  const highlights = [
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
  ] as const;

  return (
    <section className="container py-10 md:py-16">
      <Reveal>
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
            {/* Editorial Copy & 3 Bento Offer Mini-Cards */}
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

              {/* 3 modern Cream 50 bento mini-cards */}
              <div className="grid gap-3 sm:grid-cols-3">
                {highlights.map((item) => (
                  <div
                    key={item.key}
                    className="flex items-start gap-3 rounded-card border border-border/80 bg-bg p-3.5 shadow-cocoa-sm"
                  >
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
                  </div>
                ))}
              </div>

              <div className="pt-1">
                <Button asChild size="lg" className="group w-full sm:w-auto">
                  <a href={waHref} target="_blank" rel="noopener noreferrer">
                    <MessageCircle
                      className="h-5 w-5 text-success"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span>{t("home.privateEvents.cta")}</span>
                    <ArrowUpRight
                      className="rtl-flip h-4 w-4 transition-transform duration-fast group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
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
                whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                transition={{ duration: TOMO_DURATION.base, ease: TOMO_EASE }}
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
      </Reveal>
    </section>
  );
}
