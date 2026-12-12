// MOONLADDER map screen: all 72 rooms spiral up the mountain around
// the ladder. Cleared rooms are teal with their banked marks, the
// route is a gold rope, and the three next rooms are priced.
import {
  PALETTE, text, textShadow, panel, bar, chip, footer,
  CONTENT_FOOTER, RULE_FOOTER, paperGrain, jitter,
} from "./ui.js";
import { dawnSky, giantMoon, skyClouds, kite } from "./art-sky.js";
import { drawNia } from "./art-people.js";
import { ROOMS, ACTS } from "./data-world.js";
import { mapChoices } from "./shots.js";

// Spiral position of room n (1..72) around the mountain.
export function roomPoint(n) {
  const t = (n - 1) / 71;
  const angle = -Math.PI * 0.55 + t * Math.PI * 4.6;
  const radius = 318 - t * 238;
  return {
    x: 428 + Math.cos(angle) * radius * 1.12,
    y: 478 + Math.sin(angle) * radius * 0.78 - t * 150,
    t,
  };
}

const TYPE_STYLE = {
  fight: { color: "#F08A4B", glyph: "x", label: "FIGHT" },
  elite: { color: PALETTE.coral, glyph: "!", label: "ELITE" },
  event: { color: "#7A4E9E", glyph: "?", label: "EVENT" },
  rest: { color: PALETTE.teal, glyph: "+", label: "HEARTH" },
  boss: { color: PALETTE.indigo, glyph: "B", label: "BOSS" },
};

export function renderMap(ctx, state) {
  dawnSky(ctx, "morning");
  skyClouds(ctx, "morning");
  giantMoon(ctx, 428, 150, 92, true);
  mountain(ctx);
  routeRope(ctx, state);
  for (const room of ROOMS) roomNode(ctx, state, room);
  // Nia stands on the current room.
  const here = roomPoint(state.roomNumber);
  drawNia(ctx, here.x + 34, here.y - 52, 0.62, "wave");
  textShadow(ctx, `ROOM ${state.roomNumber}/72`, here.x + 96, Math.max(156, here.y - 148), 24,
    PALETTE.coralDark, "center");
  kite(ctx, 150, 250, 0.7, PALETTE.teal, PALETTE.yellow);
  mapBanner(ctx, state);
  sidePanel(ctx, state);
  footer(ctx, CONTENT_FOOTER, RULE_FOOTER);
  paperGrain(ctx, 1280, 800, 700);
}

function mountain(ctx) {
  // Three depth layers: far ridge, mid slope, near slope with pines.
  ridge(ctx, 560, "#D9A878", 3);
  ridge(ctx, 640, "#B98A5E", 7);
  ctx.beginPath();
  ctx.moveTo(40, 764);
  ctx.quadraticCurveTo(300, 330, 428, 238);
  ctx.quadraticCurveTo(560, 330, 820, 764);
  ctx.closePath();
  const grad = ctx.createLinearGradient(0, 240, 0, 764);
  grad.addColorStop(0, "#E8C496");
  grad.addColorStop(0.55, "#C99A68");
  grad.addColorStop(1, "#A9762F");
  ctx.fillStyle = grad;
  ctx.fill();
  ctx.lineWidth = 3.5;
  ctx.strokeStyle = "rgba(90,58,32,0.8)";
  ctx.stroke();
  // Hatched shade on the right slope (light from upper left).
  ctx.save();
  ctx.clip();
  ctx.strokeStyle = "rgba(90,58,32,0.20)";
  ctx.lineWidth = 2;
  for (let i = 0; i < 26; i++) {
    const hx = 470 + i * 15;
    ctx.beginPath();
    ctx.moveTo(hx, 300 + i * 8);
    ctx.lineTo(hx + 90, 470 + i * 10);
    ctx.stroke();
  }
  ctx.restore();
  // Snow-and-cream cap where the ladder lands.
  ctx.beginPath();
  ctx.moveTo(368, 306);
  ctx.quadraticCurveTo(428, 238, 488, 306);
  ctx.quadraticCurveTo(458, 330, 428, 316);
  ctx.quadraticCurveTo(398, 330, 368, 306);
  ctx.closePath();
  ctx.fillStyle = PALETTE.cream;
  ctx.fill();
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = "rgba(150,110,60,0.7)";
  ctx.stroke();
  // Pines with jitter, three sizes by depth.
  for (let i = 0; i < 34; i++) {
    const px = 130 + ((i * 173) % 600) + jitter(i, 14);
    const py = 470 + ((i * 97) % 260);
    const s = 0.5 + (py - 440) / 420;
    pine(ctx, px, py, s, i);
  }
  // The ladder itself, drawn up the mountain face to the Moon.
  ctx.strokeStyle = PALETTE.bambooDark;
  ctx.lineWidth = 7;
  ctx.lineCap = "round";
  for (const side of [-13, 13]) {
    ctx.beginPath();
    ctx.moveTo(428 + side - 60, 700);
    ctx.lineTo(428 + side, 252);
    ctx.stroke();
  }
  ctx.strokeStyle = PALETTE.coral;
  ctx.lineWidth = 5;
  for (let i = 0; i < 12; i++) {
    const f = i / 11;
    const cx = 368 + 60 * f;
    const cy = 700 - 448 * f;
    ctx.beginPath();
    ctx.moveTo(cx - 17, cy);
    ctx.lineTo(cx + 17, cy);
    ctx.stroke();
  }
  text(ctx, "THE MOONLADDER", 428, 742, 17, PALETTE.tealDark, "center", 900);
}

function ridge(ctx, baseY, color, seed) {
  ctx.beginPath();
  ctx.moveTo(0, 764);
  for (let x = 0; x <= 1280; x += 80) {
    ctx.lineTo(x, baseY - 90 - Math.abs(Math.sin((x + seed * 40) / 130)) * 130);
  }
  ctx.lineTo(1280, 764);
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.globalAlpha = 0.55;
  ctx.fill();
  ctx.globalAlpha = 1;
}

function pine(ctx, x, y, s, seed) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.fillStyle = "rgba(90,58,32,0.35)";
  ctx.beginPath();
  ctx.ellipse(14, 4, 22, 5, 0.25, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#7A4E22";
  ctx.fillRect(-3, -14, 6, 16);
  for (let tier = 0; tier < 3; tier++) {
    const w = 34 - tier * 8;
    const ty = -12 - tier * 17;
    ctx.beginPath();
    ctx.moveTo(-w / 2 + jitter(seed + tier, 3), ty);
    ctx.lineTo(0, ty - 26);
    ctx.lineTo(w / 2 + jitter(seed + tier + 9, 3), ty);
    ctx.closePath();
    ctx.fillStyle = tier % 2 ? PALETTE.teal : "#2C7A73";
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = "rgba(20,60,57,0.8)";
    ctx.stroke();
  }
  ctx.restore();
}

function routeRope(ctx, state) {
  ctx.save();
  ctx.strokeStyle = "rgba(90,58,32,0.55)";
  ctx.lineWidth = 7;
  ctx.lineCap = "round";
  ctx.beginPath();
  for (let n = 1; n <= 72; n++) {
    const p = roomPoint(n);
    if (n === 1) ctx.moveTo(p.x, p.y);
    else ctx.lineTo(p.x, p.y);
  }
  ctx.stroke();
  ctx.strokeStyle = PALETTE.yellow;
  ctx.lineWidth = 4;
  ctx.setLineDash([12, 8]);
  ctx.beginPath();
  for (let n = 1; n <= state.roomNumber; n++) {
    const p = roomPoint(n);
    if (n === 1) ctx.moveTo(p.x, p.y);
    else ctx.lineTo(p.x, p.y);
  }
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.restore();
}

function roomNode(ctx, state, room) {
  const p = roomPoint(room.number);
  const cleared = state.clearedRooms.includes(room.number);
  const current = room.number === state.roomNumber;
  const next = room.number > state.roomNumber && room.number <= state.roomNumber + 3;
  const style = TYPE_STYLE[room.type];
  const r = room.type === "boss" ? 17 : current ? 16 : 12.5;
  ctx.save();
  ctx.shadowColor = "rgba(90,55,25,0.45)";
  ctx.shadowOffsetX = 3;
  ctx.shadowOffsetY = 4;
  ctx.beginPath();
  ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
  ctx.fillStyle = cleared ? PALETTE.teal : current ? PALETTE.yellow : style.color;
  ctx.fill();
  ctx.restore();
  ctx.beginPath();
  ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
  ctx.lineWidth = current || next ? 4 : 2.5;
  ctx.strokeStyle = current ? PALETTE.coral : PALETTE.ink;
  ctx.stroke();
  text(ctx, cleared ? "✓" : style.glyph, p.x, p.y + 6, r + 2,
    cleared || current ? "#FFF8E8" : "#FFF8E8", "center", 900);
  if (current || next || room.type === "boss") {
    text(ctx, String(room.number), p.x, p.y - r - 7, 15, PALETTE.ink, "center", 900);
  }
  // Banked marks earned in a cleared room, written under its node.
  const bankedHere = state.bankedByRoom[room.number];
  if (bankedHere) {
    text(ctx, `+${bankedHere}`, p.x, p.y + r + 16, 13.5, PALETTE.tealDark, "center", 900);
  }
}

function mapBanner(ctx, state) {
  panel(ctx, 12, 10, 1256, 118, PALETTE.paper, PALETTE.ink);
  text(ctx, "MOONLADDER MAP", 30, 50, 27, PALETTE.tealDark, "left", 900);
  text(ctx, `Room ${state.roomNumber}/72 · ${ACTS[1].name}`, 30, 80, 18, PALETTE.ink, "left", 800);
  text(ctx, "72 rooms spiral to the Moon", 30, 106, 16, "#7A5A38", "left", 700);
  const rungs = state.rungs.map((r) => r.value).join("+");
  textShadow(ctx, `HEIGHT ${state.height} = ${rungs}`, 628, 72, 42, PALETTE.ink, "center");
  text(ctx, `BANK NOW ${state.height} x 2 = ${state.height * 2} MOONMARKS · BANKED ${state.banked}`,
    610, 108, 20, PALETTE.tealDark, "center", 900);
  textShadow(ctx, `+${state.height * 2} BANK`, 1246, 66, 44, PALETTE.teal, "right");
  chip(ctx, 1010, 82, `WIND RISES IN ${state.windInRooms} ROOMS`, PALETTE.coral, PALETTE.cream, 16);
}

function sidePanel(ctx, state) {
  const x = 862;
  panel(ctx, x, 142, 404, 612);
  text(ctx, "THE CLIMB SO FAR", x + 20, 178, 19, PALETTE.tealDark, "left", 900);
  text(ctx, `HP ${state.hp}/${state.maxHp}`, x + 384, 178, 19, PALETTE.coralDark, "right", 900);
  bar(ctx, x + 20, 188, 364, 18, state.hp / state.maxHp, PALETTE.coral);
  text(ctx, `HEIGHT ${state.height}`, x + 20, 240, 24, PALETTE.ink, "left", 900);
  text(ctx, `checkpoint ${state.checkpoint}`, x + 384, 240, 16, "#7A5A38", "right", 700);
  text(ctx, `BANKED ${state.banked} Moonmarks`, x + 20, 274, 20, PALETTE.tealDark, "left", 900);
  text(ctx, `best bank ${state.bestBank}`, x + 384, 274, 16, "#7A5A38", "right", 700);
  text(ctx, `DECK ${state.drawPile.length + state.hand.length + state.discardPile.length} cards · ${state.charms.length} charms · ${state.tools.length} tools`,
    x + 20, 304, 16.5, PALETTE.ink, "left", 800);
  // Act progress: three bands of 24 rooms.
  ACTS.forEach((act, i) => {
    const ay = 330 + i * 44;
    const done = state.clearedRooms.filter((n) => n > i * 24 && n <= (i + 1) * 24).length;
    text(ctx, act.name, x + 20, ay, 15.5, PALETTE.ink, "left", 800);
    bar(ctx, x + 20, ay + 8, 300, 14, done / 24, [PALETTE.teal, PALETTE.yellow, PALETTE.coral][i]);
    text(ctx, `${done}/24`, x + 384, ay + 20, 16, PALETTE.ink, "right", 900);
  });
  text(ctx, "NEXT ROOM — CHOOSE (Q / W / E)", x + 20, 486, 18, PALETTE.tealDark, "left", 900);
  mapChoices(state).forEach((choice, i) => {
    const cy = 500 + i * 84;
    const colors = [PALETTE.coral, PALETTE.teal, PALETTE.indigo];
    panel(ctx, x + 16, cy, 372, 74, i === 0 ? "#FFF3DC" : PALETTE.paper, colors[i]);
    ctx.beginPath();
    ctx.arc(x + 44, cy + 37, 17, 0, Math.PI * 2);
    ctx.fillStyle = colors[i];
    ctx.fill();
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = PALETTE.ink;
    ctx.stroke();
    text(ctx, choice.key, x + 44, cy + 44, 20, "#FFF8E8", "center", 900);
    text(ctx, choice.title, x + 72, cy + 30, 17.5, PALETTE.ink, "left", 900);
    text(ctx, choice.line, x + 72, cy + 52, 15.5, "#5A4632", "left", 700);
    text(ctx, choice.price, x + 372, cy + 30, 14.5, colors[i], "right", 900);
  });
}
