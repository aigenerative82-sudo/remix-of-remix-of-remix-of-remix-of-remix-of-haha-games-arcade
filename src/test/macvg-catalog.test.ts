import { describe, expect, it } from "vitest";
import { normalizeMacVGEntry } from "../lib/macvg-catalog";

describe("MacVG catalog mapping", () => {
  it("preserves the exact game and gives it a source-specific address", () => {
    const game = normalizeMacVGEntry({ id: 1, name: "2048", category: "strategy", link: "https://macvg-games.github.io/strategy-games/2048/", thumb: "splash.png", controls: ["Arrow keys: Move"] });
    expect(game?.slug).toBe("macvg-2048");
    expect(game?.title).toBe("2048");
    expect(game?.thumbnail).toBe("https://macvg-games.github.io/strategy-games/2048/splash.png");
    expect(game?.instructions).toBe("Arrow keys: Move");
    expect(game?.category).toBe("Puzzle");
  });
  it("rejects external player URLs and prevents external thumbnail substitution", () => {
    expect(normalizeMacVGEntry({ id: 1, name: "2048", link: "https://example.com/2048/" })).toBeNull();
    const game = normalizeMacVGEntry({ id: 1, name: "2048", link: "https://macvg-games.github.io/strategy-games/2048/", thumb: "https://example.com/image.png" });
    expect(game?.thumbnail).toBeNull();
  });
});