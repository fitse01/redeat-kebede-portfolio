"use client";

import { ui } from "@/content/ui";

export function SkipLink() {
  return (
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-ink"
    >
      {ui.skipToContent}
    </a>
  );
}
