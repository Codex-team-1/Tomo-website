import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const alertVariants = cva(
  "flex items-start gap-3 rounded-card px-4 py-3 text-body-m text-primary",
  {
    variants: {
      variant: {
        success: "bg-success-tint",
        warning: "bg-warning-tint",
        error: "bg-error-tint",
        info: "bg-info-tint",
      },
    },
    defaultVariants: {
      variant: "info",
    },
  }
);

const dotColorMap: Record<NonNullable<InlineAlertProps["variant"]>, string> = {
  success: "bg-success",
  warning: "bg-warning",
  error: "bg-error",
  info: "bg-info",
};

export interface InlineAlertProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof alertVariants> {
  lead?: string;
}

/**
 * Tomo inline alert: soft tint, coloured dot, bold lead-in then concise text.
 * Text remains high-contrast Espresso (or Cream in dark mode).
 */
export function InlineAlert({
  className,
  variant = "info",
  lead,
  children,
  ...props
}: InlineAlertProps) {
  const safeVariant = variant ?? "info";

  return (
    <div
      role={safeVariant === "error" ? "alert" : "status"}
      className={cn(alertVariants({ variant: safeVariant }), className)}
      {...props}
    >
      <span
        aria-hidden="true"
        className={cn(
          "mt-1.5 h-3 w-3 shrink-0 rounded-full",
          dotColorMap[safeVariant]
        )}
      />
      <p className="leading-relaxed">
        {lead ? <strong className="font-semibold">{lead} </strong> : null}
        {children}
      </p>
    </div>
  );
}
