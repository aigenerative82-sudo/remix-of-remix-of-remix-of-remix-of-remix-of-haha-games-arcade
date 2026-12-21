import type { Game } from "./games";

// No popups or top navigation: third-party games cannot take visitors off the portal.
export const GAME_FRAME_SANDBOX = "allow-scripts allow-same-origin allow-forms allow-pointer-lock allow-orientation-lock";

export function canEmbedGame(game: Pick<Game, "provider" | "embedUrl">): boolean {
  if (game.provider !== "GameMonetize" || !game.embedUrl) return false;
  try {
    const url = new URL(game.embedUrl);
    return url.protocol === "https:" && !url.username && !url.password &&
      ["html5.gamemonetize.co", "html5.gamemonetize.com"].includes(url.hostname);
  } catch {
    return false;
  }
}
