# Redeat Kebede — Portfolio (Phase 1: landing page)

Next.js 16 (App Router, Cache Components) · TypeScript · Tailwind CSS v4 · Motion · lucide-react · simple-icons.

Portrait: `public/images/me.jpeg` (served optimized as AVIF/WebP via `next/image`).

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Where things live
| Path | What |
|---|---|
| `src/content/portfolio.ts` | **All content** (typed by `src/content/types.ts`). Search `TODO(redeat)` for placeholders to replace. Phase 2 swaps this for `GET /api/public/portfolio`. |
| `src/app/globals.css` | Brand palette + theme-aware tokens (**light default**, `data-theme="dark"`), shared utilities (`btn-primary`, `card`, `chip`…). |
| `src/lib/theme.tsx` | Light/dark toggle, remembered in localStorage. English only — no i18n. |
| `src/components/ui/ToolIcon.tsx` | Official tool logos (Simple Icons) for Skills and the tech marquee; add new tools to its map. |
| `src/components/sections/*` | The landing page sections (hero → contact). |
| `src/components/chat/ChatDock.tsx` | "Ask Redeat" assistant (rule-based matcher in `faq-matcher.ts`; Phase 2 → streamed `/api/public/chat`). |
| `src/components/chat/CommandPalette.tsx` | Press `/` or Ctrl/⌘+K: `/projects`, `/resume`, `/hire`, `/help`… |
| `src/app/work/[slug]` | Statically generated case-study pages. |
| `docs/AGENT_BRIEF.md` | Conventions shared with the coding agents that built the sections. |
| `docs/BUILD_GUIDE.md` / `.pdf` | How the site is built: tools, architecture, SEO, deployment. Regenerate the PDF with `bash scripts/build-docs-pdf.sh`. |

## Environment
- `NEXT_PUBLIC_SITE_URL` — canonical URL for metadata/sitemap (default `https://redeatkebede.dev`).
- `NEXT_PUBLIC_API_URL` — when set, the contact form and chat lead capture POST to the Phase 2 API; otherwise the form falls back to `mailto:`.

## Visibility rules
Testimonials show only when ≥ 2 have `visible: true`; Blog shows only when a post is `published` (and its nav link appears with it).
