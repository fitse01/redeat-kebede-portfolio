"use client";

import { useRouter } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  BadgeCheck,
  BriefcaseBusiness,
  CircleHelp,
  CircleUserRound,
  Coffee,
  Download,
  FolderOpen,
  Mail,
  MessageSquare,
  MoonStar,
  Trash2,
  X,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState, type KeyboardEvent, type MouseEvent, type ReactNode } from "react";
import { portfolio, links } from "@/content/portfolio";
import { useTheme } from "@/lib/theme";
import { OPEN_PALETTE_EVENT, openChat } from "@/lib/ui-events";
import { BrandIcon } from "@/components/ui/BrandIcon";

const PALETTE_TITLE_ID = "redeat-command-palette-title";
const PALETTE_LIST_ID = "redeat-command-list";

const copy = {
  label: "Command palette",
  close: "Close command palette",
  prompt: "redeat@va:~$",
  placeholder: "Type a command…",
  empty: "No matching commands",
  scrolled: "scrolled to",
  themeChanged: "theme toggled",
  opened: "opening",
  helpHeading: "Available commands",
  coffee: "☕ brewing… now ship it.",
  coffeeDescription: "A small easter egg",
};

type CommandDefinition = {
  command: string;
  description: string;
  icon: (props: { className: string }) => ReactNode;
  hidden?: boolean;
};

function icon(Icon: LucideIcon) {
  return function IconRenderer({ className }: { className: string }) {
    return <Icon className={className} aria-hidden />;
  };
}

function brandIcon(platform: "github" | "linkedin" | "whatsapp" | "telegram") {
  return function BrandIconRenderer({ className }: { className: string }) {
    return <BrandIcon platform={platform} className={className} />;
  };
}

function isEditableTarget(target: EventTarget | null): boolean {
  return target instanceof HTMLElement && (target.isContentEditable || target.matches("input, textarea, select"));
}

/** "coffee", "/coffee" and "//coffee" all mean "/coffee" (the "/" that opens the palette may land in the input). */
function normalizeQuery(query: string): string {
  const value = query.trim().toLowerCase().replace(/^\/+/, "");
  return value ? `/${value}` : "";
}

export function CommandPalette() {
  const router = useRouter();
  const { toggleTheme } = useTheme();
  const reducedMotion = useReducedMotion() === true;
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [history, setHistory] = useState<string[]>([]);
  const dialogRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const scrollTo = (id: string) => {
    const target = document.getElementById(id);
    if (target) target.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
    else router.push(`/#${id}`); // e.g. from a /work/[slug] page
  };

  const openExternal = (href: string) => {
    const anchor = document.createElement("a");
    anchor.href = href;
    anchor.target = "_blank";
    anchor.rel = "noopener noreferrer";
    anchor.click();
  };

  const downloadCv = () => {
    const anchor = document.createElement("a");
    anchor.href = portfolio.profile.cvUrl || links.cv;
    anchor.download = "redeat-kebede-cv.pdf";
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
  };

  const commands = useMemo<CommandDefinition[]>(
    () => [
      { command: "/about", description: "Scroll to about Redeat", icon: icon(CircleUserRound) },
      { command: "/projects", description: "Browse featured work", icon: icon(FolderOpen) },
      { command: "/experience", description: "See the experience timeline", icon: icon(BriefcaseBusiness) },
      { command: "/skills", description: "See tools and skills", icon: icon(BadgeCheck) },
      { command: "/resume", description: "Download Redeat’s CV", icon: icon(Download) },
      { command: "/hire", description: "Talk about a project", icon: icon(MessageSquare) },
      { command: "/ask", description: "Open Ask Redeat", icon: icon(CircleHelp) },
      { command: "/whatsapp", description: "Message on WhatsApp", icon: brandIcon("whatsapp") },
      { command: "/telegram", description: "Message on Telegram", icon: brandIcon("telegram") },
      { command: "/email", description: "Send an email", icon: icon(Mail) },
      { command: "/github", description: "Open GitHub", icon: brandIcon("github") },
      { command: "/linkedin", description: "Open LinkedIn", icon: brandIcon("linkedin") },
      { command: "/theme", description: "Toggle colour theme", icon: icon(MoonStar) },
      { command: "/help", description: "Show all commands", icon: icon(CircleHelp) },
      { command: "/clear", description: "Clear the command input", icon: icon(Trash2) },
      { command: "/coffee", description: copy.coffeeDescription, icon: icon(Coffee), hidden: true },
    ],
    [],
  );

  const visibleCommands = commands.filter((command) => !command.hidden || normalizeQuery(query).includes(command.command.slice(1)));
  const filteredCommands = visibleCommands
    .filter((command) => {
      const value = normalizeQuery(query);
      return !value || command.command.startsWith(value) || command.command.includes(value);
    })
    .sort((a, b) => {
      const value = normalizeQuery(query);
      const aStarts = value.length > 0 && a.command.startsWith(value);
      const bStarts = value.length > 0 && b.command.startsWith(value);
      return Number(bStarts) - Number(aStarts);
    });

  const safeActiveIndex = Math.min(activeIndex, Math.max(filteredCommands.length - 1, 0));

  const openPalette = (initialQuery = "") => {
    if (!open) previousFocusRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setQuery(initialQuery);
    setActiveIndex(0);
    setOpen(true);
  };

  const closePalette = () => {
    setOpen(false);
    const previousFocus = previousFocusRef.current;
    window.requestAnimationFrame(() => previousFocus?.focus());
  };

  useEffect(() => {
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape" && open) {
        event.preventDefault();
        closePalette();
        return;
      }
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        openPalette();
        return;
      }
      if (event.key === "/" && !event.ctrlKey && !event.metaKey && !event.altKey && !event.shiftKey && !isEditableTarget(event.target)) {
        event.preventDefault();
        openPalette("/");
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  useEffect(() => {
    const onOpen = () => openPalette();
    window.addEventListener(OPEN_PALETTE_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_PALETTE_EVENT, onOpen);
  });

  useEffect(() => {
    if (!open) return;
    window.requestAnimationFrame(() => inputRef.current?.focus());
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const trapFocus = (event: globalThis.KeyboardEvent) => {
      if (event.key !== "Tab" || !dialogRef.current) return;
      const focusable = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(
          "button:not([disabled]), input:not([disabled]), [href], [tabindex]:not([tabindex='-1'])",
        ),
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", trapFocus);
    return () => window.removeEventListener("keydown", trapFocus);
  }, [open]);

  const addHistory = (lines: string | string[]) => {
    const next = Array.isArray(lines) ? lines : [lines];
    setHistory((current) => [...current, ...next].slice(-6));
  };

  const runCommand = (selected?: CommandDefinition) => {
    const value = normalizeQuery(query);
    if (!value) return;
    const command = selected ?? commands.find((item) => item.command === value);
    if (!command) {
      addHistory(`command not found: ${value} — try /help`);
      setQuery("");
      return;
    }

    switch (command.command) {
      case "/about":
        scrollTo("about");
        addHistory(`${copy.scrolled} #about`);
        break;
      case "/projects":
        scrollTo("work");
        addHistory(`${copy.scrolled} #work`);
        break;
      case "/experience":
        scrollTo("experience");
        addHistory(`${copy.scrolled} #experience`);
        break;
      case "/skills":
        scrollTo("skills");
        addHistory(`${copy.scrolled} #skills`);
        break;
      case "/resume":
        downloadCv();
        addHistory(`${copy.opened} CV`);
        break;
      case "/hire":
        scrollTo("contact");
        addHistory(`${copy.scrolled} #contact`);
        break;
      case "/ask":
        closePalette();
        openChat();
        return;
      case "/whatsapp":
        openExternal(links.whatsapp);
        addHistory(`${copy.opened} WhatsApp`);
        break;
      case "/telegram":
        openExternal(links.telegram);
        addHistory(`${copy.opened} Telegram`);
        break;
      case "/email":
        openExternal(links.email);
        addHistory(`${copy.opened} Email`);
        break;
      case "/github":
        openExternal(links.github);
        addHistory(`${copy.opened} GitHub`);
        break;
      case "/linkedin":
        openExternal(links.linkedin);
        addHistory(`${copy.opened} LinkedIn`);
        break;
      case "/theme":
        toggleTheme();
        addHistory(copy.themeChanged);
        break;
      case "/help":
        addHistory([
          copy.helpHeading,
          ...commands.filter((item) => !item.hidden).map((item) => `${item.command} — ${item.description}`),
        ]);
        break;
      case "/clear":
        setQuery("");
        return;
      case "/coffee":
        addHistory(copy.coffee);
        break;
      default:
        addHistory(`${copy.scrolled} #skills`);
        break;
    }
    setQuery("");
    setActiveIndex(0);
  };

  const handleInputKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((current) => (filteredCommands.length ? (current + 1) % filteredCommands.length : 0));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((current) => (filteredCommands.length ? (current - 1 + filteredCommands.length) % filteredCommands.length : 0));
    } else if (event.key === "Enter") {
      event.preventDefault();
      runCommand(filteredCommands[safeActiveIndex]);
    } else if (event.key === "Tab" && filteredCommands[safeActiveIndex]) {
      event.preventDefault();
      setQuery(filteredCommands[safeActiveIndex].command);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[60] flex items-start justify-center bg-ink/60 px-4 pt-[12vh] backdrop-blur-sm"
          initial={reducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reducedMotion ? undefined : { opacity: 0 }}
          onMouseDown={(event: MouseEvent<HTMLDivElement>) => {
            if (event.target === event.currentTarget) closePalette();
          }}
        >
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={PALETTE_TITLE_ID}
            className="w-full max-w-2xl overflow-hidden rounded-2xl border border-line-strong bg-elevated font-mono shadow-2xl"
            initial={reducedMotion ? false : { opacity: 0, scale: 0.97, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={reducedMotion ? undefined : { opacity: 0, scale: 0.97, y: -8 }}
            transition={{ duration: 0.16, ease: "easeOut" }}
          >
            <header className="flex items-center justify-between border-b border-line px-4 py-3">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-coral" aria-hidden />
                <span className="h-2 w-2 rounded-full bg-accent" aria-hidden />
                <span className="h-2 w-2 rounded-full bg-primary" aria-hidden />
                <h2 id={PALETTE_TITLE_ID} className="ml-2 text-xs text-muted">{copy.label}</h2>
              </div>
              <button type="button" onClick={closePalette} className="rounded-md p-1 text-muted hover:text-fg" aria-label={copy.close}>
                <X className="h-3.5 w-3.5" aria-hidden />
              </button>
            </header>

            {history.length > 0 && (
              <div aria-live="polite" className="max-h-32 overflow-y-auto border-b border-line bg-bg/20 px-4 py-3 text-xs leading-relaxed">
                {history.map((line, index) => (
                  <p key={`${line}-${index}`} className="text-muted">
                    <span className="mr-2 text-highlight">›</span>{line}
                  </p>
                ))}
              </div>
            )}

            <form
              onSubmit={(event) => {
                event.preventDefault();
                runCommand(filteredCommands[safeActiveIndex]);
              }}
              className="flex items-center gap-2 border-b border-line px-4 py-3"
            >
              <span className="shrink-0 text-xs text-highlight" aria-hidden>{copy.prompt}</span>
              <input
                ref={inputRef}
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                  setActiveIndex(0);
                }}
                onKeyDown={handleInputKeyDown}
                role="combobox"
                aria-expanded={filteredCommands.length > 0}
                aria-controls={PALETTE_LIST_ID}
                aria-activedescendant={filteredCommands[safeActiveIndex] ? `command-${filteredCommands[safeActiveIndex].command.slice(1)}` : undefined}
                aria-label={copy.label}
                placeholder={copy.placeholder}
                autoComplete="off"
                className="min-w-0 flex-1 bg-transparent text-sm text-fg placeholder:text-muted focus:outline-none"
              />
            </form>

            <div id={PALETTE_LIST_ID} role="listbox" aria-label={copy.label} className="max-h-[min(56vh,420px)] overflow-y-auto p-2">
              {filteredCommands.length === 0 ? (
                <p className="px-3 py-8 text-center text-xs text-muted">{copy.empty}</p>
              ) : (
                filteredCommands.map((command, index) => (
                  <button
                    key={command.command}
                    id={`command-${command.command.slice(1)}`}
                    type="button"
                    role="option"
                    aria-selected={index === safeActiveIndex}
                    onMouseEnter={() => setActiveIndex(index)}
                    onClick={() => runCommand(command)}
                    className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors ${
                      index === safeActiveIndex ? "bg-primary/15 text-fg" : "text-muted hover:bg-bg/30 hover:text-fg"
                    }`}
                  >
                    <span className={index === safeActiveIndex ? "text-highlight" : "text-link"}>
                      {command.icon({ className: "h-4 w-4" })}
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs text-fg">{command.command}</span>
                      <span className="mt-0.5 block truncate font-sans text-xs text-muted">{command.description}</span>
                    </span>
                  </button>
                ))
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
