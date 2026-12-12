// MOONLADDER engine: pure run logic, no DOM. The browser screens and
// the audit script both drive this same code, so every number on a
// screenshot is a number this engine produced.
// THE RULE: every card you play becomes a rung — bank the climb at
// double before the wind saws it down.
import { CARDS, CARD_BY_ID, cardByName, draftPool, STARTER_DECK_NAMES } from "./data-cards.js";
import { FOES, BOSSES, foeForRoom, intentText } from "./data-foes.js";
import { ROOMS, CHARMS, TOOLS, ACTS, roomByNumber } from "./data-world.js";

export const RULE_TEXT =
  "Every card you play becomes a rung. BANK THE CLIMB (1 Energy) pays HEIGHT x2 in Moonmarks and drops the ladder to its checkpoint. Enemy SAW cuts HEIGHT. Lose the room and unbanked HEIGHT is gone.";

export function makeRng(seed) {
  let s = seed >>> 0 || 1;
  return function rng() {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export function shuffle(list, rng) {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

export function charmAmount(state, hook) {
  return state.charms
    .filter((c) => c.hook === hook)
    .reduce((sum, c) => sum + c.amount, 0);
}

export function newRun(seed = 20261213) {
  const rng = makeRng(seed);
  const deck = STARTER_DECK_NAMES.map((name) => ({ ...cardByName(name) }));
  const state = {
    seed,
    rng,
    screen: "map",
    roomNumber: 1,
    clearedRooms: [],
    bankedByRoom: {},
    hp: 64,
    maxHp: 64,
    block: 0,
    energy: 3,
    maxEnergy: 3,
    height: ACTS[0].checkpoint,
    checkpoint: ACTS[0].checkpoint,
    rungs: [],
    rungsSinceBank: 0,
    banked: 0,
    bestBank: 0,
    deck: shuffle(deck, rng),
    hand: [],
    drawPile: [],
    discardPile: [],
    charms: [],
    tools: [TOOLS[0], TOOLS[4]],
    statuses: [],
    foe: null,
    turn: 0,
    stats: { turns: 0, cardsPlayed: 0, banks: 0, sawnTotal: 0, roomsCleared: 0 },
    log: ["Nia ties the basket shut. Grandma is waiting on the Moon."],
    draft: [],
    windInRooms: 6,
    over: false,
    won: false,
  };
  return state;
}

export function currentRoom(state) {
  return roomByNumber(state.roomNumber);
}

export function rungsAboveCheckpoint(state) {
  return state.rungsSinceBank;
}

export function bankValue(state) {
  const triple = charmAmount(state, "bankMultiplier") > 0 && state.height >= 80;
  const base = state.height * (triple ? 3 : 2);
  return base + charmAmount(state, "bankBonus");
}

// BANK THE CLIMB: 1 Energy, HEIGHT pays out, ladder falls to checkpoint.
export function bankTheClimb(state, free = false) {
  if (!free && state.energy < 1) return { ok: false, why: "Banking costs 1 Energy." };
  if (state.height <= state.checkpoint && state.rungs.length === 0) {
    return { ok: false, why: "Nothing above the checkpoint to bank." };
  }
  const paid = bankValue(state);
  if (!free) state.energy -= 1;
  state.banked += paid;
  state.bestBank = Math.max(state.bestBank, paid);
  state.stats.banks += 1;
  state.bankedByRoom[state.roomNumber] =
    (state.bankedByRoom[state.roomNumber] || 0) + paid;
  const heal = charmAmount(state, "healOnBank");
  if (heal) state.hp = Math.min(state.maxHp, state.hp + heal);
  state.log.push(
    `BANKED ${state.height} x2 = ${paid} Moonmarks. Ladder settles at checkpoint ${state.checkpoint}.`,
  );
  state.height = state.checkpoint;
  state.rungs = [];
  state.rungsSinceBank = 0;
  return { ok: true, paid };
}

// Damage a card deals right now, with the three-rungs synergy:
// Moonhook (and its starlit twin) hits twice as hard when 3+ rungs
// stand above the checkpoint. 17 x2 = 34 kills a 31 HP Storm Mother.
export function cardDamage(state, card) {
  let dmg = card.power;
  if (card.suit === "gale") dmg += charmAmount(state, "galeBonus");
  if (card.suit === "star") dmg += charmAmount(state, "starBonus");
  if (card.name.startsWith("Moonhook") && rungsAboveCheckpoint(state) >= 3) {
    dmg *= 2;
  }
  return dmg;
}

export function startFight(state, room) {
  const foe = foeForRoom(room, state.rng);
  state.foe = { ...foe, hp: foe.maxHp, block: 0, intentIndex: 0 };
  state.turn = 0;
  state.block = charmAmount(state, "startBlock");
  state.drawPile = shuffle(state.deck, state.rng);
  state.discardPile = [];
  state.hand = [];
  state.screen = "combat";
  startTurn(state);
  state.log.push(`${foe.name} blocks ${room.name}. Intent: ${intentText(foe.intents)}.`);
  return state.foe;
}

export function startTurn(state) {
  state.turn += 1;
  state.stats.turns += 1;
  state.energy = state.maxEnergy;
  if (state.turn === 1) state.energy += charmAmount(state, "energyBonus");
  const drawCount = 5 + charmAmount(state, "handSize") +
    (state.turn === 1 ? charmAmount(state, "drawBonus") : 0);
  drawCards(state, drawCount);
}

export function drawCards(state, count) {
  for (let i = 0; i < count; i++) {
    if (state.drawPile.length === 0) {
      if (state.discardPile.length === 0) return;
      state.drawPile = shuffle(state.discardPile, state.rng);
      state.discardPile = [];
    }
    state.hand.push(state.drawPile.pop());
  }
}

// Play hand[index] at the foe. The card becomes a named rung.
export function playCard(state, index) {
  const card = state.hand[index];
  if (!card) return { ok: false, why: "No such card." };
  if (card.cost > state.energy) return { ok: false, why: "Not enough Energy." };
  state.energy -= card.cost;
  state.hand.splice(index, 1);
  state.discardPile.push(card);
  state.stats.cardsPlayed += 1;
  const rungValue = card.value + (card.suit === "rung" ? charmAmount(state, "rungBonus") : 0);
  state.height += rungValue;
  state.rungs.push({ name: card.name, value: rungValue, suit: card.suit });
  state.rungsSinceBank += 1;
  const result = { ok: true, card, rungValue, damage: 0, block: 0, killed: false };
  if (card.suit === "hearth") {
    result.block = card.power + charmAmount(state, "blockBonus");
    state.block += result.block;
    const heal = 2 + charmAmount(state, "hearthHeal");
    state.hp = Math.min(state.maxHp, state.hp + heal);
  } else if (state.foe) {
    result.damage = cardDamage(state, card);
    const through = Math.max(0, result.damage - state.foe.block);
    state.foe.block = Math.max(0, state.foe.block - result.damage);
    state.foe.hp -= through;
    if (card.suit === "gale") {
      const cut = 4 + charmAmount(state, "sawBonus");
      for (const intent of state.foe.intents) {
        if (intent.kind === "SAW") intent.amount = Math.max(0, intent.amount - cut);
      }
    }
    if (card.suit === "star" && rungsAboveCheckpoint(state) >= 3) drawCards(state, 1);
    if (state.foe.hp <= 0) result.killed = true;
  }
  state.log.push(
    `${card.name} becomes a rung: +${rungValue} HEIGHT (now ${state.height}).`,
  );
  return result;
}

// The foe acts on its shown intent, then the next turn begins.
export function endTurn(state) {
  const events = [];
  if (state.foe && state.foe.hp > 0) {
    for (const intent of state.foe.intents) {
      events.push(applyIntent(state, intent));
      if (state.hp <= 0) break;
    }
  }
  state.discardPile.push(...state.hand);
  state.hand = [];
  state.block = 0;
  if (state.hp <= 0) {
    state.over = true;
    state.won = false;
    state.screen = "trophy";
    state.log.push("The ladder comes down. Unbanked HEIGHT is gone with the wind.");
    return events;
  }
  startTurn(state);
  return events;
}

export function applyIntent(state, intent) {
  if (intent.kind === "SAW") {
    const cut = Math.max(0, intent.amount - charmAmount(state, "sawGuard"));
    const before = state.height;
    state.height = Math.max(state.checkpoint - 20, state.height - cut);
    let remaining = before - state.height;
    while (remaining > 0 && state.rungs.length) {
      const top = state.rungs[state.rungs.length - 1];
      if (top.value <= remaining) {
        remaining -= top.value;
        state.rungs.pop();
      } else {
        top.value -= remaining;
        remaining = 0;
      }
    }
    state.stats.sawnTotal += before - state.height;
    return `SAW ${intent.amount}: HEIGHT ${before} -> ${state.height}.`;
  }
  if (intent.kind === "GUST" || intent.kind === "GALE") {
    const hit = Math.max(0, intent.amount - charmAmount(state, "gustGuard"));
    const through = Math.max(0, hit - state.block);
    state.block = Math.max(0, state.block - hit);
    state.hp -= through;
    return `${intent.kind} ${intent.amount}: ${through} through Block, HP now ${state.hp}.`;
  }
  if (intent.kind === "BRACE") {
    state.foe.block += intent.amount;
    return `BRACE: foe gains ${intent.amount} Block.`;
  }
  if (intent.kind === "TAX") {
    const stolen = Math.min(state.banked, intent.amount);
    state.banked -= stolen;
    return `TAX: ${stolen} banked marks taken.`;
  }
  if (intent.kind === "CURSE") {
    state.statuses.push({ id: "counted", turns: intent.amount });
    return `CURSE: you are Counted for ${intent.amount} turn(s).`;
  }
  return `${intent.kind} ${intent.amount}.`;
}

export function winRoom(state) {
  const room = currentRoom(state);
  state.clearedRooms.push(room.number);
  state.stats.roomsCleared += 1;
  const reward = room.rewardMarks + charmAmount(state, "marksBonus") +
    (room.type === "elite" ? charmAmount(state, "eliteBonus") : 0) +
    (room.type === "boss" ? charmAmount(state, "bossBonus") : 0);
  state.banked += reward;
  // Grandma's buns: a bite after every fight, more after big ones.
  if (room.type === "fight") state.hp = Math.min(state.maxHp, state.hp + 4);
  if (room.type === "elite") state.hp = Math.min(state.maxHp, state.hp + 8);
  if (room.type === "boss") state.hp = Math.min(state.maxHp, state.hp + 18);
  state.foe = null;
  if (room.number >= 72) {
    state.over = true;
    state.won = true;
    state.screen = "trophy";
    return { reward, finished: true };
  }
  state.draft = draftPool(room.act, state.rng);
  state.screen = "draft";
  return { reward, finished: false };
}

export function chooseDraft(state, index) {
  const card = state.draft[index];
  if (card) state.deck.push({ ...card });
  state.draft = [];
  advanceRoom(state);
}

export function advanceRoom(state, skip = 0) {
  state.roomNumber = Math.min(72, state.roomNumber + 1 + skip);
  const room = currentRoom(state);
  const act = ACTS[room.act - 1];
  if (state.checkpoint < act.checkpoint) {
    state.checkpoint = act.checkpoint + charmAmount(state, "checkpointBonus");
    state.height = Math.max(state.height, state.checkpoint);
  }
  state.windInRooms = Math.max(0, state.windInRooms - 1 - skip);
  state.screen = "map";
}

export function restAtHearth(state) {
  const heal = 14 + charmAmount(state, "restBonus");
  const before = state.hp;
  state.hp = Math.min(state.maxHp, state.hp + heal);
  state.height = state.checkpoint;
  state.rungs = [];
  state.rungsSinceBank = 0;
  return { healed: state.hp - before, hp: state.hp };
}

export function takeShortcut(state) {
  const before = state.height;
  state.height = Math.floor(state.height / 2);
  state.rungs = state.rungs.slice(0, Math.ceil(state.rungs.length / 2));
  advanceRoom(state, 2);
  return { before, after: state.height };
}

export function useTool(state, index) {
  const tool = state.tools[index];
  if (!tool) return { ok: false };
  state.tools.splice(index, 1);
  if (tool.hook === "height") {
    state.height += tool.amount;
    state.rungs.push({ name: tool.name, value: tool.amount, suit: "rung" });
  } else if (tool.hook === "heal") {
    state.hp = Math.min(state.maxHp, state.hp + tool.amount);
  } else if (tool.hook === "block") state.block += tool.amount;
  else if (tool.hook === "energy") state.energy += tool.amount;
  else if (tool.hook === "draw") drawCards(state, tool.amount);
  else if (tool.hook === "damage" && state.foe) state.foe.hp -= tool.amount;
  else if (tool.hook === "bankNow") return bankTheClimb(state, true);
  else if (tool.hook === "marks") state.banked += tool.amount;
  else if (tool.hook === "checkpoint") state.checkpoint += tool.amount;
  state.log.push(`Tool used: ${tool.name}.`);
  return { ok: true, tool };
}

// Trophy score: every line is computed from run state, lines sum
// to the giant total. finishRun is the only place score is made.
export function finishRun(state) {
  const lines = [
    { label: `Rooms cleared ${state.stats.roomsCleared} x 10`, points: state.stats.roomsCleared * 10 },
    { label: "Moonmarks banked", points: state.banked },
    { label: `Rung bonuses (${state.stats.cardsPlayed} cards + ${state.stats.banks} banks x10)`,
      points: state.stats.cardsPlayed + state.stats.banks * 10 },
    { label: state.stats.sawnTotal === 0 ? "No-saw bonus" : "Saw damage taken",
      points: state.stats.sawnTotal === 0 ? 150 : -state.stats.sawnTotal },
    { label: `HP left ${state.hp} x 8`, points: state.hp * 8 },
    { label: "Charm blessings", points: charmAmount(state, "scoreBonus") },
  ];
  const total = lines.reduce((sum, l) => sum + l.points, 0);
  return { lines, total, won: state.won };
}

export { CARDS, CARD_BY_ID, FOES, BOSSES, ROOMS, CHARMS, TOOLS };
