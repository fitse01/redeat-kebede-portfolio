"use client";

import Image from "next/image";
import { coverImageProps } from "@/lib/image-loaders";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ExternalLink, Sparkles } from "lucide-react";
import { useMemo, useRef, useState, type KeyboardEvent } from "react";
import { publishedProjects } from "@/content/portfolio";
import type { ProjectCategory } from "@/content/types";
import { ui } from "@/content/ui";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/ui-events";

const categoryLabels: Record<ProjectCategory, string> = {
  AI: "AI",
  "Full-stack": "Full-stack",
  Frontend: "Frontend",
  "E-commerce": "E-commerce",
};

const copy = {
  description: "Four web apps I designed and built myself, from the database to the last button.",
  filterLabel: "Filter case studies by category",
  stack: "stack",
};

type Filter = "All" | ProjectCategory;

export function FeaturedWork() {
  const reduce = useReducedMotion();
  const tabsRef = useRef<Array<HTMLButtonElement | null>>([]);
  const [active, setActive] = useState<Filter>("All");

  const projects = useMemo(() => publishedProjects.filter((project) => project.featured).slice(0, 6), []);
  const categories = useMemo(
    () => Array.from(new Set(publishedProjects.map((project) => project.category))),
    [],
  );
  const filters: Filter[] = ["All", ...categories];
  const visibleProjects = active === "All" ? projects : projects.filter((project) => project.category === active);

  function handleTabKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const lastIndex = filters.length - 1;
    let nextIndex = index;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") nextIndex = index === lastIndex ? 0 : index + 1;
    if (event.key === "ArrowLeft" || event.key === "ArrowUp") nextIndex = index === 0 ? lastIndex : index - 1;
    if (event.key === "Home") nextIndex = 0;
    if (event.key === "End") nextIndex = lastIndex;
    if (nextIndex === index) return;
    event.preventDefault();
    setActive(filters[nextIndex]);
    tabsRef.current[nextIndex]?.focus();
  }

  return (
    <section id="work" aria-labelledby="work-title" className="section">
      <div className="container-page">
        <SectionHeading
          id="work-title"
          index="04"
          kicker={ui.work}
          title="Case studies, not screenshots"
          description={copy.description}
        />

        <div
          className="mb-8 flex flex-wrap gap-2"
          role="tablist"
          aria-label={copy.filterLabel}
          aria-orientation="horizontal"
        >
          {filters.map((filter, index) => {
            const selected = active === filter;
            return (
              // Keep the pressed state as well as tab semantics for assistive technology.
              <button
                key={filter}
                ref={(element) => {
                  tabsRef.current[index] = element;
                }}
                type="button"
                role="tab"
                aria-selected={selected}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(filter)}
                onKeyDown={(event) => handleTabKeyDown(event, index)}
                className={cn(
                  "rounded-full border px-4 py-2 text-sm transition-colors",
                  selected
                    ? "border-primary bg-primary text-ink"
                    : "border-line-strong text-muted hover:border-primary hover:text-link",
                )}
              >
                {filter === "All" ? ui.all : categoryLabels[filter]}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <AnimatePresence initial={false} mode="popLayout">
            {visibleProjects.map((project) => (
              <motion.article
                key={project.slug}
                layout={!reduce}
                initial={reduce ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: 8 }}
                transition={{ duration: reduce ? 0 : 0.32, ease: [0.22, 1, 0.36, 1] }}
                className="card group overflow-hidden transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl focus-within:ring-2 focus-within:ring-primary/40"
              >
                <div className="relative aspect-[16/10] overflow-hidden border-b border-line">
                  <Image
                    src={project.coverUrl}
                    alt={project.coverAlt}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    {...coverImageProps(project.coverUrl)}
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex h-full flex-col p-6 sm:p-7">
                  <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted">
                    {categoryLabels[project.category]} <span aria-hidden>·</span> {project.year}
                  </p>
                  <h3 className="mt-3 text-2xl font-semibold tracking-tight">{project.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-muted">{project.summary}</p>

                  <dl className="mt-6 space-y-4 border-t border-line pt-5 text-sm">
                    <div>
                      <dt className="font-medium text-fg">{ui.problem}</dt>
                      <dd className="mt-1 leading-6 text-muted">{project.problem}</dd>
                    </div>
                    <div>
                      <dt className="font-medium text-fg">{ui.role}</dt>
                      <dd className="mt-1 leading-6 text-muted">{project.role}</dd>
                    </div>
                    <div>
                      <dt className="flex items-center gap-1.5 font-medium text-fg">
                        <Sparkles className="h-4 w-4 text-highlight" aria-hidden />
                        {ui.outcome}
                      </dt>
                      <dd className="mt-1 leading-6 text-highlight">{project.outcome}</dd>
                    </div>
                  </dl>

                  <ul className="mt-6 flex flex-wrap gap-2" aria-label={`${project.title} ${copy.stack}`}>
                    {project.stack.map((technology) => (
                      <li key={technology} className="chip">
                        {technology}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-line pt-5 text-sm">
                    {/* TODO(FR-26): track project_view when a case study link is activated. */}
                    <Link href={`/work/${project.slug}`} className="link-underline font-medium text-link" aria-label={`${ui.caseStudy}: ${project.title}`}>
                      {ui.caseStudy} <span aria-hidden>↗</span>
                    </Link>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-muted transition-colors hover:text-link"
                        aria-label={`${ui.liveDemo} of ${project.title}`}
                      >
                        {ui.liveDemo}
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden />
                      </a>
                    )}
                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-muted transition-colors hover:text-link"
                        aria-label={`${ui.sourceCode} of ${project.title}`}
                      >
                        <BrandIcon platform="github" className="h-4 w-4" />
                        {ui.sourceCode}
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
