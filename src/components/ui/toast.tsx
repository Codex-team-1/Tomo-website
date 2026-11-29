import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { TOMO_DURATION, TOMO_EASE } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { useToastStore, type ToastTone } from "@/store/useToastStore";

const toneDotMap: Record<ToastTone, string> = {
  success: "bg-success",
  info: "bg-info",
  warning: "bg-warning",
  error: "bg-error",
};

/**
 * Tomo toast: espresso pill, bottom-center, 4s auto-dismiss, single line.
 */
export function ToastViewport() {
  const toasts = useToastStore((s) => s.toasts);
  const dismissToast = useToastStore((s) => s.dismissToast);
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      aria-live="polite"
      aria-atomic="true"
      className="pointer-events-none fixed inset-x-0 bottom-20 z-[60] flex flex-col items-center gap-2 px-4 md:bottom-6"
    >
      <AnimatePresence initial={false}>
        {toasts.map((toast) => (
          <motion.button
            key={toast.id}
            type="button"
            onClick={() => dismissToast(toast.id)}
            initial={
              prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }
            }
            animate={{ opacity: 1, y: 0 }}
            exit={
              prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 8 }
            }
            transition={{ duration: TOMO_DURATION.base, ease: TOMO_EASE }}
            className={cn(
              "pointer-events-auto inline-flex max-w-full items-center gap-2.5 rounded-pill bg-espresso-900 px-5 py-3 text-body-s font-medium text-cream-50 shadow-cocoa-md",
              "dark:border dark:border-border dark:bg-card",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
            )}
          >
            <span
              aria-hidden="true"
              className={cn(
                "h-2.5 w-2.5 shrink-0 rounded-full",
                toneDotMap[toast.tone]
              )}
            />
            <span className="truncate">{toast.message}</span>
          </motion.button>
        ))}
      </AnimatePresence>
    </div>
  );
}
