// MOONLADDER card data: 96 designs = 4 suits x 24, each printed in
// 5 inks x 3 finishes = 15 variants, 1,440 variants in all.
// Every card played becomes a named rung on the ladder: its `value`
// is added to HEIGHT. Damage/block/draw ride along by suit.
export const SUITS = [
  { id: "rung", name: "Rung", color: "#1F6F6B", icon: "ladder",
    blurb: "Bamboo and rope. Pure climb, honest damage." },
  { id: "gale", name: "Gale", color: "#E8452C", icon: "wind",
    blurb: "Borrowed weather. Big hits, saws of your own." },
  { id: "hearth", name: "Hearth", color: "#F2B705", icon: "stove",
    blurb: "Grandma's kitchen, carried up. Block and mending." },
  { id: "star", name: "Star", color: "#27436B", icon: "star",
    blurb: "Cold light. Draw, double, and bank tricks." },
];

export const INKS = [
  { id: "dawn", name: "Dawn Ink", bonus: 0 },
  { id: "peach", name: "Peach Ink", bonus: 1 },
  { id: "teal", name: "Teal Ink", bonus: 2 },
  { id: "coral", name: "Coral Ink", bonus: 3 },
  { id: "moon", name: "Moon Ink", bonus: 5 },
];

export const FINISHES = [
  { id: "plain", name: "Plain", costDelta: 0 },
  { id: "gilded", name: "Gilded", costDelta: 0 },
  { id: "lacquered", name: "Lacquered", costDelta: -1 },
];

// 24 named designs per suit. [name, cost, value, power]
// power means damage (rung/gale/star) or block (hearth); the engine
// reads the suit to decide. Values are the rung height each card adds.
const RUNG_DESIGNS = [
  ["First Bamboo", 0, 6, 5],
  ["Knot Practice", 0, 7, 4],
  ["Roofline Step", 1, 10, 8],
  ["Sister's Rope", 1, 11, 7],
  ["Chimney Hop", 1, 12, 9],
  ["Laundry Crossing", 1, 13, 8],
  ["Kite String Rail", 1, 13, 10],
  ["Tiled Ascent", 1, 14, 9],
  ["Grandpa's Peg", 1, 14, 11],
  ["Bell Tower Rung", 2, 16, 13],
  ["Double Lashing", 2, 17, 12],
  ["Moonhook", 2, 18, 18],
  ["Swallow Perch", 1, 12, 12],
  ["Rain Gutter Run", 2, 17, 14],
  ["Festival Scaffold", 2, 19, 13],
  ["Widow's Balcony", 2, 18, 15],
  ["Crane Neck Beam", 2, 20, 16],
  ["Night Market Arch", 2, 19, 17],
  ["Temple Eave Leap", 3, 24, 20],
  ["Cloud Cart Track", 3, 25, 19],
  ["Ancestors' Stair", 3, 26, 22],
  ["Skywell Bridge", 3, 27, 21],
  ["The Long Bamboo", 3, 28, 24],
  ["Topmost Rung", 3, 30, 26],
];

const GALE_DESIGNS = [
  ["Paper Fan Gust", 0, 5, 7],
  ["Chimney Smoke Push", 0, 6, 6],
  ["Kite Dive", 1, 9, 12],
  ["Laundry Snap", 1, 10, 11],
  ["Crosswind Shove", 1, 11, 13],
  ["Sawtooth Breeze", 1, 12, 14],
  ["Rooftile Rattle", 1, 12, 12],
  ["Updraft Bargain", 1, 14, 10],
  ["Warden's Rebuke", 2, 15, 18],
  ["Twin Cyclones", 2, 16, 17],
  ["Monsoon Argument", 2, 17, 19],
  ["Galehook", 2, 18, 21],
  ["Dust Devil Waltz", 1, 11, 15],
  ["Harbour Squall", 2, 16, 20],
  ["Roof-Lifter", 2, 18, 18],
  ["Sirocco Letter", 2, 17, 22],
  ["Typhoon Postscript", 3, 22, 27],
  ["The Wind Counts", 3, 23, 25],
  ["Sawmill Revenge", 3, 24, 28],
  ["Storm Mother's Sigh", 3, 25, 26],
  ["Nine-Tail Tempest", 3, 26, 30],
  ["Cathedral Draught", 2, 19, 20],
  ["Last Monsoon", 3, 27, 29],
  ["Wind That Ends", 3, 28, 32],
];

const HEARTH_DESIGNS = [
  ["Warm Bun", 0, 5, 6],
  ["Grandma's Scarf", 0, 6, 7],
  ["Stove Door Shield", 1, 9, 11],
  ["Ginger Tea", 1, 10, 9],
  ["Quilted Raincoat", 1, 11, 12],
  ["Basket of Buns", 1, 12, 10],
  ["Hearthstone Step", 1, 12, 13],
  ["Soup Steam Veil", 1, 13, 12],
  ["Ember-Free Blanket", 1, 13, 14],
  ["Kitchen Window Light", 2, 15, 16],
  ["Iron Pot Lid", 2, 16, 18],
  ["Moonkeeper's Apron", 2, 17, 17],
  ["Second Breakfast", 1, 11, 13],
  ["Cinnamon Ladder", 2, 16, 15],
  ["Rice Cake Rampart", 2, 18, 19],
  ["Grandma's Umbrella", 2, 17, 20],
  ["Feast Day Table", 3, 21, 24],
  ["Whole Village Oven", 3, 22, 23],
  ["Hearth That Climbs", 3, 23, 25],
  ["Winter Soup Cauldron", 3, 24, 26],
  ["Blessed Bamboo Steamer", 2, 19, 21],
  ["Red Scarf Banner", 2, 18, 22],
  ["Breakfast Promise", 3, 25, 27],
  ["Home, Carried Up", 3, 26, 28],
];

const STAR_DESIGNS = [
  ["Pocket Star", 0, 6, 5],
  ["Counting Rungs", 0, 7, 4],
  ["Comet Postcard", 1, 10, 9],
  ["Moonphase Ledger", 1, 11, 8],
  ["Starhook", 1, 12, 13],
  ["Constellation Map", 1, 13, 10],
  ["Meteor Umbrella", 1, 13, 12],
  ["Silver Abacus", 1, 14, 11],
  ["Night Train Ticket", 2, 15, 15],
  ["Double Moon", 2, 16, 14],
  ["Banker's Telescope", 2, 17, 16],
  ["Moonhook, Starlit", 2, 17, 17],
  ["Falling Star Net", 1, 12, 14],
  ["Orbit Lesson", 2, 16, 17],
  ["Eclipse Coupon", 2, 18, 15],
  ["Starlight Receipt", 2, 17, 18],
  ["Galaxy Post Office", 3, 22, 23],
  ["The Moon Owes You", 3, 23, 22],
  ["Supernova Savings", 3, 24, 25],
  ["Zodiac Turnstile", 3, 25, 24],
  ["Milky Way Tollbooth", 2, 19, 19],
  ["Aurora Escalator", 2, 20, 20],
  ["Last Star Standing", 3, 26, 27],
  ["Breakfast Eclipse", 3, 27, 28],
];

const DESIGNS_BY_SUIT = {
  rung: RUNG_DESIGNS,
  gale: GALE_DESIGNS,
  hearth: HEARTH_DESIGNS,
  star: STAR_DESIGNS,
};

function cardText(suit, name, value, power) {
  if (suit === "hearth") {
    return `Gain ${power} Block. This card becomes a rung: +${value} HEIGHT.`;
  }
  if (suit === "star") {
    return `Deal ${power}. Draw 1 if 3+ rungs stand above the checkpoint. +${value} HEIGHT.`;
  }
  if (suit === "gale") {
    return `Deal ${power}. Saw 4 off the enemy's next SAW. +${value} HEIGHT.`;
  }
  return `Deal ${power}. This card becomes a rung: +${value} HEIGHT.`;
}

function buildCard(suit, row, index) {
  const [name, cost, value, power] = row;
  return {
    id: `${suit}-${index + 1}`,
    suit,
    name,
    cost,
    value,
    power,
    rarity: index < 8 ? "common" : index < 17 ? "uncommon" : "rare",
    text: cardText(suit, name, value, power),
  };
}

export const CARDS = SUITS.flatMap((suit) =>
  DESIGNS_BY_SUIT[suit.id].map((row, i) => buildCard(suit.id, row, i)),
);

export const CARD_BY_ID = new Map(CARDS.map((c) => [c.id, c]));

export function cardByName(name) {
  return CARDS.find((c) => c.name === name) || null;
}

// A printed variant: one design in one ink with one finish.
export function variantOf(card, ink, finish) {
  return {
    ...card,
    ink: ink.id,
    finish: finish.id,
    value: card.value + ink.bonus,
    cost: Math.max(0, card.cost + finish.costDelta),
    variantName: `${ink.name} ${card.name} (${finish.name})`,
  };
}

export const VARIANT_COUNT = CARDS.length * INKS.length * FINISHES.length;

export function allVariants() {
  const out = [];
  for (const card of CARDS) {
    for (const ink of INKS) {
      for (const finish of FINISHES) out.push(variantOf(card, ink, finish));
    }
  }
  return out;
}

// The 28-card deck Nia carries into room 18 of the screenshot run:
// a real deck list, counted by the audit (draw 14 + hand 5 + discard 9).
export const STARTER_DECK_NAMES = [
  "Moonhook", "Laundry Crossing", "Kite String Rail", "Grandma's Scarf",
  "Warm Bun", "Pocket Star", "Counting Rungs", "Kite Dive",
  "Stove Door Shield", "First Bamboo", "Knot Practice", "Roofline Step",
  "Sister's Rope", "Chimney Hop", "Paper Fan Gust", "Ginger Tea",
  "Comet Postcard", "Crosswind Shove", "Quilted Raincoat", "Bell Tower Rung",
  "Double Lashing", "Swallow Perch", "Laundry Snap", "Basket of Buns",
  "Starhook", "Sawtooth Breeze", "Hearthstone Step", "Moonphase Ledger",
];

// Draft pools by act: later acts offer rarer, taller rungs.
export function draftPool(act, rng) {
  const pool = CARDS.filter((c) =>
    act === 1 ? c.rarity !== "rare" : act === 2 ? true : c.rarity !== "common",
  );
  const picks = [];
  const used = new Set();
  while (picks.length < 3 && used.size < pool.length) {
    const card = pool[Math.floor(rng() * pool.length)];
    if (used.has(card.id)) continue;
    used.add(card.id);
    const ink = INKS[Math.min(INKS.length - 1, Math.floor(rng() * (act + 2)))];
    const finish = FINISHES[Math.floor(rng() * FINISHES.length)];
    picks.push(variantOf(card, ink, finish));
  }
  return picks;
}

// Suit synergies the engine checks after every card played.
export const SYNERGIES = [
  { id: "three-rungs", name: "Three Rungs Standing",
    text: "3+ rungs above the checkpoint: Star cards draw 1, Moonhook hits twice as hard.",
    needs: 3 },
  { id: "hearth-warmth", name: "Hearth Warmth",
    text: "Play 2 Hearth cards in a turn: heal 2 and the ladder cannot be sawn this turn.",
    needs: 2 },
  { id: "gale-chain", name: "Gale Chain",
    text: "Play 2 Gale cards in a turn: the enemy's SAW intent is cut in half.",
    needs: 2 },
  { id: "full-suit", name: "Four Suits, One Ladder",
    text: "Play one card of each suit in a turn: gain 1 Energy and +10 HEIGHT.",
    needs: 4 },
  { id: "banked-bonus", name: "Banker's Dozen",
    text: "Bank at HEIGHT 60 or more: gain a random charm blessing for the room.",
    needs: 60 },
  { id: "checkpoint-keeper", name: "Checkpoint Keeper",
    text: "End a turn exactly on the checkpoint: draw 2 next turn.",
    needs: 0 },
];

export function upgradeCard(card) {
  return {
    ...card,
    name: card.name.endsWith("+") ? card.name : `${card.name}+`,
    value: card.value + 3,
    power: card.power + 3,
    text: card.text.replace(/\d+/, (n) => String(Number(n) + 3)),
  };
}

export function deckSummary(deck) {
  const bySuit = { rung: 0, gale: 0, hearth: 0, star: 0 };
  let totalValue = 0;
  let totalCost = 0;
  for (const card of deck) {
    bySuit[card.suit] += 1;
    totalValue += card.value;
    totalCost += card.cost;
  }
  return {
    size: deck.length,
    bySuit,
    averageValue: deck.length ? totalValue / deck.length : 0,
    averageCost: deck.length ? totalCost / deck.length : 0,
  };
}
