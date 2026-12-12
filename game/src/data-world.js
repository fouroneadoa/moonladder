// MOONLADDER world data: 72 rooms (3 acts x 24), 36 charms,
// 24 ladder tools, 8 statuses, and the named places of the climb.
export const ACTS = [
  { act: 1, name: "Act 1 · Rooftops of Home", sky: "peach dawn",
    checkpoint: 40, windIn: 6 },
  { act: 2, name: "Act 2 · Cloud Pastures", sky: "golden morning",
    checkpoint: 48, windIn: 5 },
  { act: 3, name: "Act 3 · The Moon's Doorstep", sky: "pale moonlight",
    checkpoint: 56, windIn: 4 },
];

// Per act: 14 fight / 4 elite / 3 event / 2 rest / 1 boss = 24 rooms.
const ACT_LAYOUT = [
  "fight", "fight", "event", "fight", "elite", "fight", "rest", "fight",
  "fight", "elite", "event", "fight", "fight", "fight", "elite", "rest",
  "fight", "fight", "event", "fight", "elite", "fight", "fight", "boss",
];

const ROOM_NAMES = {
  1: [
    "First Roof", "Chimney Row", "Washline Alley", "Lower Kite Roofs",
    "Bell Tower Steps", "Market Arch", "Grandpa's Balcony", "Tile Yard",
    "Swallow Eaves", "Lanternless Lane", "Festival Scaffold", "Rain Gutters",
    "Widow's Balcony", "Night Market Roof", "Temple Eaves", "Soup Steam Corner",
    "Rooftop Cat's Roof", "Kite Roofs", "Bamboo Grove Gate",
    "Dawn Rooster's Roof", "Laundry Crossing", "Crane Neck Beam",
    "Last Roof of Home", "Roofline Crown",
  ],
  2: [
    "Cloud Pastures Gate", "Shepherd's Crook", "Sawmill Yard", "Dust Devil Flats",
    "Harbour of Clouds", "Kettle Steam Rise", "Twin Saw Crossing",
    "Monsoon Post Office", "Updraft Bargain Stall", "Galehook Perch",
    "Storm Kettle Hollow", "Cathedral Draught", "Sirocco Letterbox",
    "Typhoon Turnstile", "Cloud Cart Depot", "Widow's Weather Vane",
    "Sawmill Twins' Yard", "Hearth in the Clouds", "Nine-Tail Crossing",
    "Wind That Counts", "Last Monsoon Gate", "Shepherd King's Field",
    "Roof of the Sky", "Cloud Crown",
  ],
  3: [
    "Moon's Doorstep", "Star Accountant's Desk", "Zodiac Turnstile",
    "Milky Way Tollbooth", "Aurora Escalator", "Eclipse Coupon Office",
    "Galaxy Post Office", "Moonphase Ledger Hall", "Comet Postcard Stand",
    "Silver Abacus Vault", "Night Train Platform", "Double Moon Landing",
    "Falling Star Net", "Orbit Lesson Room", "Starlight Receipt Desk",
    "Banker's Telescope", "Constellation Map Room", "Pocket Star Market",
    "Hearth on the Moon", "Grandma's Garden Gate", "Red Scarf Balcony",
    "Breakfast Terrace", "Storm Mother's Door", "The Moon Itself",
  ],
};

const ROOM_FLAVOUR = {
  fight: "Something up here objects to ladders.",
  elite: "It has been sawing ladders for years. It is good at it.",
  event: "A stranger, a stall, a choice with a price on it.",
  rest: "A warm stove and a chair. Grandma would approve.",
  boss: "The whole act has been walking toward this door.",
};

export const ROOMS = ACTS.flatMap(({ act }) =>
  ACT_LAYOUT.map((type, i) => ({
    id: `room-${(act - 1) * 24 + i + 1}`,
    number: (act - 1) * 24 + i + 1,
    act,
    type,
    name: ROOM_NAMES[act][i],
    flavour: ROOM_FLAVOUR[type],
    rewardMarks: type === "boss" ? 120 : type === "elite" ? 60 : type === "fight" ? 25 : 0,
  })),
);

export function roomByNumber(n) {
  return ROOMS[n - 1];
}

export function roomsOfType(type) {
  return ROOMS.filter((r) => r.type === type);
}

// 36 charms: passive blessings, each named, each with a real hook
// the engine reads (hook + amount).
const CHARM_ROWS = [
  ["Bun Warmer", "bankBonus", 8, "Banking pays +8 extra marks."],
  ["Red Scarf Knot", "maxHp", 6, "+6 max HP. Grandma tied it herself."],
  ["Kite Tail Ribbon", "sawGuard", 3, "Every SAW cuts 3 less HEIGHT."],
  ["Bamboo Splint", "startHeight", 6, "Start each room +6 HEIGHT."],
  ["Ginger Candy", "healOnBank", 2, "Banking heals 2 HP."],
  ["Star Abacus Bead", "bankMultiplier", 0, "Banks at HEIGHT 80+ pay triple instead of double."],
  ["Roof Tile Charm", "startBlock", 5, "Start each fight with 5 Block."],
  ["Swallow Feather", "drawBonus", 1, "Draw +1 card on turn 1."],
  ["Moonphase Coin", "marksBonus", 15, "Room rewards pay +15 marks."],
  ["Grandma's Thimble", "blockBonus", 2, "Hearth cards give +2 Block."],
  ["Windproof Matches", "galeBonus", 2, "Gale cards deal +2."],
  ["Ladder Grease", "rungBonus", 2, "Rung cards add +2 HEIGHT."],
  ["Pocket Telescope", "starBonus", 2, "Star cards deal +2."],
  ["Checkpoint Bell", "checkpointBonus", 8, "Your checkpoint stands 8 higher."],
  ["Second Basket", "energyBonus", 1, "+1 Energy on turn 1 of each fight."],
  ["Cat's Blessing", "dodgeFirst", 1, "The first GUST each fight misses."],
  ["Soup Thermos", "restBonus", 6, "Resting heals +6 more."],
  ["Festival Lantern String", "eliteBonus", 20, "Elites pay +20 marks."],
  ["Iron Pot Charm", "thorns", 2, "Attackers take 2 back."],
  ["Raincoat Pocket", "toolSlot", 1, "Carry +1 ladder tool."],
  ["Comet Tail", "firstCardFree", 1, "Your first card each fight costs 0."],
  ["Moonkeeper's Key", "bossBonus", 40, "Bosses pay +40 marks."],
  ["Laundry Peg", "handSize", 1, "Draw 6 cards a turn instead of 5."],
  ["Bell Tower Rope", "sawReflect", 4, "When sawn, the sawyer takes 4."],
  ["Dawn Rooster Feather", "turnOneDamage", 5, "Turn 1: your cards deal +5."],
  ["Cloud Wool Scarf", "gustGuard", 2, "Every GUST hits for 2 less."],
  ["Zodiac Stamp", "draftChoice", 1, "Drafts offer a 4th card."],
  ["Bamboo Steamer Lid", "hearthHeal", 1, "Hearth cards also heal 1."],
  ["Starlight Receipt", "bankDraw", 1, "Banking draws 1 card."],
  ["Sawmill Splinter", "sawBonus", 4, "Your Gale saw-cuts cut 4 more."],
  ["Village Oven Brick", "maxHp", 10, "+10 max HP, warm to the touch."],
  ["Moon Garden Seed", "scoreBonus", 50, "+50 score at the trophy table."],
  ["Grandma's Recipe Card", "bunBonus", 3, "Warm Bun and kin heal 3."],
  ["Kite String Spool", "shortcutBonus", 1, "Shortcuts halve HEIGHT one room less deep."],
  ["Aurora Ribbon", "energyEvery", 0, "Every 3rd turn, +1 Energy."],
  ["Breakfast Bell", "finalBonus", 100, "Reaching the Moon pays +100 marks."],
];

export const CHARMS = CHARM_ROWS.map(([name, hook, amount, text], i) => ({
  id: `charm-${i + 1}`, name, hook, amount, text,
}));

// 24 ladder tools: one-use items carried in the basket.
const TOOL_ROWS = [
  ["Spare Rung", "height", 14, "Add a 14 rung right now."],
  ["Rope Splice", "height", 10, "Add a 10 rung and draw 1."],
  ["Hand Saw", "sawEnemy", 10, "Cut the enemy's next SAW by 10."],
  ["Pocket Kite", "block", 12, "Gain 12 Block, theatrically."],
  ["Hot Bun", "heal", 10, "Heal 10 HP. Still warm."],
  ["Ginger Flask", "energy", 2, "Gain 2 Energy."],
  ["Star Jar", "draw", 3, "Draw 3 cards."],
  ["Banker's Stamp", "bankNow", 0, "Bank now for free, no Energy."],
  ["Checkpoint Peg", "checkpoint", 10, "Raise the checkpoint by 10."],
  ["Windproof Candle", "sawGuardTurn", 1, "No SAW can cut you this turn."],
  ["Throwing Tile", "damage", 15, "Deal 15. It was loose anyway."],
  ["Moonhook Oil", "damage", 20, "Your next card deals +20."],
  ["Laundry Basket Shield", "block", 16, "Gain 16 Block. Smells of soap."],
  ["Comet in a Bottle", "damageAll", 12, "Deal 12 to every foe."],
  ["Grandma's Note", "heal", 14, "Heal 14. 'Eat. Then climb.'"],
  ["Spare Ladder", "height", 20, "Add a 20 rung. Where was this hiding?"],
  ["Kite String Lasso", "stun", 1, "The foe skips its intent."],
  ["Abacus of Stars", "marks", 40, "Gain 40 marks from thin air."],
  ["Rain Poncho", "gustGuardTurn", 1, "GUSTs deal half this turn."],
  ["Bamboo Flute", "calm", 1, "Remove all curses."],
  ["Festival Firework", "damage", 24, "Deal 24 and wake the village."],
  ["Moon Cake", "heal", 18, "Heal 18. Save Grandma a slice."],
  ["Second Wind", "energy", 3, "Gain 3 Energy and draw 1."],
  ["Breakfast Bell", "winRoom", 0, "Ring it: the room ends, you keep HEIGHT."],
];

export const TOOLS = TOOL_ROWS.map(([name, hook, amount, text], i) => ({
  id: `tool-${i + 1}`, name, hook, amount, text,
}));

// 8 statuses, shown as named chips with turn counters.
export const STATUSES = [
  { id: "sawn", name: "Sawn", text: "Your ladder was cut: HEIGHT already lost." },
  { id: "winded", name: "Winded", text: "Draw 1 fewer card next turn." },
  { id: "soaked", name: "Soaked", text: "Hearth cards give half Block." },
  { id: "starlit", name: "Starlit", text: "Star cards deal +3." },
  { id: "well-fed", name: "Well-Fed", text: "Heal 2 at end of turn." },
  { id: "counted", name: "Counted", text: "The wind knows your rungs: SAW +4." },
  { id: "braced", name: "Braced", text: "Block does not expire this turn." },
  { id: "blessed", name: "Blessed", text: "The next bank pays +25 marks." },
];

// Named clouds over the village, labelled in the sky art.
export const NAMED_CLOUDS = [
  "Old Man Nimbus", "The Soup Cloud", "Auntie Cumulus", "The Slow One",
  "Grandma's Kettle Steam", "The Counting Cloud", "Little Brother Fog",
  "The Rooster's Pillow",
];

export const VILLAGE_LANDMARKS = [
  "Bell Tower", "Night Market", "Temple Eaves", "Kite Roofs",
  "Washline Alley", "Chimney Row", "Festival Scaffold", "Bamboo Grove",
];
