import { Clock, Coffee, Croissant, Gift, MapPin, Sparkles } from "lucide-react";
import { useTranslation } from "react-i18next";

const TICKER_ITEMS = [
  { key: "coffee", icon: Coffee },
  { key: "bakery", icon: Croissant },
  { key: "hydra", icon: MapPin },
  { key: "batch", icon: Clock },
  { key: "matcha", icon: Sparkles },
  { key: "gifting", icon: Gift },
] as const;

/**
 * Edge-masked ambient hospitality marquee inspired by boutique café ribbons,
 * pausing cleanly on hover and respecting prefers-reduced-motion.
 */
export function KineticTicker() {
  const { t } = useTranslation();

  const renderGroup = (isClone: boolean) => (
    <div
      aria-hidden={isClone || undefined}
      className="flex shrink-0 items-center gap-7 pe-7 sm:gap-10 sm:pe-10"
    >
      {TICKER_ITEMS.map((item) => {
        const Icon = item.icon;
        return (
          <div
            key={`${item.key}-${isClone ? "b" : "a"}`}
            className="flex shrink-0 items-center gap-2.5 whitespace-nowrap text-body-s font-medium text-secondary"
          >
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-pill border border-border/80 bg-bg text-accent shadow-cocoa-sm">
              <Icon className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
            </span>
            <span>{t(`home.ticker.${item.key}`)}</span>
            <span
              aria-hidden="true"
              className="ms-3 h-1 w-1 rounded-full bg-accent/55 sm:ms-5"
            />
          </div>
        );
      })}
    </div>
  );

  return (
    <div
      aria-label={t("brand.tagline")}
      className="border-y border-border/80 bg-surface/80 py-3.5 backdrop-blur-sm"
    >
      <div
        className="container overflow-hidden"
        style={{
          WebkitMaskImage:
            "linear-gradient(to right, transparent 0%, black 7%, black 93%, transparent 100%)",
          maskImage:
            "linear-gradient(to right, transparent 0%, black 7%, black 93%, transparent 100%)",
        }}
      >
        <div
          dir="ltr"
          className="tomo-marquee flex w-max items-center hover:[animation-play-state:paused]"
        >
          {renderGroup(false)}
          {renderGroup(true)}
        </div>
      </div>
    </div>
  );
}
