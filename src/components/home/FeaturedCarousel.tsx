import { useCallback, useRef, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Sparkles,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { IconScoutIcon } from "@/components/brand/TomoIllustrations";
import { Badge, Button, Card } from "@/components/ui";
import { TomoImage } from "@/components/ui/tomo-image";
import { getLocalizedText, INITIAL_MENU_ITEMS } from "@/data/menu";
import { formatPriceDA } from "@/lib/format";
import { TOMO_DURATION, TOMO_EASE } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { useAppStore } from "@/store/useAppStore";

const FEATURED_ITEMS = INITIAL_MENU_ITEMS.filter((item) => item.featured);

export function FeaturedCarousel() {
  const { t } = useTranslation();
  const locale = useAppStore((s) => s.locale);

  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  const scrollByCard = useCallback(
    (direction: -1 | 1) => {
      const track = trackRef.current;
      if (!track) return;
      const isRtl = document.documentElement.dir === "rtl";
      const cardWidth = 304;
      const delta = direction * cardWidth * (isRtl ? -1 : 1);
      track.scrollBy({
        left: delta,
        behavior: prefersReducedMotion ? "auto" : "smooth",
      });
      setActiveIndex((prev) =>
        Math.max(0, Math.min(FEATURED_ITEMS.length - 1, prev + direction))
      );
    },
    [prefersReducedMotion]
  );

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const isRtl = document.documentElement.dir === "rtl";
    if (event.key === "ArrowRight") {
      event.preventDefault();
      scrollByCard(isRtl ? -1 : 1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      scrollByCard(isRtl ? 1 : -1);
    }
  };

  return (
    <section
      aria-roledescription="carousel"
      aria-label={t("home.featured.title")}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      className="container py-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4 focus-visible:ring-offset-bg md:py-14"
    >
      <div className="mb-6 flex items-end justify-between gap-4">
        <div className="space-y-1.5">
          <p className="inline-flex items-center gap-1.5 text-label uppercase text-accent">
            <Sparkles className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
            <span>{t("home.featured.eyebrow")}</span>
          </p>
          <div className="flex items-center gap-2.5">
            <IconScoutIcon name="coffee-pot" size={28} />
            <h2 className="font-display text-h2-mobile text-primary md:text-h2-desktop">
              {t("home.featured.title")}
            </h2>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            aria-label={t("home.featured.prev")}
            onClick={() => scrollByCard(-1)}
          >
            <ChevronLeft
              className="rtl-flip h-5 w-5"
              strokeWidth={1.75}
              aria-hidden="true"
            />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            aria-label={t("home.featured.next")}
            onClick={() => scrollByCard(1)}
          >
            <ChevronRight
              className="rtl-flip h-5 w-5"
              strokeWidth={1.75}
              aria-hidden="true"
            />
          </Button>
        </div>
      </div>

      <div
        ref={trackRef}
        className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 sm:mx-0 sm:px-0"
      >
        {FEATURED_ITEMS.map((item, idx) => {
          const itemName = getLocalizedText(item.name, locale);
          const itemDesc = getLocalizedText(item.description, locale);
          const primaryTag = item.tags[0];

          return (
            <motion.div
              key={item.id}
              whileHover={prefersReducedMotion ? undefined : { y: -4 }}
              transition={{ duration: TOMO_DURATION.base, ease: TOMO_EASE }}
              className="w-[272px] shrink-0 snap-start sm:w-[292px]"
            >
              <Card
                radius="sheet"
                interactive
                aria-roledescription="slide"
                aria-label={`${idx + 1} / ${FEATURED_ITEMS.length}: ${itemName}`}
                className="h-full overflow-hidden p-3"
              >
                <Link
                  to={`/menu/${item.slug}`}
                  className="flex h-full flex-col justify-between rounded-blob-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <div>
                    <div className="relative overflow-hidden rounded-blob-card">
                      <TomoImage
                        src={item.image}
                        alt={itemName}
                        width={item.width}
                        height={item.height}
                        sizes="(max-width: 640px) 272px, 292px"
                        className="aspect-[4/5] w-full"
                        imgClassName="group-hover:scale-[1.04]"
                      />
                      {primaryTag ? (
                        <Badge
                          variant={primaryTag}
                          className="absolute start-3 top-3 shadow-cocoa-sm"
                        >
                          {t(`tags.${primaryTag}`)}
                        </Badge>
                      ) : null}
                    </div>

                    <div className="mt-3 space-y-1.5 px-1">
                      <h3 className="font-display text-h4-mobile font-semibold text-primary transition-colors duration-fast group-hover:text-accent">
                        {itemName}
                      </h3>
                      <p className="line-clamp-2 text-body-s text-secondary">
                        {itemDesc}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-2 px-1 pb-1">
                    <span
                      dir="ltr"
                      className="rounded-pill bg-bg px-3 py-1 text-body-m font-semibold tabular-nums text-primary shadow-cocoa-sm"
                    >
                      {formatPriceDA(item.priceDA, locale)}
                    </span>
                    <span
                      aria-hidden="true"
                      className="inline-flex h-11 w-11 items-center justify-center rounded-pill border border-border bg-bg text-primary transition-[background-color,color,transform] duration-fast group-hover:scale-105 group-hover:bg-primary group-hover:text-primary-foreground"
                    >
                      <ArrowUpRight
                        className="rtl-flip h-4 w-4"
                        strokeWidth={1.75}
                      />
                    </span>
                  </div>
                </Link>
              </Card>
            </motion.div>
          );
        })}
      </div>

      <div className="mt-4 flex items-center justify-between gap-4">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          {FEATURED_ITEMS.map((item, idx) => (
            <span
              key={item.id}
              className={cn(
                "h-2 rounded-pill transition-[width,background-color] duration-base ease-tomo",
                idx === activeIndex ? "w-6 bg-primary" : "w-2 bg-border"
              )}
            />
          ))}
        </div>

        <Link
          to="/menu"
          className="group inline-flex min-h-[44px] items-center gap-1.5 text-body-m font-semibold text-accent underline-offset-4 hover:underline"
        >
          <span>{t("home.featured.seeAll")}</span>
          <ArrowRight
            className="rtl-flip h-4 w-4 transition-transform duration-fast group-hover:translate-x-0.5"
            strokeWidth={1.75}
            aria-hidden="true"
          />
        </Link>
      </div>
    </section>
  );
}
