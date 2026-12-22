"use client";

import Image from "next/image";
import { ArrowUpRight, Quote } from "lucide-react";
import { visibleTestimonials, showTestimonials } from "@/content/portfolio";
import type { Testimonial } from "@/content/types";
import { ui } from "@/content/ui";
import { RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}

function Avatar({ testimonial }: { testimonial: Testimonial }) {
  if (testimonial.avatarUrl) {
    return (
      <Image
        src={testimonial.avatarUrl}
        alt={`Portrait of ${testimonial.author}`}
        width={48}
        height={48}
        unoptimized={testimonial.avatarUrl.endsWith(".svg")}
        className="h-12 w-12 shrink-0 rounded-full border border-line object-cover"
      />
    );
  }
  return (
    <span
      aria-hidden
      className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[linear-gradient(135deg,var(--primary),var(--accent))] text-sm font-semibold text-ink"
    >
      {initials(testimonial.author)}
    </span>
  );
}

export function Testimonials() {
  if (!showTestimonials || visibleTestimonials.length < 2) return null;

  return (
    <section id="testimonials" aria-labelledby="testimonials-title" className="section">
      <div className="container-page">
        <SectionHeading
          id="testimonials-title"
          index="06"
          kicker={ui.testimonials}
          title="What people say about working with me"
          description="Managers, clients, and teammates on what it’s like to build with me."
        />
        <RevealGroup as="ul" className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visibleTestimonials.map((testimonial) => (
            <RevealItem as="li" key={`${testimonial.author}-${testimonial.company}`} className="flex">
              <figure className="card group relative flex w-full flex-col p-7 transition-[border-color,transform] duration-300 hover:-translate-y-1 hover:border-primary/40 motion-reduce:hover:translate-y-0">
                <Quote className="h-8 w-8 text-primary" aria-hidden />
                <blockquote className="mt-5 flex-1 text-base leading-7 text-fg">
                  <p>“{testimonial.quote}”</p>
                </blockquote>
                <figcaption className="mt-7 flex items-center gap-3 border-t border-line pt-5">
                  <Avatar testimonial={testimonial} />
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold">{testimonial.author}</p>
                    <p className="truncate text-sm text-muted">
                      {testimonial.role}, {testimonial.company}
                    </p>
                    <p className="mt-0.5 font-mono text-[11px] uppercase tracking-wider text-highlight">
                      {testimonial.relationship}
                    </p>
                  </div>
                  {testimonial.sourceUrl && (
                    <a
                      href={testimonial.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${testimonial.author}’s original recommendation`}
                      className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-line text-muted transition-colors hover:border-primary hover:text-link"
                    >
                      <ArrowUpRight className="h-4 w-4" aria-hidden />
                    </a>
                  )}
                </figcaption>
              </figure>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
