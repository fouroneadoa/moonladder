// The four screenshot states: one run, four moments, every number
// taken from engine state (the audit recomputes each equation).
// Room 18 Kite Roofs -> room 36 map -> room 72 Storm Mother -> trophy.
// HP falls 38 -> 24 -> 16 -> 12; banked marks rise 260 -> 512 ->
// 1,310 -> 1,486 after the final bank. One run, monotonic.
import { newRun, finishRun } from "./engine.js";
import { cardByName, variantOf, INKS, FINISHES } from "./data-cards.js";
import { FOES, BOSSES } from "./data-foes.js";
import { CHARMS, TOOLS } from "./data-world.js";

function card(name) {
  return { ...cardByName(name) };
}

function foeNamed(kind, phase) {
  const found = [...FOES, ...BOSSES].find(
    (f) => f.kind === kind && f.phase === phase,
  );
  return { ...found, intents: found.intents.map((i) => ({ ...i })) };
}

function baseRun() {
  const state = newRun(20261213);
  state.charms = [
    CHARMS.find((c) => c.name === "Kite Tail Ribbon"),
    CHARMS.find((c) => c.name === "Ginger Candy"),
    CHARMS.find((c) => c.name === "Checkpoint Bell"),
    CHARMS.find((c) => c.name === "Red Scarf Knot"),
    CHARMS.find((c) => c.name === "Swallow Feather"),
    CHARMS.find((c) => c.name === "Moonphase Coin"),
  ];
  state.tools = [TOOLS[0], TOOLS[4], TOOLS[7]];
  return state;
}

// F0 — combat, room 18/72 "Kite Roofs", Act 1, Turn 4.
// HEIGHT 74 as five labelled rungs 18+16+14+13+13; checkpoint 40;
// Moonhook 18 kills the 17 HP Wind Warden; bank pays 74x2 = 148;
// ending the turn eats SAW 12 (74 -> 62) and GUST 9 - Block 6 = 3.
export function shotCombat() {
  const state = baseRun();
  state.screen = "combat";
  state.roomNumber = 18;
  state.turn = 4;
  state.hp = 38;
  state.maxHp = 64;
  state.block = 6;
  state.energy = 2;
  state.maxEnergy = 3;
  state.height = 74;
  state.checkpoint = 40;
  state.rungs = [
    { name: "Laundry Crossing", value: 13, suit: "rung" },
    { name: "Kite String Rail", value: 13, suit: "rung" },
    { name: "Tiled Ascent", value: 14, suit: "rung" },
    { name: "Bell Tower Rung", value: 16, suit: "rung" },
    { name: "Moonhook", value: 18, suit: "rung" },
  ];
  state.rungsSinceBank = 2;
  state.banked = 260;
  state.bestBank = 224;
  state.hand = [
    card("Moonhook"),
    card("Laundry Crossing"),
    card("Kite Dive"),
    card("Grandma's Scarf"),
    card("Pocket Star"),
  ];
  state.drawPile = Array.from({ length: 14 }, (_, i) => card("First Bamboo"));
  state.discardPile = Array.from({ length: 9 }, () => card("Warm Bun"));
  state.foe = { ...foeNamed("Wind Warden", 1), hp: 17, block: 0 };
  state.clearedRooms = Array.from({ length: 17 }, (_, i) => i + 1);
  state.bankedByRoom = { 4: 96, 9: 164 };
  state.windInRooms = 6;
  state.stats = { turns: 41, cardsPlayed: 58, banks: 2, sawnTotal: 0, roomsCleared: 17 };
  return state;
}

// F1 — map, room 36/72. HEIGHT 64 = 20+18+14+12, banked 512,
// HP 24/64, wind rises in 6 rooms, three priced next rooms.
export function shotMap() {
  const state = baseRun();
  state.screen = "map";
  state.roomNumber = 36;
  state.hp = 24;
  state.maxHp = 64;
  state.block = 0;
  state.energy = 3;
  state.height = 64;
  state.checkpoint = 40;
  state.rungs = [
    { name: "Crane Neck Beam", value: 20, suit: "rung" },
    { name: "Moonhook", value: 18, suit: "rung" },
    { name: "Tiled Ascent", value: 14, suit: "rung" },
    { name: "Chimney Hop", value: 12, suit: "rung" },
  ];
  state.rungsSinceBank = 1;
  state.banked = 512;
  state.bestBank = 224;
  state.hand = [];
  state.drawPile = Array.from({ length: 23 }, () => card("First Bamboo"));
  state.discardPile = [];
  state.foe = null;
  state.clearedRooms = Array.from({ length: 35 }, (_, i) => i + 1);
  state.bankedByRoom = { 4: 96, 9: 164, 18: 148, 24: 104 };
  state.windInRooms = 6;
  state.stats = { turns: 79, cardsPlayed: 104, banks: 4, sawnTotal: 0, roomsCleared: 35 };
  return state;
}

// The three priced choices on the map frame, computed from state:
// elite reward, hearth heal 24 -> 38 with HEIGHT reset 64 -> 40
// (checkpoint shown is the Act 1 hearth checkpoint the shortcut
// drops to), shortcut halves HEIGHT 64 -> 32 and skips 3 rooms.
export function mapChoices(state) {
  return [
    {
      key: "1", title: "ELITE · Sawmill Twins",
      line: "Intent SAW 16 · reward charm + 40 marks",
      price: "risk HEIGHT 64",
    },
    {
      key: "2", title: "HEARTH REST",
      line: `Heal 14: HP ${state.hp} -> ${state.hp + 14}`,
      price: `HEIGHT resets ${state.height} -> 40`,
    },
    {
      key: "3", title: "KITE SHORTCUT",
      line: `Skip 3 rooms · HEIGHT halves ${state.height} -> ${state.height / 2}`,
      price: "wind +3 sooner",
    },
  ];
}

// F2 — boss, room 72/72 on the Moon. Storm Mother 31/88, intent
// SAW 20 · GALE 15. Nia HP 16, Block 11: GALE 15 - 11 = 4 through,
// she lives at 12. HEIGHT 88 = checkpoint 56 + rungs 12+11+9, three
// rungs since the bank, so Moonhook, Starlit 17 x2 = 34 kills.
// Bank first pays 88x2 = 176; ending the turn saws 88 -> 68.
export function shotBoss() {
  const state = baseRun();
  state.screen = "combat";
  state.roomNumber = 72;
  state.turn = 6;
  state.hp = 16;
  state.maxHp = 64;
  state.block = 11;
  state.energy = 1;
  state.maxEnergy = 3;
  state.height = 88;
  state.checkpoint = 56;
  state.rungs = [
    { name: "Chimney Hop", value: 12, suit: "rung" },
    { name: "Sister's Rope", value: 11, suit: "rung" },
    { name: "Roofline Step", value: 9, suit: "rung" },
  ];
  state.rungsSinceBank = 3;
  state.banked = 1310;
  state.bestBank = 224;
  const starlit = variantOf(
    cardByName("Moonhook, Starlit"),
    INKS[0],
    FINISHES[2], // Lacquered: cost 2 -> 1, playable on 1 Energy
  );
  state.hand = [
    starlit,
    card("Grandma's Umbrella"),
    card("Kite Dive"),
    card("Warm Bun"),
    card("Pocket Star"),
  ];
  state.drawPile = Array.from({ length: 6 }, () => card("First Bamboo"));
  state.discardPile = Array.from({ length: 21 }, () => card("Warm Bun"));
  state.foe = { ...foeNamed("Storm Mother", 1), hp: 31, block: 0 };
  state.clearedRooms = Array.from({ length: 71 }, (_, i) => i + 1);
  state.bankedByRoom = { 4: 96, 9: 164, 18: 148, 24: 104, 36: 128, 48: 224, 60: 446 };
  state.windInRooms = 0;
  state.stats = { turns: 112, cardsPlayed: 158, banks: 5, sawnTotal: 0, roomsCleared: 71 };
  return state;
}

// F3 — trophy. The final bank (88x2 = 176) lands first: banked
// 1,310 + 176 = 1,486. Score lines come from engine.finishRun:
// 72x10 + 1,486 + (164 + 5x10) + 150 no-saw + 12x8 = 2,666.
export function shotTrophy() {
  const state = shotBoss();
  state.screen = "trophy";
  state.hp = 12;
  state.banked = 1310 + 176;
  state.bestBank = 224;
  state.foe = null;
  state.over = true;
  state.won = true;
  state.clearedRooms = Array.from({ length: 72 }, (_, i) => i + 1);
  state.stats = { turns: 118, cardsPlayed: 164, banks: 5, sawnTotal: 0, roomsCleared: 72 };
  state.score = finishRun(state);
  return state;
}

export const SHOT_BUILDERS = [shotCombat, shotMap, shotBoss, shotTrophy];
