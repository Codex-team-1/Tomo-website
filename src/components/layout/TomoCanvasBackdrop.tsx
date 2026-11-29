import type { CSSProperties } from "react";

const PATTERN_MASK_STYLE: CSSProperties = {
  WebkitMaskImage: 'url("/images/tomo-pattern.svg")',
  maskImage: 'url("/images/tomo-pattern.svg")',
  WebkitMaskRepeat: "repeat",
  maskRepeat: "repeat",
  WebkitMaskSize: "320px 320px",
  maskSize: "320px 320px",
  WebkitMaskPosition: "top center",
  maskPosition: "top center",
};

const PAPER_GRAIN_DATA_URI =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='220'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.78' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='220' height='220' filter='url(%23n)' opacity='0.55'/%3E%3C/svg%3E";

/**
 * Full-page artisanal coffee-shop canvas background combining soft painterly
 * watercolor washes, subtle cotton-paper grain, and seamless hand-drawn cafe motifs
 * that automatically adapt between Light (cream/sepia) and Dark (espresso/gold) themes.
 */
export function TomoCanvasBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* 1. Soft painterly watercolor washes across the viewport */}
      <div
        className="absolute inset-0 transition-opacity duration-base ease-tomo"
        style={{
          backgroundImage: [
            "radial-gradient(62% 48% at 10% 8%, rgb(var(--color-accent-rgb) / 0.14) 0%, transparent 72%)",
            "radial-gradient(54% 46% at 92% 24%, rgb(var(--color-decor-rgb) / 0.18) 0%, transparent 70%)",
            "radial-gradient(58% 50% at 16% 68%, rgb(var(--color-surface-rgb) / 0.65) 0%, transparent 74%)",
            "radial-gradient(52% 46% at 86% 88%, rgb(var(--color-accent-rgb) / 0.12) 0%, transparent 72%)",
          ].join(", "),
        }}
      />

      {/* 2. Subtle cold-press paper texture */}
      <div
        className="absolute inset-0 opacity-[0.035] mix-blend-multiply dark:opacity-[0.05] dark:mix-blend-soft-light"
        style={{
          backgroundImage: `url("${PAPER_GRAIN_DATA_URI}")`,
          backgroundRepeat: "repeat",
          backgroundSize: "220px 220px",
        }}
      />

      {/* 3. Seamless hand-drawn coffee & bakery illustration tile */}
      <div
        className="absolute inset-0 bg-primary/[0.085] transition-colors duration-base ease-tomo dark:bg-accent/[0.105]"
        style={PATTERN_MASK_STYLE}
      />
    </div>
  );
}
