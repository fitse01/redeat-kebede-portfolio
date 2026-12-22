/**
 * Tiny cross-component event bus so the hero CTA, navbar, and command palette
 * can open the chat dock without prop drilling.
 */
export const OPEN_CHAT_EVENT = "rk:open-chat";
export const OPEN_PALETTE_EVENT = "rk:open-palette";

export interface OpenChatDetail {
  /** Optional question to send immediately when the chat opens */
  query?: string;
}

export function openChat(detail: OpenChatDetail = {}) {
  window.dispatchEvent(new CustomEvent<OpenChatDetail>(OPEN_CHAT_EVENT, { detail }));
}

export function openPalette() {
  window.dispatchEvent(new CustomEvent(OPEN_PALETTE_EVENT));
}

export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}
