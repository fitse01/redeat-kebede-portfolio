"use client";

import Link from "next/link";
import { ArrowUp, Heart } from "lucide-react";
import { useReducedMotion } from "motion/react";
import { portfolio, showBlog, visibleSocials } from "@/content/portfolio";
import { ui } from "@/content/ui";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { LogoMark, Wordmark } from "@/components/brand/Logo";
import { GradientDivider } from "@/components/ui/GradientDivider";

// Static so the footer can be prerendered (Cache Components forbids new Date() during render).
const COPYRIGHT_YEAR = 2026;
import { cn } from "@/lib/ui-events";

const copy = {
  commandHint: "Press / for the command palette",
  footerNavigation: "Footer navigation",
};

export function Footer() {
  const reduce = useReducedMotion();

  function backToTop() {
    const target = document.getElementById("top");
    if (target) {
      target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
      target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
      return;
    }
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  }

  return (
    <footer className="border-t border-line bg-elevated/20">
      <GradientDivider />
      <div className="container-page py-12 sm:py-16">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-xs">
            <Link href="/" className="inline-flex items-center gap-3" aria-label={portfolio.profile.name}>
              <LogoMark animate={false} className="h-9" />
              <Wordmark />
            </Link>
            <p className="mt-5 text-sm leading-7 text-muted">{portfolio.profile.tagline}</p>
            <div className="mt-5 flex flex-wrap gap-3">
              {visibleSocials.map((social) => {
                const isMail = social.url.startsWith("mailto:");
                return (
                  <a
                    key={social.platform}
                    href={social.url}
                    target={isMail ? undefined : "_blank"}
                    rel={isMail ? undefined : "noopener noreferrer"}
                    aria-label={social.label}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-line-strong text-muted transition-colors hover:border-primary hover:text-link"
                  >
                    <BrandIcon platform={social.platform} className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          </div>

          <nav aria-label={copy.footerNavigation} className="flex flex-wrap gap-x-6 gap-y-3 text-sm">
            {portfolio.nav.filter((item) => showBlog || item.id !== "blog").map((item) => <Link key={item.id} href={item.href} className="link-underline text-muted">{item.label}</Link>)}
          </nav>
        </div>

        <div className="mt-12 flex flex-col gap-5 border-t border-line pt-5 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {COPYRIGHT_YEAR} {portfolio.profile.name}</p>
          <p className="inline-flex items-center gap-1.5">
            {ui.builtWithCare}
            <Heart className="h-3.5 w-3.5 fill-current text-coral" aria-hidden />
          </p>
          <button type="button" onClick={backToTop} className={cn("inline-flex items-center gap-2 self-start text-sm text-muted transition-colors hover:text-link sm:self-auto")}>
            {ui.backToTop}
            <ArrowUp className="h-4 w-4" aria-hidden />
          </button>
        </div>

        <p className="mt-7 text-xs text-muted">
          {copy.commandHint} <kbd className="ml-1 rounded border border-line-strong px-1.5 py-0.5 font-mono text-[0.7rem] text-fg">/</kbd>
        </p>
      </div>
    </footer>
  );
}
