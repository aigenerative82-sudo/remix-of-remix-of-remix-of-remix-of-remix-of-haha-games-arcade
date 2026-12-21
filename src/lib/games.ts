export type GameProvider = "GameMonetize";

export type Game = {
  slug: string;
  title: string;
  category: string;
  thumbnail: string | null;
  provider: GameProvider | null;
  embedUrl: string | null;
  instructions: string;
  devices: string;
  orientation: string;
  description?: string;
  tags?: string[];
};

