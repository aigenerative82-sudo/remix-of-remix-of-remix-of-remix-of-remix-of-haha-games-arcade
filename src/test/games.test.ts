import { describe, expect, it } from "vitest";

import { getGame, getRelatedGames, PLAYABLE_GAMES } from "../lib/games";

describe("playable game catalog", () => {
  it("connects Agent Sniper City to its exact Playgama export", () => {
    const game = getGame("agent-sniper-city");
    expect(game.title).toBe("Agent Sniper City");
    expect(game.provider).toBe("Playgama");
    expect(game.embedUrl).toBe("https://playgama.com/export/game/agent-sniper-city");
  });

  it("connects Traffic Jam 3D to its official distributor embed", () => {
    const game = getGame("traffic-jam-3d");
    expect(game.title).toBe("Traffic Jam 3D");
    expect(game.provider).toBe("GameDistribution");
    expect(game.embedUrl).toBe("https://html5.gamedistribution.com/337302b23b5943d8bcfc501d81d50cdb/");
  });

  it("does not invent a playable source for an unconnected card", () => {
    const game = getGame("a-game-without-a-verified-source");
    expect(game.title).toBe("A Game Without A Verified Source");
    expect(game.embedUrl).toBeNull();
    expect(game.provider).toBeNull();
  });

  it("recommends only playable games and excludes the current title", () => {
    const related = getRelatedGames("traffic-jam-3d");
    expect(related).toHaveLength(6);
    expect(related.every((game) => game.embedUrl !== null)).toBe(true);
    expect(related.some((game) => game.slug === "traffic-jam-3d")).toBe(false);
  });

  it("never routes a playable title through the blocked HahaGames frame", () => {
    expect(PLAYABLE_GAMES.length).toBeGreaterThanOrEqual(43);
    expect(PLAYABLE_GAMES.every((game) => !game.embedUrl?.includes("hahagames.com"))).toBe(true);
  });
});
