# Website import

- [x] Import the homepage and default linked-page batch; Halloween capture failed twice.
- [ ] Original-site comparison is blocked by its security verification; Halloween capture failed twice.
- [x] Correct the History, Christmas, and Winter page addresses; replace homepage and seasonal copied controls with dynamic browsing.
- [x] Check current homepage and seasonal navigation and layouts on desktop and phone. History now shows an honest empty state instead of captured cards.

# Playable game pages

- [x] Match existing cards to official exact-title distribution embeds without accounts.
- [x] Add a universal `/game/$slug` page with play, replay, fullscreen, sharing, and related games.
- [x] Verify catalog card navigation, sharing, replay, fullscreen and exit, and real Bolt Pop! Screw Puzzle playback on desktop and phone; preserve exact-title missing-game fallback.
- [ ] Full-library playback certification is not available: third-party availability varies, and restricted titles require provider permission or an authorized alternate exact-title source.

# Full JSON game catalog

- [x] Build the complete de-duplicated public-feed catalog and split it into lightweight browse, search, and game-detail shards (39,146 eligible feed games, 399 detail shards).
- [x] Replace hardcoded homepage and seasonal cards with JSON-driven, progressively rendered grids and full-catalog worker search.
- [x] Connect player pages and recommendations to the shards while preserving exact-title embeds and honest fallbacks; prefer feed-page recommendations.
- [x] Add catalog tests and verify search, next-page loading, bounded mounted cards, navigation, controls, representative playback, and desktop/phone layouts.

# Fresh Games rebrand and playback

- [x] Replace the previous brand, logo and favicon across current pages; remove the captured History cards.
- [x] Rebuild all catalog outputs from eligible feed entries only, without the 43 curated entries.
- [x] Prevent game popups and top-page redirects; provide retry and in-site alternatives for unavailable games.
- [x] Check new branding, JSON cards, seasonal navigation, failure recovery, fullscreen, and real Bolt Pop controls on desktop/phone.

# MacVG catalog expansion

- [x] Inspect the current public catalog and correct the blanket ad-free claim; repository licensing is not confirmed.
- [x] Add 450 MacVG metadata entries and hosted embeds to existing JSON pages without changing the interface or copying game builds; combined catalog has 39,596 source-specific entries.
- [x] Check all 450 links and iframe headers, source restrictions, catalog size, search, and real A Dark Room/2048 embedded interactions on desktop and 2048 on phone; 12 tests passed.
- [ ] Commercial reuse rights and advertising behavior across every MacVG title require confirmation from the relevant game owners; no repository license was found.
