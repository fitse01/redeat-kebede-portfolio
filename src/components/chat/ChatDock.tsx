"use client";

import { useRouter } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  Download,
  FolderOpen,
  Mail,
  Send,
  X,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent, type MouseEvent } from "react";
import { portfolio, links } from "@/content/portfolio";
import type { ChatAction } from "@/content/types";
import { OPEN_CHAT_EVENT, cn } from "@/lib/ui-events";
import { LogoMark } from "@/components/brand/Logo";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { CHAT_RATE_LIMIT, matchQuestion } from "./faq-matcher";

const CHAT_PANEL_ID = "redeat-chat-panel";
const CHAT_SESSION_KEY = "rk-chat-messages";
const CHAT_OPENED_KEY = "rk-chat-opened";
const CHAT_TOOLTIP_KEY = "rk-chat-tooltip-seen";
const CHAT_RATE_KEY = "rk-chat-rate";

const copy = {
  launcherLabel: "Ask Redeat’s AI assistant",
  title: "Ask Redeat",
  tooltip: "Ask me anything about Redeat",
  close: "Close chat",
  subtitle: "Answers from Redeat’s approved info",
  inputLabel: "Ask a question",
  inputPlaceholder: "Ask about work, skills, or availability…",
  send: "Send question",
  typing: "Redeat’s assistant is typing",
  rateLimit: "I’ve reached the chat limit for this hour. You can still reach Redeat directly:",
  leadPrompt: "Happy to pass that along. What name and email should Redeat use to reach you?",
  name: "Name",
  email: "Email",
  namePlaceholder: "Your name",
  emailPlaceholder: "you@example.com",
  sendLead: "Send details",
  invalidName: "Please enter your name.",
  invalidEmail: "Please enter a valid email.",
  sending: "Sending…",
  characters: "characters",
};

const offTopicActions: ChatAction[] = [
  { kind: "link", label: "See her work", href: "#work" },
  { kind: "link", label: "Get in touch", href: "#contact" },
];

const directContactActions: ChatAction[] = [
  { kind: "whatsapp", label: "WhatsApp", href: links.whatsapp },
  { kind: "telegram", label: "Telegram", href: links.telegram },
  { kind: "email", label: "Email", href: links.email },
];

type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  text: string;
  actions?: ChatAction[];
  showSuggestions?: boolean;
  leadForm?: boolean;
};

function isChatMessage(value: unknown): value is ChatMessage {
  if (!value || typeof value !== "object") return false;
  const candidate = value as Record<string, unknown>;
  return (
    typeof candidate.id === "string" &&
    (candidate.role === "user" || candidate.role === "assistant") &&
    typeof candidate.text === "string"
  );
}

function limitMessages(messages: ChatMessage[]): ChatMessage[] {
  return messages.slice(-50);
}

function readRateTimestamps(): number[] {
  if (typeof window === "undefined") return [];
  try {
    const parsed: unknown = JSON.parse(window.localStorage.getItem(CHAT_RATE_KEY) ?? "[]");
    if (!Array.isArray(parsed)) return [];
    const cutoff = Date.now() - CHAT_RATE_LIMIT.windowMs;
    return parsed.filter((value): value is number => typeof value === "number" && value > cutoff);
  } catch {
    return [];
  }
}

function isLeadIntent(value: string): boolean {
  const normalized = value
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]+/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
  return [
    "contact me",
    "reach out to me",
    "call me back",
    "get back to me",
    "have her contact me",
    "ask her to contact me",
  ].some((phrase) => normalized.includes(phrase));
}

function createId(prefix: string, counter: { current: number }): string {
  counter.current += 1;
  return `${prefix}-${Date.now()}-${counter.current}`;
}

/* TODO Phase 2: replace the rule-based matchQuestion call below with a streamed
 * POST to /api/public/chat while keeping the same approved-content UI contract. */

function TypingText({ text, reducedMotion, typingLabel }: { text: string; reducedMotion: boolean; typingLabel: string }) {
  const [visibleText, setVisibleText] = useState("");
  const [waiting, setWaiting] = useState(true);

  useEffect(() => {
    if (reducedMotion) return;

    let revealFrame = 0;
    let revealStopTimer = 0;
    const typingTimer = window.setTimeout(() => {
      setWaiting(false);
      const start = window.performance.now();
      const duration = Math.min(1200, Math.max(12, text.length * 12));
      const reveal = () => {
        const elapsed = window.performance.now() - start;
        const progress = Math.min(elapsed / duration, 1);
        setVisibleText(text.slice(0, Math.ceil(progress * text.length)));
        if (progress < 1) revealFrame = window.requestAnimationFrame(reveal);
      };
      revealFrame = window.requestAnimationFrame(reveal);
      revealStopTimer = window.setTimeout(() => window.cancelAnimationFrame(revealFrame), 1250);
    }, 500);

    return () => {
      window.clearTimeout(typingTimer);
      window.clearTimeout(revealStopTimer);
      window.cancelAnimationFrame(revealFrame);
    };
  }, [reducedMotion, text]);

  if (reducedMotion) return <>{text}</>;

  if (waiting) {
    return (
      <span className="inline-flex items-center gap-1" aria-label={typingLabel}>
        <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-muted animate-pulse-dot" />
        <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-muted animate-pulse-dot [animation-delay:120ms]" />
        <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-muted animate-pulse-dot [animation-delay:240ms]" />
      </span>
    );
  }

  return <>{visibleText}</>;
}

function LeadCaptureForm({
  onSubmit,
  submitting,
}: {
  onSubmit: (name: string, email: string) => void;
  submitting: boolean;
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [touched, setTouched] = useState(false);
  const validName = name.trim().length >= 2;
  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setTouched(true);
    if (!validName || !validEmail) return;
    onSubmit(name.trim(), email.trim());
  };

  return (
    <form onSubmit={submit} className="mt-3 space-y-2.5 rounded-xl border border-line bg-bg/30 p-3" noValidate>
      <label className="block text-xs text-muted">
        {copy.name}
        <input
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder={copy.namePlaceholder}
          className="mt-1.5 w-full rounded-lg border border-line-strong bg-bg/50 px-3 py-2 font-sans text-sm text-fg placeholder:text-muted focus:border-primary focus:outline-none"
          aria-invalid={touched && !validName}
          autoComplete="name"
        />
      </label>
      {touched && !validName && <p className="text-xs text-coral">{copy.invalidName}</p>}
      <label className="block text-xs text-muted">
        {copy.email}
        <input
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder={copy.emailPlaceholder}
          type="email"
          className="mt-1.5 w-full rounded-lg border border-line-strong bg-bg/50 px-3 py-2 font-sans text-sm text-fg placeholder:text-muted focus:border-primary focus:outline-none"
          aria-invalid={touched && !validEmail}
          autoComplete="email"
        />
      </label>
      {touched && !validEmail && <p className="text-xs text-coral">{copy.invalidEmail}</p>}
      <button type="submit" disabled={submitting} className="btn-primary w-full !rounded-lg !px-3 !py-2 text-xs">
        {submitting ? copy.sending : copy.sendLead}
      </button>
    </form>
  );
}

function ActionIcon({ action }: { action: ChatAction }) {
  if (action.kind === "project") return <FolderOpen className="h-3.5 w-3.5" aria-hidden />;
  if (action.kind === "cv") return <Download className="h-3.5 w-3.5" aria-hidden />;
  if (action.kind === "email") return <Mail className="h-3.5 w-3.5" aria-hidden />;
  if (action.kind === "whatsapp" || action.kind === "telegram") {
    return <BrandIcon platform={action.kind} className="h-3.5 w-3.5" />;
  }
  return <ArrowRight className="h-3.5 w-3.5" aria-hidden />;
}

function ActionButtons({
  actions,
  onAction,
}: {
  actions: ChatAction[];
  onAction: (event: MouseEvent<HTMLAnchorElement>, action: ChatAction) => void;
}) {
  return (
    <div className="mt-3 flex flex-wrap gap-2">
      {actions.map((action) => {
        const external = action.kind === "whatsapp" || action.kind === "telegram" || action.kind === "email";
        const contents = (
          <>
            <ActionIcon action={action} />
            {action.label}
          </>
        );
        if (action.kind === "project") {
          return (
            <Link
              key={`${action.kind}-${action.href}`}
              href={action.href}
              onClick={(event) => onAction(event, action)}
              className="inline-flex items-center gap-1.5 rounded-full border border-line-strong bg-elevated px-2.5 py-1.5 text-xs text-fg transition-colors hover:border-primary hover:text-link"
            >
              {contents}
            </Link>
          );
        }
        return (
          <a
            key={`${action.kind}-${action.href}`}
            href={action.href}
            onClick={(event) => onAction(event, action)}
            target={external ? "_blank" : undefined}
            rel={external ? "noopener noreferrer" : undefined}
            download={action.kind === "cv" ? true : undefined}
            className="inline-flex items-center gap-1.5 rounded-full border border-line-strong bg-elevated px-2.5 py-1.5 text-xs text-fg transition-colors hover:border-primary hover:text-link"
          >
            {contents}
          </a>
        );
      })}
    </div>
  );
}

function ChatMessageView({
  message,
  reducedMotion,
  typingLabel,
  suggestions,
  onSuggestion,
  onAction,
  onLeadSubmit,
  leadForm,
  submittingLead,
}: {
  message: ChatMessage;
  reducedMotion: boolean;
  typingLabel: string;
  suggestions: typeof portfolio.chat.suggestions;
  onSuggestion: (query: string) => void;
  onAction: (event: MouseEvent<HTMLAnchorElement>, action: ChatAction) => void;
  onLeadSubmit: (name: string, email: string) => void;
  leadForm: boolean;
  submittingLead: boolean;
}) {
  const assistant = message.role === "assistant";
  return (
    <div className={cn("flex", assistant ? "justify-start" : "justify-end")}>
      <div
        className={cn(
          "max-w-[92%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed",
          assistant ? "rounded-tl-sm bg-bg/40 font-mono text-fg" : "rounded-tr-sm bg-primary text-ink",
        )}
      >
        <p>
          {!assistant && <span aria-hidden className="mr-1.5 font-mono opacity-70">›</span>}
          {assistant ? <TypingText text={message.text} reducedMotion={reducedMotion} typingLabel={typingLabel} /> : message.text}
        </p>
        {assistant && message.actions && message.actions.length > 0 && (
          <ActionButtons actions={message.actions} onAction={onAction} />
        )}
        {assistant && leadForm && (
          <LeadCaptureForm onSubmit={onLeadSubmit} submitting={submittingLead} />
        )}
        {assistant && message.showSuggestions && suggestions.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {suggestions.map((suggestion) => (
              <button
                key={suggestion.query}
                type="button"
                onClick={() => onSuggestion(suggestion.query)}
                className="chip border-line-strong bg-elevated/70 text-left font-sans hover:border-primary hover:text-link"
              >
                {suggestion.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export function ChatDock() {
  const router = useRouter();
  const reducedMotion = useReducedMotion() === true;
  const [open, setOpen] = useState(false);
  const [tooltipVisible, setTooltipVisible] = useState(false);
  const [hasUnread, setHasUnread] = useState(true);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: "greeting", role: "assistant", text: portfolio.chat.greeting, showSuggestions: true },
  ]);
  const [hydrated, setHydrated] = useState(false);
  const [rateLimited, setRateLimited] = useState(false);
  const [activeLeadId, setActiveLeadId] = useState<string | null>(null);
  const [submittingLead, setSubmittingLead] = useState(false);
  const launcherRef = useRef<HTMLButtonElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const logRef = useRef<HTMLDivElement>(null);
  const idCounter = useRef({ current: 0 });
  const sendMessageRef = useRef<(value: string) => Promise<void>>(async () => undefined);

  useEffect(() => {
    try {
      const storedOpened = window.sessionStorage.getItem(CHAT_OPENED_KEY) === "1";
      // eslint-disable-next-line react-hooks/set-state-in-effect -- hydrate an optional session preference
      setHasUnread(!storedOpened);
      const storedMessages: unknown = JSON.parse(window.sessionStorage.getItem(CHAT_SESSION_KEY) ?? "null");
      setRateLimited(readRateTimestamps().length >= CHAT_RATE_LIMIT.max);
      if (Array.isArray(storedMessages) && storedMessages.length > 0 && storedMessages.every(isChatMessage)) {
        setMessages(limitMessages(storedMessages));
        const lead = storedMessages.find((message) => isChatMessage(message) && message.leadForm);
        if (lead && isChatMessage(lead)) {
          setActiveLeadId(lead.id);
        }
      }
    } catch {
      // Session storage is optional; the greeting still works without it.
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.sessionStorage.setItem(CHAT_SESSION_KEY, JSON.stringify(limitMessages(messages)));
    } catch {
      // Session storage is optional.
    }
  }, [hydrated, messages]);

  useEffect(() => {
    if (open) {
      window.requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
        window.requestAnimationFrame(() => launcherRef.current?.focus());
      }
    };
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [open]);

  useEffect(() => {
    const handleOpen = (event: Event) => {
      const detail = (event as CustomEvent<{ query?: string }>).detail;
      setOpen(true);
      setHasUnread(false);
      setTooltipVisible(false);
      try {
        window.sessionStorage.setItem(CHAT_OPENED_KEY, "1");
        window.sessionStorage.setItem(CHAT_TOOLTIP_KEY, "1");
      } catch {
        // Session storage is optional.
      }
      if (detail?.query) {
        const query = detail.query;
        window.requestAnimationFrame(() => void sendMessageRef.current(query));
      }
    };
    window.addEventListener(OPEN_CHAT_EVENT, handleOpen);
    return () => window.removeEventListener(OPEN_CHAT_EVENT, handleOpen);
  }, []);

  useEffect(() => {
    try {
      if (window.sessionStorage.getItem(CHAT_TOOLTIP_KEY) === "1") return;
    } catch {
      return;
    }
    const timer = window.setTimeout(() => {
      setTooltipVisible(true);
      try {
        window.sessionStorage.setItem(CHAT_TOOLTIP_KEY, "1");
      } catch {
        // Session storage is optional.
      }
    }, 6000);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!open || !logRef.current) return;
    logRef.current.scrollTop = logRef.current.scrollHeight;
  }, [messages, open]);

  const openPanel = () => {
    setOpen(true);
    setHasUnread(false);
    setTooltipVisible(false);
    try {
      window.sessionStorage.setItem(CHAT_OPENED_KEY, "1");
      window.sessionStorage.setItem(CHAT_TOOLTIP_KEY, "1");
    } catch {
      // Session storage is optional.
    }
  };

  const addMessage = (message: ChatMessage) => {
    setMessages((current) => limitMessages([...current, message]));
  };

  const sendMessage = async (rawValue: string) => {
    const value = rawValue.slice(0, 500).trim();
    if (!value) return;

    const timestamps = readRateTimestamps();
    if (timestamps.length >= CHAT_RATE_LIMIT.max) {
      setRateLimited(true);
      return;
    }

    const nextTimestamps = [...timestamps, Date.now()];
    try {
      window.localStorage.setItem(CHAT_RATE_KEY, JSON.stringify(nextTimestamps));
    } catch {
      // Rate limiting is best-effort when storage is unavailable.
    }
    setInput("");
    setRateLimited(false);
    addMessage({ id: createId("user", idCounter.current), role: "user", text: value });

    if (isLeadIntent(value)) {
      const id = createId("lead", idCounter.current);
      setActiveLeadId(id);
      addMessage({ id, role: "assistant", text: copy.leadPrompt, leadForm: true });
      return;
    }

    const result = matchQuestion(value, portfolio.knowledgeBase);
    if (result.kind === "greeting") {
      addMessage({
        id: createId("assistant", idCounter.current),
        role: "assistant",
        text: "Hi! What would you like to know about Redeat’s work?",
        showSuggestions: true,
      });
      return;
    }
    if (result.kind === "off-topic") {
      addMessage({
        id: createId("assistant", idCounter.current),
        role: "assistant",
        text: portfolio.chat.offTopic,
        actions: offTopicActions,
        showSuggestions: true,
      });
      return;
    }
    if (result.kind === "fallback") {
      addMessage({
        id: createId("assistant", idCounter.current),
        role: "assistant",
        text: portfolio.chat.fallback,
        actions: directContactActions,
        showSuggestions: true,
      });
      return;
    }

    addMessage({
      id: createId("assistant", idCounter.current),
      role: "assistant",
      text: result.entry.answer,
      actions: result.entry.actions,
      showSuggestions: true,
    });
  };
  useEffect(() => {
    sendMessageRef.current = sendMessage;
  });

  const submitLead = async (name: string, email: string) => {
    setSubmittingLead(true);
    const apiUrl = process.env.NEXT_PUBLIC_API_URL;
    if (apiUrl) {
      try {
        await fetch(`${apiUrl.replace(/\/$/, "")}/api/public/chat-lead`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, email }),
        });
      } catch {
        // The local confirmation remains useful if the Phase 2 endpoint is unavailable.
      }
    }
    setSubmittingLead(false);
    setActiveLeadId(null);
    addMessage({
      id: createId("assistant", idCounter.current),
      role: "assistant",
      text: `Thanks ${name}! Redeat will reach out at ${email}. For a faster reply you can also message her on WhatsApp.`,
      actions: [{ kind: "whatsapp", label: "WhatsApp", href: links.whatsapp }, ...directContactActions.filter((action) => action.kind === "email")],
      showSuggestions: true,
    });
  };

  const askedQueries = new Set(
    messages.filter((message) => message.role === "user").map((message) => message.text.toLowerCase().trim()),
  );
  const suggestions = portfolio.chat.suggestions.filter((suggestion) => !askedQueries.has(suggestion.query.toLowerCase().trim()));

  const handleAction = (event: MouseEvent<HTMLAnchorElement>, action: ChatAction) => {
    if (!action.href.startsWith("#")) return;
    const target = document.querySelector(action.href);
    if (!target) {
      // Not on the landing page (e.g. /work/[slug]), so let the browser go to /#section.
      event.preventDefault();
      router.push(`/${action.href}`);
      return;
    }
    event.preventDefault();
    const mobile = window.matchMedia("(max-width: 639px)").matches;
    if (mobile) setOpen(false);
    window.setTimeout(() => target?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" }), 0);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void sendMessageRef.current(input);
  };

  return (
    <>
      <AnimatePresence>
        {tooltipVisible && !open && (
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? undefined : { opacity: 0, y: 8 }}
            className="fixed bottom-24 right-5 z-50 flex max-w-[220px] items-start gap-2 rounded-xl border border-line-strong bg-elevated px-3 py-2 text-xs text-fg shadow-lg sm:bottom-26 sm:right-6"
          >
            <span>{copy.tooltip}</span>
            <button
              type="button"
              onClick={() => setTooltipVisible(false)}
              className="shrink-0 rounded p-0.5 text-muted hover:text-fg"
              aria-label={copy.close}
            >
              <X className="h-3.5 w-3.5" aria-hidden />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        ref={launcherRef}
        type="button"
        onClick={openPanel}
        aria-label={copy.launcherLabel}
        aria-expanded={open}
        aria-controls={CHAT_PANEL_ID}
        className="fixed bottom-5 right-5 z-50 grid h-14 w-14 place-items-center rounded-2xl border border-line-strong bg-elevated shadow-lg transition-[box-shadow,transform] hover:-translate-y-0.5 hover:shadow-[0_0_0_7px_var(--glow),0_14px_36px_rgb(0_0_0/0.24)] sm:bottom-6 sm:right-6"
      >
        <LogoMark animate={false} className="h-6" />
        {hasUnread && <span aria-hidden className="absolute -right-0.5 -top-0.5 h-3 w-3 rounded-full border-2 border-bg bg-coral" />}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            id={CHAT_PANEL_ID}
            role="dialog"
            aria-modal="false"
            aria-labelledby="redeat-chat-title"
            initial={reducedMotion ? false : { opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={reducedMotion ? undefined : { opacity: 0, scale: 0.96, y: 18 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="fixed inset-0 z-50 flex flex-col overflow-hidden border border-line-strong bg-elevated shadow-2xl origin-bottom-right sm:inset-auto sm:bottom-24 sm:right-5 sm:h-[560px] sm:w-[min(400px,calc(100vw-2rem))] sm:rounded-2xl sm:right-6"
          >
            <header className="flex shrink-0 items-start justify-between border-b border-line px-4 py-3">
              <div>
                <div className="mb-2 flex items-center gap-1.5" aria-hidden>
                  <span className="h-2 w-2 rounded-full bg-coral" />
                  <span className="h-2 w-2 rounded-full bg-accent" />
                  <span className="h-2 w-2 rounded-full bg-primary" />
                </div>
                <h2 id="redeat-chat-title" className="font-mono text-sm text-fg">
                  {copy.title} <span className="text-muted">~/redeat</span>
                </h2>
                <p className="mt-1 text-xs text-muted">{copy.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  window.requestAnimationFrame(() => launcherRef.current?.focus());
                }}
                className="rounded-lg p-2 text-muted transition-colors hover:bg-bg/40 hover:text-fg"
                aria-label={copy.close}
              >
                <X className="h-4 w-4" aria-hidden />
              </button>
            </header>

            <div ref={logRef} role="log" aria-live="polite" aria-relevant="additions" className="min-h-0 flex-1 space-y-3 overflow-y-auto px-4 py-4">
              {messages.map((message) => (
                <ChatMessageView
                  key={message.id}
                  message={message}
                  reducedMotion={reducedMotion}
                  typingLabel={copy.typing}
                  suggestions={message.showSuggestions ? suggestions : []}
                  onSuggestion={(query) => void sendMessageRef.current(query)}
                  onAction={handleAction}
                  onLeadSubmit={submitLead}
                  leadForm={message.id === activeLeadId}
                  submittingLead={submittingLead}
                />
              ))}
              <span className="sr-only" aria-live="polite">
                {copy.inputLabel}
              </span>
            </div>

            {rateLimited && (
              <div role="status" className="mx-4 mb-2 rounded-xl border border-line bg-bg/30 px-3 py-2 text-xs text-muted">
                <p>{copy.rateLimit}</p>
                <ActionButtons actions={directContactActions} onAction={handleAction} />
              </div>
            )}

            <form onSubmit={handleSubmit} className="shrink-0 border-t border-line px-4 py-3">
              <label htmlFor="redeat-chat-input" className="sr-only">{copy.inputLabel}</label>
              <div className="flex items-center gap-2 rounded-xl border border-line-strong bg-bg/30 p-1.5 focus-within:border-primary">
                <input
                  ref={inputRef}
                  id="redeat-chat-input"
                  value={input}
                  onChange={(event) => setInput(event.target.value.slice(0, 500))}
                  maxLength={500}
                  disabled={rateLimited}
                  placeholder={copy.inputPlaceholder}
                  className="min-w-0 flex-1 bg-transparent px-2 py-1.5 font-mono text-xs text-fg placeholder:text-muted focus:outline-none disabled:cursor-not-allowed disabled:opacity-60"
                />
                <button
                  type="submit"
                  disabled={rateLimited || !input.trim()}
                  aria-label={copy.send}
                  className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-primary text-ink transition-colors hover:bg-accent disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <Send className="h-3.5 w-3.5" aria-hidden />
                </button>
              </div>
              {input.length >= 400 && (
                <p className="mt-1 text-right text-[10px] text-muted">{input.length}/500 {copy.characters}</p>
              )}
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
