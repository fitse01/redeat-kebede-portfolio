# Redeat Kebede | Portfolio

Personal portfolio of **Redeat Kebede**, a full-stack developer based in Virginia, USA.

**Live site:** [redeatkebede.com](https://redeatkebede.com) · Mirror: [redeat-kebede-portfolio.vercel.app](https://redeat-kebede-portfolio.vercel.app)

![Social preview](src/app/opengraph-image.png)

## Features

- **Landing page** with hero, at-a-glance stats, about, skills with official tool logos, projects, experience timeline, testimonials and contact.
- **Case study pages** for each project at `/work/<slug>/` (ChatGPT Clone, Netflix Clone, Garage App, Amazon Clone).
- **Contact form** that emails Redeat directly through [EmailJS](https://www.emailjs.com), with a branded notification and an auto-reply. No backend needed.
- **Chat assistant and command palette** (`Ctrl/Cmd + K`) that answer common questions from approved content.
- **Light and dark themes**, light by default, with a teal and amber palette.
- **Downloadable CV** generated from HTML (`public/cv/RedeatKebede-CV.pdf`).
- **SEO**: metadata, Open Graph image, JSON-LD (Person, WebSite, CreativeWork, Breadcrumbs), sitemap and robots.
- **Accessible**: semantic headings, keyboard navigation, visible focus rings, reduced-motion support.
- **Two deploy targets**: Vercel (Next.js server) and plain static hosting such as Hostinger.

## Tech stack

| Area | Tools |
| --- | --- |
| Framework | Next.js 16 (App Router), React 19, TypeScript |
| Styling | Tailwind CSS v4, Motion (animations) |
| Icons | lucide-react, simple-icons |
| Email | EmailJS REST API |
| Hosting | Vercel, Hostinger (static export) |

## Getting started

Requirements: Node.js 20 or newer, npm, and Google Chrome or Chromium (only for the CV, cover and docs scripts).

```bash
git clone https://github.com/Redumaritclass223/redeat-kebede-portfolio.git
cd redeat-kebede-portfolio
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Production build (used by Vercel) |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |
| `SITE_URL=https://redeatkebede.com npm run export:static` | Build a static version into `out/` and `portfolio-static.zip` for shared hosting |
| `npm run build:cv` | Export the CV from `scripts/cv/resume.html` to `public/cv/RedeatKebede-CV.pdf` |
| `npm run build:covers` | Render the project cover mockups in `scripts/covers/` to `public/images/work/` |
| `npm run check:dashes` | Fail if an em or en dash appears in the source or static export |

## Project structure

```
src/
  app/                 Routes, layout, metadata, sitemap, robots, icons, OG image
    work/[slug]/       Case study pages
  components/
    sections/          Landing page sections (Hero, About, Work, Contact, ...)
    chat/              Chat assistant and command palette
    ui/, layout/       Shared UI pieces, navbar, footer
  content/
    portfolio.ts       All site content: profile, links, projects, skills, FAQ
    types.ts           Content types
  lib/
    contact-email.ts   EmailJS contact form delivery
    site.ts            Site URL and SEO constants
public/
  images/              Portrait and project covers
  cv/                  Generated CV
scripts/               Static export, CV, covers and checks
docs/
  BUILD_GUIDE.md/.pdf  Detailed guide to how the site is built
  email-templates/     HTML designs for the EmailJS templates
```

## Editing content

Almost everything on the site comes from **`src/content/portfolio.ts`**: contact links, bio, skills, projects, experience, testimonials and chat answers. Edit it and the pages update. Items still waiting on real details are marked `TODO(redeat)`.

To add a project, add an entry to `projects` with a unique `slug` and a cover image in `public/images/work/`. Its case study page, sitemap entry and structured data are created automatically.

## Contact form (EmailJS)

The form posts to the EmailJS REST API from the browser, so it works on any host.

1. Create a free EmailJS account and connect a Gmail service.
2. Create a template from `docs/email-templates/notification.html` (sent to Redeat) and, optionally, one from `auto-reply.html` linked in the template's **Auto-Reply** tab. The settings for each are in the comment at the top of the file.
3. Put the IDs in `src/lib/contact-email.ts`, or set them as environment variables:

```bash
NEXT_PUBLIC_EMAILJS_SERVICE_ID=service_xxxxxxx
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=template_xxxxxxx
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=xxxxxxxxxxxxxxxxx
```

These values are public by design. **Never put the EmailJS private key in this project.** Spam protection: a hidden honeypot field and a minimum time before sending.

## Deployment

**Vercel:** import the repo or run `npx vercel deploy --prod`. Set `NEXT_PUBLIC_SITE_URL=https://redeatkebede.com` so canonical URLs point to the main domain.

**Hostinger or any static host:**

```bash
SITE_URL=https://redeatkebede.com npm run export:static
```

Upload `portfolio-static.zip` into `public_html`, extract it there so `index.html` sits directly in `public_html`, then delete the zip. The export includes an `.htaccess` with HTTPS and www redirects, a 404 page and cache headers.

## More documentation

See [`docs/BUILD_GUIDE.md`](docs/BUILD_GUIDE.md) (also as [PDF](docs/BUILD_GUIDE.pdf)) for a full walkthrough of the architecture, design system, SEO and deployment.

## Contact

- Email: [redukebede718@gmail.com](mailto:redukebede718@gmail.com)
- LinkedIn: [redu-kebede](https://www.linkedin.com/in/redu-kebede-9298a9442/)
- GitHub: [@Redumaritclass223](https://github.com/Redumaritclass223)

© Redeat Kebede. The code is shared for reference; the personal content, photo and CV belong to Redeat.
