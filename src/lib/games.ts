export type GameProvider = "GameDistribution" | "Playgama" | "GameMonetize";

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

// Every embed below comes from the provider's public game page and represents
// the same title shown on the imported card. Do not add lookalike substitutes.
export const PLAYABLE_GAMES: Game[] = [
  {
    "slug": "agent-sniper-city",
    "title": "Agent Sniper City",
    "category": "Shooting",
    "thumbnail": "/site-assets/a8c8031879ed9f58.webp",
    "provider": "Playgama",
    "embedUrl": "https://playgama.com/export/game/agent-sniper-city",
    "instructions": "Right mouse button: scope. Mouse wheel: zoom. Left mouse button: shoot. Drag the mouse: look around.",
    "devices": "Desktop",
    "orientation": "Landscape"
  },
  {
    "slug": "arrow-sand-puzzle",
    "title": "Arrow Sand Puzzle",
    "category": "Puzzle",
    "thumbnail": "/site-assets/fcfb37e4839ce557.webp",
    "provider": "GameDistribution",
    "embedUrl": "https://html5.gamedistribution.com/90397cd629954e31a1a7a7ba42ad1fbe/",
    "instructions": "Desktop: Left-click an arrow to move it in the direction it points. Click a booster to use it. Mobile: Tap an arrow or a booster. An arrow can leave only when its path is clear.",
    "devices": "Desktop, phone and tablet",
    "orientation": "Portrait"
  },
  {
    "slug": "basket-random",
    "title": "Basket Random",
    "category": "Sports",
    "thumbnail": "/site-assets/6973cee74450239a.webp",
    "provider": "GameDistribution",
    "embedUrl": "https://html5.gamedistribution.com/bf1268dccb5d43e7970bb3edaa54afc8/",
    "instructions": "Player 1: \"W\" Player 2: \"UP ARROW KEY\" You can play the game by touch controls on mobile devices or tablets.",
    "devices": "Desktop, phone and tablet",
    "orientation": "Portrait"
  },
  {
    "slug": "basketball-stars-2026",
    "title": "Basketball Stars 2026",
    "category": "Sports",
    "thumbnail": "/site-assets/4153ee4ffdddc215.webp",
    "provider": "GameDistribution",
    "embedUrl": "https://html5.gamedistribution.com/516d6908fbc848bdb89e65a58a43a7dc/",
    "instructions": "1 player controls WASD or arrow keys to move X/L to shoot/steal S to pump/block A+A or D+D or left/right arrow twice to dash K/Z to super shot 2 player controls To move, player 1 use the WASD keys and player 2 use arrow keys To shoot/steal, player 1 use B and player 2 use L To pump, player 1 use S and player 2 use down arrow To dash, player 1 use A/D twice and player 2 use left/right arrow twice K to super shot",
    "devices": "Desktop, phone and tablet",
    "orientation": "Landscape"
  },
  {
    "slug": "biblox-online",
    "title": "Biblox Online",
    "category": "Adventure",
    "thumbnail": "/site-assets/eceed393b24db85d.webp",
    "provider": "GameDistribution",
    "embedUrl": "https://html5.gamedistribution.com/143f6d79132142a3be17d8b1357af0be/",
    "instructions": "Moving to a PC: W, A, S, D — the movement of the character forward, left, backward and right. The space bar is a jump. Movement on the phone is done through the buttons on the phone.",
    "devices": "Desktop, phone and tablet",
    "orientation": "Landscape"
  },
  {
    "slug": "black-friday-mystery-sale",
    "title": "Black Friday Mystery Sale",
    "category": "Beauty",
    "thumbnail": "/site-assets/ba563dd196e34796.webp",
    "provider": "GameDistribution",
    "embedUrl": "https://html5.gamedistribution.com/60d6bdf920cb4ec69bbab4fba42bd2ae/",
    "instructions": "Use your mouse to play the game on a desktop, tap to play on mobile devices.",
    "devices": "Desktop, phone and tablet",
    "orientation": "Landscape"
  },
  {
    "slug": "blondy-extra",
    "title": "Blondy Extra",
    "category": "Beauty",
    "thumbnail": "/site-assets/3cb7422e3163a6e0.webp",
    "provider": "GameDistribution",
    "embedUrl": "https://html5.gamedistribution.com/6d8b39947db8433fa4964bcb21029043/",
    "instructions": "Left mouse button or touch.",
    "devices": "Desktop, phone and tablet",
    "orientation": "Portrait"
  },
  {
    "slug": "commando-force-2",
    "title": "Commando Force 2",
    "category": "Shooting",
    "thumbnail": "/site-assets/faa22311ba3cf558.webp",
    "provider": "GameDistribution",
    "embedUrl": "https://html5.gamedistribution.com/7d0574417a0d4c158b4d6e381f1c4a3e/",
    "instructions": "Keyboard: WASD G for grenade-gun C for squat R for reload 1 - primary weapon 2 - secondary weapon M1 for aim M2 for shooting SPACE for jump ESC or TAB for menu SCROLL WHEEL for change weapon SHIFT + W - run SHIFT + W + C - slide",
    "devices": "Desktop, phone and tablet",
    "orientation": "Landscape"
  },
  {
    "slug": "fashion-fiesta",
    "title": "Fashion Fiesta",
    "category": "Beauty",
    "thumbnail": "/site-assets/d0f8484fdf0966b9.webp",
    "provider": "GameDistribution",
    "embedUrl": "https://html5.gamedistribution.com/768c723f101d4bd28d54a317e436f7db/",
    "instructions": "How to Play Start: Click, tap, or press Space. Move: Drag left or right on mobile. On desktop, drag or use A/D or the arrow keys. Match the theme: Choose green outfit options and avoid red ones. Collect gems: Pick up gems along the runway to spend on upgrades. Strike a pose: Click, tap, or press Space to stop the pose meter in the best zone. Claim rewards: Collect your gems after the rankings. When available, watch an optional ad to claim triple rewards.",
    "devices": "Desktop, phone and tablet",
    "orientation": "Landscape"
  },
  {
    "slug": "flappy-dunk",
    "title": "Flappy Dunk",
    "category": "Arcade",
    "thumbnail": "/site-assets/4ba8639495a06f2f.webp",
    "provider": "GameDistribution",
    "embedUrl": "https://html5.gamedistribution.com/3603c425d0394df0b85700761a36379a/",
    "instructions": "Tap to jump your flappy dunk & pass though the rings",
    "devices": "Desktop, phone and tablet",
    "orientation": "Landscape"
  },
  {
    "slug": "flip-duel",
    "title": "Flip Duel",
    "category": "Sports",
    "thumbnail": "/site-assets/80059921ff9d9401.webp",
    "provider": "GameDistribution",
    "embedUrl": "https://html5.gamedistribution.com/d48120b598174ba48e3d35e2733fa575/",
    "instructions": "Player 1: WASD – Character control and skill selection Player 2: ARROW KEYS – Character control and skill selection Touch Controls: Tap the screen to control your character and perform flips.",
    "devices": "Desktop, phone and tablet",
    "orientation": "Landscape"
  },
  {
    "slug": "fragen",
    "title": "FRAGEN",
    "category": "Shooting",
    "thumbnail": "/site-assets/d459accaf7db290d.webp",
    "provider": "GameDistribution",
    "embedUrl": "https://html5.gamedistribution.com/626030ce36a249729e19df483d7836dc/",
    "instructions": "Keyboard: WASD G for grenade-gun C for squat R for reload 1 - primary weapon 2 - secondary weapon M1 for aim M2 for shooting SPACE for jump ESC or TAB for menu SCROLL WHEEL for change weapon SHIFT + W - run SHIFT + W + C - slide",
    "devices": "Desktop, phone and tablet",
    "orientation": "Landscape"
  },
  {
    "slug": "galaxy-clicker",
    "title": "Galaxy Clicker",
    "category": "Clicker",
    "thumbnail": "/site-assets/741b35d4b6e03e20.webp",
    "provider": "GameDistribution",
    "embedUrl": "https://html5.gamedistribution.com/1f9b60ba0bc64da2b082fcc8aa4b5100/",
    "instructions": "Hold the left mouse button or tap to make the planets revolve faster.",
    "devices": "Desktop, phone and tablet",
    "orientation": "Landscape"
  },
  {
    "slug": "geometry-arrow",
    "title": "Geometry Arrow",
    "category": "Arcade",
    "thumbnail": "/site-assets/fdbf0a728be9ce7e.webp",
    "provider": "GameDistribution",
    "embedUrl": "https://html5.gamedistribution.com/9ee26ba4405c456094c70af7dc31a524/",
    "instructions": "PC controls: LEFT MOUSE BUTTON or SPACEBAR ─ arrow movement MOBILE controls: TOUCHING THE SCREEN ─ arrow movement",
    "devices": "Desktop, phone and tablet",
    "orientation": "Landscape"
  },
  {
    "slug": "golf-orbit",
    "title": "Golf Orbit",
    "category": "Sports",
    "thumbnail": "/site-assets/10070c0b12c737db.webp",
    "provider": "GameDistribution",
    "embedUrl": "https://html5.gamedistribution.com/02ff01e6e9f7451ba28d889a2a55eec9/",
    "instructions": "The key to Golf Orbit is to aim and hit the golf ball as far as possible. This one-button game has relatively easy gameplay, but getting that perfect shot can be challenging. Tap your left mouse at the right time to set the power and hit the ball. As the ball soars, it bounces off various objects, gaining extra distance. Your distance will be recorded with each shot, keeping you accountable for your progress. The goal is to achieve the longest distance possible with each swing.",
    "devices": "Desktop, phone and tablet",
    "orientation": "Landscape"
  },
  {
    "slug": "gunspin",
    "title": "GunSpin",
    "category": "Shooting",
    "thumbnail": "/site-assets/8b57230dce31ecd0.webp",
    "provider": "GameDistribution",
    "embedUrl": "https://html5.gamedistribution.com/917cce8c44c44638a8cdc2a1794b65c8/",
    "instructions": "Click to shoot",
    "devices": "Desktop, phone and tablet",
    "orientation": "Landscape"
  },
  {
    "slug": "hellcopter",
    "title": "HellCopter",
    "category": "Shooting",
    "thumbnail": "/site-assets/86848bfe10e0d738.webp",
    "provider": "GameDistribution",
    "embedUrl": "https://html5.gamedistribution.com/e5b4b9539da74271880d6479bacd2e95/",
    "instructions": "Tap and drag. Space to shooting, R to Reload.",
    "devices": "Desktop, phone and tablet",
    "orientation": "Landscape"
  },
  {
    "slug": "hotfoot-baseball",
    "title": "Hotfoot Baseball",
    "category": "Sports",
    "thumbnail": "/site-assets/02bb20a06e69257e.webp",
    "provider": "GameDistribution",
    "embedUrl": "https://html5.gamedistribution.com/e2c035f654cf4b1d91f6d4c57b649b50/",
    "instructions": "Tap anywhere to swing the bat. When your player reaches the base, tap him to run to the next base.",
    "devices": "Desktop, phone and tablet",
    "orientation": "Landscape"
  },
  {
    "slug": "hotgear",
    "title": "HOTGEAR",
    "category": "Driving",
    "thumbnail": "/site-assets/71657ece28fe0865.webp",
    "provider": "GameDistribution",
    "embedUrl": "https://html5.gamedistribution.com/95c32bbf9a834a17a6ddac3ef76d2b2e/",
    "instructions": "- choose your car! - select a mode! - choose a race! - control your car: accelerate, steering, drifting, nitro boost!",
    "devices": "Desktop, phone and tablet",
    "orientation": "Landscape"
  },
  {
    "slug": "k-pop-hunter-halloween-fashion",
    "title": "K-Pop Hunter Halloween Fashion",
    "category": "Beauty",
    "thumbnail": "/site-assets/985530e78294f053.webp",
    "provider": "GameDistribution",
    "embedUrl": "https://html5.gamedistribution.com/7b34855c2eb74532925de32ab10a97d5/",
    "instructions": "Left Mouse Button Click or Tap to play",
    "devices": "Desktop, phone and tablet",
    "orientation": "Landscape"
  },
  {
    "slug": "love-tester",
    "title": "Love Tester",
    "category": "Arcade",
    "thumbnail": "/site-assets/4b826d803ef10b91.webp",
    "provider": "GameDistribution",
    "embedUrl": "https://html5.gamedistribution.com/90a1a56620de463fa2fb17ce18959f53/",
    "instructions": "Mouse -- Left Click",
    "devices": "Desktop, phone and tablet",
    "orientation": "Portrait"
  },
  {
    "slug": "moto-racing-club",
    "title": "Moto Racing Club",
    "category": "Driving",
    "thumbnail": "/site-assets/23ad2a2fd3318f3c.webp",
    "provider": "GameDistribution",
    "embedUrl": "https://html5.gamedistribution.com/7b7589a56024471782001da722a20deb/",
    "instructions": "- WASD or arrow keys to control the car - Space for nitro - Shift or B key for slow-motion - Ctrl or V key for horn - C for switch camera",
    "devices": "Desktop, phone and tablet",
    "orientation": "Landscape"
  },
  {
    "slug": "moto-traffic-rider",
    "title": "Moto Traffic Rider",
    "category": "Driving",
    "thumbnail": "/site-assets/8efafd5493b40661.webp",
    "provider": "GameDistribution",
    "embedUrl": "https://html5.gamedistribution.com/9bde41f232834eff9ea81554ecee8279/",
    "instructions": "W, A, S, D/ Arrow Keys: Drive/Steer/Brake , F: Nitro , C: Change Camera",
    "devices": "Desktop, phone and tablet",
    "orientation": "Landscape"
  },
  {
    "slug": "motocross-3d",
    "title": "Motocross 3D",
    "category": "Driving",
    "thumbnail": "/site-assets/f3ae453b27998a51.webp",
    "provider": "GameDistribution",
    "embedUrl": "https://html5.gamedistribution.com/f65e8a047388424d99d54f2a09a35687/",
    "instructions": "Desktop: Up/W gas, Down/S brake, Left/A lean back, Right/D lean forward, Space hop, R restart, Esc/P pause (a two-button Simple scheme is in Settings). Mobile: GAS and BRAKE on the right, tilt buttons on the left, HOP above the brake. Lean in the air to land on both wheels and hold the lean to flip. Beat the target time for three stars.",
    "devices": "Desktop, phone and tablet",
    "orientation": "Landscape"
  },
  {
    "slug": "ninja-hands",
    "title": "Ninja Hands",
    "category": "Shooting",
    "thumbnail": "/site-assets/d218058dfb3455fc.webp",
    "provider": "GameDistribution",
    "embedUrl": "https://html5.gamedistribution.com/c8fe12a5e8a742c7b37b67d5b47c8794/",
    "instructions": "QWER = launch spells T or Y = special spell Hold the left mouse button = move direction Left-click = use in-game buttons",
    "devices": "Desktop, phone and tablet",
    "orientation": "Landscape"
  },
  {
    "slug": "oil-wrestling",
    "title": "Oil Wrestling",
    "category": "Sports",
    "thumbnail": "/site-assets/c9f505e555b5ab61.webp",
    "provider": "GameDistribution",
    "embedUrl": "https://html5.gamedistribution.com/aeb2a3e451594118bf3dbc42a8fb3a09/",
    "instructions": "Player 1: “W,A,S,D and T” Player 2: “ARROW KEYS and P”",
    "devices": "Desktop, phone and tablet",
    "orientation": "Landscape"
  },
  {
    "slug": "online-car-destruction-simulator-3d",
    "title": "Online Car Destruction Simulator 3D",
    "category": "Driving",
    "thumbnail": "/site-assets/e581b2c36a70f590.webp",
    "provider": "GameDistribution",
    "embedUrl": "https://html5.gamedistribution.com/b821577113cd4219a1c7ce9eab890a35/",
    "instructions": "TAB - pause menu (or Escape) Moving W (forward), S (backward), A (left), D (right). Spacebar - handbrake. Shift - nitro. C - change camera. U - free camera. R - reset car. K - restore car. B - slow down time. N - switch car.",
    "devices": "Desktop, phone and tablet",
    "orientation": "Landscape"
  },
  {
    "slug": "paint-or-hunt",
    "title": "Paint or Hunt",
    "category": "Casual",
    "thumbnail": "/site-assets/50558b699c2d6564.webp",
    "provider": "GameDistribution",
    "embedUrl": "https://html5.gamedistribution.com/26f33d54198e49168d0b840a7cbb14e7/",
    "instructions": "Move: W, A, S, D or Arrow Keys Aim: Mouse - (Hunters) Shoot: Left-Click - (Hunters) Run: Left Shift Jump: Space Choose Pose: R - (Hiders) Open Paint Panel: V Eyedropper / Select Color: B + Left-Click Adjust Brush Size: Alt + Mouse Scroll Taunt: T - (Hiders) Fly Mode: F Rotation Lock: X - (Hiders) Free Cam: C - (Hiders) Pause: P",
    "devices": "Desktop, phone and tablet",
    "orientation": "Landscape"
  },
  {
    "slug": "park-fever",
    "title": "Park Fever",
    "category": "Puzzle",
    "thumbnail": "/site-assets/76f87c92e788d440.webp",
    "provider": "GameDistribution",
    "embedUrl": "https://html5.gamedistribution.com/b434d014d65640d8a1582af70665f0d5/",
    "instructions": "Tap a vehicle to drive it out of the traffic jam. Vehicles can only leave if the path in the direction of their arrow is completely clear. Move them to the boarding area and pick up passengers in the queue. Match each vehicle with the correct passengers color and clear the entire parking lot to complete the level.",
    "devices": "Desktop, phone and tablet",
    "orientation": "Landscape"
  },
  {
    "slug": "robby-the-lava-tsunami",
    "title": "Robby The Lava Tsunami",
    "category": "Action",
    "thumbnail": "/site-assets/8178c66ad80278b6.webp",
    "provider": "GameDistribution",
    "embedUrl": "https://html5.gamedistribution.com/163c6611639748e6a0f43ebdf72e4e6b/",
    "instructions": "Control (computer): ● WASD - Movement ● Mouse - Camera Overview ● Space - Jump ● Tab or Escape Pause ● Keys 1, 2, 3, 4, 5 - Activating abilities Control (phone): ● Using the game interface ● Move in any place - Camera view",
    "devices": "Desktop, phone and tablet",
    "orientation": "Landscape"
  },
  {
    "slug": "santa-haircut",
    "title": "Santa Haircut",
    "category": "Beauty",
    "thumbnail": "/site-assets/f70a55c37bfc61a3.webp",
    "provider": "GameDistribution",
    "embedUrl": "https://html5.gamedistribution.com/ecd5394ca7a14ad8831b77fc939c10bc/",
    "instructions": "Use MOUSE to play game.",
    "devices": "Desktop, phone and tablet",
    "orientation": "Landscape"
  },
  {
    "slug": "slime-maker",
    "title": "Slime Maker",
    "category": "Beauty",
    "thumbnail": "/site-assets/a44ab2d96b1cda76.webp",
    "provider": "GameDistribution",
    "embedUrl": "https://html5.gamedistribution.com/c55bb390a1fa40c7b773870220aac04c/",
    "instructions": "Click or tap to interact",
    "devices": "Desktop, phone and tablet",
    "orientation": "Landscape"
  },
  {
    "slug": "snow-rider-3d",
    "title": "Snow Rider 3D",
    "category": "Action",
    "thumbnail": "/site-assets/b0516137ded5bb09.webp",
    "provider": "GameDistribution",
    "embedUrl": "https://html5.gamedistribution.com/3b79a8537ebc414fb4f9672a9b8c68c8/",
    "instructions": "Up arrow key or W - Jump Left arrow key or A - Steer Left Right arrow key or D - Steer Right",
    "devices": "Desktop, phone and tablet",
    "orientation": "Landscape"
  },
  {
    "slug": "sprunki",
    "title": "Sprunki",
    "category": "Casual",
    "thumbnail": "/site-assets/3de9358014ea9a3b.webp",
    "provider": "GameDistribution",
    "embedUrl": "https://html5.gamedistribution.com/26272dd59da64ef58bfd83f89ad4ae2f/",
    "instructions": "Use the \"LEFT-MOUSE\" button to interact with objects or touch controls.",
    "devices": "Desktop, phone and tablet",
    "orientation": "Landscape"
  },
  {
    "slug": "stick-duel-medieval-wars",
    "title": "Stick Duel: Medieval Wars",
    "category": "Shooting",
    "thumbnail": "/site-assets/aaafd446b2fa94d4.webp",
    "provider": "GameDistribution",
    "embedUrl": "https://html5.gamedistribution.com/14a5ff628a98459aa75066065eeef584/",
    "instructions": "Left Player Move : A - D keys or Touch Right Player Move : Right and Left arrow keys or Touch",
    "devices": "Desktop, phone and tablet",
    "orientation": "Landscape"
  },
  {
    "slug": "strike-zone",
    "title": "Strike Zone",
    "category": "Shooting",
    "thumbnail": "/site-assets/c899c96e4400f30f.webp",
    "provider": "GameDistribution",
    "embedUrl": "https://html5.gamedistribution.com/d282013140bd440e8a0c85fdfc06651e/",
    "instructions": "Desktop: WASD to move, mouse to aim, left click to shoot, right click to aim down the sights or zoom, R to reload, 1-5 or the mouse wheel to switch weapons, Space to jump, Ctrl to crouch, Shift to walk, E to plant or defuse the bomb, F to inspect the knife, B to open the buy menu, Tab for the scoreboard, Esc to pause. Mobile: left thumb moves, right side of the screen aims, on-screen buttons shoot, aim, jump, crouch, reload and switch weapons.",
    "devices": "Desktop",
    "orientation": "Any"
  },
  {
    "slug": "stunt-multiplayer-arena",
    "title": "Stunt Multiplayer Arena",
    "category": "Driving",
    "thumbnail": "/site-assets/1ae159532a2c5707.webp",
    "provider": "GameDistribution",
    "embedUrl": "https://html5.gamedistribution.com/6552bf3254b441c1baf6b4727006bd28/",
    "instructions": "Use the Arrow Keys or WASD to drive and balance the car. Press SHIFT for a nitro boost, SPACE for the handbrake, and CTRL to switch cars. Press P to fullscreen, R to reset the car, and B to look back. Use M for the rearview mirror and U for KHM/MPH. On the soccer field, press C to jump.",
    "devices": "Desktop, phone and tablet",
    "orientation": "Landscape"
  },
  {
    "slug": "superstar-family-dress-up-game",
    "title": "Superstar Family Dress Up Game",
    "category": "Beauty",
    "thumbnail": "/site-assets/0bef5e51c5e29dd3.webp",
    "provider": "GameDistribution",
    "embedUrl": "https://html5.gamedistribution.com/0d060e12028f4bcfb837ea4cc6c941e6/",
    "instructions": "Use mouse left-click to change outfit.",
    "devices": "Desktop, phone and tablet",
    "orientation": "Landscape"
  },
  {
    "slug": "tennis-orbit",
    "title": "Tennis Orbit",
    "category": "Sports",
    "thumbnail": "/site-assets/a2919c121f8cd61d.webp",
    "provider": "GameDistribution",
    "embedUrl": "https://html5.gamedistribution.com/2a79be8e9f52473d9ccff15aa5980df2/",
    "instructions": "Space / UP ARROW / W / Enter or tap: stop the power meter and serve Tap again in the air: topspin Tap just before landing: perfect bounce In a clay court: tap for a drop shot Space / Enter: collect coins P / Esc: pause",
    "devices": "Desktop, phone and tablet",
    "orientation": "Landscape"
  },
  {
    "slug": "the-bodyguard",
    "title": "The Bodyguard",
    "category": "Action",
    "thumbnail": "/site-assets/ec5b84ac4ecdd899.webp",
    "provider": "GameDistribution",
    "embedUrl": "https://html5.gamedistribution.com/6c853099a69a4940bbd2bc00bea73710/",
    "instructions": "WASD - Moving. X - Long Jump C - Sit down Space - High jump. Right mouse button - Time dilation. The left mouse button - Strong jump. Esc - Pause.",
    "devices": "Desktop, phone and tablet",
    "orientation": "Landscape"
  },
  {
    "slug": "touchdown-rush",
    "title": "Touchdown Rush",
    "category": "Sports",
    "thumbnail": "/site-assets/4e52b9a72405916b.webp",
    "provider": "GameDistribution",
    "embedUrl": "https://html5.gamedistribution.com/2f328b4c9cbe4af4a08e2bd219ca62cf/",
    "instructions": "Arrows to move left/rightSpacebar to jump",
    "devices": "Desktop, phone and tablet",
    "orientation": "Landscape"
  },
  {
    "slug": "traffic-jam-3d",
    "title": "Traffic Jam 3D",
    "category": "Driving",
    "thumbnail": "/site-assets/a73c22a4ca3d083a.webp",
    "provider": "GameDistribution",
    "embedUrl": "https://html5.gamedistribution.com/337302b23b5943d8bcfc501d81d50cdb/",
    "instructions": "WASD or Arrow keys",
    "devices": "Desktop, phone and tablet",
    "orientation": "Landscape"
  },
  {
    "slug": "wave-dash",
    "title": "Wave Dash",
    "category": "Arcade",
    "thumbnail": "/site-assets/0fcd7caae533ce74.webp",
    "provider": "GameDistribution",
    "embedUrl": "https://html5.gamedistribution.com/50d154abb6c5483b847cbeea848e73ff/",
    "instructions": "Tap/Space - Jump",
    "devices": "Desktop, phone and tablet",
    "orientation": "Landscape"
  }
] as Game[];

const GAMES_BY_SLUG = new Map(PLAYABLE_GAMES.map((game) => [game.slug, game]));

function titleFromSlug(slug: string) {
  return slug
    .split("-")
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

export function getGame(slug: string): Game {
  const playable = GAMES_BY_SLUG.get(slug);
  if (playable) return playable;

  return {
    slug,
    title: titleFromSlug(slug) || "Game",
    category: "Games",
    thumbnail: null,
    provider: null,
    embedUrl: null,
    instructions: "",
    devices: "Not connected yet",
    orientation: "Any",
  };
}

export function getRelatedGames(slug: string, count = 6) {
  const currentIndex = PLAYABLE_GAMES.findIndex((game) => game.slug === slug);
  const start = currentIndex >= 0 ? currentIndex + 1 : 0;
  return Array.from({ length: Math.min(count, PLAYABLE_GAMES.length) }, (_, index) => {
    return PLAYABLE_GAMES[(start + index) % PLAYABLE_GAMES.length]!;
  });
}
