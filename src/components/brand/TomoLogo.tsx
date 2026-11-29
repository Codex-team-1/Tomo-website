import { cn } from "@/lib/utils";

interface TomoLogoProps {
  variant?: "mark" | "lockup" | "full";
  className?: string;
}

/**
 * Original Tomo brand logo (`logo-original.jpg`) framed in warm Espresso squircles.
 * Never flipped in RTL.
 */
export function TomoLogo({ variant = "lockup", className }: TomoLogoProps) {
  if (variant === "full") {
    return (
      <span
        dir="ltr"
        className={cn(
          "inline-flex items-center gap-3.5 select-none",
          className
        )}
      >
        <span className="inline-flex h-16 w-16 shrink-0 overflow-hidden rounded-2xl border border-border/40 bg-espresso-900 shadow-cocoa-md">
          <img
            src="/images/tomo/logo-original.jpg"
            alt="Tomo Coffee Brunch Bakery"
            width={432}
            height={432}
            className="h-full w-full object-cover"
          />
        </span>
        <span className="flex flex-col leading-tight">
          <span className="font-display text-2xl font-semibold tracking-tight text-primary">
            Tomo
          </span>
          <span className="font-display text-xs text-secondary">
            Coffee · Brunch · Bakery
          </span>
        </span>
      </span>
    );
  }

  return (
    <span
      dir="ltr"
      className={cn("inline-flex items-center gap-2.5 select-none", className)}
    >
      <span className="inline-flex h-10 w-10 shrink-0 overflow-hidden rounded-2xl border border-border/40 bg-espresso-900 shadow-cocoa-sm transition-transform duration-fast ease-tomo group-hover:scale-105">
        <img
          src="/images/tomo/logo-original.jpg"
          alt={variant === "mark" ? "Tomo" : ""}
          width={432}
          height={432}
          className="h-full w-full scale-[1.28] object-cover object-center"
        />
      </span>
      {variant === "lockup" && (
        <span className="flex flex-col leading-none">
          <span className="font-display text-lg font-semibold tracking-tight text-primary sm:text-xl">
            Tomo
          </span>
          <span className="hidden font-display text-[10px] tracking-wide text-secondary sm:block">
            Coffee Brunch Bakery
          </span>
        </span>
      )}
    </span>
  );
}
