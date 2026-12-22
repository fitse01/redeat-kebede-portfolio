"use client";

import { Reveal } from "./Reveal";
import { cn } from "@/lib/ui-events";

/**
 * Consistent section header: numbered serif-italic kicker in gold + large title.
 * `id` goes on the <h2> so sections can use aria-labelledby.
 */
export function SectionHeading({
  id,
  index,
  kicker,
  title,
  description,
  className,
}: {
  id: string;
  index?: string;
  kicker: string;
  title: string;
  description?: string;
  className?: string;
}) {
  return (
    <Reveal className={cn("mb-12 max-w-2xl", className)}>
      <p className="kicker">
        {index && <span className="mr-2 font-mono text-sm not-italic text-muted">{index}</span>}
        {kicker}
      </p>
      <h2 id={id} className="mt-2 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
        {title}
      </h2>
      {description && <p className="mt-4 text-pretty text-muted">{description}</p>}
    </Reveal>
  );
}
