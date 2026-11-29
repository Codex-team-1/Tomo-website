import { useMemo, useState } from "react";
import {
  Coffee,
  Croissant,
  Heart,
  LayoutGrid,
  Leaf,
  Sparkles,
  Utensils,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useTranslation } from "react-i18next";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import { IconScoutIcon } from "@/components/brand/TomoIllustrations";
import { MenuItemCard } from "@/components/menu/MenuItemCard";
import { MenuItemDetailModal } from "@/components/menu/MenuItemDetailModal";
import {
  Button,
  EmptyState,
  InlineAlert,
  Tabs,
  TabsList,
  TabsTrigger,
} from "@/components/ui";
import {
  INITIAL_MENU_ITEMS,
  type MenuCategory,
  type MenuItem,
  type MenuTag,
} from "@/data/menu";
import {
  cardStaggerContainer,
  cardStaggerItem,
  TOMO_EASE,
} from "@/lib/motion";
import { usePageTitle } from "@/lib/usePageTitle";
import { cn } from "@/lib/utils";

type CategoryTab = "all" | MenuCategory;

const CATEGORY_META: Array<{ id: CategoryTab; icon: typeof Coffee }> = [
  { id: "all", icon: LayoutGrid },
  { id: "brunch", icon: Utensils },
  { id: "bakery", icon: Croissant },
  { id: "drinks", icon: Coffee },
];

const TAG_META: Array<{ id: MenuTag; icon: typeof Heart }> = [
  { id: "homemade", icon: Heart },
  { id: "new", icon: Sparkles },
  { id: "vegetarian", icon: Leaf },
];

export default function MenuPage() {
  const { t } = useTranslation();
  usePageTitle(t("pages.menuTitle"));

  const prefersReducedMotion = useReducedMotion();
  const navigate = useNavigate();
  const { slug } = useParams<{ slug?: string }>();
  const [searchParams] = useSearchParams();
  const tableNumber = searchParams.get("table");

  const [category, setCategory] = useState<CategoryTab>("all");
  const [activeTags, setActiveTags] = useState<MenuTag[]>([]);

  const selectedItem = useMemo(
    () =>
      slug
        ? INITIAL_MENU_ITEMS.find((entry) => entry.slug === slug) ?? null
        : null,
    [slug]
  );

  const filteredItems = useMemo(() => {
    return INITIAL_MENU_ITEMS.filter((item) => {
      const categoryOk = category === "all" || item.category === category;
      const tagsOk =
        activeTags.length === 0 ||
        activeTags.every((tag) => item.tags.includes(tag));
      return categoryOk && tagsOk;
    });
  }, [category, activeTags]);

  const toggleTag = (tag: MenuTag) => {
    setActiveTags((prev) =>
      prev.includes(tag) ? prev.filter((item) => item !== tag) : [...prev, tag]
    );
  };

  const resetFilters = () => {
    setCategory("all");
    setActiveTags([]);
  };

  const handleOpenItem = (item: MenuItem) => {
    const query = tableNumber ? `?table=${encodeURIComponent(tableNumber)}` : "";
    navigate(`/menu/${item.slug}${query}`);
  };

  const handleCloseItem = (open: boolean) => {
    if (!open) {
      const query = tableNumber ? `?table=${encodeURIComponent(tableNumber)}` : "";
      navigate(`/menu${query}`);
    }
  };

  return (
    <div className="pb-12">
      <section className="container pt-8 pb-4">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-2">
            <p className="inline-flex items-center gap-1.5 text-label uppercase text-accent">
              <Coffee className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
              <span>{t("menu.eyebrow")}</span>
            </p>
            <h1 className="font-display text-h1-mobile text-primary md:text-h1-desktop">
              {t("menu.title")}
            </h1>
            <p className="max-w-2xl text-body-l text-secondary">
              {t("menu.subtitle")}
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-sheet border border-border bg-surface px-3 py-2 shadow-cocoa-sm">
            <IconScoutIcon name="chemex" size={26} />
            <IconScoutIcon name="cake-slice" size={26} />
            <IconScoutIcon name="coffee-cup" size={26} />
          </div>
        </div>

        {tableNumber ? (
          <div className="mt-5">
            <InlineAlert
              variant="info"
              lead={t("menu.tableBannerLead", { table: tableNumber })}
            >
              {t("menu.tableBannerBody")}
            </InlineAlert>
          </div>
        ) : null}
      </section>

      {/* Sticky category tabs + filter chips */}
      <div className="sticky top-[69px] z-20 border-b border-border/80 bg-bg/95 py-3 backdrop-blur-xl md:top-[77px]">
        <div className="container space-y-3">
          <Tabs
            value={category}
            onValueChange={(value) => setCategory(value as CategoryTab)}
          >
            <TabsList aria-label={t("menu.categoriesAria")} className="no-scrollbar">
              {CATEGORY_META.map((cat) => {
                const Icon = cat.icon;
                const active = category === cat.id;
                return (
                  <TabsTrigger
                    key={cat.id}
                    value={cat.id}
                    className="relative gap-2 data-[state=active]:bg-transparent data-[state=active]:shadow-none"
                  >
                    {active ? (
                      <motion.span
                        layoutId={
                          prefersReducedMotion ? undefined : "menu-cat-pill"
                        }
                        transition={{ duration: 0.22, ease: TOMO_EASE }}
                        aria-hidden="true"
                        className="absolute inset-0 rounded-pill bg-primary shadow-cocoa-sm"
                      />
                    ) : null}
                    <Icon
                      className="relative z-10 h-4 w-4"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span className="relative z-10">
                      {t(`menu.categories.${cat.id}`)}
                    </span>
                  </TabsTrigger>
                );
              })}
            </TabsList>
          </Tabs>

          <div
            role="group"
            aria-label={t("menu.filtersAria")}
            className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1"
          >
            {TAG_META.map((tag) => {
              const Icon = tag.icon;
              const selected = activeTags.includes(tag.id);
              return (
                <button
                  key={tag.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => toggleTag(tag.id)}
                  className={cn(
                    "inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-pill border px-4 text-body-s font-semibold transition-colors duration-fast ease-tomo",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg",
                    selected
                      ? "border-primary bg-primary text-primary-foreground shadow-cocoa-sm"
                      : "border-border bg-surface text-secondary hover:text-primary"
                  )}
                >
                  <Icon
                    className="h-3.5 w-3.5"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <span>{t(`tags.${tag.id}`)}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Menu grid */}
      <section className="container pt-6">
        {filteredItems.length === 0 ? (
          <EmptyState
            title={t("common.emptyTitle")}
            description={t("common.emptySubtitle")}
            action={
              <Button variant="ghost" onClick={resetFilters}>
                {t("menu.resetFilters")}
              </Button>
            }
          />
        ) : (
          <motion.div
            key={`${category}-${activeTags.join(",")}`}
            variants={prefersReducedMotion ? undefined : cardStaggerContainer}
            initial={prefersReducedMotion ? false : "hidden"}
            animate="visible"
            className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4"
          >
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                variants={prefersReducedMotion ? undefined : cardStaggerItem}
              >
                <MenuItemCard item={item} onSelect={handleOpenItem} />
              </motion.div>
            ))}
          </motion.div>
        )}

        <p className="mt-8 text-center text-body-s text-secondary">
          {t("menu.shareHint")}{" "}
          <span dir="ltr" className="font-medium text-primary">
            tomo.dz/menu/pain-perdu-tiramisu
          </span>
        </p>
      </section>

      <MenuItemDetailModal
        item={selectedItem}
        open={selectedItem !== null}
        onOpenChange={handleCloseItem}
      />
    </div>
  );
}
