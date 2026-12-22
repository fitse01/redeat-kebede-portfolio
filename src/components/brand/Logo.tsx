"use client";

import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/ui-events";

/**
 * ‹R/› — Redeat's initial inside code angle brackets.
 * Brackets draw themselves on load, then the letter fades up.
 */
export function LogoMark({
  className,
  animate = true,
  title = "Redeat Kebede",
}: {
  className?: string;
  animate?: boolean;
  title?: string;
}) {
  const reduce = useReducedMotion();
  const play = animate && !reduce;

  return (
    <svg viewBox="0 0 64 40" className={cn("h-8 w-auto", className)} role="img" aria-label={title} fill="none">
      <title>{title}</title>
      {/* left bracket ‹ */}
      <motion.path
        d="M14 8 L4 20 L14 32"
        stroke="var(--primary)"
        strokeWidth={3.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={play ? { pathLength: 0, opacity: 0 } : false}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      />
      {/* R */}
      <motion.text
        x="28"
        y="30"
        textAnchor="middle"
        fontSize="28"
        fontStyle="italic"
        fill="var(--highlight)"
        style={{ fontFamily: "var(--font-instrument-serif), Georgia, serif" }}
        initial={play ? { opacity: 0, y: 6 } : false}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.45, ease: "easeOut" }}
      >
        R
      </motion.text>
      {/* slash / */}
      <motion.path
        d="M47 9 L41 31"
        stroke="var(--primary)"
        strokeWidth={3.5}
        strokeLinecap="round"
        initial={play ? { pathLength: 0, opacity: 0 } : false}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 0.35, delay: 0.55, ease: "easeOut" }}
      />
      {/* right bracket › */}
      <motion.path
        d="M50 8 L60 20 L50 32"
        stroke="var(--primary)"
        strokeWidth={3.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={play ? { pathLength: 0, opacity: 0 } : false}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
      />
    </svg>
  );
}

/** "redeat kebede" — serif italic first name, sans surname, lowercase. */
export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cn("text-lg leading-none tracking-tight lowercase", className)}>
      <span className="font-display italic">redeat</span> <span className="font-sans font-medium">kebede</span>
    </span>
  );
}
