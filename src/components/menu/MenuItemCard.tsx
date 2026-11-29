import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useTranslation } from "react-i18next";
import { Badge, Card, SpotlightCard } from "@/components/ui";
import { TomoImage } from "@/components/ui/tomo-image";
import { getLocalizedText, type MenuItem } from "@/data/menu";
import { formatPriceDA } from "@/lib/format";
import { TOMO_DURATION, TOMO_EASE } from "@/lib/motion";
import { useAppStore } from "@/store/useAppStore";

interface MenuItemCardProps {
  item: MenuItem;
  onSelect: (item: MenuItem) => void;
}

export function MenuItemCard({ item, onSelect }: MenuItemCardProps) {
  const { t } = useTranslation();
  const locale = useAppStore((s) => s.locale);
  const prefersReducedMotion = useReducedMotion();

  const itemName = getLocalizedText(item.name, locale);
  const itemDesc = getLocalizedText(item.description, locale);
  const primaryTag = item.tags[0];

  return (
    <motion.div
      whileHover={prefersReducedMotion ? undefined : { y: -3 }}
      transition={{ duration: TOMO_DURATION.base, ease: TOMO_EASE }}
      className="h-full"
    >
      <SpotlightCard className="h-full">
        <Card radius="sheet" interactive className="h-full overflow-hidden p-3">
        <button
          type="button"
          onClick={() => onSelect(item)}
          aria-label={t("menu.inspectItemAria", { name: itemName })}
          className="flex h-full w-full flex-col justify-between rounded-blob-card text-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
        >
          <div>
            <div className="relative overflow-hidden rounded-blob-card">
              <TomoImage
                src={item.image}
                alt={itemName}
                width={item.width}
                height={item.height}
                sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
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

            <div className="mt-3 space-y-1 px-1">
              <h3 className="font-display text-h4-mobile font-semibold text-primary transition-colors duration-fast group-hover:text-accent md:text-h4-desktop">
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
              <ArrowUpRight className="rtl-flip h-4 w-4" strokeWidth={1.75} />
            </span>
          </div>
        </button>
      </Card>
      </SpotlightCard>
    </motion.div>
  );
}
