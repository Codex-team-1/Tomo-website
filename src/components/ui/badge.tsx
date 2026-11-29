import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-pill px-3 py-1 text-caption font-semibold leading-none",
  {
    variants: {
      variant: {
        homemade: "bg-success text-cream-50",
        new: "bg-caramel text-cream-50 dark:bg-caramel-dark dark:text-espresso-950",
        vegetarian: "bg-info text-cream-50",
        warning: "bg-warning text-cream-50",
        neutral: "border border-border bg-surface text-primary",
        espresso: "bg-primary text-primary-foreground",
      },
    },
    defaultVariants: {
      variant: "neutral",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}
