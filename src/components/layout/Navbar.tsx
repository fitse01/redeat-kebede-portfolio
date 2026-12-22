"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { showBlog, portfolio } from "@/content/portfolio";
import { LogoMark, Wordmark } from "@/components/brand/Logo";
import { ui } from "@/content/ui";
import { openPalette } from "@/lib/ui-events";
import { useTheme } from "@/lib/theme";
import { cn } from "@/lib/ui-events";

const navItems = portfolio.nav.filter((item) => showBlog || item.id !== "blog");

function navLinkClass(active: boolean) {
  return cn(
    "relative inline-flex items-center py-2 text-sm text-muted transition-colors after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-accent after:transition-transform hover:text-fg",
    active && "text-fg after:scale-x-100",
  );
}

export function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const closeMenu = useCallback(() => {
    setMenuOpen(false);
    window.requestAnimationFrame(() => menuButtonRef.current?.focus());
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeMenu();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [closeMenu, menuOpen]);

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter((section): section is HTMLElement => section !== null);

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];

        if (visible) setActiveSection(visible.target.id);
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: [0, 0.1, 0.5, 1] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b border-transparent transition-[background-color,border-color,backdrop-filter] duration-300",
        scrolled && "border-line bg-bg/70 backdrop-blur-md",
      )}
    >
      <div className={cn("container-page flex items-center justify-between transition-[padding] duration-300", scrolled ? "py-2 sm:py-2.5" : "py-4 sm:py-5")}>
        <Link href="/#top" className="flex min-h-10 items-center gap-2" aria-label="Redeat Kebede home">
          <LogoMark className="h-8" />
          <Wordmark className="hidden sm:block" />
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-6 md:flex">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className={navLinkClass(activeSection === item.id)}
              aria-current={activeSection === item.id ? "true" : undefined}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-1.5 md:flex">
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-muted transition-colors hover:bg-elevated hover:text-fg"
            onClick={toggleTheme}
            aria-label={ui.toggleTheme}
            aria-pressed={theme === "light"}
          >
            {theme === "dark" ? <Sun className="h-4 w-4" aria-hidden /> : <Moon className="h-4 w-4" aria-hidden />}
          </button>
          <button
            type="button"
            className="ml-1 hidden h-10 items-center gap-2 rounded-full border border-line px-3 font-mono text-xs text-muted transition-colors hover:border-primary hover:text-link lg:inline-flex"
            onClick={openPalette}
            aria-label="Open command palette"
          >
            <kbd>/</kbd>
          </button>
          <Link href="/#contact" className="btn-gold ml-1">
            {ui.hireMe}
          </Link>
        </div>

        <button
          ref={menuButtonRef}
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full text-muted transition-colors hover:bg-elevated hover:text-fg md:hidden"
          onClick={() => (menuOpen ? closeMenu() : setMenuOpen(true))}
          aria-label={menuOpen ? ui.closeMenu : ui.openMenu}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
        >
          {menuOpen ? <X className="h-5 w-5" aria-hidden /> : <Menu className="h-5 w-5" aria-hidden />}
        </button>
      </div>

      <div id="mobile-menu" className={cn("border-t border-line bg-bg/95 px-5 py-5 backdrop-blur-md md:hidden", !menuOpen && "hidden")}>
        <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className={cn("rounded-xl px-3 py-3 text-base text-muted transition-colors hover:bg-elevated hover:text-fg", activeSection === item.id && "text-highlight")}
              aria-current={activeSection === item.id ? "true" : undefined}
              onClick={closeMenu}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="mt-4 flex items-center gap-2 border-t border-line pt-4">
          <button
            type="button"
            className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-full border border-line text-sm text-muted transition-colors hover:border-primary hover:text-link"
            onClick={toggleTheme}
            aria-label={ui.toggleTheme}
            aria-pressed={theme === "light"}
          >
            {theme === "dark" ? <Sun className="h-4 w-4" aria-hidden /> : <Moon className="h-4 w-4" aria-hidden />}
            <span>{ui.toggleTheme}</span>
          </button>
        </div>
        <Link href="/#contact" className="btn-gold mt-3 w-full" onClick={closeMenu}>
          {ui.hireMe}
        </Link>
      </div>
    </header>
  );
}
