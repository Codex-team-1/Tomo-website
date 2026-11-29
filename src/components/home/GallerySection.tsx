import { useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Instagram,
  Maximize2,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useTranslation } from "react-i18next";
import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  SpotlightCard,
} from "@/components/ui";
import { Reveal } from "@/components/ui/reveal";
import { TomoImage } from "@/components/ui/tomo-image";
import { GALLERY_PHOTOS } from "@/data/gallery";
import { getLocalizedText } from "@/data/menu";
import { SITE_INFO } from "@/data/site";
import { TOMO_DURATION, TOMO_EASE } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { useAppStore } from "@/store/useAppStore";

export function GallerySection() {
  const { t } = useTranslation();
  const locale = useAppStore((s) => s.locale);
  const prefersReducedMotion = useReducedMotion();
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const selectedPhoto =
    selectedIndex !== null ? GALLERY_PHOTOS[selectedIndex] ?? null : null;

  const moveSelection = (delta: -1 | 1) => {
    setSelectedIndex((current) => {
      if (current === null) return null;
      return (current + delta + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length;
    });
  };

  return (
    <section id="gallery" className="container scroll-mt-24 py-10 md:py-14">
      <Reveal>
        <div className="mb-6 space-y-1.5">
          <p className="inline-flex items-center gap-1.5 text-label uppercase text-accent">
            <Instagram
              className="h-3.5 w-3.5"
              strokeWidth={1.75}
              aria-hidden="true"
            />
            <span>{t("home.gallery.eyebrow")}</span>
          </p>
          <h2
            dir="ltr"
            className="font-display text-h2-mobile text-start text-primary md:text-h2-desktop"
          >
            {SITE_INFO.instagramHandle}
          </h2>
        </div>
      </Reveal>

      {/* Asymmetric organic mosaic grid with staggered Blur-Fade reveal */}
      <div className="grid grid-cols-3 gap-3 md:grid-cols-4 md:gap-4">
        {GALLERY_PHOTOS.map((photo, index) => {
          const alt = getLocalizedText(photo.alt, locale);
          const caption = getLocalizedText(photo.caption, locale);
          const layoutClass =
            index === 0
              ? "col-span-2 row-span-2 rounded-blob-card"
              : index === 4
                ? "rounded-blob-logical"
                : index === 6
                  ? "col-span-2 rounded-sheet"
                  : "rounded-card";

          return (
            <motion.div
              key={photo.id}
              initial={
                prefersReducedMotion
                  ? false
                  : { opacity: 0, y: 12, filter: "blur(6px)" }
              }
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: TOMO_DURATION.slow,
                delay: prefersReducedMotion ? 0 : Math.min(index * 0.045, 0.28),
                ease: TOMO_EASE,
              }}
              className={layoutClass}
            >
              <SpotlightCard className={cn("h-full w-full overflow-hidden", layoutClass)}>
                <button
                  type="button"
                  onClick={() => setSelectedIndex(index)}
                  aria-label={t("home.gallery.openPhoto", { alt })}
                  className={cn(
                    "group relative block h-full w-full overflow-hidden bg-surface shadow-cocoa-sm transition-shadow duration-base ease-tomo hover:shadow-cocoa-md",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg",
                    layoutClass
                  )}
                >
                  <TomoImage
                    src={photo.src}
                    alt={alt}
                    width={photo.width}
                    height={photo.height}
                    sizes="(max-width: 768px) 33vw, 25vw"
                    className="aspect-square h-full w-full"
                    imgClassName="group-hover:scale-[1.04]"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 flex flex-col justify-between bg-gradient-to-t from-espresso-950/75 via-espresso-950/15 to-transparent p-3 opacity-0 transition-opacity duration-base ease-tomo group-hover:opacity-100"
                  >
                    <span className="ms-auto inline-flex h-9 w-9 items-center justify-center rounded-pill border border-border/40 bg-bg/90 text-primary shadow-cocoa-sm backdrop-blur-sm">
                      <Maximize2 className="h-4 w-4" strokeWidth={1.75} />
                    </span>
                    <span className="line-clamp-2 translate-y-1 text-start text-caption font-medium text-cream-50 transition-transform duration-base ease-tomo group-hover:translate-y-0">
                      {caption}
                    </span>
                  </span>
                </button>
              </SpotlightCard>
            </motion.div>
          );
        })}
      </div>

      {/* Centered Follow on Instagram CTA below the gallery */}
      <div className="mt-8 flex flex-col items-center gap-3 text-center">
        <Button asChild variant="ghost" size="lg" className="w-full sm:w-auto">
          <a
            href={SITE_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Instagram className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
            <span>{t("home.gallery.followCta")}</span>
          </a>
        </Button>
        <p className="text-body-s text-secondary">{t("home.gallery.feedNote")}</p>
      </div>

      <Dialog
        open={selectedPhoto !== null}
        onOpenChange={(open) => {
          if (!open) setSelectedIndex(null);
        }}
      >
        {selectedPhoto ? (
          <DialogContent
            closeLabel={t("common.close")}
            className="max-w-xl"
            onKeyDown={(e) => {
              const isRtl = document.documentElement.dir === "rtl";
              if (e.key === "ArrowRight") moveSelection(isRtl ? -1 : 1);
              if (e.key === "ArrowLeft") moveSelection(isRtl ? 1 : -1);
            }}
          >
            <DialogHeader>
              <DialogTitle dir="ltr" className="text-start">
                {SITE_INFO.instagramHandle}
              </DialogTitle>
              <DialogDescription>
                {getLocalizedText(selectedPhoto.caption, locale)}
              </DialogDescription>
            </DialogHeader>

            <AnimatePresence mode="wait">
              <motion.div
                key={selectedPhoto.id}
                initial={
                  prefersReducedMotion ? false : { opacity: 0, scale: 0.98 }
                }
                animate={{ opacity: 1, scale: 1 }}
                exit={
                  prefersReducedMotion ? undefined : { opacity: 0, scale: 0.98 }
                }
                transition={{ duration: TOMO_DURATION.base, ease: TOMO_EASE }}
                className="mt-4 overflow-hidden rounded-blob-card"
              >
                <TomoImage
                  src={selectedPhoto.src}
                  alt={getLocalizedText(selectedPhoto.alt, locale)}
                  width={selectedPhoto.width}
                  height={selectedPhoto.height}
                  sizes="(max-width: 640px) 100vw, 560px"
                  priority
                  className="aspect-square w-full"
                />
              </motion.div>
            </AnimatePresence>

            <div className="mt-4 flex items-center justify-between">
              <Button
                variant="ghost"
                size="icon"
                aria-label={t("home.featured.prev")}
                onClick={() => moveSelection(-1)}
              >
                <ChevronLeft
                  className="rtl-flip h-5 w-5"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </Button>
              <span dir="ltr" className="text-body-s text-secondary tabular-nums">
                {(selectedIndex ?? 0) + 1} / {GALLERY_PHOTOS.length}
              </span>
              <Button
                variant="ghost"
                size="icon"
                aria-label={t("home.featured.next")}
                onClick={() => moveSelection(1)}
              >
                <ChevronRight
                  className="rtl-flip h-5 w-5"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </Button>
            </div>
          </DialogContent>
        ) : null}
      </Dialog>
    </section>
  );
}
