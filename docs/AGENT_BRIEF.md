# Agent brief — Redeat Kebede portfolio (Phase 1 landing page)

You are one of several agents building this Next.js landing page in parallel. **Only create/edit the files you are assigned.** Other agents own the other files; do not touch them.

## Stack (already installed — do not add dependencies)
- Next.js 16 App Router + React 19 + TypeScript. `cacheComponents: true` is on. Read `node_modules/next/dist/docs/` if unsure about an API (dynamic route `params` is a Promise).
- Tailwind CSS v4 (no tailwind.config; tokens in `src/app/globals.css` `@theme`).
- `motion` (Framer Motion) — import from `"motion/react"`.
- `lucide-react` v1 for icons (NO brand icons — use `@/components/ui/BrandIcon` for github/linkedin/whatsapp/telegram/x/instagram/dribbble/email).

## Brand
Redeat Kebede — full-stack developer in **Virginia, USA**. "Software that helps." Warm, direct, first person. **English only — no Amharic or Ge'ez script anywhere.**
Plum + warm gold palette. **Light theme is the default** (`data-theme="dark"` opts into dark). Feminine without pink, technical without cold. Minimal, one memorable interaction, purposeful motion.

### Tailwind tokens (theme-aware — use these, never hard-code hex)
| class | meaning |
|---|---|
| `bg-bg` / `text-fg` | page background / body text (Plum on Ivory in light/default, reversed in dark) |
| `bg-elevated` | cards, panels (Plum Night / white) |
| `text-muted` | secondary text |
| `border-line`, `border-line-strong` | borders |
| `text-link` | links (Orchid, darkened in light mode) |
| `text-highlight` | gold highlight text (darkened in light mode) |
| `bg-primary` `text-primary` | Orchid #A66CFF — buttons, icons, focus |
| `bg-accent` `text-accent` | Gold #F5B841 — highlights, CTAs |
| `text-coral` `bg-coral` | Clay Coral — notifications/hover accents, sparingly |
| `text-ink` | Midnight Plum (use for text ON primary/accent buttons) |

Contrast rule: Gold and Orchid only for large text, icons, buttons — never small paragraphs. Body text is `text-fg` or `text-muted`.

Fonts: `font-display` (Instrument Serif — use `italic` for her first name and kickers), `font-sans` (Geist, default), `font-mono` (JetBrains Mono — chatbot/code).

### Component classes (globals.css)
`container-page` (max-w-6xl centered with padding), `section` (vertical padding), `card`, `kicker`, `btn-primary`, `btn-gold`, `btn-ghost`, `chip`, `link-underline`, `bg-aurora`. Animations: `animate-marquee`, `animate-pulse-dot`.

## Shared modules you MUST use (do not modify them)
- `@/content/portfolio` — all content: `portfolio`, `links`, `publishedProjects`, `visibleSocials`, `visibleTestimonials`, `publishedPosts`, `showTestimonials`, `showBlog`, `getProject(slug)`. Types in `@/content/types`. **Never hard-code copy that belongs in content.**
- `@/content/ui` — `ui` shared English UI strings (hireMe, viewWork, askAi, downloadCv, …). All copy is plain English strings.
- `@/lib/theme` — `useTheme()` → `{ theme, toggleTheme }`.
- `@/lib/ui-events` — `openChat({ query? })`, `openPalette()`, `OPEN_CHAT_EVENT`, `OPEN_PALETTE_EVENT`, `cn(...)`.
- `@/components/brand/Logo` — `<LogoMark />` (animated ‹R/› SVG, props `className`, `animate`), `<Wordmark />`.
- `@/components/ui/Reveal` — `<Reveal>`, `<RevealGroup>` + `<RevealItem>` (fade + 12px rise, 60 ms stagger, reduced-motion aware). Do NOT wrap above-the-fold hero LCP text in whileInView reveals (hurts LCP); use a simple mount animation or none.
- `@/components/ui/SectionHeading` — `<SectionHeading id="x-title" index="01" kicker={...} title={...} description={...} />`.
- `@/components/ui/GradientDivider` — Orchid→Gold hairline that draws on scroll (no geometric/diamond patterns).
- `@/components/ui/ToolIcon` — `<ToolIcon name="react" />` official tool logos (Simple Icons) keyed by `Skill.icon`.
- `@/components/ui/BrandIcon` — `<BrandIcon platform="github" className="h-5 w-5" />`.

## Section conventions
- Each section: `<section id="about" aria-labelledby="about-title" className="section"><div className="container-page">…`
- Section ids used for nav/anchors: `top` (hero), `glance`, `about`, `skills`, `work`, `experience`, `testimonials`, `blog`, `contact`.
- Named exports (e.g. `export function Hero()`), one component per file in the assigned path.
- Use `next/image` for images (covers are SVG placeholders in /public — pass `unoptimized` for `.svg`), meaningful `alt` on every image.
- External links: `target="_blank" rel="noopener noreferrer"` + accessible name.

## Accessibility & quality bar
WCAG 2.2 AA, full keyboard nav, visible focus (global Orchid ring already set), `prefers-reduced-motion` respected (use `useReducedMotion` from motion/react for JS animations), mobile-first 360 → 1920 px, semantic HTML. Lighthouse 90+. No `any`. No new npm packages. Keep client JS lean.

## Verifying
Run `npx tsc --noEmit -p .` and `npx eslint <your files>`. Errors about modules owned by other agents not existing yet are expected — ignore only those. Do not run `next build` or `next dev` (other agents are mid-edit).
