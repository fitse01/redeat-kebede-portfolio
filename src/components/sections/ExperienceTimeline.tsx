"use client";

import { Briefcase, GraduationCap, HeartHandshake, type LucideIcon } from "lucide-react";
import { useMemo, useState } from "react";
import { portfolio } from "@/content/portfolio";
import type { ExperienceType } from "@/content/types";
import { ui } from "@/content/ui";
import { RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/ui-events";

type ExperienceFilter = "all" | ExperienceType;

const filterLabels: Record<ExperienceFilter, string> = {
  all: ui.all,
  work: "Work",
  education: "Education",
  volunteer: "Volunteer",
};

const copy = {
  filterLabel: "Experience filters",
};

const filterIcons: Partial<Record<ExperienceFilter, LucideIcon>> = {
  work: Briefcase,
  education: GraduationCap,
  volunteer: HeartHandshake,
};

const typeClasses: Record<ExperienceType, { border: string; dot: string; icon: string }> = {
  work: { border: "border-primary", dot: "bg-primary", icon: "text-primary" },
  education: { border: "border-accent", dot: "bg-accent", icon: "text-accent" },
  volunteer: { border: "border-coral", dot: "bg-coral", icon: "text-coral" },
};

function formatMonth(value: string) {
  const date = new Date(`${value}-01T00:00:00Z`);
  try {
    return new Intl.DateTimeFormat("en-US", { month: "short", year: "numeric" }).format(date);
  } catch {
    return new Intl.DateTimeFormat("en-US", { month: "short", year: "numeric" }).format(date);
  }
}

export function ExperienceTimeline() {
  const [active, setActive] = useState<ExperienceFilter>("all");
  const experiences = useMemo(
    () => portfolio.experience
      .filter((item) => active === "all" || item.type === active)
      .sort((a, b) => b.start.localeCompare(a.start)),
    [active],
  );

  return (
    <section id="experience" aria-labelledby="experience-title" className="section">
      <div className="container-page">
        <SectionHeading
          id="experience-title"
          index="05"
          kicker={ui.experience}
          title="Where I’ve been"
        />

        <div className="mb-12 flex flex-wrap gap-2" role="group" aria-label={copy.filterLabel}>
          {(["all", "work", "education", "volunteer"] as ExperienceFilter[]).map((filter) => {
            const Icon = filterIcons[filter];
            const selected = active === filter;
            return (
              <button
                key={filter}
                type="button"
                aria-pressed={selected}
                onClick={() => setActive(filter)}
                className={cn(
                  "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm transition-colors",
                  selected
                    ? "border-primary bg-primary text-ink"
                    : "border-line-strong text-muted hover:border-primary hover:text-link",
                )}
              >
                {Icon && <Icon className="h-4 w-4" aria-hidden />}
                {filterLabels[filter]}
              </button>
            );
          })}
        </div>

        <RevealGroup as="ol" className="relative ml-2 border-l border-line pl-8 sm:ml-4 sm:pl-10">
          {experiences.map((item) => {
            const colors = typeClasses[item.type];
            return (
              <RevealItem as="li" key={`${item.org}-${item.start}`} className="relative pb-10 last:pb-0">
                <span className={cn("absolute -left-[2.15rem] top-1.5 h-3 w-3 rounded-full ring-4 ring-bg sm:-left-[2.65rem]", colors.dot)} aria-hidden />
                <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
                  <p className={cn("text-sm font-medium", colors.icon)}>
                    {formatMonth(item.start)} <span className="text-muted">to</span> {item.end ? formatMonth(item.end) : ui.present}
                  </p>
                  <p className="text-sm text-muted">{item.location ?? null}</p>
                </div>
                <h3 className="mt-2 text-xl font-semibold tracking-tight">{item.role}</h3>
                <p className="mt-1 text-muted">{item.org}</p>
                <p className="mt-3 max-w-2xl leading-7 text-muted">{item.description}</p>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </div>
    </section>
  );
}
