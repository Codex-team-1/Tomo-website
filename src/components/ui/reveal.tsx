import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { TOMO_DURATION, TOMO_EASE } from "@/lib/motion";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

/**
 * Scroll-triggered fade-up reveal animating only opacity and transform.
 * Disabled automatically when prefers-reduced-motion is enabled.
 */
export function Reveal({ children, className, delay = 0 }: RevealProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: TOMO_DURATION.slow,
        delay,
        ease: TOMO_EASE,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
