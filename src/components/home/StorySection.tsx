import { useRef, useState } from "react";
import { ArrowRight, BookOpen, Quote } from "lucide-react";
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import {
  IconScoutIcon,
  type IconScoutAssetName,
} from "@/components/brand/TomoIllustrations";
import { Button } from "@/components/ui";
import { TomoImage } from "@/components/ui/tomo-image";
import { TOMO_DURATION, TOMO_EASE } from "@/lib/motion";
import { cn } from "@/lib/utils";

type StoryChapterId = "place" | "coffee" | "bakery";

interface StoryChapterConfig {
  id: StoryChapterId;
  num: string;
  icon: IconScoutAssetName;
  photo: string;
}

const STORY_CHAPTERS: StoryChapterConfig[] = [
  {
    id: "place",
    num: "01",
    icon: "coffee-bag",
    photo: "/images/tomo/modern-interior.jpg",
  },
  {
    id: "coffee",
    num: "02",
    icon: "grinder",
    photo: "/images/tomo/espresso-bar.jpg",
  },
  {
    id: "bakery",
    num: "03",
    icon: "cake-slice",
    photo: "/images/tomo/window-seating.jpg",
  },
];

export function StorySection() {
  const { t } = useTranslation();
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const dialRef = useRef<SVGSVGElement>(null);
  const isDialInView = useInView(dialRef, { once: true, amount: 0.3 });
  const [activeId, setActiveId] = useState<StoryChapterId>("place");

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const photoY = useTransform(scrollYProgress, [0, 1], [-12, 12]);
  const activeChapter =
    STORY_CHAPTERS.find((c) => c.id === activeId) ?? STORY_CHAPTERS[0]!;
  const targetDialOffset =
    activeId === "place" ? 36 : activeId === "coffee" ? 18 : 8;

  const revealProps = (delay = 0) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 16 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.2 },
          transition: {
            duration: TOMO_DURATION.slow,
            delay,
            ease: TOMO_EASE,
          },
        };

  return (
    <section
      id="story"
      ref={sectionRef}
      className="container scroll-mt-24 py-12 md:py-16"
    >
      <div className="space-y-8 md:space-y-10">
        {/* Editorial Split Opener (Fournil-inspired) */}
        <motion.div
          {...revealProps(0)}
          className="grid items-end gap-6 border-b border-border/80 pb-8 md:grid-cols-12 md:gap-10"
        >
          <div className="space-y-3 md:col-span-7">
            <p className="inline-flex items-center gap-1.5 text-label uppercase text-accent">
              <BookOpen className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
              <span>{t("home.story.eyebrow")}</span>
            </p>
            <h2 className="font-display text-h1-mobile text-primary md:text-h1-desktop">
              {t("home.story.title")}
            </h2>
          </div>

          <div className="space-y-4 md:col-span-5">
            <p className="text-body-l text-secondary">
              {t("home.story.paragraph")}
            </p>
            <Button asChild variant="ghost" size="default" className="group w-full sm:w-auto">
              <Link to="/menu">
                <span>{t("home.hero.ctaPrimary")}</span>
                <ArrowRight
                  className="rtl-flip h-4 w-4 transition-transform duration-fast group-hover:translate-x-0.5"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </Link>
            </Button>
          </div>
        </motion.div>

        {/* Animated Editorial Bento Showcase */}
        <div className="grid items-stretch gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Left: Clean Scroll-Parallax Portrait Photo Frame (zero corner overlays) */}
          <motion.div
            {...revealProps(0.06)}
            className="lg:col-span-5"
          >
            <div className="h-full overflow-hidden rounded-sheet border border-border/80 bg-surface shadow-cocoa-md">
              <motion.div
                style={prefersReducedMotion ? undefined : { y: photoY }}
                className="h-full w-full scale-[1.05]"
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={activeChapter.id}
                    initial={prefersReducedMotion ? false : { opacity: 0.35, scale: 1.02 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0.35 }}
                    transition={{ duration: TOMO_DURATION.base, ease: TOMO_EASE }}
                    className="h-full w-full"
                  >
                    <TomoImage
                      src={activeChapter.photo}
                      alt={t(`home.story.chapters.${activeChapter.id}.photoAlt`)}
                      width={1200}
                      height={1600}
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className="aspect-[4/5] h-full w-full"
                    />
                  </motion.div>
                </AnimatePresence>
              </motion.div>
            </div>
          </motion.div>

          {/* Right: Interactive Chapter Cards + Animated Quote Card */}
          <div className="flex flex-col justify-between gap-5 lg:col-span-7">
            {/* 3 Staggered Interactive Craft Chapter Cards */}
            <div
              role="tablist"
              aria-label={t("home.story.chaptersLabel")}
              className="grid gap-3.5 sm:grid-cols-3"
            >
              {STORY_CHAPTERS.map((chapter, index) => {
                const isSelected = chapter.id === activeId;
                return (
                  <motion.button
                    key={chapter.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveId(chapter.id)}
                    {...revealProps(0.08 + index * 0.06)}
                    whileHover={prefersReducedMotion ? undefined : { y: -3 }}
                    whileTap={prefersReducedMotion ? undefined : { scale: 0.985 }}
                    className={cn(
                      "group relative flex flex-col justify-between gap-4 overflow-hidden rounded-sheet border p-4 text-start transition-[background-color,border-color,box-shadow] duration-fast ease-tomo sm:p-5",
                      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg",
                      isSelected
                        ? "border-accent/80 bg-bg shadow-cocoa-md"
                        : "border-border bg-surface/90 shadow-cocoa-sm hover:border-decor hover:bg-bg/80"
                    )}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-border/80 bg-surface shadow-cocoa-sm transition-transform duration-fast group-hover:scale-105">
                        <IconScoutIcon name={chapter.icon} size={22} />
                      </span>
                      <span
                        dir="ltr"
                        className={cn(
                          "font-display text-caption font-semibold tabular-nums transition-colors duration-fast",
                          isSelected ? "text-accent" : "text-secondary"
                        )}
                      >
                        {chapter.num}
                      </span>
                    </div>

                    <div className="space-y-1">
                      <p className="text-caption font-semibold uppercase tracking-wider text-accent">
                        {t(`home.story.chapters.${chapter.id}.badge`)}
                      </p>
                      <h3 className="font-display text-body-l font-semibold leading-snug text-primary">
                        {t(`home.story.chapters.${chapter.id}.title`)}
                      </h3>
                    </div>

                    {isSelected ? (
                      <motion.span
                        layoutId={
                          prefersReducedMotion ? undefined : "story-chapter-bar"
                        }
                        transition={{ duration: 0.24, ease: TOMO_EASE }}
                        aria-hidden="true"
                        className="absolute inset-x-4 bottom-0 h-[3px] rounded-t-full bg-accent"
                      />
                    ) : null}
                  </motion.button>
                );
              })}
            </div>

            {/* Active Chapter Narrative & Signature Founder Quote Card */}
            <motion.div
              {...revealProps(0.2)}
              className="flex flex-1 flex-col justify-between gap-5 rounded-sheet border border-border bg-surface p-6 shadow-cocoa-sm sm:p-7"
            >
              {/* Animated Active Chapter Detail + Minimal Ritual Dial Accent */}
              <div className="flex items-start justify-between gap-4 border-b border-border/80 pb-5">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={activeChapter.id}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
                    transition={{ duration: TOMO_DURATION.fast, ease: TOMO_EASE }}
                    className="space-y-1"
                  >
                    <p className="text-label uppercase text-accent">
                      {t(`home.story.chapters.${activeChapter.id}.badge`)}
                    </p>
                    <p className="text-body-l text-primary">
                      {t(`home.story.chapters.${activeChapter.id}.detail`)}
                    </p>
                  </motion.div>
                </AnimatePresence>

                {/* Subtle Tamp-inspired radial extraction dial accent */}
                <svg
                  ref={dialRef}
                  viewBox="0 0 48 48"
                  className="hidden h-12 w-12 shrink-0 text-accent sm:block"
                  fill="none"
                  aria-hidden="true"
                >
                  <circle
                    cx="24"
                    cy="24"
                    r="19"
                    stroke="var(--color-border)"
                    strokeWidth="3"
                  />
                  <motion.circle
                    cx="24"
                    cy="24"
                    r="19"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeDasharray="119.38"
                    initial={prefersReducedMotion ? false : { strokeDashoffset: 90 }}
                    animate={
                      prefersReducedMotion
                        ? { strokeDashoffset: targetDialOffset }
                        : { strokeDashoffset: isDialInView ? targetDialOffset : 90 }
                    }
                    transition={{ duration: 0.7, ease: TOMO_EASE }}
                    transform="rotate(-90 24 24)"
                  />
                  <circle cx="24" cy="24" r="3" fill="var(--color-primary)" />
                </svg>
              </div>

              {/* Signature Pull-Quote */}
              <div className="space-y-4">
                <Quote
                  className="h-6 w-6 text-accent/75"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <blockquote className="font-display text-h3-mobile italic leading-snug text-primary md:text-h4-desktop">
                  {t("home.story.founderQuote")}
                </blockquote>
              </div>

              {/* Animated Hairline Attribution Footer */}
              <div className="space-y-4 pt-1">
                <motion.div
                  initial={prefersReducedMotion ? false : { scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.6, ease: TOMO_EASE }}
                  aria-hidden="true"
                  className="tomo-divider origin-left rtl:origin-right"
                />
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="font-display text-body-m font-semibold text-primary">
                      {t("home.story.founderName")}
                    </p>
                    <p className="text-caption text-secondary">
                      {t("home.story.founderRole")}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-border bg-bg shadow-cocoa-sm">
                      <IconScoutIcon name="grinder" size={22} />
                    </span>
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-border bg-bg shadow-cocoa-sm">
                      <IconScoutIcon name="coffee-bag" size={22} />
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
