"use client";

import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/ui-events";

const line = "h-px w-full bg-[linear-gradient(90deg,transparent,var(--primary)_25%,var(--accent)_75%,transparent)]";

/** Thin Teal → Amber hairline that draws itself left to right on scroll. Decorative. */
export function GradientDivider({ className }: { className?: string }) {
  const reduce = useReducedMotion();
  return (
    <div aria-hidden className={cn("container-page", className)}>
      {reduce ? (
        <div className={line} />
      ) : (
        <motion.div
          className={cn(line, "origin-left")}
          initial={{ scaleX: 0, opacity: 0 }}
          whileInView={{ scaleX: 1, opacity: 1 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 1.1, ease: [0.65, 0, 0.35, 1] }}
        />
      )}
    </div>
  );
}
