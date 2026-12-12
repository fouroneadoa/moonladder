// MOONLADDER main: canvas, input (mouse + keyboard), screen flow.
// ?shot=0..3 renders one screenshot state and stops (maker's shots
// are real renders of this code). Otherwise a full playable run:
// map -> combat -> draft -> rest/event/shop -> boss -> trophy.
import {
  newRun, startFight, playCard, endTurn, bankTheClimb, winRoom,
  chooseDraft, advanceRoom, restAtHearth, takeShortcut, useTool,
  currentRoom, finishRun,
} from "./engine.js";
import { CHARMS, TOOLS } from "./data-world.js";
import { upgradeCard } from "./data-cards.js";
import { SHOT_BUILDERS } from "./shots.js";
import { renderCombat, combatChoices } from "./render-combat.js";
import { renderMap } from "./render-map.js";
import { renderTrophy } from "./render-trophy.js";
import {
  renderTitle, renderDraft, renderChoice,
  restChoices, eventChoices, shopChoices,
} from "./render-screens.js";
import { sfx, toggleMute } from "./audio.js";

const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");
const params = new URLSearchParams(location.search);
const shotParam = params.get("shot");

let state = newRun(Date.now() % 100000000);
let screen = "title";
let selectedCard = -1;
let message = "";
let messageUntil = 0;

function say(text) {
  message = text;
  messageUntil = performance.now() + 2600;
}

function draw() {
  ctx.clearRect(0, 0, 1280, 800);
  if (screen === "title") renderTitle(ctx, state);
  else if (screen === "map") renderMap(ctx, state);
  else if (screen === "combat") renderCombat(ctx, state, { selectedCard });
  else if (screen === "draft") renderDraft(ctx, state);
  else if (screen === "rest") {
    renderChoice(ctx, state, "HEARTH REST", "a warm stove, a chair",
      restChoices(state));
  } else if (screen === "event") {
    renderChoice(ctx, state, "A STRANGER ON THE ROOF", "a choice with a price",
      eventChoices(state));
  } else if (screen === "shop") {
    renderChoice(ctx, state, "THE KITE SELLER'S STALL", "tools and charms",
      shopChoices(state));
  } else if (screen === "trophy") renderTrophy(ctx, state);
  if (message && performance.now() < messageUntil) {
    ctx.font = "800 20px 'Trebuchet MS', Verdana, sans-serif";
    const w = ctx.measureText(message).width + 36;
    ctx.fillStyle = "rgba(43,33,24,0.92)";
    ctx.beginPath();
    ctx.roundRect(640 - w / 2, 716, w, 40, 12);
    ctx.fill();
    ctx.fillStyle = "#FFF1D6";
    ctx.textAlign = "center";
    ctx.fillText(message, 640, 743);
  }
}

function loop() {
  draw();
  requestAnimationFrame(loop);
}

function startRun() {
  state = newRun(Date.now() % 100000000);
  screen = "map";
  selectedCard = -1;
  say("Room 1: pick a road with Q / W / E, or click a choice.");
}

function enterRoom() {
  const room = currentRoom(state);
  if (room.type === "fight" || room.type === "elite" || room.type === "boss") {
    startFight(state, room);
    screen = "combat";
    say(`${state.foe.name} blocks ${room.name}.`);
  } else if (room.type === "rest") {
    screen = "rest";
  } else {
    screen = state.rng() < 0.5 ? "event" : "shop";
  }
}

function afterRoomCleared() {
  const result = winRoom(state);
  if (result.finished) {
    state.score = finishRun(state);
    screen = "trophy";
    sfx.win();
  } else {
    screen = "draft";
    sfx.draft();
    say(`Room cleared: +${result.reward} marks. Draft a card.`);
  }
}

function tryPlay(index) {
  const before = state.foe ? state.foe.hp : 0;
  const result = playCard(state, index);
  if (!result.ok) {
    say(result.why);
    return;
  }
  selectedCard = -1;
  sfx.rung(state.height);
  if (result.damage) sfx.hit();
  if (result.block) sfx.block();
  say(`${result.card.name} is a rung: HEIGHT ${state.height}.`);
  if (result.killed || (state.foe && state.foe.hp <= 0 && before > 0)) {
    afterRoomCleared();
  }
}

function tryBank() {
  const result = bankTheClimb(state);
  if (!result.ok) {
    say(result.why);
    return;
  }
  sfx.bank();
  say(`BANKED ${result.paid} Moonmarks. Ladder at checkpoint ${state.checkpoint}.`);
}

function tryEndTurn() {
  const events = endTurn(state);
  for (const event of events) {
    if (event.startsWith("SAW")) sfx.saw();
    if (event.includes("through")) sfx.hurt();
  }
  say(events[0] || "New turn.");
  if (state.over) {
    state.score = finishRun(state);
    screen = "trophy";
    sfx.lose();
  }
}

// Q/W/E: the three priced choices on combat and map screens.
function choose(index) {
  if (screen === "combat") {
    const choices = combatChoices(state);
    if (index === 0 && choices.best) tryPlay(choices.best.index);
    else if (index === 1) tryBank();
    else if (index === 2) tryEndTurn();
    return;
  }
  if (screen === "map") {
    if (index === 0) enterRoom();
    else if (index === 1) {
      // Hearth rest shortcut from the map choice panel.
      const room = currentRoom(state);
      if (room.type === "rest") screen = "rest";
      else {
        const rested = restAtHearth(state);
        say(`Rested: healed ${rested.healed}, HEIGHT back to ${state.checkpoint}.`);
        advanceRoom(state);
      }
    } else if (index === 2) {
      const cut = takeShortcut(state);
      say(`Kite shortcut: HEIGHT ${cut.before} -> ${cut.after}, skipped 3 rooms.`);
    }
    return;
  }
  if (screen === "draft") {
    chooseDraft(state, index);
    screen = "map";
    sfx.draft();
    return;
  }
  if (screen === "rest" || screen === "event" || screen === "shop") {
    resolveChoice(index);
  }
}

function resolveChoice(index) {
  const rng = state.rng;
  if (screen === "rest") {
    if (index === 0) {
      const rested = restAtHearth(state);
      say(`Warm bun: healed ${rested.healed}. HEIGHT ${state.checkpoint}.`);
    } else if (index === 1) {
      state.checkpoint += 10;
      say(`Checkpoint lashed 10 higher: ${state.checkpoint}.`);
    } else {
      const i = Math.floor(rng() * state.deck.length);
      state.deck[i] = upgradeCard(state.deck[i]);
      say(`Upgraded ${state.deck[i].name}.`);
    }
  } else if (screen === "event") {
    if (index === 0 && state.banked >= 40) {
      state.banked -= 40;
      const charm = CHARMS[Math.floor(rng() * CHARMS.length)];
      state.charms.push(charm);
      say(`New charm: ${charm.name}.`);
    } else if (index === 1) {
      const cut = takeShortcut(state);
      say(`Swallow race: HEIGHT ${cut.before} -> ${cut.after}.`);
      screen = "map";
      return;
    } else {
      state.hp = Math.min(state.maxHp, state.hp + 8);
      state.tools.push(TOOLS[Math.floor(rng() * TOOLS.length)]);
      say("Healed 8. A tool for the basket.");
    }
  } else if (screen === "shop") {
    if (index === 0 && state.banked >= 50) {
      state.banked -= 50;
      state.tools.push(TOOLS[Math.floor(rng() * TOOLS.length)]);
      say("Tool bought.");
    } else if (index === 1 && state.banked >= 90) {
      state.banked -= 90;
      const charm = CHARMS[Math.floor(rng() * CHARMS.length)];
      state.charms.push(charm);
      say(`Charm bought: ${charm.name}.`);
    } else {
      say("Just looking. Marks kept.");
    }
  }
  advanceRoom(state);
  screen = "map";
}

function onKey(event) {
  const key = event.key.toLowerCase();
  if (key === "m") {
    say(toggleMute() ? "Sound off." : "Sound on.");
    return;
  }
  if (screen === "title") {
    if (key === "enter" || key === " ") startRun();
    return;
  }
  if (screen === "trophy") {
    if (key === "enter") startRun();
    return;
  }
  if (key === "q") choose(0);
  else if (key === "w") choose(1);
  else if (key === "e") choose(2);
  else if (key === "b" && screen === "combat") tryBank();
  else if (key === " " && screen === "combat") {
    event.preventDefault();
    tryEndTurn();
  } else if (key >= "1" && key <= "6") {
    const index = Number(key) - 1;
    if (screen === "combat") {
      if (selectedCard === index) tryPlay(index);
      else selectedCard = index;
    } else if (screen === "draft") choose(index);
    else choose(index);
  } else if (key === "t" && screen === "combat" && state.tools.length) {
    const result = useTool(state, 0);
    if (result.ok) say(`Tool: ${result.tool ? result.tool.name : "banked"}.`);
  }
}

function onClick(event) {
  const rect = canvas.getBoundingClientRect();
  const x = ((event.clientX - rect.left) / rect.width) * 1280;
  const y = ((event.clientY - rect.top) / rect.height) * 800;
  sfx.click();
  if (screen === "title") {
    startRun();
    return;
  }
  if (screen === "trophy") {
    if (y > 690) startRun();
    return;
  }
  if (screen === "combat") {
    // Hand cards: click to select, click again (or the foe) to play.
    if (y >= 560 && y <= 764 && x >= 238 && x <= 238 + state.hand.length * 132) {
      const index = Math.floor((x - 238) / 132);
      if (selectedCard === index) tryPlay(index);
      else selectedCard = index;
      return;
    }
    if (x > 820 && y > 300 && y < 560 && selectedCard >= 0) {
      tryPlay(selectedCard);
      return;
    }
    if (x >= 872 && y >= 548 && y <= 756) {
      choose(Math.min(2, Math.floor((y - 596) / 54)));
      return;
    }
  }
  if (screen === "map" && x >= 862 && y >= 500 && y <= 752) {
    choose(Math.min(2, Math.floor((y - 500) / 84)));
    return;
  }
  if (screen === "draft") {
    const picks = Math.min(4, state.draft.length);
    const w = 216;
    const totalW = picks * (w + 36) - 36;
    const startX = 640 - totalW / 2;
    const index = Math.floor((x - startX) / (w + 36));
    if (index >= 0 && index < picks && y >= 196 && y <= 582) choose(index);
    return;
  }
  if (screen === "rest" || screen === "event" || screen === "shop") {
    if (x >= 430 && y >= 196 && y <= 196 + 3 * 132) {
      choose(Math.min(2, Math.floor((y - 196) / 132)));
    }
  }
}

if (shotParam !== null) {
  document.getElementById("hint").style.display = "none";
  document.getElementById("wrap").style.width = "1280px";
  const index = Math.max(0, Math.min(3, Number(shotParam) || 0));
  state = SHOT_BUILDERS[index]();
  screen = state.screen === "map" ? "map"
    : state.screen === "trophy" ? "trophy" : "combat";
  draw();
  document.title = `MOONLADDER shot ${index}`;
} else {
  window.addEventListener("keydown", onKey);
  canvas.addEventListener("click", onClick);
  loop();
}
