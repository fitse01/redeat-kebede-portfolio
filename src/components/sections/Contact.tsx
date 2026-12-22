"use client";

import Link from "next/link";
import { ArrowUpRight, Loader2, Send } from "lucide-react";
import { useState, type ChangeEvent, type FormEvent } from "react";
import { portfolio, visibleSocials } from "@/content/portfolio";
import type { SocialLink, SocialPlatform } from "@/content/types";
import { ui } from "@/content/ui";
import { openChat } from "@/lib/ui-events";
import { AppIcon } from "@/components/ui/AppIcon";
import { SectionHeading } from "@/components/ui/SectionHeading";

const copy = {
  description: "Tell me what you’re making, where you’re stuck, or what good could look like. I usually reply within a day.",
  formTitle: "Send a note",
  name: "Name",
  email: "Email",
  subject: "Subject",
  message: "Message",
  company: "Company",
  namePlaceholder: "Your name",
  emailPlaceholder: "you@example.com",
  subjectPlaceholder: "What can I help with?",
  messagePlaceholder: "A little context helps me give you a useful reply.",
  send: "Send message",
  sending: "Sending…",
  quickConnect: "Quick connect",
  askAi: "Prefer to chat? Ask my AI",
  fastestReply: "Fastest reply",
  messageMe: "Message me",
  detailedBriefs: "For detailed briefs",
  professionalProfile: "Professional profile",
  seeMyCode: "See my code",
  required: "Required",
  nameError: "Please enter at least 2 characters.",
  emailError: "Please enter a valid email address.",
  subjectError: "Please enter at least 3 characters.",
  messageError: "Please enter at least 20 characters.",
  messageTooLong: "Please keep your message under 2000 characters.",
  fixErrors: "Please fix the highlighted fields and try again.",
  sent: "Thanks — your message was sent. I’ll get back to you within a day.",
  mailtoOpened: "Your mail app should be open with a draft addressed to me. I’ll reply within a day.",
  failed: "Something went wrong. Please try again or email me directly.",
};

type FormField = "name" | "email" | "subject" | "message";
type FormValues = Record<FormField | "company", string>;
type FormErrors = Partial<Record<FormField, string>>;

const quickPlatforms: SocialPlatform[] = ["whatsapp", "telegram", "email", "linkedin", "github"];
const quickHints: Record<SocialPlatform, string> = {
  whatsapp: copy.fastestReply,
  telegram: copy.messageMe,
  email: copy.detailedBriefs,
  linkedin: copy.professionalProfile,
  github: copy.seeMyCode,
  x: copy.messageMe,
  instagram: copy.messageMe,
  dribbble: copy.messageMe,
};
function QuickConnectCard({ social, hint }: { social: SocialLink; hint: string }) {
  const isMail = social.url.startsWith("mailto:");
  return (
    <Link
      href={social.url}
      target={isMail ? undefined : "_blank"}
      rel={isMail ? undefined : "noopener noreferrer"}
      className="card group flex items-center gap-4 p-4 transition-[border-color,transform] duration-200 hover:-translate-y-0.5 hover:border-primary/40"
    >
      <AppIcon platform={social.platform} />
      <span className="min-w-0 flex-1">
        <span className="block font-medium">{social.label}</span>
        <span className="mt-0.5 block truncate text-sm text-muted">{social.handle}</span>
        <span className="mt-1 block text-xs text-muted">{hint}</span>
      </span>
      <ArrowUpRight className="h-4 w-4 shrink-0 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-link" aria-hidden />
    </Link>
  );
}

export function Contact() {
  const [values, setValues] = useState<FormValues>({ name: "", email: "", subject: "", message: "", company: "" });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<{ type: "success" | "error"; message: string } | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const socials = visibleSocials.filter((social) => quickPlatforms.includes(social.platform));

  function validate(nextValues: FormValues): FormErrors {
    const nextErrors: FormErrors = {};
    if (nextValues.name.trim().length < 2) nextErrors.name = copy.nameError;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(nextValues.email.trim())) nextErrors.email = copy.emailError;
    if (nextValues.subject.trim().length < 3) nextErrors.subject = copy.subjectError;
    if (nextValues.message.trim().length < 20) nextErrors.message = copy.messageError;
    else if (nextValues.message.length > 2000) nextErrors.message = copy.messageTooLong;
    return nextErrors;
  }

  function updateField(field: keyof FormValues, event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const value = event.target.value;
    setValues((current) => ({ ...current, [field]: value }));
    if (field !== "company" && errors[field]) {
      setErrors((current) => {
        const next = { ...current };
        delete next[field];
        return next;
      });
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    setStatus(null);
    if (Object.keys(nextErrors).length > 0) {
      setStatus({ type: "error", message: copy.fixErrors });
      return;
    }
    if (values.company.trim()) return;

    setSubmitting(true);
    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL;
      if (apiUrl) {
        const response = await fetch(`${apiUrl.replace(/\/+$/, "")}/api/public/contact`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name: values.name.trim(), email: values.email.trim(), subject: values.subject.trim(), message: values.message.trim() }),
        });
        if (!response.ok) throw new Error("Contact request failed");
        setValues({ name: "", email: "", subject: "", message: "", company: "" });
        setStatus({ type: "success", message: copy.sent });
      } else {
        const body = `Name: ${values.name.trim()}\nEmail: ${values.email.trim()}\n\n${values.message.trim()}`;
        window.location.href = `mailto:${portfolio.profile.email}?subject=${encodeURIComponent(values.subject.trim())}&body=${encodeURIComponent(body)}`;
        setStatus({ type: "success", message: copy.mailtoOpened });
      }
    } catch {
      setStatus({ type: "error", message: copy.failed });
    } finally {
      setSubmitting(false);
    }
  }

  const fieldError = (field: FormField) => errors[field];
  const describedBy = (field: FormField, includeCounter = false) => [fieldError(field) && `${field}-error`, includeCounter && "message-count"].filter(Boolean).join(" ") || undefined;

  return (
    <section id="contact" aria-labelledby="contact-title" className="section">
      <div className="container-page">
        <SectionHeading
          id="contact-title"
          index="07"
          kicker={ui.contact}
          title="Have something in mind? Let’s build it."
          description={copy.description}
        />

        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-20">
          <form className="max-w-2xl space-y-5" onSubmit={handleSubmit} noValidate>
            <h2 className="text-xl font-semibold tracking-tight">{copy.formTitle}</h2>
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className="text-sm font-medium">{copy.name}</label>
                <input id="contact-name" name="name" type="text" required autoComplete="name" value={values.name} onChange={(event) => updateField("name", event)} aria-invalid={Boolean(errors.name)} aria-describedby={describedBy("name")} placeholder={copy.namePlaceholder} className="mt-2 w-full rounded-xl border border-line-strong bg-elevated/60 px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted/70 focus:border-primary" />
                {fieldError("name") && <p id="name-error" className="mt-2 text-sm text-coral" role="alert">{fieldError("name")}</p>}
              </div>
              <div>
                <label htmlFor="contact-email" className="text-sm font-medium">{copy.email}</label>
                <input id="contact-email" name="email" type="email" required autoComplete="email" value={values.email} onChange={(event) => updateField("email", event)} aria-invalid={Boolean(errors.email)} aria-describedby={describedBy("email")} placeholder={copy.emailPlaceholder} className="mt-2 w-full rounded-xl border border-line-strong bg-elevated/60 px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted/70 focus:border-primary" />
                {fieldError("email") && <p id="email-error" className="mt-2 text-sm text-coral" role="alert">{fieldError("email")}</p>}
              </div>
            </div>
            <div>
              <label htmlFor="contact-subject" className="text-sm font-medium">{copy.subject}</label>
              <input id="contact-subject" name="subject" type="text" required value={values.subject} onChange={(event) => updateField("subject", event)} aria-invalid={Boolean(errors.subject)} aria-describedby={describedBy("subject")} placeholder={copy.subjectPlaceholder} className="mt-2 w-full rounded-xl border border-line-strong bg-elevated/60 px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted/70 focus:border-primary" />
              {fieldError("subject") && <p id="subject-error" className="mt-2 text-sm text-coral" role="alert">{fieldError("subject")}</p>}
            </div>
            <div>
              <label htmlFor="contact-message" className="text-sm font-medium">{copy.message}</label>
              <textarea id="contact-message" name="message" required maxLength={2000} rows={7} value={values.message} onChange={(event) => updateField("message", event)} aria-invalid={Boolean(errors.message)} aria-describedby={describedBy("message", true)} placeholder={copy.messagePlaceholder} className="mt-2 w-full resize-y rounded-xl border border-line-strong bg-elevated/60 px-4 py-3 text-sm leading-6 outline-none transition-colors placeholder:text-muted/70 focus:border-primary" />
              <div className="mt-2 flex items-start justify-between gap-4">
                <div>{fieldError("message") && <p id="message-error" className="text-sm text-coral" role="alert">{fieldError("message")}</p>}</div>
                <p id="message-count" className="shrink-0 text-xs text-muted" aria-live="polite">{values.message.length}/2000</p>
              </div>
            </div>
            <div className="absolute -left-[10000px] h-px w-px overflow-hidden" aria-hidden="true">
              <label htmlFor="contact-company">{copy.company}</label>
              <input id="contact-company" name="company" type="text" tabIndex={-1} autoComplete="off" value={values.company} onChange={(event) => updateField("company", event)} />
            </div>
            {/* TODO(NFR-06): add Cloudflare Turnstile before production submission. */}
            <div className="flex flex-wrap items-center gap-4">
              <button type="submit" className="btn-primary" disabled={submitting} aria-busy={submitting}>
                {submitting ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : <Send className="h-4 w-4" aria-hidden />}
                {submitting ? copy.sending : copy.send}
              </button>
              <p className="min-h-6 text-sm text-muted" aria-live="polite" role="status">{status?.message}</p>
            </div>
          </form>

          <aside>
            <h2 className="text-xl font-semibold tracking-tight">{copy.quickConnect}</h2>
            <div className="mt-5 grid gap-3">
              {socials.map((social) => <QuickConnectCard key={social.platform} social={social} hint={quickHints[social.platform]} />)}
            </div>
            <button type="button" onClick={() => openChat({ query: "How do I contact her?" })} className="link-underline mt-7 inline-flex items-center gap-2 text-sm text-link">
              {copy.askAi}
              <ArrowUpRight className="h-4 w-4" aria-hidden />
            </button>
          </aside>
        </div>
      </div>
    </section>
  );
}
