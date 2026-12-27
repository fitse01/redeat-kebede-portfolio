# How the Redeat Kebede Portfolio Is Built

**Live site:** <https://redeat-kebede-portfolio.vercel.app>\
**Phase:** 1, the frontend landing page\
**Last updated:** December 17, 2026

This guide covers how the portfolio was planned, built, styled, optimized for search engines and deployed. It also covers how to change it. It is kept in the codebase at `docs/BUILD_GUIDE.md`, and `docs/BUILD_GUIDE.pdf` is a printable copy.

---

## 1. Overview

The site is a single-page portfolio for **Redeat Kebede**, a full-stack developer based in **Virginia, USA**. It has:

- A landing page with nine sections: Hero, At a glance, About, Skills, Featured work, Experience, Testimonials, Blog (hidden until posts exist) and Contact.
- A detail page for each project at `/work/<slug>`.
- **"Ask Redeat"**, a chat assistant that answers questions about her from a local knowledge base.
- A **command palette** opened with `/`, in a developer-terminal style.
- **Light and dark themes**. Light is the default.
- Real tool logos, accessible markup and a full SEO setup.

All content (text, projects, skills, testimonials and FAQ answers) lives in **one typed file**, `src/content/portfolio.ts`. Updating the site is mostly a matter of editing that file.

---

## 2. Tools and technologies

### 2.1 Core stack

| Tool | Version | Why it's used |
|---|---|---|
| **Next.js** (App Router) | 16.5.3 | Framework: routing, static generation, image optimization, metadata and SEO files |
| **React** | 19.3.1 | UI library |
| **TypeScript** | 5 | Type safety; the content model is fully typed |
| **Tailwind CSS** | 4.3.3 | Styling, configured in CSS (`@theme`, `@utility`) with no config file |
| **motion** (Framer Motion) | 15 | Scroll reveals, the hero ring, the divider draw-in and the marquee. Respects "reduced motion" |
| **lucide-react** | 1.x | Interface icons (arrows, mail, map pin…) |
| **simple-icons** | 16.x | Official brand logos for her tools (React, Next.js, Docker, Figma…) in their brand colors |
| **clsx** | 2.x | Builds conditional class names (the `cn()` helper) |

Next.js settings in `next.config.ts`:

- `cacheComponents: true` and `partialPrefetching: true`, for fast static rendering and prefetching.
- `images.remotePatterns`, which allows project cover images from `images.unsplash.com`.

### 2.2 Quality tools

- **ESLint 10** with `eslint-config-next`: React, hooks and accessibility (jsx-a11y) rules.
- **TypeScript compiler**: `npx tsc --noEmit -p .`
- **Lighthouse**: audits performance, accessibility, best practices and SEO.
- **Chrome** (driven by Claude in Chrome): visual checks in both themes and at 375px phone width.

### 2.3 AI agents used to build it

| Agent | Role |
|---|---|
| **Claude Code** (Claude Opus) | Lead: planning, architecture, most components, integration, QA, SEO and deployment |
| **Codex CLI** | Delegated large mechanical tasks, such as removing the bilingual (i18n) layer across about 20 files |
| **Cursor CLI** | Planned for reviews, but not used because its CLI was not logged in (`cursor-agent login`) |

`docs/AGENT_BRIEF.md` is the shared brief that keeps the agents consistent: brand, tokens and rules.

### 2.4 Hosting and services

| Service | Use |
|---|---|
| **Vercel** | Hosting and CDN. Project `fitsum-tafeses-projects/redeat-kebede-portfolio` |
| **Vercel CLI** (`npx vercel@latest`) | Deploys from the terminal |
| **Vercel MCP** | Lets the AI agent inspect projects, deployments and logs |
| **Unsplash** | Free sample project cover images (Unsplash License), loaded straight from its CDN |
| **Google Fonts via `next/font`** | Geist (body), Instrument Serif (display italic), JetBrains Mono (code). Self-hosted at build time, so no request goes to Google |

---

## 3. Project structure

```text
portfolio/
├── docs/
│   ├── AGENT_BRIEF.md        # Shared rules for AI agents
│   ├── BUILD_GUIDE.md        # This guide
│   └── BUILD_GUIDE.pdf       # Printable copy
├── public/
│   ├── cv/RedeatKebede-CV.pdf  # Her CV (built from scripts/cv/resume.html)
│   └── images/me.jpeg        # Her portrait
├── scripts/
│   └── build-docs-pdf.sh     # Regenerates BUILD_GUIDE.pdf
├── src/
│   ├── app/                  # Routes and SEO files (Next.js App Router)
│   │   ├── layout.tsx        # <html>, fonts, metadata, JSON-LD, theme script
│   │   ├── page.tsx          # Landing page (section order)
│   │   ├── work/[slug]/      # Project case-study pages
│   │   ├── sitemap.ts        # /sitemap.xml
│   │   ├── robots.ts         # /robots.txt
│   │   ├── manifest.webmanifest  # App name, colors and icon
│   │   ├── opengraph-image.png  # Social share image (1200×630)
│   │   ├── apple-icon.png    # iOS home-screen icon
│   │   ├── icon.svg          # Favicon (‹R/›)
│   │   ├── not-found.tsx     # 404 page
│   │   └── globals.css       # Design tokens, themes, utilities
│   ├── components/
│   │   ├── brand/Logo.tsx
│   │   ├── chat/             # ChatDock, CommandPalette, faq-matcher
│   │   ├── layout/           # Navbar, Footer, SkipLink
│   │   ├── sections/         # One file per landing-page section
│   │   ├── ui/               # ToolIcon, BrandIcon, Reveal, dividers…
│   │   └── work/ProjectDetail.tsx
│   ├── content/
│   │   ├── portfolio.ts      # ALL site content (edit this)
│   │   ├── types.ts          # Content data model
│   │   └── ui.ts             # Interface labels
│   └── lib/
│       ├── site.ts           # Site URL and SEO constants
│       ├── theme.tsx         # Light/dark theme provider
│       ├── image-loaders.ts  # Unsplash image loader
│       └── ui-events.ts      # Opens the chat/palette from anywhere
├── next.config.ts
└── package.json
```

---

## 4. How it was built, step by step

### Step 1: Requirements
The work started from a written specification (SRS): eleven sections, the "Ask Redeat" chatbot, the `/` command palette, a theme toggle, accessibility, Lighthouse 90+ and a typed content file. A later revision set these requirements:

- Location is **Virginia, USA**.
- **English only**.
- **Real tool logos**.
- Her photo (`me.jpeg`).
- **Light mode by default**.
- A **gradient hairline** divider instead of the earlier geometric pattern.

### Step 2: Scaffold
- Created with Next.js 16 (App Router, TypeScript, Tailwind v4, ESLint).
- Added `motion`, `lucide-react`, `simple-icons` and `clsx`.
- Agents read the version-matched Next.js docs in `node_modules/next/dist/docs/` before writing code, because version 16 has breaking changes. For example, route `params` is now a Promise.

### Step 3: Content model first
- Defined `src/content/types.ts`, which mirrors the SRS data model: Profile, SocialLink, Skill, Project, Experience, Testimonial, Post, KbEntry and Service.
- Wrote all content in `src/content/portfolio.ts`.
- Unfinished items are marked `TODO(redeat)`.
- Helper selectors filter what is shown: `publishedProjects`, `visibleSocials`, `visibleTestimonials`, `showTestimonials`, `getProject`.

### Step 4: Design system
The design system lives in `src/app/globals.css`.

- **Palette** (matches the Figma file): Pine Ink `#0F1F1C`, Pine Surface `#17302B`, Teal `#2BB39A`, Amber `#F2A93B`, Terracotta `#E0714F`, Sand `#F8F5EF`, Sage `#AFC2BC`.
- **Themes:** `:root` holds the light theme (the default), and `[data-theme="dark"]` overrides it.
- **Semantic tokens:** `bg-bg`, `text-fg`, `bg-elevated`, `text-muted`, `text-link`, `text-highlight` and so on. Components never hard-code colors.
- **Reusable utilities** defined with `@utility`: `container-page`, `section`, `card`, `kicker`, `btn-primary`, `btn-gold`, `btn-ghost`, `chip`, `link-underline`.
- **Contrast:** on the Sand background, links use deep teal `#0E7562`, highlights use burnt amber `#8C5A0A` and muted text uses `#4D615C`, so all pass WCAG AA.

### Step 5: Sections

| Section | File | Highlights |
|---|---|---|
| Hero | `Hero.tsx` | Her photo in a rotating gradient ring; only the ring moves |
| At a glance | `AtAGlance.tsx` | Virginia map with a live Eastern Time clock, tech marquee, GitHub-style activity grid, "How I can help" services tile |
| About | `About.tsx` | Story and a Quick facts card: location, time zone, availability, focus, CV download |
| Skills | `Skills.tsx` | Grouped chips with official logos (`ToolIcon`) |
| Featured work | `FeaturedWork.tsx` | Filter tabs (Web, Mobile, Backend, Design) and case-study cards |
| Experience | `ExperienceTimeline.tsx` | Filterable timeline: work, education, volunteer |
| Testimonials | `Testimonials.tsx` | Quote cards with initials avatars. Shown when at least 2 are visible |
| Contact | `Contact.tsx` | Validated form and quick-connect cards |

### Step 6: Interactive features
- **Ask Redeat chat** (`ChatDock.tsx` and `faq-matcher.ts`):
  - Scores keywords against the knowledge base in `portfolio.ts`, with no external AI needed.
  - Handles greetings and redirects off-topic questions.
  - Offers action buttons and rate-limits itself to 20 messages per hour.
- **Command palette** (`CommandPalette.tsx`):
  - Opens with `/` or Ctrl/⌘+K.
  - Commands such as `/projects`, `/resume`, `/hire` and `/help` jump to sections or open the CV, and it can toggle the theme and open the chat. There is also an easter egg, `/coffee`.
- **Contact form:**
  - If `NEXT_PUBLIC_API_URL` is set, it posts to the Phase 2 backend.
  - Otherwise it opens the visitor's mail app with a pre-filled draft.

### Step 7: Real tool logos
- `ToolIcon.tsx` maps each skill's `icon` key to its official Simple Icons logo, in brand color.
- Near-black logos (Next.js, Vercel, Express, Prisma) use `currentColor`, so they stay visible in dark mode.
- `BrandIcon.tsx` does the same for the social platforms.

### Step 8: Theme
- `src/lib/theme.tsx` stores the visitor's choice in `localStorage`.
- A small inline script in `<head>` applies the theme before the first paint, so dark-mode visitors never see a flash of the light theme.

### Step 9: Images
- **Her portrait:** `next/image` with `priority`, served as AVIF or WebP.
- **Project covers:** free Unsplash images of real app interfaces and code. A custom loader (`src/lib/image-loaders.ts`) requests the right size directly from Unsplash's CDN.
- Every image has descriptive alt text.

### Step 10: Accessibility
- Skip link, semantic landmarks, one `<h1>`, and one `<h2>` per section.
- Keyboard-operable tabs, dialogs and palette, with visible focus rings.
- ARIA labels on icon-only buttons.
- `prefers-reduced-motion` turns off animation.
- Lighthouse accessibility score: **100**.

### Step 11: SEO
See section 5.

### Step 12: Testing and deployment
See sections 6 and 7.

---

## 5. SEO, in detail

Goals:
- Rank first for **"Redeat Kebede"**.
- Compete over time for **"full-stack developer Virginia"** and **"Next.js / React developer Virginia"**.

### 5.1 One source of truth: `src/lib/site.ts`
- `SITE_URL` comes from `NEXT_PUBLIC_SITE_URL`, and defaults to `https://redeat-kebede-portfolio.vercel.app`. When a custom domain is added, set the variable in Vercel and every canonical link, the sitemap and the structured data update together.
- `isProduction` is true only on production. Preview deployments are `noindex`, so they never compete with the real site.
- `SEO_TITLE` and `SEO_DESCRIPTION` hold the shared title and description.
- `VERIFIED_PROFILES` lists her **real** LinkedIn, GitHub and other profile URLs for structured data. It is deliberately empty until those are confirmed.
- `jsonLd()` serializes structured data safely, escaping `<` as the Next.js guide recommends.

### 5.2 Metadata (`src/app/layout.tsx`)
- **Title:** "Redeat Kebede — Full-Stack Developer in Virginia". Other pages use the template `%s | Redeat Kebede`.
- **Description:** about 150 characters covering her name, role, Virginia and her main technologies.
- **Keywords:** name variants plus location and technology terms.
- **Canonical URL** on every page.
- **Robots:** index and follow, with `max-image-preview: large` and `max-snippet: -1` so Google can show big previews and full snippets.
- **Open Graph** (`type: profile`, first and last name) and a **Twitter/X** large-image card for social sharing.
- **Verification:** `NEXT_PUBLIC_GSC_VERIFICATION` (Google) and `NEXT_PUBLIC_BING_VERIFICATION` (Bing) are read from environment variables.

### 5.3 Structured data (JSON-LD)
- **Home page:** a `@graph` containing:
  - `WebSite`.
  - `ProfilePage`, whose main entity is her.
  - `Person`: name, given and family name, job title, photo, Virginia address, skills (`knowsAbout`) and, once filled in, `sameAs` profiles.
- **Project pages:** `CreativeWork` (title, description, cover, stack, year, author = her) and a `BreadcrumbList` (Home → Work → Project).

These help Google understand who she is and link her name to the site.

### 5.4 Crawl files
| URL | Source | Contents |
|---|---|---|
| `/sitemap.xml` | `sitemap.ts` | Home and all 5 project pages, with last-modified dates and image entries |
| `/robots.txt` | `robots.ts` | Allows everything except `/api/` and points to the sitemap. Previews block everything |
| `/manifest.webmanifest` | `manifest.webmanifest` | App name, colors and icon |
| `/opengraph-image.png` | `opengraph-image.png` | 1200×630 share card |
| `/apple-icon.png` | `apple-icon.png` | 180×180 home-screen icon |

### 5.5 On-page signals
- The `<h1>` reads "Hi, I'm **Redeat Kebede**", with her full name visible.
- Her photo's alt text: "Redeat Kebede, full-stack developer based in Virginia".
- The About text mentions "full-stack developer in Virginia".
- Project pages have their own titles ("ChatGPT Clone | Case study"), descriptions mentioning her name and stack, and their own canonical URLs.

### 5.6 Performance (a ranking factor)
- Static pre-rendering and the Vercel CDN.
- Self-hosted fonts and optimized images.
- Zero layout shift (CLS 0).
- Largest content appears in about 1.5 s.

### 5.7 Live Lighthouse results (December 17, 2026)
| SEO | Accessibility | Best practices | Performance |
|---|---|---|---|
| **100** | **100** | **100** | 80–94 (varies by run) |

Performance varies because of JavaScript blocking time while the page becomes interactive. A planned improvement is to load the chat and command palette on demand.

### 5.8 Off-site steps (needed to rank)
1. **Google Search Console:**
   - Add the site and verify it with the HTML tag, using `NEXT_PUBLIC_GSC_VERIFICATION`.
   - Submit `/sitemap.xml` and request indexing.
2. **Bing Webmaster Tools:** the same steps, using `NEXT_PUBLIC_BING_VERIFICATION`.
3. **Real profiles:** add her real profile URLs to `VERIFIED_PROFILES` and to `socials` in `portfolio.ts`.
4. **Backlinks:** link the site from her LinkedIn, GitHub profile README, articles (Dev.to, Medium) and CV.
5. **Real content:** replace the placeholder content before promoting the site.
6. **Optional custom domain** (for example redeatkebede.com): set `NEXT_PUBLIC_SITE_URL` and redeploy.

---

## 6. Quality checks

Run these before every deploy:

```bash
npx tsc --noEmit -p .   # types
npx eslint src          # lint + accessibility rules
npm run build           # production build (15 static routes)
```

Manual and automated checks used during the build:

- Both themes, and the theme surviving a page reload.
- No horizontal overflow at 375px width.
- All images load, and the chat answers correctly.
- Live HTML checks for the canonical link, robots, sitemap and JSON-LD (parsed with Python).
- Lighthouse on the live URL.

---

## 7. Deployment (Vercel)

- **Project:** `fitsum-tafeses-projects/redeat-kebede-portfolio`, linked locally through `.vercel/`.
- **Production URL:** https://redeat-kebede-portfolio.vercel.app

```bash
npx vercel@latest login          # once per machine
npx vercel@latest deploy         # preview (login-protected, noindex)
npx vercel@latest deploy --prod  # update the public site
```

Environment variables (set in Vercel → Project → Settings → Environment Variables):

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Public address (custom domain later) |
| `NEXT_PUBLIC_GSC_VERIFICATION` | Google Search Console code |
| `NEXT_PUBLIC_BING_VERIFICATION` | Bing Webmaster code |
| `NEXT_PUBLIC_API_URL` | Phase 2 backend for the contact form and chat leads |

`.vercel/` and `.env*` files are git-ignored and must never be committed.

---

## 8. How to update content

Almost everything is in `src/content/portfolio.ts`:

| To change… | Edit |
|---|---|
| Name, title, intro, location, availability | `profile` |
| Social links and WhatsApp/Telegram handles | constants at the top and `socials` |
| CV | replace the file in `public/cv/` and update `links.cv` |
| Skills (with logos) | `skills`; `icon` is a key in `ToolIcon.tsx`, or empty for a text-only chip |
| Projects | `projects`; set `status: "published"` to show one. Cover images go in `coverUrl` and `coverAlt` |
| Experience | `experience` |
| Testimonials | `testimonials`; set `visible: false` to hide one. At least 2 must be visible for the section to show |
| Chat answers and suggestions | `knowledgeBase` (entries with keywords) and `chat` |
| Services tile | `services` |

Search the codebase for `TODO(redeat)` to find every placeholder that still needs real content. After editing, run the checks in section 6 and deploy with `--prod`.

---

## 9. Placeholders still to replace before launch

- **CV:** `public/cv/RedeatKebede-CV.pdf` is generated from `scripts/cv/resume.html`. Add her education and work history there, then run `npm run build:cv`.
- **Testimonials:** the three quotes are placeholders. Use real ones, with permission.
- **Contact handles:** the WhatsApp number (`+1 555-555-0123`) and the Telegram, GitHub and LinkedIn handles are placeholders.
- **Projects:** project text and the Unsplash cover images should become her real case studies and screenshots.
- **Background:** experience entries, bio, years of experience and project counts are placeholders.
- **Structured data:** `VERIFIED_PROFILES` in `src/lib/site.ts` is empty.

---

## 10. Phase 2 (planned)

- A backend API (`NEXT_PUBLIC_API_URL`) for contact messages and chat leads.
- An admin area for editing content, so updates no longer need code changes.
- An optional blog. The section appears automatically once a post is published.

---

## Regenerating the PDF

```bash
bash scripts/build-docs-pdf.sh
```

The script converts this Markdown to styled HTML and prints it to `docs/BUILD_GUIDE.pdf` with headless Chrome.

## Deploying to shared hosting (Hostinger)

Shared hosting serves plain files through Apache and does not run a Next.js server, so the site is exported as static HTML.

```bash
SITE_URL=https://redeatkebede.com npm run export:static
```

`scripts/export-static.mjs` builds with `STATIC_EXPORT=1`. In that mode `next.config.ts` turns on `output: "export"` and `trailingSlash`, turns off Cache Components, Partial Prefetching and the image optimizer, and builds only `.tsx` routes. The script then writes `robots.txt`, `sitemap.xml` and an Apache `.htaccess` (HTTPS and www redirects, 404 page, caching), and zips everything into `portfolio-static.zip`.

Upload the zip into `public_html/` with Hostinger's File Manager and extract it there, so `index.html` sits directly in `public_html/`. The Vercel build (`npm run build`) is unchanged.

## Contact form email (EmailJS)

The contact form sends messages to redukebede718@gmail.com through EmailJS (free plan, 200 emails a month). It works on Vercel and on Hostinger because the browser calls EmailJS directly; there is no server.

- Code: `src/lib/contact-email.ts`. The Service ID, Template ID and Public Key live there (env overrides: `NEXT_PUBLIC_EMAILJS_SERVICE_ID`, `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID`, `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY`, optional `NEXT_PUBLIC_EMAILJS_AUTOREPLY_TEMPLATE_ID`). These are public by design. The EmailJS private key is never used in this project.
- Spam protection: a hidden honeypot field and a 3 second minimum before a message can be sent.
- Email designs: `docs/email-templates/notification.html` (to Redeat) and `docs/email-templates/auto-reply.html` (to the visitor). Paste each into the EmailJS template code editor; the settings to use are in the comment at the top of each file.
- Template variables sent: `name`, `email`, `reply_to`, `subject`, `message`, `sent_at` (plus `from_name`, `from_email`, `title`, `time` for EmailJS's default template).

## Regenerating assets

- `npm run build:cv` exports her one-page CV to `public/cv/RedeatKebede-CV.pdf`.
- `npm run build:covers` renders the project cover mockups in `scripts/covers/` to `public/images/work/`.
- `npm run check:dashes` fails if an em or en dash appears in the source or the static export.

