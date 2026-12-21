import type { CatalogGameSummary } from "./catalog-shared";

// Browser-tab session only. No account, persistent storage, or server-side writes.
const emptyHistory: CatalogGameSummary[] = [];
let history = emptyHistory;
const listeners = new Set<() => void>();

export function recordPlayedGame(game: CatalogGameSummary) {
  if (typeof window === "undefined") return;
  history = [game, ...history.filter((item) => item.slug !== game.slug)].slice(0, 48);
  for (const listener of listeners) listener();
}

export function subscribeToGameHistory(listener: () => void) {
  listeners.add(listener);
  return () => { listeners.delete(listener); };
}

export function getGameHistory() { return history; }
export function getServerGameHistory() { return emptyHistory; }