/**
 * Typed content model for the landing page.
 * Mirrors the SRS data model (profile, social_link, project, skill, experience,
 * testimonial, post, kb_entry) so Phase 2 can swap this file for
 * GET /api/public/portfolio without touching components.
 */

export type Availability = "open" | "busy" | "unavailable";

export type SocialPlatform =
  | "email"
  | "whatsapp"
  | "telegram"
  | "github"
  | "linkedin"
  | "x"
  | "instagram"
  | "dribbble";

export interface SocialLink {
  platform: SocialPlatform;
  label: string;
  /** Human readable handle, e.g. "@redeat" or the email address */
  handle: string;
  url: string;
  order: number;
  visible: boolean;
}

export interface Profile {
  name: string;
  firstName: string;
  lastName: string;
  title: string;
  greeting: string;
  tagline: string;
  intro: string;
  avatarUrl: string;
  avatarAlt: string;
  cvUrl: string;
  availability: Availability;
  availabilityLabel: string;
  location: string;
  timezone: string;
  email: string;
  yearsExperience: number;
  projectsShipped: number;
  currentFocus: string;
  githubUsername: string;
}

export type ServiceIcon = "web" | "api" | "mobile" | "accessibility";

export interface Service {
  title: string;
  description: string;
  icon: ServiceIcon;
}

export interface About {
  heading: string;
  story: string[];
  values: { title: string; body: string }[];
}

export type SkillGroup = "Frontend" | "Backend" | "Mobile" | "DevOps" | "Design";

export interface Skill {
  name: string;
  group: SkillGroup;
  /** Key into ToolIcon (official Simple Icons logo); empty string = text-only chip */
  icon: string;
  order: number;
}

export type ProjectCategory = "Web" | "Mobile" | "Backend" | "Design";

export interface Project {
  slug: string;
  title: string;
  summary: string;
  problem: string;
  role: string;
  outcome: string;
  /** Longer write-up for /work/[slug], one string per paragraph */
  body: string[];
  highlights: string[];
  stack: string[];
  coverUrl: string;
  coverAlt: string;
  liveUrl?: string;
  repoUrl?: string;
  category: ProjectCategory;
  year: number;
  featured: boolean;
  order: number;
  status: "published" | "draft" | "archived";
}

export type ExperienceType = "work" | "education" | "volunteer";

export interface Experience {
  org: string;
  role: string;
  /** ISO yyyy-mm */
  start: string;
  /** ISO yyyy-mm, or null for "Present" */
  end: string | null;
  description: string;
  type: ExperienceType;
  location?: string;
}

export interface Testimonial {
  author: string;
  /** Job title */
  role: string;
  company: string;
  /** How they know Redeat, e.g. "Managed Redeat" or "Client" */
  relationship: string;
  quote: string;
  avatarUrl?: string;
  /** Link to the original (e.g. LinkedIn recommendation) */
  sourceUrl?: string;
  visible: boolean;
}

export interface Post {
  slug: string;
  title: string;
  excerpt: string;
  coverUrl?: string;
  publishedAt: string;
  readingMinutes: number;
  status: "published" | "draft";
}

export interface GithubSnapshot {
  /** 7 rows (days) x N weeks of contribution counts; placeholder until FR-08 lands */
  contributions: number[][];
  totalLastYear: number;
  latestRepos: { name: string; description: string; language: string; stars: number; url: string; updated: string }[];
}

export type ChatActionKind = "project" | "cv" | "whatsapp" | "telegram" | "email" | "link";

export interface ChatAction {
  kind: ChatActionKind;
  label: string;
  /** URL or "/work/slug" or "#section" */
  href: string;
}

export interface KbEntry {
  id: string;
  question: string;
  /** Lowercase keywords / phrases used by the rule-based matcher */
  keywords: string[];
  answer: string;
  actions?: ChatAction[];
  active: boolean;
}

export interface NavLink {
  id: string;
  label: string;
  href: string;
}

export interface Portfolio {
  profile: Profile;
  about: About;
  /** 'How I can help' tile in At a glance */
  services: Service[];
  socials: SocialLink[];
  skills: Skill[];
  projects: Project[];
  experience: Experience[];
  testimonials: Testimonial[];
  posts: Post[];
  github: GithubSnapshot;
  knowledgeBase: KbEntry[];
  chat: {
    greeting: string;
    suggestions: { label: string; query: string }[];
    fallback: string;
    offTopic: string;
  };
  nav: NavLink[];
}
