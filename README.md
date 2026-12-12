# MOONLADDER

![competition](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600.svg)
![rank](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/fouroneadoa/moonladder/rank.svg)
![reward](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/fouroneadoa/moonladder/reward.svg)

Entry for the make.fun bounty
[best-roguelike-deckbuilder-game-20261212-1600](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600).

**Every card you play becomes a rung — bank the climb at double
before the wind saws it down.**

Nia, 12, in a yellow raincoat, is climbing a bamboo ladder to the
Moon with a basket of buns for her grandmother, the Moonkeeper.
Every card she plays is lashed onto the ladder as a named rung and
adds its value to HEIGHT. **BANK THE CLIMB** (1 Energy) pays
HEIGHT × 2 in Moonmarks and drops the ladder back to its
checkpoint. The wind objects: enemy SAW intents cut HEIGHT, GUST
intents hit Nia, and if she loses a room the unbanked climb is
gone. Three rungs standing above the checkpoint make the Moonhook
hit twice as hard.

## Content

- 96 card designs (4 suits × 24: Rung, Gale, Hearth, Star) printed
  in 5 inks × 3 finishes = **1,440 variants**
- 48 foes (16 kinds × 3 phases) and 18 bosses (6 × 3 phases), each
  phase with a named intent pattern
- 72 rooms (3 acts × 24: fight / elite / event / hearth rest / boss)
  spiralling up the mountain to the Moon
- 36 charms, 24 ladder tools, 8 statuses

## Play

Open `game/index.html` in a desktop browser (no network, no build
step). Click cards or press **1–5**, **Q/W/E** pick the three
priced choices, **B** banks, **Space** ends the turn, **T** uses a
tool, **M** mutes. `?shot=0..3` renders the four screenshot states.

## Layout

- `game/src/data-*.js` — cards, foes, rooms, charms, tools
- `game/src/engine.js` — pure run logic (play / bank / saw / draft /
  scoring), shared by the game and the audit
- `game/src/art-*.js`, `render-*.js` — dawn world, ladder, people,
  cards, combat / map / trophy screens
- `audit.mjs` — counts content, recomputes every screenshot
  equation from engine state, plays full runs with a greedy bot
- `main.ts` — hand-in program: copies `game/` + `screenshots/` to
  `MAKEFUN_OUTPUT_DIR` (else `OUT_DIR`, else `/output`) and writes
  `dossier.json` with the kit's `buildDossier`

MIT licensed. Original art, names and music-free synth sound.
