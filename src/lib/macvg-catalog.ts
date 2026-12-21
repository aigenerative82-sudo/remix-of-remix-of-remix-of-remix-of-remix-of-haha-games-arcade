import type { Game } from "./games";
import { canEmbedGame } from "./game-embed";
import { slugifyCatalogValue } from "./catalog-shared";

export const MACVG_CATALOG_URL = "https://raw.githubusercontent.com/Mac-Web/macvg-v2/main/public/games.json";

export type MacVGEntry = {
  id: number;
  name: string;
  link: string;
  category?: string;
  genre?: string;
  build?: string;
  about?: string;
  controls?: string[];
  thumb?: string;
};

function text(value: string | undefined) {
  return (value ?? "").replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
}

export function normalizeMacVGEntry(entry: MacVGEntry): Game | null {
  const title = text(entry.name);
  const slug = slugifyCatalogValue(title);
  if (!slug || !canEmbedGame({ provider: "MacVG", embedUrl: entry.link })) return null;
  const categories: Record<string, string> = {
    action: "Action", strategy: "Puzzle", driving: "Racing", casual: "Arcade",
  };
  let thumbnail: string | null = null;
  if (entry.thumb && /^[a-zA-Z0-9_.-]+$/.test(entry.thumb)) {
    thumbnail = new URL(entry.thumb, entry.link).href;
  }
  return {
    slug: `macvg-${slug}`,
    title,
    category: categories[entry.category ?? ""] ?? "Arcade",
    thumbnail,
    provider: "MacVG",
    embedUrl: entry.link,
    description: text(entry.about),
    instructions: (entry.controls ?? []).map(text).filter(Boolean).join("; ") || "Use the controls shown inside the game.",
    devices: "Browser game; keyboard, touch and device support vary by title",
    orientation: "Landscape",
    tags: [text(entry.genre), text(entry.build)].filter(Boolean),
  };
}