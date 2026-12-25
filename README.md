# FROSTGRANARY ATLAS — redraw the winter roads before the thaw

An original, complete open-world game for the make.fun
"Make the best open world game" bounty ($175, free entry).
Runs offline in a desktop browser from static files — no network,
no assets, every sprite drawn in canvas code, sounds synthesised.

## The world
One connected frozen river valley (3600×2600) with 9 invented villages,
12 landmarks, ice roads and bridges, snowfall and a dawn-to-dusk cycle.
A 12-minute thaw clock melts the roads as you play.

## The task
You are the seed-runner of the Nine Villages. Take granary contracts
(27 generated), haul seed grain between villages on foot or by dog-sled,
talk to village keepers, light the 9 village beacons, and deliver
12 contracts before the thaw takes the roads back. Minimap, full atlas
map (M) and route compass always show the way.

## Controls
- WASD / arrows — walk · Shift — hurry
- E — talk / load / deliver · F — sled
- 1–3 — take a contract · M — atlas map

## Run it
Open `game/index.html` in desktop Chrome, or rebuild it:
```
node main.ts
```

## Layout
- `main.ts` — build entry (Node 22+, no dependencies): assembles
  `game/index.html` + `out/index.html`, writes `dossier.json`
- `game/game.js` — the whole game · `game/style.css` — HUD styling
- `screenshots/` — real renders of the game's own code (`?shot=1..4`)
- `tools/` — screenshot renderer used in this sandbox

## Submission checklist (needs the account owner)
1. Download the official starter kit from the bounty page and copy
   `vendor/makefun-game.ts` into `vendor/` **unchanged**; wire its
   `buildDossier` into `main.ts` per `RULES.txt` (not faked here —
   the kit could not be fetched from this sandbox).
2. Create a **public GitHub repository under your own account**
   (created after 2026-12-24 08:00), push this folder, note the full
   commit SHA.
3. On make.fun, submit the repo/commit link + the transcripts bundle
   (`transcripts.tar.gz`), then sign with your Solana wallet.
   Deadline: 2026-12-27 08:00 (Asia/Shanghai). Free entry, no fee.

MIT — see LICENSE. All names, art, sounds and code are original.
