"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { ArrowDown, Sparkles } from "lucide-react";
import { portfolio, visibleSocials } from "@/content/portfolio";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { openChat } from "@/lib/ui-events";
import { ui } from "@/content/ui";

const heroCopy = {
  softwareThatHelps: "‹R/› software that helps",
  scroll: "Scroll to explore",
};

export function Hero() {
  const reduceMotion = useReducedMotion();
  const { profile } = portfolio;

  return (
    <section id="top" aria-labelledby="hero-title" className="relative isolate flex min-h-[92svh] items-center overflow-hidden bg-aurora pb-16 pt-28 sm:pt-32 lg:pt-36">
      <div className="container-page grid w-full items-center gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(320px,0.9fr)] lg:gap-16">
        <div className="order-last lg:order-first">
          {profile.availability === "open" && (
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-elevated/60 px-3 py-1.5 text-xs text-muted backdrop-blur-sm">
              <span className="h-2 w-2 animate-pulse-dot rounded-full bg-emerald-400" aria-hidden />
              {profile.availabilityLabel}
            </div>
          )}

          <h1 id="hero-title" className="max-w-4xl text-5xl font-semibold leading-[0.95] tracking-tight text-balance sm:text-7xl lg:text-8xl">
            {profile.greeting}{" "}
            <span className="font-display italic text-highlight">{profile.name}</span>
          </h1>

          <p className="mt-6 text-base text-muted sm:text-lg">
            {profile.title} <span className="px-2 text-highlight" aria-hidden>·</span> {profile.location}
          </p>
          <p className="mt-5 max-w-2xl font-display text-2xl leading-tight text-fg sm:text-3xl">{profile.tagline}</p>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">{profile.intro}</p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#work" className="btn-primary">
              {ui.viewWork}
              <ArrowDown className="h-4 w-4" aria-hidden />
            </a>
            <button type="button" className="btn-ghost" onClick={() => openChat()}>
              <Sparkles className="h-4 w-4 text-accent" aria-hidden />
              {ui.askAi}
            </button>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-2">
            {visibleSocials.map((social) => {
              const isExternal = social.url.startsWith("http");
              return (
                <a
                  key={social.platform}
                  href={social.url}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line text-muted transition-colors hover:border-primary hover:text-link"
                  aria-label={social.label}
                  target={isExternal ? "_blank" : undefined}
                  rel={isExternal ? "noopener noreferrer" : undefined}
                >
                  <BrandIcon platform={social.platform} className="h-5 w-5" />
                </a>
              );
            })}
          </div>
        </div>

        <div className="order-first flex justify-center lg:order-last lg:justify-end">
          <div className="relative w-[min(68vw,24rem)] sm:w-[min(55vw,28rem)]">
            <motion.div
              className="absolute -inset-8 rounded-full bg-primary/20 blur-3xl"
              aria-hidden
              animate={reduceMotion ? undefined : { scale: [0.96, 1.04, 0.96], opacity: [0.5, 0.8, 0.5] }}
              transition={reduceMotion ? undefined : { duration: 6, repeat: Infinity, ease: "easeInOut" }}
            />
            <div className="relative rounded-full p-[3px] shadow-2xl shadow-primary/20">
              {/* Only the gradient ring rotates; the portrait stays still */}
              <motion.div
                aria-hidden
                className="absolute inset-0 rounded-full bg-[conic-gradient(from_0deg,var(--primary),var(--coral),var(--accent),var(--primary))]"
                animate={reduceMotion ? undefined : { rotate: 360 }}
                transition={reduceMotion ? undefined : { duration: 28, repeat: Infinity, ease: "linear" }}
              />
              <div className="relative rounded-full bg-bg p-2">
                <Image
                  src={profile.avatarUrl}
                  alt={profile.avatarAlt || "Portrait of Redeat Kebede"}
                  width={1206}
                  height={1600}
                  priority
                  sizes="(min-width: 1024px) 28rem, (min-width: 640px) 55vw, 68vw"
                  className="aspect-square rounded-full object-cover object-[50%_22%]"
                />
              </div>
            </div>
            <div className="absolute -bottom-4 -left-4 rounded-full border border-line bg-elevated/90 px-4 py-2 font-mono text-[10px] text-muted shadow-xl backdrop-blur sm:-left-8">
              {heroCopy.softwareThatHelps}
            </div>
          </div>
        </div>
      </div>

      <div className="motion-reduce:hidden absolute bottom-7 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-muted" aria-hidden>
        <span>{heroCopy.scroll}</span>
        <span className="h-8 w-px bg-gradient-to-b from-accent to-transparent" />
      </div>
    </section>
  );
}
