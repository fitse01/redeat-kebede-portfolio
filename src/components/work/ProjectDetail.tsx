"use client";

import Image from "next/image";
import { coverImageProps } from "@/lib/image-loaders";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Check, ExternalLink, Sparkles } from "lucide-react";
import { publishedProjects } from "@/content/portfolio";
import type { Project, ProjectCategory } from "@/content/types";
import { ui } from "@/content/ui";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ChatDock } from "@/components/chat/ChatDock";
import { CommandPalette } from "@/components/chat/CommandPalette";
import { SkipLink } from "@/components/layout/SkipLink";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { GradientDivider } from "@/components/ui/GradientDivider";

const categoryLabels: Record<ProjectCategory, string> = {
  AI: "AI",
  "Full-stack": "Full-stack",
  Frontend: "Frontend",
  "E-commerce": "E-commerce",
};

const copy = {
  allWork: "All work",
  nextProject: "Next project",
  stack: "Built with",
  highlights: "Highlights",
};

export function ProjectDetail({ project }: { project: Project }) {
  const projectIndex = publishedProjects.findIndex((item) => item.slug === project.slug);
  const nextProject = publishedProjects[(projectIndex + 1) % publishedProjects.length] ?? project;

  return (
    <>
      <SkipLink />
      <Navbar />
      <main id="main">
        <article className="section">
          <div className="container-page">
            <Link href="/#work" className="link-underline inline-flex items-center gap-2 text-sm text-muted">
              <ArrowLeft className="h-4 w-4" aria-hidden />
              {copy.allWork}
            </Link>

            <header className="mt-12 max-w-4xl">
              <p className="kicker">
                {categoryLabels[project.category]} <span className="mx-1 font-sans not-italic text-muted" aria-hidden>·</span> {project.year}
              </p>
              <h1 className="mt-4 font-display text-5xl italic tracking-tight sm:text-7xl">{project.title}</h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-muted">{project.summary}</p>
            </header>

            <div className="relative mt-12 aspect-[16/9] overflow-hidden rounded-3xl border border-line bg-elevated">
              <Image
                src={project.coverUrl}
                alt={project.coverAlt}
                fill
                priority
                sizes="(min-width: 1024px) 1152px, 100vw"
                {...coverImageProps(project.coverUrl)}
                className="object-cover"
              />
            </div>

            <dl className="mt-8 grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-3">
              <div className="bg-elevated p-6 sm:p-7">
                <dt className="font-mono text-xs uppercase tracking-[0.16em] text-muted">{ui.problem}</dt>
                <dd className="mt-3 leading-7">{project.problem}</dd>
              </div>
              <div className="bg-elevated p-6 sm:p-7">
                <dt className="font-mono text-xs uppercase tracking-[0.16em] text-muted">{ui.role}</dt>
                <dd className="mt-3 leading-7">{project.role}</dd>
              </div>
              <div className="bg-elevated p-6 sm:p-7">
                <dt className="flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.16em] text-highlight">
                  <Sparkles className="h-4 w-4" aria-hidden />
                  {ui.outcome}
                </dt>
                <dd className="mt-3 leading-7 text-highlight">{project.outcome}</dd>
              </div>
            </dl>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <p className="mr-2 font-mono text-xs uppercase tracking-[0.16em] text-muted">{copy.stack}</p>
              {project.stack.map((technology) => (
                <span key={technology} className="chip">{technology}</span>
              ))}
            </div>

            {(project.liveUrl || project.repoUrl) && (
              <div className="mt-7 flex flex-wrap gap-3">
                {project.liveUrl && (
                  <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn-primary" aria-label={`${ui.liveDemo} of ${project.title}`}>
                    {ui.liveDemo}
                    <ExternalLink className="h-4 w-4" aria-hidden />
                  </a>
                )}
                {project.repoUrl && (
                  <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost" aria-label={`${ui.sourceCode} of ${project.title}`}>
                    <BrandIcon platform="github" className="h-4 w-4" />
                    {ui.sourceCode}
                    <ArrowUpRight className="h-4 w-4" aria-hidden />
                  </a>
                )}
              </div>
            )}

            <div className="mt-16 grid gap-12 lg:grid-cols-[minmax(0,1fr)_18rem] lg:gap-20">
              <div className="max-w-2xl space-y-6 text-lg leading-8 text-muted">
                {project.body.map((paragraph, index) => <p key={`${project.slug}-body-${index}`}>{paragraph}</p>)}
              </div>
              <aside>
                <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-muted">{copy.highlights}</h2>
                <ul className="mt-5 space-y-4">
                  {project.highlights.map((highlight) => (
                    <li key={highlight} className="flex gap-3 leading-6">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-highlight" aria-hidden />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </aside>
            </div>
          </div>
        </article>

        <GradientDivider />

        <section className="section pt-16" aria-labelledby="next-project-title">
          <div className="container-page">
            <p className="kicker">{copy.nextProject}</p>
            <Link
              href={`/work/${nextProject.slug}`}
              className="card group mt-5 flex flex-col justify-between gap-6 p-7 transition-[border-color,transform] duration-300 hover:-translate-y-1 hover:border-primary/40 focus-visible:ring-2 focus-visible:ring-primary/40 sm:flex-row sm:items-end sm:p-9"
            >
              <div>
                <h2 id="next-project-title" className="font-display text-4xl italic tracking-tight sm:text-5xl">{nextProject.title}</h2>
                <p className="mt-3 max-w-xl text-muted">{nextProject.summary}</p>
              </div>
              <span className="inline-flex shrink-0 items-center gap-2 text-link">
                {ui.caseStudy}
                <ArrowUpRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
              </span>
            </Link>
          </div>
        </section>
      </main>
      <Footer />
      <ChatDock />
      <CommandPalette />
    </>
  );
}
