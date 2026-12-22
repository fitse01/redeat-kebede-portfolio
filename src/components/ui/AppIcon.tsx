import { siDribbble, siGithub, siInstagram, siTelegram, siWhatsapp, siX } from "simple-icons";
import type { SocialPlatform } from "@/content/types";

/**
 * Full-colour app icons for the Quick connect cards: each platform's official logo
 * in its official brand colours, shown the way it looks as an app icon. Glyph paths
 * come from Simple Icons (CC0); LinkedIn and the multicolour Gmail mark are inlined
 * because Simple Icons does not ship them. Decorative: the card has a visible label.
 */
const LINKEDIN_PATH =
  "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z";

function Glyph({ path, color, className }: { path: string; color: string; className: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill={color} aria-hidden focusable="false">
      <path d={path} />
    </svg>
  );
}

/** Gmail's four-colour "M" (the address is a Gmail account). */
function GmailMark({ className }: { className: string }) {
  return (
    <svg viewBox="0 49.4 512 399.42" className={className} aria-hidden focusable="false">
      <path fill="#4285F4" d="M34.91 448.818h81.454V251L0 163.727V413.91c0 19.287 15.622 34.91 34.91 34.91z" />
      <path fill="#34A853" d="M395.636 448.818h81.455c19.287 0 34.909-15.622 34.909-34.909V163.727L395.636 251z" />
      <path fill="#FBBC04" d="M395.636 99.727V251L512 163.727v-46.545c0-43.142-49.25-67.782-83.782-41.891z" />
      <path fill="#EA4335" d="M116.364 251V99.727L256 204.455 395.636 99.727V251L256 355.727z" />
      <path fill="#C5221F" d="M0 117.182v46.545L116.364 251V99.727L83.782 75.291C49.25 49.4 0 74.04 0 117.18z" />
    </svg>
  );
}

const tile = "flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden";

export function AppIcon({ platform }: { platform: SocialPlatform }) {
  switch (platform) {
    case "email":
      return (
        <span className={`${tile} rounded-xl border border-black/10 bg-white`}>
          <GmailMark className="h-[18px] w-6" />
        </span>
      );
    case "whatsapp":
      return (
        <span className={`${tile} rounded-xl bg-[#25D366]`}>
          <Glyph path={siWhatsapp.path} color="#FFFFFF" className="h-6 w-6" />
        </span>
      );
    case "telegram":
      // The Telegram mark is a blue disc with the plane cut out; a white disc behind it fills the plane.
      return (
        <span className={`${tile} rounded-full bg-white`}>
          <Glyph path={siTelegram.path} color="#26A5E4" className="h-11 w-11" />
        </span>
      );
    case "linkedin":
      return (
        <span className={`${tile} rounded-[10px] bg-white`}>
          <Glyph path={LINKEDIN_PATH} color="#0A66C2" className="h-11 w-11" />
        </span>
      );
    case "github":
      return (
        <span className={`${tile} rounded-full bg-white`}>
          <Glyph path={siGithub.path} color="#181717" className="h-11 w-11" />
        </span>
      );
    case "x":
      return (
        <span className={`${tile} rounded-xl bg-black`}>
          <Glyph path={siX.path} color="#FFFFFF" className="h-5 w-5" />
        </span>
      );
    case "instagram":
      return (
        <span className={`${tile} rounded-xl bg-[radial-gradient(circle_at_30%_107%,#FDF497_0%,#FD5949_45%,#D6249F_60%,#285AEB_90%)]`}>
          <Glyph path={siInstagram.path} color="#FFFFFF" className="h-6 w-6" />
        </span>
      );
    case "dribbble":
      return (
        <span className={`${tile} rounded-full bg-white`}>
          <Glyph path={siDribbble.path} color="#EA4C89" className="h-11 w-11" />
        </span>
      );
  }
}
