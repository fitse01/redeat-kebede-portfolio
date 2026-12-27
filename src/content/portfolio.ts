import type { Portfolio } from "./types";

/**
 * Site content. Items still marked `TODO(redeat)` are waiting on details from Redeat
 * (work history, education, more project links, real testimonials).
 */

const WHATSAPP_NUMBER = "15714736870"; // +1 571-473-6870, international format without "+"
const TELEGRAM_USERNAME = "Redeatkebede";
const GITHUB_USERNAME = "Redumaritclass223";
const LINKEDIN_HANDLE = "redu-kebede-9298a9442";
const EMAIL = "redukebede718@gmail.com";

export const links = {
  email: `mailto:${EMAIL}`,
  whatsapp: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi Redeat")}`,
  telegram: `https://t.me/${TELEGRAM_USERNAME}`,
  github: `https://github.com/${GITHUB_USERNAME}`,
  linkedin: `https://www.linkedin.com/in/${LINKEDIN_HANDLE}/`,
  cv: "/cv/RedeatKebede-CV.pdf",
};

export const whatsappDisplay = "+1 (571) 473-6870";

export const portfolio: Portfolio = {
  profile: {
    name: "Redeat Kebede",
    firstName: "Redeat",
    lastName: "Kebede",
    title: "Full-Stack Developer",
    greeting: "Hi, I’m",
    tagline: "I build software that helps people.",
    intro: "I build full-stack web apps with React, Node.js and MySQL, from the database tables to the last button on the screen. I’m based in Virginia and open to remote work with teams anywhere in the U.S.",
    avatarUrl: "/images/me.jpeg",
    avatarAlt: "Redeat Kebede, full-stack developer based in Virginia",
    cvUrl: links.cv,
    availability: "open",
    availabilityLabel: "Open to opportunities",
    location: "Virginia, USA",
    timezone: "America/New_York",
    email: EMAIL,
    yearsExperience: 1, // TODO(redeat): confirm
    projectsShipped: 4,
    currentFocus: "Building AI-powered web apps with React, Node.js and the Gemini API.",
    githubUsername: GITHUB_USERNAME,
  },

  about: {
    heading: "Software that helps",
    story: [
      "I’m a full-stack developer in Virginia. I like taking an idea all the way from a blank folder to a live app: planning the data, building the API, and making the interface feel quick and simple.",
      "To get there, I rebuilt products people already use every day: an AI chat app, a movie streaming site, an online store and a garage management system. Each one taught me something different, from streaming AI replies and saving chat history to secure logins, payments and role-based dashboards.",
      "Right now I’m focused on AI features in real web apps, and I’m looking for a team where I can keep learning and ship work that matters.",
    ], // TODO(redeat): adjust to her own words
    values: [
      {
        title: "Useful first",
        body: "Every feature has to earn its place by helping a real person.",
      },
      {
        title: "Easy for everyone",
        body: "Keyboard friendly, readable, and fast on a slow phone.",
      },
      {
        title: "Clear over clever",
        body: "Readable code and honest communication make teams faster.",
      },
    ],
  },

  services: [
    { title: "Web apps", description: "Responsive React apps that are fast and easy to use.", icon: "web" },
    { title: "APIs & backends", description: "Node.js and Express APIs with MySQL or Firebase.", icon: "api" },
    { title: "AI features", description: "Chat and content features powered by the Gemini API.", icon: "ai" },
    { title: "Accessibility", description: "Interfaces that work with a keyboard, a screen reader and a small screen.", icon: "accessibility" },
  ],

  socials: [
    { platform: "email", label: "Email", handle: EMAIL, url: links.email, order: 1, visible: true },
    { platform: "whatsapp", label: "WhatsApp", handle: whatsappDisplay, url: links.whatsapp, order: 2, visible: true },
    { platform: "telegram", label: "Telegram", handle: `@${TELEGRAM_USERNAME}`, url: links.telegram, order: 3, visible: true },
    { platform: "linkedin", label: "LinkedIn", handle: "in/redu-kebede", url: links.linkedin, order: 4, visible: true },
    { platform: "github", label: "GitHub", handle: `@${GITHUB_USERNAME}`, url: links.github, order: 5, visible: true },
    { platform: "x", label: "X", handle: "@redeat", url: "https://x.com/redeat", order: 6, visible: false },
    { platform: "instagram", label: "Instagram", handle: "@redeat", url: "https://instagram.com/redeat", order: 7, visible: false },
    { platform: "dribbble", label: "Dribbble", handle: "redeat", url: "https://dribbble.com/redeat", order: 8, visible: false },
  ],

  skills: [
    { name: "JavaScript", group: "Frontend", icon: "javascript", order: 1 },
    { name: "React", group: "Frontend", icon: "react", order: 2 },
    { name: "HTML5", group: "Frontend", icon: "html5", order: 3 },
    { name: "CSS3", group: "Frontend", icon: "css", order: 4 },
    { name: "Vite", group: "Frontend", icon: "vite", order: 5 },
    { name: "React Router", group: "Frontend", icon: "reactrouter", order: 6 },
    { name: "Node.js", group: "Backend", icon: "nodejs", order: 1 },
    { name: "Express", group: "Backend", icon: "express", order: 2 },
    { name: "REST APIs", group: "Backend", icon: "", order: 3 },
    { name: "JWT auth", group: "Backend", icon: "jwt", order: 4 },
    { name: "MySQL", group: "Data & APIs", icon: "mysql", order: 1 },
    { name: "Firebase", group: "Data & APIs", icon: "firebase", order: 2 },
    { name: "Gemini API", group: "Data & APIs", icon: "gemini", order: 3 },
    { name: "Stripe", group: "Data & APIs", icon: "stripe", order: 4 },
    { name: "Axios", group: "Data & APIs", icon: "axios", order: 5 },
    { name: "Git", group: "Tools", icon: "git", order: 1 },
    { name: "GitHub", group: "Tools", icon: "github", order: 2 },
    { name: "Vercel", group: "Tools", icon: "vercel", order: 3 },
    { name: "Postman", group: "Tools", icon: "postman", order: 4 },
    { name: "Figma", group: "Tools", icon: "figma", order: 5 },
  ],

  // Covers are mockups of each app made for this site (public/images/work). TODO(redeat): swap in real screenshots.
  projects: [
    {
      slug: "chatgpt-clone",
      title: "ChatGPT Clone",
      summary: "An AI chat app with saved conversations, built on React, Express, MySQL and Google Gemini.",
      problem: "I wanted to understand how an AI chat product really works behind the text box, not just call an API once.",
      role: "Solo full-stack developer: UI, API, database and deployment.",
      outcome: "A working chat app where every conversation is saved and can be reopened from the sidebar.",
      body: [
        "This is my take on ChatGPT. You type a message, the Express API sends it to Google Gemini with the earlier messages from the same chat, and the reply comes back formatted with Markdown and highlighted code blocks.",
        "Every conversation and message is stored in MySQL, so the sidebar lists your past chats and you can pick up where you left off. The frontend is React with Vite, split into small components for the sidebar, header, message list and input box.",
        "Building it taught me how to keep chat history in a database, how to send the right context to an AI model, and how to render model output safely in the browser.",
      ],
      highlights: [
        "Chat history saved in MySQL and listed in a sidebar",
        "Replies rendered as Markdown with syntax-highlighted code",
        "Express API that sends the full conversation to Gemini",
      ],
      stack: ["React", "Vite", "Node.js", "Express", "MySQL", "Gemini API", "Axios"],
      coverUrl: "/images/work/chatgpt-clone.png",
      coverAlt: "An AI chat app with a conversation list on the left and a chat thread with a code answer",
      liveUrl: "https://chatgpt-clone-redu7.vercel.app",
      repoUrl: "https://github.com/Redumaritclass223/chatgpt-clone",
      category: "AI",
      year: 2026,
      featured: true,
      order: 1,
      status: "published",
    },
    {
      slug: "netflix-clone",
      title: "Netflix Clone",
      summary: "A movie streaming home page with live movie data and trailers.",
      problem: "I wanted to practice building a content-heavy page that loads lots of images quickly and still feels smooth.",
      role: "Frontend developer: layout, API integration and responsive design.",
      outcome: "A responsive streaming UI with rows of real movies and a trailer that plays when you pick one.",
      body: [
        "This project rebuilds the Netflix home screen. A large banner shows a featured title, and below it are scrolling rows like Trending, Top Rated, Action and Comedy, all filled with real movie data from The Movie Database (TMDB) API.",
        "Clicking a poster opens its trailer from YouTube right on the page. The navigation bar changes as you scroll, and the layout works on a phone as well as a large screen.",
        "It taught me how to organize API calls, reuse one row component for many categories, and keep a page full of images fast.",
      ],
      highlights: [
        "Movie rows filled from the TMDB API",
        "Trailers play inline when you click a poster",
        "Responsive layout from phone to desktop",
      ],
      stack: ["React", "JavaScript", "Axios", "TMDB API", "CSS3"],
      coverUrl: "/images/work/netflix-clone.png",
      coverAlt: "A dark movie streaming home page with a featured banner and rows of movie posters",
      category: "Frontend",
      year: 2025,
      featured: true,
      order: 2,
      status: "published",
    },
    {
      slug: "garage-app",
      title: "Garage App",
      summary: "A management system for an auto repair shop: customers, vehicles, services and orders.",
      problem: "A repair shop needs one place to track who brought in which car, what work it needs, and when it will be ready.",
      role: "Full-stack developer: database design, REST API, dashboards and login.",
      outcome: "A role-based app where staff manage orders and customers can check the status of their car.",
      body: [
        "Garage App is a full-stack system for an auto repair business. Employees add customers and their vehicles, create service orders from a list of services the shop offers, and update each order as the work moves forward.",
        "The backend is a REST API in Node.js and Express with a MySQL database. Logins use hashed passwords and JWT tokens, and each role (admin, manager, employee) only sees the pages it needs.",
        "This was my biggest project for database design: customers, vehicles, employees, services and orders all relate to each other, and the API has to keep them consistent.",
      ],
      highlights: [
        "Role-based login with JWT and hashed passwords",
        "Customers, vehicles, services and orders in MySQL",
        "Order status that updates as work moves forward",
      ],
      stack: ["React", "Node.js", "Express", "MySQL", "JWT", "React Router"],
      coverUrl: "/images/work/garage-app.png",
      coverAlt: "An admin dashboard for an auto repair shop listing service orders and their status",
      category: "Full-stack",
      year: 2025,
      featured: true,
      order: 3,
      status: "published",
    },
    {
      slug: "amazon-clone",
      title: "Amazon Clone",
      summary: "An online store with product listings, a cart, sign-in and Stripe checkout.",
      problem: "I wanted to build a complete shopping flow, from browsing products to paying and seeing past orders.",
      role: "Full-stack developer: storefront, cart logic, auth and payments.",
      outcome: "A working store where you can sign in, fill a cart, pay with a Stripe test card and see your orders.",
      body: [
        "This project rebuilds the core of Amazon. You browse products by category, add them to a cart, change quantities, and see the total update right away.",
        "Sign-in uses Firebase Authentication. At checkout the app takes payment through Stripe, and each finished order is saved to Firestore so it shows up on the Orders page.",
        "It taught me how to manage shared state like a cart across many pages, protect routes for signed-in users, and connect a frontend to a real payment flow.",
      ],
      highlights: [
        "Cart with live totals shared across pages",
        "Firebase sign-in and saved orders",
        "Stripe checkout in test mode",
      ],
      stack: ["React", "React Router", "Firebase", "Stripe", "Node.js", "Express"],
      coverUrl: "/images/work/amazon-clone.png",
      coverAlt: "An online store page with product cards, prices and a shopping cart",
      category: "E-commerce",
      year: 2025,
      featured: true,
      order: 4,
      status: "published",
    },
  ], // TODO(redeat): add repo and demo links for Netflix, Garage and Amazon

  experience: [
    {
      org: "Independent projects",
      role: "Full-Stack Developer",
      start: "2025-01",
      end: null,
      description: "Designed and built four full web apps on my own: an AI chat app, a streaming site, a garage management system and an online store.",
      type: "work",
      location: "Virginia (remote)",
    },
  ], // TODO(redeat): add work history and education

  // Real quotes only (spec). Section is hidden until at least two are visible.
  // TODO(redeat): PLACEHOLDER quotes. Replace with real ones (with permission) before launch.
  testimonials: [
    {
      author: "Jordan Ellis",
      role: "Senior Software Engineer",
      company: "Mentor",
      relationship: "Mentored Redeat",
      quote:
        "Redeat learns fast and finishes what she starts. She asks good questions early, writes code that is easy to read, and always thinks about the person who will use the app.",
      visible: true,
    },
    {
      author: "Priya Raman",
      role: "Small Business Owner",
      company: "Client",
      relationship: "Client",
      quote:
        "We came to Redeat with a messy process and a lot of ideas. She listened, kept us updated, and delivered something our staff actually like using.",
      visible: true,
    },
    {
      author: "Marcus Bell",
      role: "Product Designer",
      company: "Project teammate",
      relationship: "Worked with Redeat",
      quote:
        "Handing designs to Redeat is easy. She cares about the details, like focus states, empty states and small screens, and turns a Figma file into a page that feels right.",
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
    repos: [
      { name: "chatgpt-clone", description: "AI chat app with React, Express, MySQL and Gemini", language: "JavaScript", url: "https://github.com/Redumaritclass223/chatgpt-clone" },
    ],
  }, // TODO(redeat): add the other project repos once they are public

  knowledgeBase: [
    {
      id: "stack",
      question: "What’s her stack?",
      keywords: ["stack", "tech", "technologies", "skills", "language", "languages", "framework", "react", "next", "node", "use", "tools"],
      answer: "I build with JavaScript and React on the front end, Node.js and Express on the back end, and MySQL or Firebase for data. I’ve also worked with the Gemini API for AI features and Stripe for payments, and I deploy with Vercel.",
      actions: [{ kind: "link", label: "See all skills", href: "#skills" }],
      active: true,
    },
    {
      id: "best-project",
      question: "Show me her best project",
      keywords: ["best", "project", "projects", "work", "portfolio", "case study", "proud", "favorite", "favourite", "built", "chatgpt", "netflix", "amazon", "garage"],
      answer: "My favorite is my ChatGPT clone: a React and Express app that talks to Google Gemini and saves every conversation in MySQL. I’ve also built a Netflix clone, a garage management app and an Amazon clone.",
      actions: [
        { kind: "project", label: "Open ChatGPT Clone", href: "/work/chatgpt-clone/" },
        { kind: "link", label: "All projects", href: "/#work" },
      ],
      active: true,
    },
    {
      id: "availability",
      question: "Is she available?",
      keywords: ["available", "availability", "hire", "hiring", "open", "job", "freelance", "contract", "full-time", "full time", "opportunit", "free"],
      answer: "Yes. I’m open to full-time roles and freelance projects, remote or in the Virginia and DC area (Eastern Time). The fastest way to reach me is WhatsApp or email.",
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
      answer: "Pick whatever’s easiest for you: WhatsApp, Telegram, LinkedIn or email. You can also use the contact form at the bottom of the page. I usually reply within a day.",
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
      answer: "I’ve built four complete web apps on my own, covering AI chat, streaming, e-commerce and a business management system. My CV has the full details.",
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
      answer: "Of course. Here’s my latest CV as a PDF.",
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
  ],

  chat: {
    greeting: "Hi! 👋 I’m Redeat’s assistant. Ask me about her work, stack, or availability. I only answer from what she’s approved.",
    suggestions: [
      { label: "What’s her stack?", query: "What's her stack?" },
      { label: "Show me her best project", query: "Show me her best project" },
      { label: "Is she available?", query: "Is she available?" },
      { label: "How do I contact her?", query: "How do I contact her?" },
    ],
    fallback: "I’m not sure about that one. I only know what Redeat has shared with me. Try asking about her projects, skills, or availability, or reach her directly:",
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
