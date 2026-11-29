import type { ReactNode } from "react";
import { IconScoutIcon } from "@/components/brand/TomoIllustrations";
import { cn } from "@/lib/utils";

export interface EmptyStateProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string;
  description: string;
  action?: ReactNode;
}

/**
 * Tomo empty state card featuring the organic pebble shape and IconScout pastry icon.
 */
export function EmptyState({
  title,
  description,
  action,
  className,
  ...props
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center gap-4 rounded-sheet border border-border bg-surface p-6 text-center sm:flex-row sm:items-center sm:text-start",
        className
      )}
      {...props}
    >
      <div
        aria-hidden="true"
        className="flex h-16 w-16 shrink-0 items-center justify-center rounded-blob-card bg-bg shadow-cocoa-sm"
      >
        <IconScoutIcon name="cake-slice" size={32} />
      </div>
      <div className="flex-1 space-y-1">
        <p className="font-display text-h4-mobile font-semibold text-primary">
          {title}
        </p>
        <p className="text-body-m text-secondary">{description}</p>
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
