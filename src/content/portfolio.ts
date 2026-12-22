import type { Portfolio } from "./types";

/**
 * PHASE 1 CONTENT — placeholder data.
 * Everything marked `TODO(redeat)` must be replaced with Redeat's real content
 * before launch (see "Content needed from Redeat" in the SRS).
 */

const WHATSAPP_NUMBER = "15555550123"; // TODO(redeat): real number, international format, no "+"
const TELEGRAM_USERNAME = "redeatkebede"; // TODO(redeat)
const GITHUB_USERNAME = "redeatkebede"; // TODO(redeat)
const LINKEDIN_HANDLE = "redeatkebede"; // TODO(redeat)
const EMAIL = "redukebede718@gmail.com";

export const links = {
  email: `mailto:${EMAIL}`,
  whatsapp: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi Redeat")}`,
  telegram: `https://t.me/${TELEGRAM_USERNAME}`,
  github: `https://github.com/${GITHUB_USERNAME}`,
  linkedin: `https://linkedin.com/in/${LINKEDIN_HANDLE}`,
  cv: "/cv/FitsumTafese.pdf", // TODO(redeat): sample CV — replace with her own PDF
};

/** Deterministic pseudo-random contribution grid (placeholder until GitHub API, FR-08). */
function placeholderContributions(weeks = 26): number[][] {
  let seed = 7;
  const rand = () => {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  };
  return Array.from({ length: 7 }, (_, day) =>
    Array.from({ length: weeks }, (_, w) => {
      const r = rand() + (w / weeks) * 0.35 - (day === 0 || day === 6 ? 0.25 : 0);
      return r < 0.35 ? 0 : r < 0.6 ? 1 : r < 0.8 ? 3 : r < 0.95 ? 6 : 10;
    }),
  );
}

export const portfolio: Portfolio = {
  profile: {
    name: "Redeat Kebede",
    firstName: "Redeat",
    lastName: "Kebede",
    title: "Full-Stack Developer", // TODO(redeat)
    greeting: "Hi, I’m",
    tagline: "I build software that helps people.",
    intro: "I design and ship fast, accessible web and mobile products end to end — from the database schema to the last hover state. Based in Virginia, working with teams across the U.S. and beyond.",
    avatarUrl: "/images/me.jpeg",
    avatarAlt: "Redeat Kebede, full-stack developer based in Virginia",
    cvUrl: links.cv,
    availability: "open",
    availabilityLabel: "Open to opportunities",
    location: "Virginia, USA",
    timezone: "America/New_York",
    email: EMAIL,
    yearsExperience: 3, // TODO(redeat)
    projectsShipped: 14, // TODO(redeat)
    currentFocus: "Building accessible, AI-assisted products with Next.js and Node.",
    githubUsername: GITHUB_USERNAME,
  },

  about: {
    heading: "Software that helps",
    story: [
      "As a full-stack developer in Virginia, I care about the small moments that make software feel thoughtful: a clear next step, a fast page, and an interface that meets people where they are. That is the standard I bring to every product I work on.",
      "I work across the stack, from React and Next.js in the browser to Node, PostgreSQL, and cloud infrastructure behind it. I enjoy connecting product decisions, design, accessibility, and engineering into one coherent experience.",
      "When I am not shipping, I am usually learning something new, mentoring another developer, or writing down the ideas that make the next project clearer.",
    ], // TODO(redeat): ~120-word bio in her own words
    values: [
      {
        title: "Useful first",
        body: "Every feature has to earn its place by helping a real person.",
      },
      {
        title: "Accessible by default",
        body: "Keyboard, screen readers, slow networks — designed in, not bolted on.",
      },
      {
        title: "Clear over clever",
        body: "Readable code and honest communication make teams faster.",
      },
    ],
  },

  // TODO(redeat): confirm the services she wants to be hired for
  services: [
    { title: "Web apps", description: "Fast, SEO-friendly products with Next.js and React.", icon: "web" },
    { title: "APIs & backends", description: "Typed Node.js APIs with PostgreSQL and solid tests.", icon: "api" },
    { title: "Mobile apps", description: "Cross-platform iOS and Android with React Native.", icon: "mobile" },
    { title: "Accessibility", description: "WCAG 2.2 audits and fixes that make products usable for everyone.", icon: "accessibility" },
  ],

  socials: [
    { platform: "email", label: "Email", handle: EMAIL, url: links.email, order: 1, visible: true },
    { platform: "whatsapp", label: "WhatsApp", handle: `+${WHATSAPP_NUMBER}`, url: links.whatsapp, order: 2, visible: true },
    { platform: "telegram", label: "Telegram", handle: `@${TELEGRAM_USERNAME}`, url: links.telegram, order: 3, visible: true },
    { platform: "linkedin", label: "LinkedIn", handle: `in/${LINKEDIN_HANDLE}`, url: links.linkedin, order: 4, visible: true },
    { platform: "github", label: "GitHub", handle: `@${GITHUB_USERNAME}`, url: links.github, order: 5, visible: true },
    { platform: "x", label: "X", handle: "@redeat", url: "https://x.com/redeat", order: 6, visible: false }, // TODO(redeat)
    { platform: "instagram", label: "Instagram", handle: "@redeat", url: "https://instagram.com/redeat", order: 7, visible: false }, // TODO(redeat)
    { platform: "dribbble", label: "Dribbble", handle: "redeat", url: "https://dribbble.com/redeat", order: 8, visible: false }, // TODO(redeat)
  ],

  skills: [
    { name: "TypeScript", group: "Frontend", icon: "typescript", order: 1 },
    { name: "React", group: "Frontend", icon: "react", order: 2 },
    { name: "Next.js", group: "Frontend", icon: "nextjs", order: 3 },
    { name: "Tailwind CSS", group: "Frontend", icon: "tailwind", order: 4 },
    { name: "Framer Motion", group: "Frontend", icon: "framer", order: 5 },
    { name: "WCAG 2.2", group: "Frontend", icon: "", order: 6 },
    { name: "Node.js", group: "Backend", icon: "nodejs", order: 1 },
    { name: "Express", group: "Backend", icon: "express", order: 2 },
    { name: "NestJS", group: "Backend", icon: "nestjs", order: 3 },
    { name: "PostgreSQL", group: "Backend", icon: "postgresql", order: 4 },
    { name: "Prisma", group: "Backend", icon: "prisma", order: 5 },
    { name: "GraphQL", group: "Backend", icon: "graphql", order: 6 },
    { name: "Zod", group: "Backend", icon: "zod", order: 7 },
    { name: "React Native", group: "Mobile", icon: "react", order: 1 },
    { name: "Expo", group: "Mobile", icon: "expo", order: 2 },
    { name: "Docker", group: "DevOps", icon: "docker", order: 1 },
    { name: "GitHub Actions", group: "DevOps", icon: "githubactions", order: 2 },
    { name: "Vercel", group: "DevOps", icon: "vercel", order: 3 },
    { name: "Linux", group: "DevOps", icon: "linux", order: 4 },
    { name: "Figma", group: "Design", icon: "figma", order: 1 },
    { name: "Storybook", group: "Design", icon: "storybook", order: 2 },
  ],

  // Sample covers (app UI / code shots) from Unsplash, free under the Unsplash License. TODO(redeat): replace with real screenshots.
  projects: [
    {
      slug: "tena-health",
      title: "Tena Health",
      summary: "Appointment booking and SMS reminders for community clinics.",
      problem: "Clinics lost a third of appointments to no-shows tracked on paper.",
      role: "Lead full-stack developer — product design, API, web app.",
      outcome: "No-shows down 41% in three months across six clinics.",
      body: [
        "Community clinics were managing appointments in notebooks. Patients forgot visits, and staff had no way to remind them at scale.",
        "I designed a lightweight booking flow that works on low-end Android phones, an admin board for reception staff, and an SMS reminder pipeline with English and Spanish templates.",
      ],
      highlights: [
        "Offline-tolerant booking with optimistic UI",
        "English + Spanish SMS templates",
        "Role-based admin dashboard",
      ],
      stack: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "Prisma", "Twilio"],
      coverUrl: "https://images.unsplash.com/photo-1526628953301-3e589a6a8b74",
      coverAlt: "A web dashboard with charts and metrics on a laptop screen",
      liveUrl: "https://example.com",
      repoUrl: "https://github.com/redeatkebede",
      category: "Web",
      year: 2026,
      featured: true,
      order: 1,
      status: "published",
    },
    {
      slug: "market-stall",
      title: "Market Stall",
      summary: "Mobile storefronts that help small local vendors sell online.",
      problem: "Vendors had customers on Telegram but no catalog, cart, or order tracking.",
      role: "Mobile developer — React Native app and Telegram ordering bot.",
      outcome: "120 vendors onboarded; orders per vendor up 2.3×.",
      body: [
        "Most vendors already sold through Telegram chats. Instead of replacing that habit, the app built on it: a catalog vendors manage from their phone and a bot that turns chats into tracked orders.",
      ],
      highlights: [
        "Catalog editing in under a minute",
        "Telegram bot checkout",
      ],
      stack: ["React Native", "Expo", "Node.js", "Telegram Bot API", "PostgreSQL"],
      coverUrl: "https://images.unsplash.com/photo-1767449441925-737379bc2c4d",
      coverAlt: "Mobile app interface screens on a smartphone",
      repoUrl: "https://github.com/redeatkebede",
      category: "Mobile",
      year: 2025,
      featured: true,
      order: 2,
      status: "published",
    },
    {
      slug: "commute-planner",
      title: "Commute Planner",
      summary: "A transit route finder for a growing metro area.",
      problem: "Commuters had no single place to plan trips across buses and rail routes.",
      role: "Frontend developer — map UI, routing UX, performance.",
      outcome: "8k monthly users; LCP 1.6 s on 3G.",
      body: [
        "I built a map-first interface with crowd-sourced stops and a route planner that works well on slow connections and small screens.",
      ],
      highlights: [
        "Vector-tile map tuned for 3G",
        "Fast route search on small screens",
      ],
      stack: ["Next.js", "MapLibre", "TypeScript", "Tailwind CSS"],
      coverUrl: "https://images.unsplash.com/photo-1604357209793-fca5dca89f97",
      coverAlt: "A smartphone showing a navigation map with a route",
      liveUrl: "https://example.com",
      repoUrl: "https://github.com/redeatkebede",
      category: "Web",
      year: 2025,
      featured: true,
      order: 3,
      status: "published",
    },
    {
      slug: "stockline-api",
      title: "Stockline API",
      summary: "Inventory and order API powering three retail apps.",
      problem: "Three apps kept separate stock counts that drifted every day.",
      role: "Backend developer — API design, data model, CI.",
      outcome: "One source of truth; stock mismatches dropped to near zero.",
      body: [
        "A typed REST API with Zod validation, idempotent order endpoints, and a GitHub Actions pipeline with integration tests against PostgreSQL.",
      ],
      highlights: [
        "Idempotent order endpoints",
        "95% test coverage on core flows",
      ],
      stack: ["Node.js", "Express", "Zod", "PostgreSQL", "Docker", "GitHub Actions"],
      coverUrl: "https://images.unsplash.com/photo-1774901128283-64c62117216a",
      coverAlt: "Backend code and terminal output on a computer screen",
      repoUrl: "https://github.com/redeatkebede",
      category: "Backend",
      year: 2024,
      featured: true,
      order: 4,
      status: "published",
    },
    {
      slug: "bridge-design",
      title: "Bridge Design System",
      summary: "An accessible component library for consistent product interfaces.",
      problem: "Product teams rebuilt the same interface patterns with inconsistent behavior.",
      role: "Design engineer — tokens, components, docs.",
      outcome: "Adopted by two product teams; UI build time down about 30%.",
      body: [
        "I created design tokens, accessible React components, and Figma kits that keep product teams aligned from the first wireframe through production.",
      ],
      highlights: [
        "Accessible components with clear states",
        "Figma ↔ code parity",
      ],
      stack: ["React", "TypeScript", "Storybook", "Figma"],
      coverUrl: "https://images.unsplash.com/photo-1558655146-d09347e92766",
      coverAlt: "A monitor showing a design system interface on a desk with plants",
      liveUrl: "https://example.com",
      category: "Design",
      year: 2024,
      featured: true,
      order: 5,
      status: "published",
    },
  ], // TODO(redeat): replace with 3–6 real case studies

  experience: [
    {
      org: "Freelance",
      role: "Full-Stack Developer",
      start: "2024-06",
      end: null,
      description: "Shipped eight web and mobile products for clients in the U.S. and Europe.",
      type: "work",
      location: "Remote",
    },
    {
      org: "Example Tech Inc.",
      role: "Frontend Developer",
      start: "2023-01",
      end: "2024-05",
      description: "Cut dashboard load time by 60% and led the move to TypeScript.",
      type: "work",
      location: "Virginia",
    },
    {
      org: "University Name (TODO)",
      role: "BS, Computer Science",
      start: "2018-10",
      end: "2023-07",
      description: "Studied computer science with a focus on software development and human-centered design.",
      type: "education",
    },
    {
      org: "Women in Tech (TODO)",
      role: "Volunteer Mentor",
      start: "2022-03",
      end: null,
      description: "Mentored 30+ women through their first web development projects.",
      type: "volunteer",
    },
  ], // TODO(redeat)

  // Real quotes only (spec). Section is hidden until at least two are visible.
  // TODO(redeat): PLACEHOLDER quotes — replace with real ones (with permission) before launch.
  testimonials: [
    {
      author: "Jordan Ellis",
      role: "Engineering Manager",
      company: "Example Tech Inc.",
      relationship: "Managed Redeat",
      quote:
        "Redeat cut our dashboard load time by more than half and led our move to TypeScript without slowing the team down. She asks the right questions early, writes code others enjoy reading, and always keeps the user in the room.",
      sourceUrl: "https://linkedin.com/in/redeatkebede",
      visible: true,
    },
    {
      author: "Priya Raman",
      role: "Clinic Operations Lead",
      company: "Tena Health",
      relationship: "Client",
      quote:
        "We came to Redeat with a paper process and a lot of missed appointments. She listened to our front-desk staff, shipped something they actually like using, and our no-shows dropped within weeks.",
      visible: true,
    },
    {
      author: "Marcus Bell",
      role: "Senior Product Designer",
      company: "Bridge Design System",
      relationship: "Worked with Redeat",
      quote:
        "Handing designs to Redeat is a joy. She sweats the details — focus states, empty states, the 360px layout — and turns a Figma file into components the whole team can build on.",
      visible: true,
    },
  ],

  // Phase 2 CMS. Section hidden until at least one post is published.
  posts: [
    {
      slug: "accessible-interfaces",
      title: "Designing accessible interfaces",
      excerpt: "What changes when an interface has to work well for more people.",
      publishedAt: "2026-11-02",
      readingMinutes: 6,
      status: "draft",
    },
  ],

  github: {
    contributions: placeholderContributions(),
    totalLastYear: 812,
    latestRepos: [
      { name: "tena-health", description: "Clinic booking and SMS reminders", language: "TypeScript", stars: 42, url: links.github, updated: "2026-12-14" },
      { name: "bridge-design", description: "Accessible design system", language: "TypeScript", stars: 31, url: links.github, updated: "2026-12-09" },
      { name: "commute-planner", description: "Metro-area route finder", language: "TypeScript", stars: 27, url: links.github, updated: "2026-11-28" },
    ],
  }, // Placeholder until FR-08 (GitHub API via backend, cached 6h)

  knowledgeBase: [
    {
      id: "stack",
      question: "What’s her stack?",
      keywords: ["stack", "tech", "technologies", "skills", "language", "languages", "framework", "react", "next", "node", "use", "tools"],
      answer: "My day-to-day stack is TypeScript, React and Next.js on the front end, Node.js with Express or NestJS, PostgreSQL and Prisma on the back end, and React Native with Expo for mobile. I deploy with Docker, GitHub Actions and Vercel, and I design in Figma.",
      actions: [{ kind: "link", label: "See all skills", href: "#skills" }],
      active: true,
    },
    {
      id: "best-project",
      question: "Show me her best project",
      keywords: ["best", "project", "projects", "work", "portfolio", "case study", "proud", "favorite", "favourite", "built"],
      answer: "I’m proudest of Tena Health — a booking and SMS-reminder system for community clinics. It cut no-shows by 41% in three months across six clinics. I led it end to end: product design, API, and the web app.",
      actions: [
        { kind: "project", label: "Open Tena Health", href: "/work/tena-health" },
        { kind: "link", label: "All projects", href: "/#work" },
      ],
      active: true,
    },
    {
      id: "availability",
      question: "Is she available?",
      keywords: ["available", "availability", "hire", "hiring", "open", "job", "freelance", "contract", "full-time", "full time", "opportunit", "free"],
      answer: "Yes — I’m open to full-time roles and freelance projects, remote or in Virginia/DC area (Eastern Time). The fastest way to reach me is WhatsApp or email.",
      actions: [
        { kind: "whatsapp", label: "WhatsApp", href: links.whatsapp },
        { kind: "email", label: "Email", href: links.email },
        { kind: "cv", label: "Download CV", href: links.cv },
      ],
      active: true,
    },
    {
      id: "contact",
      question: "How do I contact her?",
      keywords: ["contact", "reach", "email", "mail", "message", "talk", "call", "phone", "whatsapp", "telegram", "linkedin", "connect", "touch"],
      answer: "Pick whatever’s easiest for you: WhatsApp, Telegram, or email. You can also use the contact form at the bottom of the page — I usually reply within a day.",
      actions: [
        { kind: "whatsapp", label: "WhatsApp", href: links.whatsapp },
        { kind: "telegram", label: "Telegram", href: links.telegram },
        { kind: "email", label: "Email", href: links.email },
      ],
      active: true,
    },
    {
      id: "location",
      question: "Where is she based?",
      keywords: ["where", "location", "based", "live", "city", "country", "virginia", "usa", "us", "dc", "timezone", "time zone", "remote", "relocate"],
      answer: "I’m based in Virginia (Eastern Time) and work with teams remotely across time zones.",
      active: true,
    },
    {
      id: "experience",
      question: "How much experience does she have?",
      keywords: ["experience", "years", "senior", "junior", "background", "worked", "career", "education", "degree", "university"],
      answer: "I have about three years of professional experience — freelance full-stack work plus a frontend role where I cut dashboard load time by 60%. I studied computer science at University Name (TODO).",
      actions: [
        { kind: "link", label: "See timeline", href: "/#experience" },
        { kind: "cv", label: "Download CV", href: links.cv },
      ],
      active: true,
    },
    {
      id: "cv",
      question: "Can I see her CV?",
      keywords: ["cv", "resume", "résumé", "download", "pdf"],
      answer: "Of course — here’s my latest CV as a PDF.",
      actions: [{ kind: "cv", label: "Download CV", href: links.cv }],
      active: true,
    },
    {
      id: "rates",
      question: "What are her rates?",
      keywords: ["rate", "rates", "price", "pricing", "cost", "charge", "budget", "salary", "quote"],
      answer: "It depends on the scope and timeline. Send me a short description of the project and I’ll come back with an estimate within a day.",
      actions: [{ kind: "email", label: "Email", href: links.email }],
      active: true,
    },
  ], // TODO(redeat): 15–30 FAQ answers in her own voice

  chat: {
    greeting: "Hi! 👋 I’m Redeat’s assistant. Ask me about her work, stack, or availability — I only answer from what she’s approved.",
    suggestions: [
      { label: "What’s her stack?", query: "What's her stack?" },
      { label: "Show me her best project", query: "Show me her best project" },
      { label: "Is she available?", query: "Is she available?" },
      { label: "How do I contact her?", query: "How do I contact her?" },
    ],
    fallback: "I’m not sure about that one — I only know what Redeat has shared with me. Try asking about her projects, skills, or availability, or reach her directly:",
    offTopic: "I’m here to talk about Redeat’s work, so I’ll skip that one. Want to see her projects or get in touch instead?",
  },

  nav: [
    { id: "about", label: "About", href: "/#about" },
    { id: "work", label: "Work", href: "/#work" },
    { id: "experience", label: "Experience", href: "/#experience" },
    { id: "blog", label: "Blog", href: "/#blog" },
    { id: "contact", label: "Contact", href: "/#contact" },
  ],
};

// ---- Selectors (Phase 2: these become API response shapes) ----
export const publishedProjects = portfolio.projects
  .filter((p) => p.status === "published")
  .sort((a, b) => a.order - b.order);
export const visibleSocials = portfolio.socials.filter((s) => s.visible).sort((a, b) => a.order - b.order);
export const visibleTestimonials = portfolio.testimonials.filter((t) => t.visible);
export const publishedPosts = portfolio.posts.filter((p) => p.status === "published");
export const showTestimonials = visibleTestimonials.length >= 2;
export const showBlog = publishedPosts.length > 0;
export const getProject = (slug: string) => publishedProjects.find((p) => p.slug === slug);
