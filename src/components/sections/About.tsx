"use client";

import { Accessibility, Clock, Download, HeartHandshake, MapPin, Sparkles, Target } from "lucide-react";
import { portfolio } from "@/content/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { ui } from "@/content/ui";

const aboutCopy = {
  values: "What I value",
};

const valueIcons = [HeartHandshake, Accessibility, Sparkles];

export function About() {
  const { profile, about } = portfolio;

  return (
    <section id="about" aria-labelledby="about-title" className="section">
      <div className="container-page">
        <SectionHeading id="about-title" index="02" kicker={ui.about} title={about.heading} />

        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(280px,0.8fr)] lg:gap-20">
          <div className="space-y-6 text-lg leading-relaxed text-fg/90">
            {about.story.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
          </div>

          <div className="card p-7 sm:p-8">
            <p className="kicker">Quick facts</p>
            <dl className="mt-6 space-y-5">
              <div>
                <dt className="flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-muted"><MapPin className="h-4 w-4 shrink-0 text-accent" aria-hidden />Location</dt>
                  <dd className="pl-6 mt-1 text-sm text-fg">{profile.location}</dd>
              </div>
              <div>
                <dt className="flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-muted"><Clock className="h-4 w-4 shrink-0 text-primary" aria-hidden />Time zone</dt>
                  <dd className="pl-6 mt-1 text-sm text-fg">Eastern Time (ET)</dd>
              </div>
              <div>
                <dt className="flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-muted"><Sparkles className="h-4 w-4 shrink-0 text-highlight" aria-hidden />Availability</dt>
                  <dd className="pl-6 mt-1 flex items-center gap-2 text-sm text-fg">
                    {profile.availability === "open" && <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden />}
                    {profile.availabilityLabel}
                  </dd>
              </div>
              <div>
                <dt className="flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-muted"><Target className="h-4 w-4 shrink-0 text-coral" aria-hidden />Current focus</dt>
                  <dd className="pl-6 mt-1 text-sm leading-6 text-fg">{profile.currentFocus}</dd>
              </div>
            </dl>
            <a href={profile.cvUrl} download className="btn-gold mt-7 w-full">
              <Download className="h-4 w-4" aria-hidden />
              {ui.downloadCv}
            </a>
          </div>
        </div>

        <div className="mt-16">
          <p className="kicker">{aboutCopy.values}</p>
          <RevealGroup className="mt-6 grid gap-4 md:grid-cols-3">
            {about.values.map((value, index) => {
              const Icon = valueIcons[index] ?? Sparkles;
              return (
                <RevealItem key={index} className="card p-6 transition-colors hover:border-primary/40">
                  <Icon className="h-5 w-5 text-primary" aria-hidden />
                  <h3 className="mt-5 text-base font-semibold text-fg">{value.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{value.body}</p>
                </RevealItem>
              );
            })}
          </RevealGroup>
        </div>

      </div>
    </section>
  );
}
