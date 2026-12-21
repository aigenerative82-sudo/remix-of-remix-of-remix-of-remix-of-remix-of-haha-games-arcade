import { readFileSync, readdirSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { canEmbedGame, GAME_FRAME_SANDBOX } from "../lib/game-embed";
import type { Game } from "../lib/games";

describe("in-site game sources", () => {
  it("accepts only the selected HTTPS feed embed hosts", () => {
    expect(canEmbedGame({ provider: "GameMonetize", embedUrl: "https://html5.gamemonetize.co/game/" })).toBe(true);
    expect(canEmbedGame({ provider: "GameMonetize", embedUrl: "https://html5.gamemonetize.com/game/" })).toBe(true);
    for (const embedUrl of [null, "invalid", "http://html5.gamemonetize.co/game/", "https://example.com/game/", "https://html5.gamemonetize.co.evil.test/game/", "https://user:pass@html5.gamemonetize.co/game/"]) {
      expect(canEmbedGame({ provider: "GameMonetize", embedUrl })).toBe(false);
    }
  });
  it("rejects old sources even if a URL is otherwise allowed", () => {
    expect(canEmbedGame({ provider: "GameDistribution", embedUrl: "https://html5.gamemonetize.co/game/" })).toBe(false);
    expect(canEmbedGame({ provider: "Playgama", embedUrl: "https://playgama.com/export/game/test" })).toBe(false);
  });
  it("never permits a game to open popups or navigate the top page", () => {
    const tokens = GAME_FRAME_SANDBOX.split(" ");
    expect(tokens).toContain("allow-scripts");
    for (const token of ["allow-popups", "allow-popups-to-escape-sandbox", "allow-top-navigation", "allow-top-navigation-by-user-activation"]) expect(tokens).not.toContain(token);
  });
  it("keeps every JSON game on an eligible source with no curated entries", () => {
    let count = 0;
    for (const filename of readdirSync("public/data/games")) {
      const shard = JSON.parse(readFileSync(`public/data/games/${filename}`, "utf8")) as Record<string, Game>;
      for (const game of Object.values(shard)) {
        expect(canEmbedGame(game)).toBe(true);
        count++;
      }
    }
    expect(count).toBe(39596);
  });
  it("accepts MacVG game paths but not unrelated GitHub Pages or lookalike hosts", () => {
    expect(canEmbedGame({ provider: "MacVG", embedUrl: "https://macvg-games.github.io/strategy-games/2048/" })).toBe(true);
    for (const embedUrl of ["https://macvg-games.github.io/", "https://other.github.io/strategy-games/2048/", "https://macvg-games.github.io.evil.test/strategy-games/2048/", "https://macvg-games.github.io/unknown/2048/"]) {
      expect(canEmbedGame({ provider: "MacVG", embedUrl })).toBe(false);
    }
  });
});
