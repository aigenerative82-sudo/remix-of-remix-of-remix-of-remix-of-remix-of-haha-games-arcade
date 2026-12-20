import { getRequest } from "@tanstack/react-start/server";

import { PLAYABLE_GAMES } from "./games";
import {
  categoryCollection,
  gameShardKey,
  toCatalogSummary,
  type CatalogManifest,
  type CatalogPage,
  type GamePageData,
} from "./catalog-shared";
import type { Game } from "./games";

async function readStaticJson<T>(pathname: string): Promise<T | null> {
  const request = getRequest();
  const response = await fetch(new URL(pathname, request.url));
  if (response.status === 404) return null;
  if (!response.ok) throw new Error("The game catalog could not be read");
  return (await response.json()) as T;
}

export async function readCatalogPage(collection: string, page: number) {
  return readStaticJson<CatalogPage>(`/data/catalog/browse/${collection}/${page}.json`);
}

export async function readCatalogManifest() {
  const manifest = await readStaticJson<CatalogManifest>("/data/catalog/manifest.json");
  if (!manifest) throw new Error("The game catalog is unavailable");
  return manifest;
}

export async function readGamePage(slug: string): Promise<GamePageData> {
  const [manifest, shard] = await Promise.all([
    readCatalogManifest(),
    readStaticJson<Record<string, Game>>(`/data/games/${gameShardKey(slug)}.json`),
  ]);
  const game = shard?.[slug] ?? null;
  const curatedRelated = PLAYABLE_GAMES.filter((item) => item.slug !== slug)
    .slice(0, 6)
    .map(toCatalogSummary);

  if (!game) return { game: null, related: curatedRelated, total: manifest.total };

  const categoryPage = await readCatalogPage(categoryCollection(game.category), 1);
  const related = (categoryPage?.items ?? []).filter((item) => item.slug !== slug).slice(0, 6);
  if (related.length < 6) {
    const firstPage = await readCatalogPage("all", 1);
    for (const item of firstPage?.items ?? []) {
      if (item.slug !== slug && !related.some((existing) => existing.slug === item.slug)) {
        related.push(item);
      }
      if (related.length === 6) break;
    }
  }

  return { game, related, total: manifest.total };
}
