// MOONLADDER non-combat screens: title, card draft, hearth rest,
// event and shop choices. Same dawn world, same priced choices.
import {
  PALETTE, text, textShadow, panel, bar, footer, CONTENT_FOOTER,
  RULE_FOOTER, paperGrain, wrapText,
} from "./ui.js";
import {
  dawnSky, giantMoon, skyClouds, villageRoofs, kite, laundryLine,
} from "./art-sky.js";
import { drawNia } from "./art-people.js";
import { drawLadder } from "./art-ladder.js";
import { drawCard } from "./art-cards.js";
import { currentRoom } from "./engine.js";

export function renderTitle(ctx, state) {
  dawnSky(ctx, "dawn");
  skyClouds(ctx, "dawn");
  villageRoofs(ctx, 800);
  giantMoon(ctx, 1020, 240, 210, true);
  const ladder = drawLadder(ctx, 330, 712, 880, 190, [
    { name: "First Bamboo", value: 13, suit: "rung" },
    { name: "Laundry Crossing", value: 13, suit: "rung" },
    { name: "Tiled Ascent", value: 14, suit: "rung" },
    { name: "Bell Tower Rung", value: 16, suit: "rung" },
    { name: "Moonhook", value: 18, suit: "rung" },
  ], { checkpoint: 40, labelSide: -1, halfWidth: 36 });
  const p = ladder.pointAt(0.58);
  drawNia(ctx, p.x - 8, p.y - 40, 1.25);
  kite(ctx, 150, 260, 0.9, PALETTE.coral, PALETTE.yellow);
  laundryLine(ctx, 20, 540, 260, 500, 9);
  panel(ctx, 24, 24, 640, 252, "rgba(255,248,232,0.95)", PALETTE.ink);
  textShadow(ctx, "MOONLADDER", 52, 104, 72, PALETTE.tealDark, "left");
  text(ctx, "Every card you play becomes a rung.", 52, 146, 25, PALETTE.ink, "left", 900);
  wrapText(ctx,
    "Bank the climb at double before the wind saws it down. " +
    "96 cards (1,440 variants) · 48 foes · 18 bosses · 72 rooms · " +
    "36 charms · 24 tools. Carry the buns to Grandma on the Moon.",
    52, 182, 580, 18, "#5A4632", 24);
  panel(ctx, 52, 300, 360, 64, PALETTE.coral, PALETTE.coralDark);
  text(ctx, "ENTER · START THE CLIMB", 232, 341, 25, "#FFF8E8", "center", 900);
  text(ctx, "Click cards or press 1-5 · Q/W/E choose · B bank · Space end turn",
    52, 404, 17, PALETTE.ink, "left", 800);
  footer(ctx, CONTENT_FOOTER, RULE_FOOTER);
  paperGrain(ctx, 1280, 800, 700);
}

export function renderDraft(ctx, state) {
  dawnSky(ctx, "morning");
  skyClouds(ctx, "morning");
  villageRoofs(ctx, 800);
  giantMoon(ctx, 1150, 180, 130, true);
  const room = currentRoom(state);
  panel(ctx, 12, 10, 1256, 118, PALETTE.paper, PALETTE.ink);
  text(ctx, `ROOM ${room.number} CLEARED · ${room.name.toUpperCase()}`,
    30, 56, 30, PALETTE.tealDark, "left", 900);
  text(ctx, `HEIGHT ${state.height} still standing · banked ${state.banked} · HP ${state.hp}/${state.maxHp}`,
    30, 92, 19, PALETTE.ink, "left", 800);
  textShadow(ctx, "DRAFT 1 OF 3", 1246, 76, 46, PALETTE.coral, "right");
  text(ctx, "the deck grows taller", 1246, 106, 17, "#7A5A38", "right", 700);
  const picks = state.draft.slice(0, 4);
  const w = 216;
  const h = 304;
  const totalW = picks.length * (w + 36) - 36;
  picks.forEach((card, i) => {
    const x = 640 - totalW / 2 + i * (w + 36);
    drawCard(ctx, card, x, 196, w, h, { keyHint: String(i + 1) });
    panel(ctx, x, 524, w, 58, PALETTE.teal, PALETTE.tealDark);
    text(ctx, `PRESS ${i + 1}`, x + w / 2, 562, 24, "#FFF8E8", "center", 900);
  });
  text(ctx, "Every draft is a future rung: value is HEIGHT, power is the hit.",
    640, 644, 20, PALETTE.ink, "center", 800);
  footer(ctx, CONTENT_FOOTER, RULE_FOOTER);
  paperGrain(ctx, 1280, 800, 700);
}

// Generic priced-choice screen for rest / event / shop rooms.
export function renderChoice(ctx, state, title, flavour, choices) {
  dawnSky(ctx, "morning");
  skyClouds(ctx, "morning");
  villageRoofs(ctx, 800);
  giantMoon(ctx, 1140, 210, 150, true);
  const room = currentRoom(state);
  panel(ctx, 12, 10, 1256, 118, PALETTE.paper, PALETTE.ink);
  text(ctx, title, 30, 58, 34, PALETTE.tealDark, "left", 900);
  text(ctx, `Room ${room.number}/72 · ${room.name} · ${flavour}`, 30, 94, 18,
    PALETTE.ink, "left", 700);
  textShadow(ctx, `HP ${state.hp}/${state.maxHp}`, 1246, 64, 40, PALETTE.coral, "right");
  text(ctx, `HEIGHT ${state.height} · BANKED ${state.banked}`, 1246, 100, 19,
    PALETTE.tealDark, "right", 900);
  drawNia(ctx, 240, 430, 1.3);
  choices.forEach((choice, i) => {
    const y = 196 + i * 132;
    const colors = [PALETTE.coral, PALETTE.teal, PALETTE.indigo];
    panel(ctx, 430, y, 800, 112, PALETTE.paper, colors[i % 3]);
    ctx.beginPath();
    ctx.arc(492, y + 56, 26, 0, Math.PI * 2);
    ctx.fillStyle = colors[i % 3];
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = PALETTE.ink;
    ctx.stroke();
    text(ctx, String(i + 1), 492, y + 66, 30, "#FFF8E8", "center", 900);
    text(ctx, choice.title, 540, y + 48, 26, PALETTE.ink, "left", 900);
    text(ctx, choice.line, 540, y + 82, 19, "#5A4632", "left", 700);
    text(ctx, choice.price, 1206, y + 48, 20, colors[i % 3], "right", 900);
  });
  text(ctx, "Press Q / W / E or click a choice", 830, 640, 19, PALETTE.ink, "center", 800);
  footer(ctx, CONTENT_FOOTER, RULE_FOOTER);
  paperGrain(ctx, 1280, 800, 700);
}

export function restChoices(state) {
  return [
    {
      title: "EAT A WARM BUN BY THE STOVE",
      line: `Heal 14: HP ${state.hp} -> ${Math.min(state.maxHp, state.hp + 14)}`,
      price: `HEIGHT ${state.height} -> ${state.checkpoint}`,
    },
    {
      title: "LASH THE LADDER TIGHTER",
      line: "Checkpoint +10 for the rest of the run",
      price: "no heal",
    },
    {
      title: "UPGRADE A CARD AT THE HEARTH",
      line: "A random card gains +3 value and +3 power",
      price: "no heal",
    },
  ];
}

export function eventChoices(state) {
  return [
    {
      title: "THE KITE SELLER'S BARGAIN",
      line: "Pay 40 marks, gain a random charm",
      price: state.banked >= 40 ? "-40 marks" : "need 40 marks",
    },
    {
      title: "RACE THE SWALLOWS",
      line: "Skip 2 rooms, HEIGHT halves",
      price: `HEIGHT ${state.height} -> ${Math.floor(state.height / 2)}`,
    },
    {
      title: "SHARE A BUN WITH A STRANGER",
      line: "Heal 8 and draw a tool for the basket",
      price: "one bun (priceless)",
    },
  ];
}

export function shopChoices(state) {
  return [
    {
      title: "BUY A LADDER TOOL",
      line: "A random tool joins the basket",
      price: state.banked >= 50 ? "-50 marks" : "need 50 marks",
    },
    {
      title: "BUY A CHARM",
      line: "A random charm, tied on with red string",
      price: state.banked >= 90 ? "-90 marks" : "need 90 marks",
    },
    {
      title: "JUST LOOKING, THANK YOU",
      line: "Keep every mark. Grandma approves.",
      price: "free",
    },
  ];
}
