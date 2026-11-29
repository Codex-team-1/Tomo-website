import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  [
    "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-pill font-sans text-button",
    "transition-[background-color,color,border-color,transform,box-shadow] duration-fast ease-tomo",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg",
    "active:scale-[0.97] disabled:pointer-events-none disabled:bg-disabled disabled:text-primary/80 disabled:border-transparent",
    "select-none",
  ].join(" "),
  {
    variants: {
      variant: {
        primary:
          "bg-primary text-primary-foreground shadow-cocoa-sm hover:bg-espresso-950 dark:hover:bg-cream-100",
        secondary:
          "bg-accent text-accent-foreground shadow-cocoa-sm hover:bg-caramel-hover dark:hover:bg-caramel-dark/90",
        ghost:
          "border border-border bg-bg text-primary hover:bg-surface",
        soft:
          "bg-surface text-primary hover:bg-border",
        link:
          "h-auto min-h-[44px] rounded-input px-2 text-accent underline-offset-4 hover:underline active:scale-100",
      },
      size: {
        default: "min-h-[44px] px-6 py-2.5",
        lg: "min-h-[52px] px-7 py-3.5",
        sm: "min-h-[44px] px-4 py-2 text-body-s",
        icon: "h-11 w-11 min-h-[44px] min-w-[44px] p-0 shrink-0",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  loading?: boolean;
  loadingText?: string;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant,
      size,
      asChild = false,
      loading = false,
      loadingText,
      disabled,
      children,
      type = "button",
      ...props
    },
    ref
  ) => {
    if (asChild) {
      return (
        <Slot
          ref={ref}
          className={cn(buttonVariants({ variant, size, className }))}
          {...props}
        >
          {children}
        </Slot>
      );
    }

    return (
      <button
        ref={ref}
        type={type}
        disabled={disabled || loading}
        aria-busy={loading || undefined}
        className={cn(buttonVariants({ variant, size, className }))}
        {...props}
      >
        {loading ? (
          <>
            <Loader2
              className="h-4 w-4 animate-spin motion-reduce:animate-none"
              strokeWidth={1.75}
              aria-hidden="true"
            />
            {loadingText ? <span>{loadingText}</span> : children}
          </>
        ) : (
          children
        )}
      </button>
    );
  }
);

Button.displayName = "Button";

export { buttonVariants };
