// MOONLADDER trophy screen: BREAKFAST ON THE MOON. The giant score
// and every breakdown line come from engine.finishRun(state); the
// route map shows all 72 rooms cleared, charms are named, and
// Grandma finally gets her buns.
import {
  PALETTE, text, textShadow, panel, footer, CONTENT_FOOTER,
  RULE_FOOTER, paperGrain, chip,
} from "./ui.js";
import { dawnSky, giantMoon, skyClouds, kite } from "./art-sky.js";
import { drawNia } from "./art-people.js";
import { grandmaOnMoon } from "./art-sky.js";
import { roomPoint } from "./render-map.js";
import { ROOMS } from "./data-world.js";

export function renderTrophy(ctx, state) {
  const score = state.score;
  dawnSky(ctx, "moon");
  skyClouds(ctx, "moon");
  giantMoon(ctx, 640, 500, 252, false);
  moonTerrace(ctx);
  kite(ctx, 120, 220, 0.8, PALETTE.coral, PALETTE.yellow);
  kite(ctx, 1160, 200, 0.65, PALETTE.teal, PALETTE.coral);
  banner(ctx, state, score);
  breakdownPanel(ctx, state, score);
  routePanel(ctx, state);
  hugScene(ctx, state);
  statsStrip(ctx, state);
  footer(ctx, CONTENT_FOOTER, RULE_FOOTER);
  paperGrain(ctx, 1280, 800, 700);
}

function banner(ctx, state, score) {
  panel(ctx, 12, 10, 1256, 132, PALETTE.paper, PALETTE.ink);
  text(ctx, state.won ? "BREAKFAST ON THE MOON" : "THE LADDER COMES DOWN",
    30, 58, 40, PALETTE.tealDark, "left", 900);
  text(ctx, state.won
    ? "72 rooms climbed · Grandma got her buns, still warm"
    : `Fell in room ${state.roomNumber}/72 · unbanked HEIGHT lost to the wind`,
    30, 92, 19, PALETTE.ink, "left", 800);
  text(ctx, `BANKED ${state.banked} MOONMARKS · BEST BANK ${state.bestBank}`,
    30, 120, 17, PALETTE.tealDark, "left", 900);
  text(ctx, "SCORE", 1246, 44, 18, "#7A5A38", "right", 900);
  textShadow(ctx, score.total.toLocaleString("en-US"), 1246, 122, 84,
    PALETTE.coral, "right");
}

function breakdownPanel(ctx, state, score) {
  const x = 24;
  const y = 162;
  panel(ctx, x, y, 452, 330);
  text(ctx, "HOW THE SCORE ADDS UP", x + 22, y + 40, 19, PALETTE.tealDark, "left", 900);
  const visible = score.lines.filter((l) => l.points !== 0);
  visible.forEach((line, i) => {
    const ly = y + 84 + i * 42;
    text(ctx, line.label, x + 22, ly, 17.5, PALETTE.ink, "left", 700);
    text(ctx, line.points.toLocaleString("en-US"), x + 430, ly, 21,
      line.points >= 0 ? PALETTE.tealDark : PALETTE.coralDark, "right", 900);
    ctx.strokeStyle = "rgba(122,90,56,0.35)";
    ctx.lineWidth = 1.6;
    ctx.setLineDash([4, 5]);
    ctx.beginPath();
    ctx.moveTo(x + 22, ly + 12);
    ctx.lineTo(x + 430, ly + 12);
    ctx.stroke();
    ctx.setLineDash([]);
  });
  const totalY = y + 84 + visible.length * 42 + 8;
  ctx.fillStyle = PALETTE.tealDark;
  ctx.fillRect(x + 16, totalY - 30, 420, 44);
  text(ctx, "TOTAL", x + 30, totalY, 21, PALETTE.cream, "left", 900);
  text(ctx, score.total.toLocaleString("en-US"), x + 422, totalY, 30,
    PALETTE.yellow, "right", 900);
}

function routePanel(ctx, state) {
  const x = 804;
  const y = 162;
  panel(ctx, x, y, 452, 330);
  text(ctx, "THE WHOLE CLIMB · 72 ROOMS", x + 22, y + 40, 19, PALETTE.tealDark, "left", 900);
  // Mini route: same spiral as the map, scaled into the panel.
  const sx = (px) => x + 226 + (px - 428) * 0.52;
  const sy = (py) => y + 196 + (py - 400) * 0.52;
  ctx.save();
  ctx.strokeStyle = PALETTE.yellow;
  ctx.lineWidth = 3.5;
  ctx.lineCap = "round";
  ctx.beginPath();
  for (let n = 1; n <= 72; n++) {
    const p = roomPoint(n);
    if (n === 1) ctx.moveTo(sx(p.x), sy(p.y));
    else ctx.lineTo(sx(p.x), sy(p.y));
  }
  ctx.stroke();
  ctx.restore();
  for (const room of ROOMS) {
    const p = roomPoint(room.number);
    const cleared = state.clearedRooms.includes(room.number);
    ctx.beginPath();
    ctx.arc(sx(p.x), sy(p.y), room.type === "boss" ? 7 : 5, 0, Math.PI * 2);
    ctx.fillStyle = cleared ? PALETTE.teal : "#D8C8A8";
    ctx.fill();
    ctx.lineWidth = 1.6;
    ctx.strokeStyle = PALETTE.ink;
    ctx.stroke();
  }
  const moon = roomPoint(72);
  text(ctx, "MOON", sx(moon.x), sy(moon.y) - 14, 15, PALETTE.coralDark, "center", 900);
  text(ctx, "HOME", sx(roomPoint(1).x), sy(roomPoint(1).y) + 24, 15,
    PALETTE.tealDark, "center", 900);
  const banks = Object.entries(state.bankedByRoom)
    .map(([room, marks]) => `${room}:+${marks}`);
  text(ctx, `BANKS BY ROOM  ${banks.slice(0, 4).join(" · ")}`,
    x + 226, y + 296, 15, "#5A4632", "center", 800);
  text(ctx, banks.slice(4).join(" · "), x + 226, y + 318, 15, "#5A4632", "center", 800);
}

function hugScene(ctx, state) {
  // Grandma hugs Nia on the Moon terrace; the basket sits between
  // them, buns steaming. The human moment the whole climb was for.
  ctx.fillStyle = "rgba(150,110,60,0.35)";
  ctx.beginPath();
  ctx.ellipse(660, 668, 150, 18, 0.06, 0, Math.PI * 2);
  ctx.fill();
  grandmaOnMoon(ctx, 600, 524, 1.85);
  drawNia(ctx, 716, 540, 1.12, "wave");
  // Breakfast table with teapot and buns.
  ctx.fillStyle = "#8A5A30";
  ctx.fillRect(596, 640, 150, 12);
  ctx.fillRect(610, 652, 10, 44);
  ctx.fillRect(722, 652, 10, 44);
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = PALETTE.ink;
  ctx.strokeRect(596, 640, 150, 12);
  ctx.beginPath();
  ctx.ellipse(648, 626, 26, 18, 0, 0, Math.PI * 2);
  ctx.fillStyle = PALETTE.teal;
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(672, 620);
  ctx.quadraticCurveTo(692, 612, 690, 630);
  ctx.strokeStyle = PALETTE.tealDark;
  ctx.lineWidth = 6;
  ctx.stroke();
  for (const bx of [700, 724]) {
    ctx.beginPath();
    ctx.arc(bx, 628, 13, 0, Math.PI * 2);
    ctx.fillStyle = "#FFF3DC";
    ctx.fill();
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = PALETTE.ink;
    ctx.stroke();
  }
  ctx.strokeStyle = "rgba(255,255,255,0.9)";
  ctx.lineWidth = 3;
  for (const sx of [640, 706]) {
    ctx.beginPath();
    ctx.moveTo(sx, 600);
    ctx.quadraticCurveTo(sx - 7, 586, sx + 2, 574);
    ctx.stroke();
  }
  panel(ctx, 486, 700, 308, 52, PALETTE.coral, PALETTE.coralDark);
  text(ctx, "ENTER: NEXT LADDER", 640, 734, 24, "#FFF8E8", "center", 900);
}

function statsStrip(ctx, state) {
  const y = 512;
  panel(ctx, 24, y, 452, 240);
  text(ctx, "RUN STATS", 46, y + 38, 18, PALETTE.tealDark, "left", 900);
  const rows = [
    ["Turns taken", state.stats.turns],
    ["Cards played (rungs built)", state.stats.cardsPlayed],
    ["Times banked", state.stats.banks],
    ["Best single bank", state.bestBank],
    ["HEIGHT sawn away", state.stats.sawnTotal],
    ["HP left", `${state.hp}/${state.maxHp}`],
    ["Deck at the top", `${state.drawPile.length + state.hand.length + state.discardPile.length} cards`],
  ];
  rows.forEach(([label, value], i) => {
    const ry = y + 72 + i * 25;
    text(ctx, label, 46, ry, 16, PALETTE.ink, "left", 700);
    text(ctx, String(value), 454, ry, 17, PALETTE.tealDark, "right", 900);
  });
  panel(ctx, 804, y, 452, 240);
  text(ctx, "CHARMS CARRIED UP", 826, y + 38, 18, PALETTE.tealDark, "left", 900);
  let cx = 826;
  let cy = y + 56;
  for (const charm of state.charms) {
    ctx.font = "800 14px 'Trebuchet MS', Verdana, sans-serif";
    const w = ctx.measureText(charm.name).width + 22;
    if (cx + w > 1236) {
      cx = 826;
      cy += 40;
    }
    chip(ctx, cx, cy, charm.name, PALETTE.teal, PALETTE.cream, 14);
    cx += w + 10;
  }
  text(ctx, "Tools left in the basket:", 826, cy + 66, 16, PALETTE.ink, "left", 800);
  text(ctx, state.tools.map((t) => t.name).join(" · ") || "none — all spent",
    826, cy + 92, 15.5, "#5A4632", "left", 700);
  text(ctx, '"You climbed the whole sky for breakfast."',
    1030, y + 222, 16.5, PALETTE.coralDark, "center", 800);
}

function moonTerrace(ctx) {
  ctx.beginPath();
  ctx.moveTo(0, 800);
  ctx.lineTo(0, 724);
  ctx.quadraticCurveTo(420, 664, 760, 700);
  ctx.quadraticCurveTo(1040, 728, 1280, 696);
  ctx.lineTo(1280, 800);
  ctx.closePath();
  const grad = ctx.createLinearGradient(0, 660, 0, 800);
  grad.addColorStop(0, "#F7E7C4");
  grad.addColorStop(1, "#DFC08C");
  ctx.fillStyle = grad;
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = "#C9A86A";
  ctx.stroke();
  for (const [cx, cy, r] of [[140, 752, 40], [1080, 748, 48], [880, 722, 26]]) {
    ctx.beginPath();
    ctx.ellipse(cx, cy, r, r * 0.3, 0, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(190,160,100,0.45)";
    ctx.fill();
  }
}
