import {
  siAxios,
  siCss,
  siFirebase,
  siGit,
  siGithub,
  siGooglegemini,
  siHtml5,
  siJavascript,
  siJsonwebtokens,
  siMysql,
  siPostman,
  siReactrouter,
  siStripe,
  siVite,
  siDocker,
  siExpo,
  siExpress,
  siFigma,
  siFramer,
  siGithubactions,
  siGraphql,
  siLinux,
  siNestjs,
  siNextdotjs,
  siNodedotjs,
  siPostgresql,
  siPrisma,
  siReact,
  siStorybook,
  siTailwindcss,
  siTypescript,
  siVercel,
  siZod,
  type SimpleIcon,
} from "simple-icons";
import { cn } from "@/lib/ui-events";

/**
 * Official tool logos from Simple Icons (CC0), keyed by `Skill.icon` in content.
 * Rendered in the brand colour; near-black brands use currentColor so they stay
 * visible in dark mode.
 */
export const toolIcons = {
  typescript: siTypescript,
  react: siReact,
  nextjs: siNextdotjs,
  tailwind: siTailwindcss,
  framer: siFramer,
  nodejs: siNodedotjs,
  express: siExpress,
  nestjs: siNestjs,
  postgresql: siPostgresql,
  prisma: siPrisma,
  graphql: siGraphql,
  zod: siZod,
  expo: siExpo,
  docker: siDocker,
  githubactions: siGithubactions,
  vercel: siVercel,
  linux: siLinux,
  figma: siFigma,
  storybook: siStorybook,
  javascript: siJavascript,
  html5: siHtml5,
  css: siCss,
  vite: siVite,
  reactrouter: siReactrouter,
  axios: siAxios,
  mysql: siMysql,
  firebase: siFirebase,
  stripe: siStripe,
  gemini: siGooglegemini,
  jwt: siJsonwebtokens,
  git: siGit,
  github: siGithub,
  postman: siPostman,
} satisfies Record<string, SimpleIcon>;

export type ToolIconKey = keyof typeof toolIcons;

function isNearBlack(hex: string) {
  const n = parseInt(hex, 16);
  const r = (n >> 16) & 255;
  const g = (n >> 8) & 255;
  const b = n & 255;
  return 0.2126 * r + 0.7152 * g + 0.0722 * b < 70;
}

export function hasToolIcon(key: string): key is ToolIconKey {
  return key in toolIcons;
}

/** Decorative logo. The visible skill name is the accessible label. */
export function ToolIcon({ name, className }: { name: string; className?: string }) {
  if (!hasToolIcon(name)) return null;
  const icon = toolIcons[name];
  return (
    <svg
      viewBox="0 0 24 24"
      className={cn("h-4 w-4 shrink-0", className)}
      fill={isNearBlack(icon.hex) ? "currentColor" : `#${icon.hex}`}
      aria-hidden
      focusable="false"
    >
      <path d={icon.path} />
    </svg>
  );
}
