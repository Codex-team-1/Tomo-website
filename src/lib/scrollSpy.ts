import { useEffect, useState } from "react";

export type NavSectionId = "hero" | "featured" | "story" | "events" | "visit";

const HOME_SECTION_ORDER: NavSectionId[] = [
  "hero",
  "featured",
  "story",
  "events",
  "visit",
];

const CONTACT_SECTION_ORDER: NavSectionId[] = ["visit", "events"];

// Shared short-lived lock so clicking a navbar link glides straight to the target
// tab without intermediate scroll-spy flicker during smooth scrolling.
let lockedSection: NavSectionId | null = null;
let lockExpiresAt = 0;
const listeners = new Set<() => void>();

function notifyListeners() {
  listeners.forEach((fn) => fn());
}

export function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

/**
 * Programmatically scrolls to a target section ID while temporarily pinning the
 * active navbar indicator so the underline glides smoothly to the destination.
 */
export function scrollToSection(id: NavSectionId, smooth = true): boolean {
  if (typeof window === "undefined") return false;

  lockedSection = id;
  lockExpiresAt = Date.now() + 750;
  notifyListeners();

  if (id === "hero") {
    window.scrollTo({
      top: 0,
      behavior: smooth && !prefersReducedMotion() ? "smooth" : "auto",
    });
    return true;
  }

  const target = document.getElementById(id);
  if (!target) return false;

  target.scrollIntoView({
    behavior: smooth && !prefersReducedMotion() ? "smooth" : "auto",
    block: "start",
  });
  return true;
}

export function releaseScrollSpyLock(): void {
  lockedSection = null;
  lockExpiresAt = 0;
  notifyListeners();
}

function measureActiveSection(pathname: string): NavSectionId | null {
  if (typeof window === "undefined") return null;

  if (lockedSection && Date.now() < lockExpiresAt) {
    return lockedSection;
  }

  if (pathname === "/contact") {
    const eventsEl = document.getElementById("events");
    if (eventsEl) {
      const rect = eventsEl.getBoundingClientRect();
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40;
      if (rect.top <= 180 || atBottom) {
        return "events";
      }
    }
    return "visit";
  }

  if (pathname !== "/") {
    return null;
  }

  if (window.scrollY < 72) {
    return "hero";
  }

  if (
    window.innerHeight + window.scrollY >=
    document.documentElement.scrollHeight - 40
  ) {
    return "visit";
  }

  // Trigger threshold ~160px down from top clears the sticky 76px header cleanly.
  const triggerY = 160;
  let current: NavSectionId = "hero";

  for (const id of HOME_SECTION_ORDER) {
    const el = document.getElementById(id);
    if (!el) continue;
    const rect = el.getBoundingClientRect();
    if (rect.top <= triggerY) {
      current = id;
    }
  }

  return current;
}

/**
 * Tracks the currently active section by combining viewport scroll geometry
 * on `/` and `/contact` with programmatic navigation locks.
 */
export function useActiveSection(
  pathname: string,
  hash: string
): NavSectionId | null {
  const [active, setActive] = useState<NavSectionId | null>(() => {
    const cleanHash = hash.replace("#", "") as NavSectionId;
    if (
      (HOME_SECTION_ORDER as string[]).includes(cleanHash) ||
      (CONTACT_SECTION_ORDER as string[]).includes(cleanHash)
    ) {
      return cleanHash;
    }
    return pathname === "/" ? "hero" : pathname === "/contact" ? "visit" : null;
  });

  useEffect(() => {
    if (pathname !== "/" && pathname !== "/contact") {
      setActive(null);
      return;
    }

    let rafId = 0;

    const update = () => {
      if (lockedSection && Date.now() >= lockExpiresAt) {
        lockedSection = null;
      }
      const next = measureActiveSection(pathname);
      setActive(next);
    };

    const scheduleUpdate = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };

    update();
    listeners.add(scheduleUpdate);
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });

    const unlockTimer = window.setInterval(() => {
      if (lockedSection && Date.now() >= lockExpiresAt) {
        lockedSection = null;
        scheduleUpdate();
      }
    }, 150);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      listeners.delete(scheduleUpdate);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      window.clearInterval(unlockTimer);
    };
  }, [pathname, hash]);

  return active;
}
