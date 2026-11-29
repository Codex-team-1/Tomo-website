import * as React from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { motion, useReducedMotion } from "motion/react";
import { X } from "lucide-react";
import { TOMO_DURATION, TOMO_EASE } from "@/lib/motion";
import { cn } from "@/lib/utils";

export const Sheet = DialogPrimitive.Root;
export const SheetTrigger = DialogPrimitive.Trigger;
export const SheetClose = DialogPrimitive.Close;
export const SheetPortal = DialogPrimitive.Portal;

export const SheetOverlay = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Overlay>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Overlay>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Overlay
    ref={ref}
    className={cn(
      "fixed inset-0 z-50 bg-espresso-950/55 backdrop-blur-sm",
      className
    )}
    {...props}
  />
));
SheetOverlay.displayName = DialogPrimitive.Overlay.displayName;

export type SheetSide = "bottom" | "end" | "start";

export interface SheetContentProps
  extends React.ComponentPropsWithoutRef<typeof DialogPrimitive.Content> {
  side?: SheetSide;
  closeLabel?: string;
}

export const SheetContent = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Content>,
  SheetContentProps
>(({ side = "bottom", className, children, closeLabel = "Close", ...props }, ref) => {
  const prefersReducedMotion = useReducedMotion();

  const isRtl =
    typeof document !== "undefined" && document.documentElement.dir === "rtl";

  const getMotionProps = () => {
    if (prefersReducedMotion) {
      return {
        initial: { opacity: 1 },
        animate: { opacity: 1 },
      };
    }

    if (side === "bottom") {
      return {
        initial: { opacity: 0, y: 36 },
        animate: { opacity: 1, y: 0 },
        transition: {
          type: "spring" as const,
          stiffness: 340,
          damping: 32,
          mass: 0.85,
        },
      };
    }

    const enterFromRight =
      (side === "end" && !isRtl) || (side === "start" && isRtl);
    return {
      initial: { opacity: 0, x: enterFromRight ? 36 : -36 },
      animate: { opacity: 1, x: 0 },
      transition: {
        duration: TOMO_DURATION.base,
        ease: TOMO_EASE,
      },
    };
  };

  const positionClasses: Record<SheetSide, string> = {
    bottom:
      "inset-x-0 bottom-0 max-h-[90vh] w-full max-w-full overflow-x-hidden rounded-t-sheet border-t border-border",
    end: "inset-y-0 end-0 h-full w-full max-w-md border-s border-border rounded-s-sheet",
    start:
      "inset-y-0 start-0 h-full w-full max-w-md border-e border-border rounded-e-sheet",
  };

  return (
    <SheetPortal>
      <SheetOverlay />
      <DialogPrimitive.Content
        ref={ref}
        asChild
        {...props}
      >
        <motion.div
          {...getMotionProps()}
          className={cn(
            "fixed z-50 flex flex-col overflow-x-hidden bg-bg p-6 text-primary shadow-cocoa-lg focus-visible:outline-none",
            positionClasses[side],
            className
          )}
        >
          {side === "bottom" && (
            <div
              aria-hidden="true"
              className="mx-auto mb-4 h-1.5 w-12 shrink-0 rounded-pill bg-border"
            />
          )}

          <DialogPrimitive.Close
            aria-label={closeLabel}
            className={cn(
              "absolute end-4 top-4 inline-flex h-11 w-11 items-center justify-center rounded-pill border border-border bg-surface text-primary",
              "transition-[background-color,transform] duration-fast ease-tomo hover:bg-border active:scale-[0.97]",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
            )}
          >
            <X className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
          </DialogPrimitive.Close>

          <div className="no-scrollbar min-h-0 flex-1 overflow-y-auto overflow-x-hidden">{children}</div>
        </motion.div>
      </DialogPrimitive.Content>
    </SheetPortal>
  );
});
SheetContent.displayName = DialogPrimitive.Content.displayName;

export function SheetHeader({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("flex flex-col space-y-1.5 pe-12 text-start", className)}
      {...props}
    />
  );
}

export function SheetFooter({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end",
        className
      )}
      {...props}
    />
  );
}

export const SheetTitle = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Title>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Title>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Title
    ref={ref}
    className={cn(
      "font-display text-h2-mobile font-semibold text-primary",
      className
    )}
    {...props}
  />
));
SheetTitle.displayName = DialogPrimitive.Title.displayName;

export const SheetDescription = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Description>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Description>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Description
    ref={ref}
    className={cn("text-body-m text-secondary", className)}
    {...props}
  />
));
SheetDescription.displayName = DialogPrimitive.Description.displayName;
