// MOONLADDER foes: 16 kinds x 3 phases = 48 foes, 6 bosses x 3
// phases = 18 bosses. Every phase has a named intent pattern; the
// pattern is what the intent banner shows before the hit lands.
// Intent kinds: SAW cuts HEIGHT, GUST/GALE hits Nia, BRACE blocks,
// CURSE adds a status, SUMMON calls a helper, TAX steals banked marks.
export const INTENT_KINDS = {
  SAW: { label: "SAW", verb: "cuts your HEIGHT by", color: "#E8452C" },
  GUST: { label: "GUST", verb: "hits you for", color: "#27436B" },
  GALE: { label: "GALE", verb: "hits you for", color: "#27436B" },
  BRACE: { label: "BRACE", verb: "gains Block", color: "#1F6F6B" },
  CURSE: { label: "CURSE", verb: "curses you:", color: "#7A4E9E" },
  TAX: { label: "TAX", verb: "steals banked marks", color: "#F2B705" },
};

// [kind, home, baseHp, shape, phase patterns: [name, [[kind, amount], ...]]]
const FOE_KINDS = [
  ["Wind Warden", "Kite Roofs", 26, "warden", [
    ["Rooftop Audit", [["SAW", 12], ["GUST", 9]]],
    ["Second Inspection", [["SAW", 14], ["GUST", 10]]],
    ["Final Notice", [["SAW", 16], ["GUST", 12], ["TAX", 10]]],
  ]],
  ["Sawmill Twin", "Sawmill Yard", 34, "twin", [
    ["Crosscut", [["SAW", 16]]],
    ["Ripcut", [["SAW", 12], ["GUST", 8]]],
    ["Both Blades", [["SAW", 20], ["GUST", 6]]],
  ]],
  ["Laundry Ghost", "Washline Alley", 22, "ghost", [
    ["Wet Sheets", [["GUST", 7], ["CURSE", 1]]],
    ["Cold Snap", [["SAW", 8], ["GUST", 8]]],
    ["Frozen Line", [["SAW", 11], ["CURSE", 2]]],
  ]],
  ["Chimney Imp", "Chimney Row", 20, "imp", [
    ["Soot Puff", [["GUST", 8]]],
    ["Spark Shower", [["GUST", 10], ["SAW", 5]]],
    ["Flue Fire", [["GUST", 13], ["SAW", 7]]],
  ]],
  ["Tile Gargoyle", "Temple Eaves", 38, "gargoyle", [
    ["Stone Stare", [["BRACE", 10], ["GUST", 6]]],
    ["Tile Rain", [["GUST", 11]]],
    ["Eave Collapse", [["SAW", 13], ["GUST", 9]]],
  ]],
  ["Kite Bandit", "Kite Roofs", 24, "bandit", [
    ["String Snip", [["SAW", 9], ["TAX", 8]]],
    ["Tailwind Theft", [["TAX", 14], ["GUST", 7]]],
    ["Grand Snip", [["SAW", 15], ["TAX", 10]]],
  ]],
  ["Bell Ringer", "Bell Tower", 30, "ringer", [
    ["First Toll", [["GUST", 9], ["BRACE", 6]]],
    ["Second Toll", [["SAW", 10], ["GUST", 9]]],
    ["Curfew Toll", [["SAW", 14], ["GUST", 12]]],
  ]],
  ["Cloud Shepherd", "Cloud Pastures", 32, "shepherd", [
    ["Herd the Rungs", [["SAW", 10], ["BRACE", 8]]],
    ["Storm Crook", [["GUST", 12]]],
    ["Roundup", [["SAW", 15], ["GUST", 10]]],
  ]],
  ["Moon Moth", "Lanternless Lane", 21, "moth", [
    ["Dust Wings", [["CURSE", 1], ["GUST", 6]]],
    ["Lamp Envy", [["SAW", 9], ["GUST", 7]]],
    ["Eclipse Wings", [["CURSE", 2], ["SAW", 10]]],
  ]],
  ["Rooftop Cat", "Any Warm Roof", 23, "cat", [
    ["Judging Stare", [["BRACE", 8]]],
    ["Paw Swipe", [["GUST", 10], ["SAW", 6]]],
    ["Nine Lives Later", [["GUST", 13], ["SAW", 9]]],
  ]],
  ["Tax Collector", "Market Arch", 36, "collector", [
    ["Rung Levy", [["TAX", 16]]],
    ["Height Audit", [["SAW", 12], ["TAX", 12]]],
    ["Full Assessment", [["TAX", 24], ["GUST", 8]]],
  ]],
  ["Storm Kettle", "Kitchen Clouds", 28, "kettle", [
    ["First Whistle", [["GUST", 9]]],
    ["Boiling Over", [["GUST", 12], ["SAW", 6]]],
    ["Kettle Scream", [["GUST", 15], ["CURSE", 1]]],
  ]],
  ["Bamboo Poacher", "Bamboo Grove", 27, "poacher", [
    ["Test the Rungs", [["SAW", 11]]],
    ["Harvest Cut", [["SAW", 14], ["TAX", 8]]],
    ["Clear the Grove", [["SAW", 18], ["GUST", 8]]],
  ]],
  ["Star Accountant", "Zodiac Turnstile", 33, "accountant", [
    ["Recount", [["CURSE", 1], ["BRACE", 9]]],
    ["Interest Due", [["TAX", 18], ["SAW", 8]]],
    ["Final Ledger", [["SAW", 16], ["TAX", 16]]],
  ]],
  ["Dawn Rooster", "Highest Roof", 25, "rooster", [
    ["Too Early", [["GUST", 10]]],
    ["Sunrise Shout", [["GUST", 12], ["BRACE", 6]]],
    ["Full Dawn Chorus", [["GUST", 14], ["SAW", 8]]],
  ]],
  ["Grandma's Rival", "Next Village Over", 40, "rival", [
    ["Better Buns", [["BRACE", 12], ["CURSE", 1]]],
    ["Recipe Theft", [["SAW", 13], ["GUST", 10]]],
    ["Bake-Off Final", [["SAW", 17], ["GUST", 13]]],
  ]],
];

const BOSS_KINDS = [
  ["Roofline Regent", "Act 1 Crown", 64, "regent", [
    ["Crown of Tiles", [["SAW", 14], ["GUST", 11]]],
    ["Tiles Fall", [["SAW", 17], ["GUST", 12]]],
    ["Regent's Decree", [["SAW", 20], ["TAX", 20]]],
  ]],
  ["Sawmill Twins, United", "Act 2 Yard", 78, "twins", [
    ["Two Blades", [["SAW", 18], ["GUST", 10]]],
    ["Crosscut Waltz", [["SAW", 21], ["GUST", 12]]],
    ["The Long Cut", [["SAW", 26], ["GUST", 14]]],
  ]],
  ["Cloud Shepherd King", "Act 2 Pastures", 82, "shepherdking", [
    ["Herd the Storm", [["SAW", 16], ["BRACE", 14]]],
    ["Thunder Crook", [["GUST", 16], ["SAW", 12]]],
    ["Roundup of Skies", [["SAW", 22], ["GUST", 15]]],
  ]],
  ["Star Accountant Prime", "Act 3 Turnstile", 86, "prime", [
    ["Audit of Stars", [["TAX", 26], ["CURSE", 2]]],
    ["Compound Interest", [["SAW", 19], ["TAX", 20]]],
    ["Close the Books", [["SAW", 24], ["GUST", 16]]],
  ]],
  ["Dawn Itself", "Act 3 Horizon", 90, "dawn", [
    ["First Light", [["GUST", 15], ["BRACE", 12]]],
    ["Sunrise Pressure", [["SAW", 20], ["GUST", 14]]],
    ["Full Morning", [["SAW", 25], ["GUST", 17]]],
  ]],
  ["Storm Mother", "The Moon's Doorstep", 88, "stormmother", [
    ["Counting Your Rungs", [["SAW", 20], ["GALE", 15]]],
    ["She Saws Louder", [["SAW", 23], ["GALE", 16]]],
    ["Last Gust Before Breakfast", [["SAW", 27], ["GALE", 18]]],
  ]],
];

function buildFoe(row, phase, boss) {
  const [kind, home, baseHp, shape, patterns] = row;
  const [patternName, intents] = patterns[phase];
  const hpScale = boss ? [1, 1.15, 1.3][phase] : [1, 1.25, 1.5][phase];
  return {
    id: `${boss ? "boss" : "foe"}-${kind.toLowerCase().replace(/[^a-z]+/g, "-")}-${phase + 1}`,
    kind,
    name: phase === 0 ? kind : `${kind}, Phase ${phase + 1}`,
    home,
    shape,
    boss,
    phase: phase + 1,
    maxHp: Math.round(baseHp * hpScale),
    patternName,
    intents: intents.map(([kind2, amount]) => ({ kind: kind2, amount })),
  };
}

export const FOES = FOE_KINDS.flatMap((row) =>
  [0, 1, 2].map((phase) => buildFoe(row, phase, false)),
);

export const BOSSES = BOSS_KINDS.flatMap((row) =>
  [0, 1, 2].map((phase) => buildFoe(row, phase, true)),
);

// 48 named intent patterns (one per foe phase) + 18 boss patterns.
export const INTENT_PATTERNS = [...FOES, ...BOSSES].map((f) => ({
  foe: f.name,
  pattern: f.patternName,
  intents: f.intents,
}));

export function foeForRoom(room, rng) {
  if (room.type === "boss") {
    const actBosses = BOSSES.filter((b) => b.phase === room.act);
    return actBosses[Math.floor(rng() * actBosses.length)];
  }
  const phase = room.type === "elite" ? Math.min(2, room.act) : room.act - 1;
  const pool = FOES.filter((f) => f.phase === phase + 1);
  return pool[Math.floor(rng() * pool.length)];
}

export function intentText(intents) {
  return intents.map((i) => `${i.kind} ${i.amount}`).join(" · ");
}

export function intentSentence(intents) {
  return intents
    .map((i) => `${INTENT_KINDS[i.kind].label} ${INTENT_KINDS[i.kind].verb} ${i.amount}`)
    .join("; ");
}
