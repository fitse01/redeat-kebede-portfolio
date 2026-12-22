"use client";

import { useEffect, useState } from "react";
import { Accessibility, ArrowRight, MapPin, MonitorSmartphone, Server, Smartphone, Sparkles, Star, type LucideIcon } from "lucide-react";
import { useReducedMotion } from "motion/react";
import type { ServiceIcon } from "@/content/types";
import { openChat } from "@/lib/ui-events";
import { ToolIcon } from "@/components/ui/ToolIcon";
import { portfolio } from "@/content/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { ui } from "@/content/ui";

const glanceCopy = {
  shortVersion: "The short version",
  yearsExperience: "years of experience",
  projectsShipped: "projects shipped",
  location: "Based in",
  localTime: "Local time (ET)",
  currentFocus: "Current focus",
  techStack: "Tech stack",
  githubActivity: "GitHub activity",
  contributions: "contributions in the last year",
  latestRepos: "Latest repositories",
  stars: "stars",
  howICanHelp: "How I can help",
  startProject: "Start a project",
  askAi: "Ask my AI",
};

function formatLocalTime(timeZone: string) {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone,
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(new Date());
}

function VirginiaMap() {
  return (
    <svg viewBox="0 0 240 150" className="h-32 w-full max-w-[15rem] text-line-strong" role="img" aria-label="Abstract map of Virginia">
      <path
        d="M17 95 L31 79 L47 67 L61 51 L83 39 L107 34 L130 38 L151 29 L171 36 L190 30 L205 40 L198 51 L218 60 L202 70 L214 80 L198 87 L211 99 L198 108 L177 102 L158 113 L135 107 L112 117 L90 110 L69 119 L48 108 L27 112 Z"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2.5"
      />
      <circle cx="133" cy="59" r="9" fill="var(--accent)" opacity="0.2" className="animate-ping motion-reduce:hidden" />
      <circle cx="133" cy="59" r="4" fill="var(--accent)" />
    </svg>
  );
}

function SkillMarquee() {
  const reduceMotion = useReducedMotion() ?? false;
  const skills = portfolio.skills;

  return (
    <div className="group mt-5 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]" aria-label={glanceCopy.techStack}>
      {reduceMotion ? (
        <div className="flex flex-wrap gap-2">
          {skills.map((skill) => <span key={skill.name} className="chip gap-2"><ToolIcon name={skill.icon} />{skill.name}</span>)}
        </div>
      ) : (
        <div className="flex w-max animate-marquee gap-2 pr-2 group-hover:[animation-play-state:paused]">
          {skills.map((skill) => <span key={`first-${skill.name}`} className="chip gap-2"><ToolIcon name={skill.icon} />{skill.name}</span>)}
          <div className="flex gap-2" aria-hidden="true">
            {skills.map((skill) => <span key={`second-${skill.name}`} className="chip gap-2"><ToolIcon name={skill.icon} />{skill.name}</span>)}
          </div>
        </div>
      )}
    </div>
  );
}

function GithubHeatmap() {
  const { github } = portfolio;
  const weeks = github.contributions[0]?.length ?? 0;

  const levelClass = (value: number) => {
    if (value >= 10) return "bg-primary/95";
    if (value >= 6) return "bg-primary/70";
    if (value >= 3) return "bg-primary/45";
    if (value >= 1) return "bg-primary/25";
    return "bg-primary/10";
  };

  return (
    <div className="mt-5">
      <div
        className="overflow-x-auto"
        role="img"
        aria-label={`${glanceCopy.githubActivity}: ${github.totalLastYear} ${glanceCopy.contributions}`}
      >
        <div className="flex min-w-max gap-1" aria-hidden="true">
          {Array.from({ length: weeks }, (_, week) => (
            <div key={week} className="grid grid-rows-7 gap-1">
              {Array.from({ length: 7 }, (_, day) => (
                <span key={`${week}-${day}`} className={`h-2.5 w-2.5 rounded-[3px] ${levelClass(github.contributions[day]?.[week] ?? 0)}`} />
              ))}
            </div>
          ))}
        </div>
      </div>
      <p className="mt-3 font-mono text-xs text-muted">
        <span className="text-fg">{github.totalLastYear}</span> {glanceCopy.contributions}
      </p>
      <div className="mt-5">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">{glanceCopy.latestRepos}</p>
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          {github.latestRepos.slice(0, 2).map((repo) => (
            <a key={repo.name} href={repo.url} target="_blank" rel="noopener noreferrer" className="rounded-xl border border-line px-3 py-2 transition-colors hover:border-primary">
              <span className="block truncate text-sm text-fg">{repo.name}</span>
              <span className="mt-1 flex items-center gap-2 text-xs text-muted">
                <span>{repo.language}</span>
                <span className="inline-flex items-center gap-1"><Star className="h-3 w-3 text-accent" aria-hidden />{repo.stars} {glanceCopy.stars}</span>
              </span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

const serviceIcons: Record<ServiceIcon, LucideIcon> = {
  web: MonitorSmartphone,
  api: Server,
  mobile: Smartphone,
  accessibility: Accessibility,
};

function Services() {
  return (
    <div className="flex h-full flex-col">
      <p className="text-sm text-muted">{glanceCopy.howICanHelp}</p>
      <ul className="mt-5 grid flex-1 gap-3 sm:grid-cols-2">
        {portfolio.services.map((service) => {
          const Icon = serviceIcons[service.icon];
          return (
            <li key={service.title} className="flex gap-3 rounded-xl border border-line p-3 transition-colors hover:border-primary/40">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-primary/10 text-link" aria-hidden>
                <Icon className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-fg">{service.title}</p>
                <p className="mt-0.5 text-xs leading-5 text-muted">{service.description}</p>
              </div>
            </li>
          );
        })}
      </ul>
      <div className="mt-5 flex flex-wrap gap-2">
        <a href="#contact" className="btn-primary py-2">
          {glanceCopy.startProject}
          <ArrowRight className="h-4 w-4" aria-hidden />
        </a>
        <button type="button" className="btn-ghost py-2" onClick={() => openChat({ query: "Is she available?" })}>
          <Sparkles className="h-4 w-4 text-highlight" aria-hidden />
          {glanceCopy.askAi}
        </button>
      </div>
    </div>
  );
}

export function AtAGlance() {
  const [localTime, setLocalTime] = useState("--:--");
  const { profile } = portfolio;

  useEffect(() => {
    const updateTime = () => setLocalTime(formatLocalTime(profile.timezone));

    updateTime();
    const interval = window.setInterval(updateTime, 30_000);
    return () => window.clearInterval(interval);
  }, [profile.timezone]);

  return (
    <section id="glance" aria-labelledby="glance-title" className="section">
      <div className="container-page">
        <SectionHeading id="glance-title" index="01" kicker={ui.atAGlance} title={glanceCopy.shortVersion} />
        <RevealGroup className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <RevealItem className="card p-6 transition-colors hover:border-primary/40">
            <p className="text-sm text-muted">{glanceCopy.yearsExperience}</p>
            <p className="mt-5 font-display text-6xl leading-none text-highlight">{profile.yearsExperience}<span className="text-3xl">+</span></p>
          </RevealItem>

          <RevealItem className="card p-6 transition-colors hover:border-primary/40">
            <p className="text-sm text-muted">{glanceCopy.projectsShipped}</p>
            <p className="mt-5 font-display text-6xl leading-none text-highlight">{profile.projectsShipped}<span className="text-3xl">+</span></p>
          </RevealItem>

          <RevealItem className="card relative overflow-hidden p-6 transition-colors hover:border-primary/40 lg:col-span-2">
            <div className="relative z-10">
              <div className="flex items-center gap-2 text-sm text-muted"><MapPin className="h-4 w-4 text-accent" aria-hidden />{glanceCopy.location}</div>
              <p className="mt-3 font-display text-4xl text-fg">Virginia</p>
              <p className="mt-1 text-sm text-muted">USA · Eastern Time</p>
              <p className="mt-5 font-mono text-xs text-muted">{glanceCopy.localTime} <span className="ml-2 text-fg">{localTime}</span></p>
            </div>
            <div className="absolute bottom-0 right-0 opacity-70"><VirginiaMap /></div>
          </RevealItem>

          <RevealItem className="card p-6 transition-colors hover:border-primary/40 lg:col-span-2">
            <p className="text-sm text-muted">{glanceCopy.currentFocus}</p>
            <p className="mt-5 max-w-lg font-display text-2xl leading-tight text-fg sm:text-3xl">{profile.currentFocus}</p>
          </RevealItem>

          <RevealItem className="card overflow-hidden p-6 transition-colors hover:border-primary/40 lg:col-span-2">
            <p className="text-sm text-muted">{glanceCopy.techStack}</p>
            <SkillMarquee />
          </RevealItem>

          <RevealItem className="card p-6 transition-colors hover:border-primary/40 lg:col-span-2">
            <div className="flex items-center justify-between gap-3">
              <p className="text-sm text-muted">{glanceCopy.githubActivity}</p>
              <span className="font-mono text-xs text-muted">@{profile.githubUsername}</span>
            </div>
            <GithubHeatmap />
          </RevealItem>

          <RevealItem className="card p-6 transition-colors hover:border-primary/40 lg:col-span-2">
            <Services />
          </RevealItem>
        </RevealGroup>
      </div>
    </section>
  );
}
