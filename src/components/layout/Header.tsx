import { useEffect, useState } from "react";
import { MapPin, Moon, Sun } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useTranslation } from "react-i18next";
import { Link, useLocation } from "react-router-dom";
import { TomoLogo } from "@/components/brand/TomoLogo";
import { TOMO_DURATION, TOMO_EASE } from "@/lib/motion";
import {
  type NavSectionId,
  scrollToSection,
  useActiveSection,
} from "@/lib/scrollSpy";
import { cn } from "@/lib/utils";
import { useAppStore } from "@/store/useAppStore";
import { LanguageSwitcher } from "./LanguageSwitcher";

type NavItemId = "home" | "menu" | "story" | "events" | "contact";

interface DesktopNavItem {
  id: NavItemId;
  key: string;
  getTo: (pathname: string) => string;
  sectionId?: NavSectionId;
}

const DESKTOP_LINKS: DesktopNavItem[] = [
  { id: "home", key: "nav.home", getTo: () => "/", sectionId: "hero" },
  { id: "menu", key: "nav.menu", getTo: () => "/menu" },
  { id: "story", key: "nav.story", getTo: () => "/#story", sectionId: "story" },
  {
    id: "events",
    key: "nav.events",
    getTo: (pathname) => (pathname === "/contact" ? "/contact#events" : "/#events"),
    sectionId: "events",
  },
  { id: "contact", key: "nav.contact", getTo: () => "/contact" },
];

export function Header() {
  const { t } = useTranslation();
  const { pathname, hash } = useLocation();
  const activeSection = useActiveSection(pathname, hash);
  const theme = useAppStore((s) => s.theme);
  const toggleTheme = useAppStore((s) => s.toggleTheme);
  const prefersReducedMotion = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isNavItemActive = (id: NavItemId): boolean => {
    if (pathname.startsWith("/menu")) {
      return id === "menu";
    }
    if (pathname === "/contact") {
      if (activeSection === "events") return id === "events";
      return id === "contact";
    }
    if (pathname === "/") {
      switch (activeSection) {
        case "featured":
          return id === "menu";
        case "story":
          return id === "story";
        case "events":
          return id === "events";
        case "visit":
          return id === "contact";
        case "hero":
        default:
          return id === "home";
      }
    }
    return false;
  };

  const handleLinkClick = (item: DesktopNavItem) => {
    if (item.id === "home" && pathname === "/") {
      scrollToSection("hero");
    } else if (
      item.id === "story" &&
      pathname === "/" &&
      hash === "#story"
    ) {
      scrollToSection("story");
    } else if (
      item.id === "events" &&
      (pathname === "/" || pathname === "/contact") &&
      hash === "#events"
    ) {
      scrollToSection("events");
    }
  };

  return (
    <header
      className={cn(
        "sticky top-0 z-30 border-b backdrop-blur-xl transition-[background-color,border-color,box-shadow] duration-base ease-tomo",
        scrolled
          ? "border-border bg-bg/95 shadow-cocoa-sm"
          : "border-border/60 bg-bg/85"
      )}
    >
      <div className="container flex min-h-[68px] items-center justify-between gap-4 md:grid md:min-h-[76px] md:grid-cols-[1fr_auto_1fr]">
        {/* Start: Tomo Brand Lockup */}
        <Link
          to="/"
          onClick={() => {
            if (pathname === "/") scrollToSection("hero");
          }}
          className="group inline-flex min-h-[44px] items-center rounded-card pe-2 md:justify-self-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
          aria-label="Tomo — Hydra, Alger"
        >
          <TomoLogo variant="lockup" />
        </Link>

        {/* Center: Scroll-synced & route-synced editorial links */}
        <nav
          aria-label={t("nav.mainNavLabel")}
          className="hidden items-center gap-5 md:flex md:justify-self-center lg:gap-7"
        >
          {DESKTOP_LINKS.map((item) => {
            const isActive = isNavItemActive(item.id);
            const targetUrl = item.getTo(pathname);

            return (
              <Link
                key={item.id}
                to={targetUrl}
                onClick={() => handleLinkClick(item)}
                aria-current={isActive ? "location" : undefined}
                className={cn(
                  "relative inline-flex min-h-[44px] items-center whitespace-nowrap text-body-m transition-colors duration-fast ease-tomo",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg",
                  isActive
                    ? "font-semibold text-primary"
                    : "font-medium text-secondary hover:text-primary"
                )}
              >
                <span>{t(item.key)}</span>
                {isActive ? (
                  <motion.span
                    layoutId={
                      prefersReducedMotion ? undefined : "desktop-nav-underline"
                    }
                    transition={{ duration: 0.24, ease: TOMO_EASE }}
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-1.5 h-[2px] rounded-full bg-accent"
                  />
                ) : null}
              </Link>
            );
          })}
        </nav>

        {/* End: Minimal utility controls */}
        <div className="flex items-center justify-end gap-1 sm:gap-2">
          <Link
            to="/#visit"
            onClick={() => {
              if (pathname === "/" && hash === "#visit") {
                scrollToSection("visit");
              }
            }}
            className="hidden items-center gap-1.5 rounded-pill px-3 py-2 text-caption font-medium text-secondary transition-colors duration-fast hover:bg-surface hover:text-primary lg:inline-flex"
          >
            <MapPin
              className="h-3.5 w-3.5 text-accent"
              strokeWidth={1.75}
              aria-hidden="true"
            />
            <span>Hydra</span>
          </Link>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === "light" ? t("common.themeDark") : t("common.themeLight")
            }
            className="inline-flex h-11 w-11 items-center justify-center rounded-pill text-primary transition-[background-color,transform] duration-fast ease-tomo hover:bg-surface active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={theme}
                initial={
                  prefersReducedMotion
                    ? false
                    : { opacity: 0, rotate: -25, scale: 0.85 }
                }
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={
                  prefersReducedMotion
                    ? undefined
                    : { opacity: 0, rotate: 25, scale: 0.85 }
                }
                transition={{ duration: TOMO_DURATION.fast, ease: TOMO_EASE }}
                className="inline-flex"
              >
                {theme === "light" ? (
                  <Moon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                ) : (
                  <Sun className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                )}
              </motion.span>
            </AnimatePresence>
          </button>

          <LanguageSwitcher />
        </div>
      </div>
    </header>
  );
}
