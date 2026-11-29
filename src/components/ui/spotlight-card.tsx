import * as React from "react";
import { useCallback, useRef } from "react";
import { cn } from "@/lib/utils";

export interface SpotlightCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

/**
 * Interactive card container that tracks pointer coordinates via CSS custom properties
 * to project a soft warm Caramel radial glow without triggering React re-renders.
 */
export function SpotlightCard({
  children,
  className,
  onPointerMove,
  ...props
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handlePointerMove = useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      onPointerMove?.(event);
      if (event.pointerType === "touch") return;
      const el = cardRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      el.style.setProperty("--spot-x", `${event.clientX - rect.left}px`);
      el.style.setProperty("--spot-y", `${event.clientY - rect.top}px`);
    },
    [onPointerMove]
  );

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      className={cn("group/spot relative rounded-sheet", className)}
      {...props}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 rounded-[inherit] opacity-0 transition-opacity duration-base ease-tomo group-hover/spot:opacity-100 motion-reduce:hidden"
        style={{
          background:
            "radial-gradient(240px circle at var(--spot-x, 50%) var(--spot-y, 50%), rgb(var(--color-accent-rgb) / 0.14), transparent 72%)",
        }}
      />
      {children}
    </div>
  );
}
