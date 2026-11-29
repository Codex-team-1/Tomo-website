import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown, Languages } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useTranslation } from "react-i18next";
import type { LocaleCode } from "@/i18n";
import { TOMO_DURATION, TOMO_EASE } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { useAppStore } from "@/store/useAppStore";

const LOCALES: Array<{ code: LocaleCode; short: string; name: string }> = [
  { code: "fr", short: "FR", name: "Français" },
  { code: "ar", short: "ع", name: "العربية" },
  { code: "en", short: "EN", name: "English" },
];

interface LanguageSwitcherProps {
  className?: string;
}

/**
 * Clean editorial icon + locale selector with dropdown menu.
 */
export function LanguageSwitcher({ className }: LanguageSwitcherProps) {
  const { t } = useTranslation();
  const locale = useAppStore((s) => s.locale);
  const setLocale = useAppStore((s) => s.setLocale);
  const prefersReducedMotion = useReducedMotion();

  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event: MouseEvent) => {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  const activeItem =
    LOCALES.find((item) => item.code === locale) ?? LOCALES[0];

  return (
    <div ref={wrapperRef} className={cn("relative", className)}>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={`${t("common.languageLabel")} (${activeItem?.name})`}
        aria-haspopup="menu"
        aria-expanded={open}
        className={cn(
          "inline-flex min-h-[44px] items-center gap-1.5 rounded-pill px-2.5 text-body-s font-medium text-primary",
          "transition-[background-color,color,transform] duration-fast ease-tomo hover:bg-surface active:scale-[0.97]",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
        )}
      >
        <Languages
          className="h-4 w-4 text-accent"
          strokeWidth={1.75}
          aria-hidden="true"
        />
        <span className="font-semibold">{activeItem?.short}</span>
        <ChevronDown
          className={cn(
            "h-3.5 w-3.5 text-secondary transition-transform duration-fast",
            open && "rotate-180"
          )}
          strokeWidth={1.75}
          aria-hidden="true"
        />
      </button>

      <AnimatePresence>
        {open ? (
          <motion.div
            role="menu"
            aria-label={t("common.languageLabel")}
            initial={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 0, y: 6, scale: 0.96 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 4, scale: 0.96 }
            }
            transition={{ duration: TOMO_DURATION.fast, ease: TOMO_EASE }}
            className="absolute end-0 top-full z-50 mt-2 w-44 origin-top-end rounded-sheet border border-border bg-bg p-1.5 shadow-cocoa-lg"
          >
            {LOCALES.map((item) => {
              const selected = locale === item.code;
              return (
                <button
                  key={item.code}
                  type="button"
                  role="menuitemradio"
                  aria-checked={selected}
                  onClick={() => {
                    setLocale(item.code);
                    setOpen(false);
                  }}
                  className={cn(
                    "flex min-h-[44px] w-full items-center justify-between gap-2 rounded-card px-3 text-body-s font-semibold transition-colors duration-fast",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
                    selected
                      ? "bg-primary text-primary-foreground"
                      : "text-primary hover:bg-surface"
                  )}
                >
                  <span className="flex items-center gap-2">
                    <span className="w-6 text-center text-caption opacity-80">
                      {item.short}
                    </span>
                    <span>{item.name}</span>
                  </span>
                  {selected ? (
                    <Check
                      className="h-4 w-4 shrink-0"
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                  ) : null}
                </button>
              );
            })}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
