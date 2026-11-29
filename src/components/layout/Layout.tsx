import { Suspense, useEffect } from "react";
import { motion, useReducedMotion } from "motion/react";
import { useTranslation } from "react-i18next";
import { Outlet, useLocation } from "react-router-dom";
import { Skeleton, ToastViewport } from "@/components/ui";
import { TOMO_DURATION, TOMO_EASE } from "@/lib/motion";
import {
  type NavSectionId,
  releaseScrollSpyLock,
  scrollToSection,
} from "@/lib/scrollSpy";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { MobileBottomNav } from "./MobileBottomNav";
import { TomoCanvasBackdrop } from "./TomoCanvasBackdrop";

function OutletFallback() {
  return (
    <div className="container space-y-6 py-10">
      <Skeleton className="h-64 w-full rounded-sheet" />
      <div className="grid gap-4 sm:grid-cols-3">
        <Skeleton className="h-44 w-full" />
        <Skeleton className="h-44 w-full" />
        <Skeleton className="h-44 w-full" />
      </div>
    </div>
  );
}

export function Layout() {
  const { t } = useTranslation();
  const { pathname, hash, key } = useLocation();
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const cleanId = hash.replace("#", "") as NavSectionId;
    if (!cleanId) {
      releaseScrollSpyLock();
      window.scrollTo({ top: 0, behavior: "auto" });
      return;
    }

    let cancelled = false;
    let attempts = 0;

    // Retry briefly in case a lazy route chunk is still mounting inside <Suspense>
    const tryScroll = () => {
      if (cancelled) return;
      if (scrollToSection(cleanId, !prefersReducedMotion)) return;
      attempts += 1;
      if (attempts < 20) {
        requestAnimationFrame(tryScroll);
      }
    };

    const rafId = requestAnimationFrame(tryScroll);
    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
    };
  }, [pathname, hash, key, prefersReducedMotion]);

  return (
    <div className="relative flex min-h-screen flex-col overflow-x-clip bg-bg text-primary transition-colors duration-base ease-tomo">
      <TomoCanvasBackdrop />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-50 focus:rounded-pill focus:bg-primary focus:px-4 focus:py-2 focus:text-body-s focus:font-semibold focus:text-primary-foreground"
      >
        {t("common.skipToContent")}
      </a>

      <Header />

      <main id="main-content" className="relative z-10 flex-1">
        <Suspense fallback={<OutletFallback />}>
          <motion.div
            key={pathname}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: TOMO_DURATION.base, ease: TOMO_EASE }}
          >
            <Outlet />
          </motion.div>
        </Suspense>
      </main>

      <Footer />
      <MobileBottomNav />
      <ToastViewport />
    </div>
  );
}
