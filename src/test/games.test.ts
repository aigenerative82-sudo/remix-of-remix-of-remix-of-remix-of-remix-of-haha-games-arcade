import { describe, expect, it } from "vitest";
import { GAME_FRAME_SANDBOX, isActiveGameEmbed } from "../lib/embed-policy";
import { getGameHistory, getServerGameHistory, recordPlayedGame } from "../lib/game-history";

describe("in-site game policy", () => {
  it("accepts HTTPS GameMonetize frames", () => {
    expect(isActiveGameEmbed("https://html5.gamemonetize.co/example/")).toBe(true);
    expect(isActiveGameEmbed("https://html5.gamemonetize.com/example/")).toBe(true);
  });
  it("rejects restricted providers and lookalike hosts", () => {
    for (const url of ["https://html5.gamedistribution.com/example/", "https://playgama.com/export/game/test", "https://html5.gamemonetize.co.evil.example/test", "http://html5.gamemonetize.co/test", "javascript:alert(1)", "", null]) {
      expect(isActiveGameEmbed(url)).toBe(false);
    }
  });
  it("blocks popups and top-level navigation while allowing game scripts", () => {
    const permissions = GAME_FRAME_SANDBOX.split(" ");
    expect(permissions).toContain("allow-scripts");
    expect(permissions).toContain("allow-same-origin");
    expect(permissions.some((value) => value.startsWith("allow-popups") || value.startsWith("allow-top-navigation"))).toBe(false);
  });
  it("keeps session history exact, deduplicated, and bounded", () => {
    for (let index = 0; index < 60; index += 1) recordPlayedGame({ slug: `game-${index}`, title: `Game ${index}`, category: "Arcade", thumbnail: null });
    recordPlayedGame({ slug: "game-20", title: "Game 20", category: "Arcade", thumbnail: null });
    expect(getGameHistory()).toHaveLength(48);
    expect(getGameHistory()[0]?.slug).toBe("game-20");
    expect(getGameHistory().filter((game) => game.slug === "game-20")).toHaveLength(1);
    expect(getServerGameHistory()).toHaveLength(0);
  });
});
