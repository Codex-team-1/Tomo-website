import { useRef } from "react";
import { ArrowRight, MapPin } from "lucide-react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import {
  HeroSceneIllustration,
  IconScoutIcon,
  type IconScoutAssetName,
} from "@/components/brand/TomoIllustrations";
import { Button } from "@/components/ui";
import { TOMO_DURATION, TOMO_EASE } from "@/lib/motion";

const HERO_PILLARS: Array<{ key: string; icon: IconScoutAssetName }> = [
  { key: "coffee", icon: "coffee-cup" },
  { key: "brunch", icon: "coffee-bag" },
  { key: "bakery", icon: "cake-slice" },
];

export function HeroSection() {
  const { t } = useTranslation();
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const sceneY = useTransform(scrollYProgress, [0, 1], [0, 24]);
  const sceneScale = useTransform(scrollYProgress, [0, 1], [1.02, 0.99]);

  const fadeUp = (delay: number) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 1, y: 8 },
          animate: { opacity: 1, y: 0 },
          transition: {
            duration: TOMO_DURATION.base,
            delay,
            ease: TOMO_EASE,
          },
        };

  return (
    <section
      id="hero"
      ref={containerRef}
      className="container scroll-mt-24 pt-6 pb-14 md:pt-12 md:pb-24"
    >
      <div className="grid items-center gap-10 md:grid-cols-12 md:gap-10">
        {/* Clean Modern Café-Brunch-Bakery Illustration */}
        <div className="order-1 md:order-2 md:col-span-7">
          <div className="overflow-hidden rounded-blob-card border border-border bg-surface shadow-cocoa-lg">
            <motion.div
              style={
                prefersReducedMotion
                  ? undefined
                  : { y: sceneY, scale: sceneScale }
              }
              className="aspect-[16/11] w-full"
            >
              <HeroSceneIllustration />
            </motion.div>
          </div>
        </div>

        {/* Copy & Actions Column */}
        <div className="order-2 space-y-6 md:order-1 md:col-span-5">
          <motion.h1
            {...fadeUp(0)}
            className="font-display text-display-mobile font-semibold text-primary md:text-display-desktop"
          >
            {t("home.hero.headline")}
          </motion.h1>

          <motion.p {...fadeUp(0.08)} className="text-body-l text-secondary">
            {t("home.hero.subline")}
          </motion.p>

          {/* IconScout icon-led highlight pills */}
          <motion.div {...fadeUp(0.14)} className="flex flex-wrap gap-2">
            {HERO_PILLARS.map((pill) => (
              <span
                key={pill.key}
                className="inline-flex items-center gap-2 rounded-pill border border-border/80 bg-surface/85 px-3 py-1.5 text-body-s font-medium text-primary shadow-cocoa-sm"
              >
                <IconScoutIcon name={pill.icon} size={18} />
                <span>{t(`home.hero.pillars.${pill.key}`)}</span>
              </span>
            ))}
          </motion.div>

          <motion.div
            {...fadeUp(0.18)}
            className="flex flex-col gap-3 pt-1 sm:flex-row md:flex-col lg:flex-row"
          >
            <Button
              asChild
              size="lg"
              className="group w-full sm:w-auto md:w-full lg:w-auto"
            >
              <Link to="/menu">
                <span>{t("home.hero.ctaPrimary")}</span>
                <ArrowRight
                  className="rtl-flip h-4 w-4 transition-transform duration-fast group-hover:translate-x-0.5"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </Link>
            </Button>
            <Button
              asChild
              variant="ghost"
              size="lg"
              className="w-full sm:w-auto md:w-full lg:w-auto"
            >
              <Link to="/contact">
                <MapPin
                  className="h-4 w-4 text-accent"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span>{t("home.hero.ctaSecondary")}</span>
              </Link>
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
