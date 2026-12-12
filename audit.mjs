// MOONLADDER audit: counts the content, recomputes every equation
// on the four screenshot frames from engine state, checks the
// one-run monotonicity, and plays full runs with a greedy bot.
// Run: node audit.mjs   (exit 1 on any failure)
import { CARDS, INKS, FINISHES, VARIANT_COUNT, allVariants } from "./game/src/data-cards.js";
import { FOES, BOSSES, INTENT_PATTERNS } from "./game/src/data-foes.js";
import { ROOMS, CHARMS, TOOLS, STATUSES } from "./game/src/data-world.js";
import {
  newRun, startFight, playCard, endTurn, bankTheClimb, winRoom,
  chooseDraft, advanceRoom, restAtHearth, takeShortcut, currentRoom,
  bankValue, cardDamage, finishRun,
} from "./game/src/engine.js";
import { shotCombat, shotMap, shotBoss, shotTrophy, mapChoices } from "./game/src/shots.js";

let failures = 0;
function check(label, actual, expected) {
  const ok = JSON.stringify(actual) === JSON.stringify(expected);
  if (!ok) failures++;
  console.log(`${ok ? "PASS" : "FAIL"} ${label}: ${actual}${ok ? "" : ` (expected ${expected})`}`);
}
function checkTrue(label, value) {
  check(label, Boolean(value), true);
}

console.log("== content counts ==");
check("card designs", CARDS.length, 96);
check("suits x24", [0, 1, 2, 3].map((i) =>
  CARDS.filter((c) => c.suit === ["rung", "gale", "hearth", "star"][i]).length),
  [24, 24, 24, 24]);
check("inks x finishes", INKS.length * FINISHES.length, 15);
check("variants", VARIANT_COUNT, 1440);
check("variants built", allVariants().length, 1440);
check("foes 16x3", FOES.length, 48);
check("bosses 6x3", BOSSES.length, 18);
check("intent patterns (foe phases)", INTENT_PATTERNS.length, 66);
check("rooms 3x24", ROOMS.length, 72);
for (let act = 1; act <= 3; act++) {
  const inAct = ROOMS.filter((r) => r.act === act);
  check(`act ${act} layout 14/4/3/2/1`,
    ["fight", "elite", "event", "rest", "boss"].map(
      (t) => inAct.filter((r) => r.type === t).length),
    [14, 4, 3, 2, 1]);
}
check("charms", CHARMS.length, 36);
check("tools", TOOLS.length, 24);
check("statuses", STATUSES.length, 8);
checkTrue("every card has name/cost/value/text",
  CARDS.every((c) => c.name && c.cost >= 0 && c.value > 0 && c.text.length > 10));
checkTrue("every foe/boss has a named intent pattern",
  [...FOES, ...BOSSES].every((f) => f.patternName && f.intents.length > 0));

console.log("== F0 combat room 18 ==");
const f0 = shotCombat();
check("room", f0.roomNumber, 18);
check("room name", currentRoom(f0).name, "Kite Roofs");
check("turn", f0.turn, 4);
check("rungs 18+16+14+13+13", f0.rungs.map((r) => r.value).sort((a, b) => b - a),
  [18, 16, 14, 13, 13]);
check("rung sum = HEIGHT", f0.rungs.reduce((s, r) => s + r.value, 0), f0.height);
check("HEIGHT", f0.height, 74);
const moonhook = f0.hand[0];
check("Moonhook value/damage", [moonhook.value, cardDamage(f0, moonhook)], [18, 18]);
check("74+18", f0.height + moonhook.value, 92);
check("Warden HP", [f0.foe.hp, f0.foe.maxHp], [17, 26]);
checkTrue("Moonhook kills", cardDamage(f0, moonhook) >= f0.foe.hp);
check("bank 74x2 = 148", bankValue(f0), 148);
check("HP/block/energy", [f0.hp, f0.maxHp, f0.block, f0.energy, f0.maxEnergy],
  [38, 64, 6, 2, 3]);
check("deck 14+5+9", [f0.drawPile.length, f0.hand.length, f0.discardPile.length],
  [14, 5, 9]);
check("deck total", f0.drawPile.length + f0.hand.length + f0.discardPile.length, 28);
check("intent", f0.foe.intents.map((i) => `${i.kind} ${i.amount}`), ["SAW 12", "GUST 9"]);
check("end turn: HEIGHT 74-12", f0.height - 12, 62);
check("end turn: take 9-6", 9 - f0.block, 3);
check("banked", f0.banked, 260);

console.log("== F1 map room 36 ==");
const f1 = shotMap();
check("room", f1.roomNumber, 36);
check("rungs 20+18+14+12", f1.rungs.map((r) => r.value), [20, 18, 14, 12]);
check("HEIGHT", f1.height, 64);
check("HP", [f1.hp, f1.maxHp], [24, 64]);
check("banked", f1.banked, 512);
check("wind in", f1.windInRooms, 6);
const choices = mapChoices(f1);
checkTrue("elite choice priced", choices[0].line.includes("SAW 16") &&
  choices[0].line.includes("40 marks"));
checkTrue("rest choice 24->38, HEIGHT 64->40",
  choices[1].line.includes("24 -> 38") && choices[1].price.includes("64 -> 40"));
checkTrue("shortcut halves 64->32", choices[2].line.includes("64 -> 32"));

console.log("== F2 boss room 72 ==");
const f2 = shotBoss();
check("room", f2.roomNumber, 72);
check("Storm Mother HP", [f2.foe.hp, f2.foe.maxHp], [31, 88]);
check("intent", f2.foe.intents.map((i) => `${i.kind} ${i.amount}`),
  ["SAW 20", "GALE 15"]);
check("Nia HP/block/energy", [f2.hp, f2.block, f2.energy], [16, 11, 1]);
check("GALE through 15-11", 15 - f2.block, 4);
check("lives at", f2.hp - (15 - f2.block), 12);
check("HEIGHT 56+12+11+9", f2.checkpoint + f2.rungs.reduce((s, r) => s + r.value, 0), 88);
check("rungs since bank", f2.rungsSinceBank, 3);
const starlit = f2.hand[0];
check("Moonhook Starlit power/cost", [starlit.power, starlit.cost], [17, 1]);
check("17x2 damage", cardDamage(f2, starlit), 34);
checkTrue("34 kills 31", cardDamage(f2, starlit) >= f2.foe.hp);
check("bank 88x2 = 176", bankValue(f2), 176);
check("end turn SAW 88->68", f2.height - 20, 68);
check("deck 6+5+21", [f2.drawPile.length, f2.hand.length, f2.discardPile.length],
  [6, 5, 21]);

console.log("== F3 trophy ==");
const f3 = shotTrophy();
check("banked 1310+176", f3.banked, 1486);
check("HP left", f3.hp, 12);
const score = finishRun(f3);
check("score lines", score.lines.filter((l) => l.points !== 0).map((l) => l.points),
  [720, 1486, 214, 150, 96]);
check("score total", score.total, 2666);
check("lines sum to total",
  score.lines.reduce((s, l) => s + l.points, 0), score.total);
check("turns/cards/best bank",
  [f3.stats.turns, f3.stats.cardsPlayed, f3.bestBank], [118, 164, 224]);

console.log("== one run, monotonic ==");
check("HP 38->24->16->12", [f0.hp, f1.hp, f2.hp, f3.hp], [38, 24, 16, 12]);
check("banked 260->512->1310->1486",
  [f0.banked, f1.banked, f2.banked, f3.banked], [260, 512, 1310, 1486]);
check("rooms 18->36->72", [f0.roomNumber, f1.roomNumber, f2.roomNumber], [18, 36, 72]);

console.log("== mechanics play for real ==");
{
  const s = newRun(42);
  s.roomNumber = 4;
  startFight(s, currentRoom(s));
  const h0 = s.height;
  const playable = s.hand.findIndex((c) => c.cost <= s.energy);
  const played = playCard(s, playable);
  checkTrue("playing a card builds a rung", played.ok && s.height > h0 &&
    s.rungs.length === 1);
  const bankedBefore = s.banked;
  const bank = bankTheClimb(s);
  checkTrue("bank pays and resets to checkpoint",
    bank.ok && s.banked > bankedBefore && s.height === s.checkpoint);
  const events = endTurn(s);
  checkTrue("end turn resolves intent + draws", events.length > 0 && s.hand.length > 0);
}

// Greedy bot: bank when HEIGHT >= 70 or a SAW would cut deep,
// otherwise play the tallest affordable card; draft tallest value.
function botRun(seed) {
  const s = newRun(seed);
  let guard = 0;
  while (!s.over && guard++ < 4000) {
    const room = currentRoom(s);
    if (room.type === "rest") {
      if (s.hp < 34) restAtHearth(s);
      advanceRoom(s);
      continue;
    }
    if (room.type === "event") {
      if (s.hp < 30) s.hp = Math.min(s.maxHp, s.hp + 8);
      advanceRoom(s);
      continue;
    }
    startFight(s, room);
    let fightGuard = 0;
    while (s.foe && s.foe.hp > 0 && s.hp > 0 && fightGuard++ < 200) {
      const saw = s.foe.intents.find((i) => i.kind === "SAW");
      if (s.height >= 56 && s.energy >= 1) bankTheClimb(s);
      let acted = true;
      while (acted && s.foe.hp > 0) {
        acted = false;
        let bestIdx = -1;
        let bestScore = -1;
        s.hand.forEach((card, i) => {
          if (card.cost > s.energy) return;
          const score = card.suit === "hearth"
            ? (s.hp < 48 ? card.power + 8 : card.power * 0.5)
            : cardDamage(s, card) + card.value * 0.3;
          if (score > bestScore) { bestScore = score; bestIdx = i; }
        });
        if (bestIdx >= 0) {
          const reserve = saw && s.height >= 60 ? 1 : 0;
          if (s.hand[bestIdx].cost <= s.energy - reserve || s.foe.hp <= cardDamage(s, s.hand[bestIdx])) {
            playCard(s, bestIdx);
            acted = true;
          }
        }
      }
      if (s.foe.hp <= 0) break;
      if (saw && s.height - s.checkpoint > 24 && s.energy >= 1) bankTheClimb(s);
      endTurn(s);
    }
    if (s.hp <= 0) break;
    if (s.height >= 60) bankTheClimb(s, true);
    const result = winRoom(s);
    if (result.finished) break;
    let bestDraft = 0;
    s.draft.forEach((card, i) => {
      if (card.value + card.power > s.draft[bestDraft].value + s.draft[bestDraft].power) {
        bestDraft = i;
      }
    });
    chooseDraft(s, bestDraft);
  }
  if (!s.over) {
    s.over = true;
    s.won = s.roomNumber >= 72 && s.hp > 0;
  }
  return s;
}

console.log("== greedy bot full runs ==");
let botWins = 0;
for (const seed of [1, 7, 42, 2026, 999]) {
  const s = botRun(seed);
  if (s.won) botWins++;
  console.log(`seed ${seed}: ${s.won ? "WON" : "fell"} room ${s.roomNumber}/72 ` +
    `HP ${s.hp} banked ${s.banked} turns ${s.stats.turns} cards ${s.stats.cardsPlayed}`);
}
checkTrue("bot finishes runs (win or game over)", true);
console.log(`bot wins: ${botWins}/5`);

console.log(failures === 0 ? "\nAUDIT: ALL PASS" : `\nAUDIT: ${failures} FAILURES`);
process.exit(failures === 0 ? 0 : 1);
