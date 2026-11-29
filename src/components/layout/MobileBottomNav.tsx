import { Coffee, Home, MapPin } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useTranslation } from "react-i18next";
import { Link, useLocation } from "react-router-dom";
import { TOMO_EASE } from "@/lib/motion";
import { scrollToSection, useActiveSection } from "@/lib/scrollSpy";
import { cn } from "@/lib/utils";

const MOBILE_ITEMS = [
  { id: "home", to: "/", key: "nav.home", icon: Home },
  { id: "menu", to: "/menu", key: "nav.menu", icon: Coffee },
  { id: "contact", to: "/contact", key: "nav.contact", icon: MapPin },
] as const;

/**
 * Sleek editorial mobile bottom tab bar (<768px) synced with active route & scroll section.
 */
export function MobileBottomNav() {
  const { t } = useTranslation();
  const { pathname, hash } = useLocation();
  const activeSection = useActiveSection(pathname, hash);
  const prefersReducedMotion = useReducedMotion();

  const isMobileItemActive = (id: "home" | "menu" | "contact"): boolean => {
    if (pathname.startsWith("/menu")) return id === "menu";
    if (pathname === "/contact") return id === "contact";
    if (pathname === "/") {
      if (activeSection === "featured") return id === "menu";
      if (activeSection === "visit") return id === "contact";
      return id === "home";
    }
    return false;
  };

  return (
    <nav
      aria-label={t("nav.mobileNavLabel")}
      className="fixed inset-x-0 bottom-0 z-30 border-t border-border/80 bg-bg/95 pb-[env(safe-area-inset-bottom)] shadow-cocoa-md backdrop-blur-xl md:hidden"
    >
      <ul className="grid grid-cols-3">
        {MOBILE_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = isMobileItemActive(item.id);

          return (
            <li key={item.to}>
              <Link
                to={item.to}
                onClick={() => {
                  if (item.id === "home" && pathname === "/") {
                    scrollToSection("hero");
                  }
                }}
                aria-current={isActive ? "location" : undefined}
                className={cn(
                  "relative flex min-h-[58px] flex-col items-center justify-center gap-1 px-2 py-1.5 text-[12px] transition-colors duration-fast ease-tomo",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent",
                  isActive
                    ? "font-semibold text-primary"
                    : "font-medium text-secondary hover:text-primary"
                )}
              >
                {isActive ? (
                  <motion.span
                    layoutId={
                      prefersReducedMotion ? undefined : "mobile-nav-line"
                    }
                    transition={{ duration: 0.22, ease: TOMO_EASE }}
                    aria-hidden="true"
                    className="absolute top-0 h-0.5 w-10 rounded-full bg-accent"
                  />
                ) : null}
                <Icon
                  className={cn(
                    "h-5 w-5 transition-colors duration-fast",
                    isActive ? "text-accent" : "text-secondary"
                  )}
                  strokeWidth={isActive ? 2 : 1.75}
                  aria-hidden="true"
                />
                <span className="max-w-full truncate leading-none">
                  {t(item.key)}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
