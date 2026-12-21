// Keep hosted games isolated: no popups or top-level navigation permissions.
export const GAME_FRAME_SANDBOX = "allow-scripts allow-same-origin allow-forms allow-pointer-lock allow-orientation-lock";

export function isActiveGameEmbed(value: string | null | undefined) {
  if (!value) return false;
  try {
    const url = new URL(value);
    return url.protocol === "https:" && ["html5.gamemonetize.co", "html5.gamemonetize.com"].includes(url.hostname);
  } catch {
    return false;
  }
}