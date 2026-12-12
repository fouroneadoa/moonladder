// MOONLADDER card objects: the hook, mini ladder, wind kite, stove
// and pocket star drawn inside every card, each with a cast shadow.
import { PALETTE, hatch } from "./ui.js";

// The Moonhook: a great curved iron hook on a rope, moon-bright edge.
export function drawHook(ctx, suit) {
  ctx.save();
  ctx.translate(6, 8);
  ctx.strokeStyle = "rgba(120,80,40,0.4)";
  ctx.lineWidth = 15;
  hookPath(ctx);
  ctx.stroke();
  ctx.restore();
  ctx.strokeStyle = "#7A4E22";
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(-6, -64);
  ctx.quadraticCurveTo(2, -44, 4, -30);
  ctx.stroke();
  const iron = ctx.createLinearGradient(-40, -30, 40, 50);
  iron.addColorStop(0, "#F4F7F8");
  iron.addColorStop(0.55, "#B9CBD4");
  iron.addColorStop(1, "#7E97A6");
  ctx.strokeStyle = iron;
  ctx.lineWidth = 15;
  hookPath(ctx);
  ctx.stroke();
  ctx.strokeStyle = "rgba(255,255,255,0.9)";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(6, -34);
  ctx.quadraticCurveTo(30, -6, 22, 26);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(4, -36, 10, 0, Math.PI * 2);
  ctx.fillStyle = suit === "star" ? PALETTE.indigo : PALETTE.coral;
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = PALETTE.ink;
  ctx.stroke();
  // Sparkles where the hook catches light.
  ctx.strokeStyle = PALETTE.yellow;
  ctx.lineWidth = 3;
  for (const [sx, sy] of [[-34, 18], [38, -22], [30, 42]]) {
    ctx.beginPath();
    ctx.moveTo(sx - 8, sy);
    ctx.lineTo(sx + 8, sy);
    ctx.moveTo(sx, sy - 8);
    ctx.lineTo(sx, sy + 8);
    ctx.stroke();
  }
}

function hookPath(ctx) {
  ctx.beginPath();
  ctx.moveTo(4, -32);
  ctx.quadraticCurveTo(38, -8, 30, 28);
  ctx.quadraticCurveTo(22, 58, -12, 54);
  ctx.quadraticCurveTo(-40, 50, -38, 16);
  ctx.lineTo(-26, 30);
}

export function drawMiniLadder(ctx) {
  ctx.save();
  ctx.rotate(0.32);
  ctx.strokeStyle = "rgba(120,80,40,0.4)";
  ctx.lineWidth = 11;
  for (const side of [-24, 24]) {
    ctx.beginPath();
    ctx.moveTo(side + 6, -58 + 8);
    ctx.lineTo(side + 6, 58 + 8);
    ctx.stroke();
  }
  for (const side of [-24, 24]) {
    const grad = ctx.createLinearGradient(side - 6, 0, side + 6, 0);
    grad.addColorStop(0, "#E4BC72");
    grad.addColorStop(1, PALETTE.bambooDark);
    ctx.strokeStyle = grad;
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.moveTo(side, -58);
    ctx.lineTo(side, 58);
    ctx.stroke();
  }
  for (let i = 0; i < 5; i++) {
    const ry = -44 + i * 24;
    ctx.strokeStyle = i === 2 ? PALETTE.coral : "#D9A75E";
    ctx.lineWidth = i === 2 ? 10 : 8;
    ctx.beginPath();
    ctx.moveTo(-30, ry);
    ctx.lineTo(30, ry);
    ctx.stroke();
    ctx.strokeStyle = "#7A4E22";
    ctx.lineWidth = 2.4;
    for (const side of [-24, 24]) {
      ctx.beginPath();
      ctx.moveTo(side - 6, ry - 5);
      ctx.lineTo(side + 6, ry + 5);
      ctx.stroke();
    }
  }
  ctx.restore();
  // A tiny flag on top: this ladder is going somewhere.
  ctx.fillStyle = PALETTE.teal;
  ctx.beginPath();
  ctx.moveTo(16, -66);
  ctx.lineTo(46, -58);
  ctx.lineTo(16, -48);
  ctx.closePath();
  ctx.fill();
  ctx.lineWidth = 2.4;
  ctx.strokeStyle = PALETTE.ink;
  ctx.stroke();
}

export function drawWindKite(ctx) {
  // Wind swirls behind a coral kite.
  ctx.strokeStyle = "rgba(39,67,107,0.75)";
  ctx.lineWidth = 5;
  for (const [wy, len] of [[-34, 92], [2, 110], [38, 84]]) {
    ctx.beginPath();
    ctx.moveTo(-58, wy);
    ctx.quadraticCurveTo(-58 + len * 0.55, wy - 18, -58 + len, wy);
    ctx.quadraticCurveTo(-58 + len + 16, wy + 12, -58 + len - 8, wy + 16);
    ctx.stroke();
  }
  ctx.save();
  ctx.translate(16, -6);
  ctx.rotate(0.24);
  ctx.fillStyle = "rgba(150,90,50,0.35)";
  kiteShape(ctx, 6, 8);
  ctx.fill();
  kiteShape(ctx, 0, 0);
  const grad = ctx.createLinearGradient(-28, -36, 28, 42);
  grad.addColorStop(0, "#FF7A5C");
  grad.addColorStop(1, PALETTE.coralDark);
  ctx.fillStyle = grad;
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = PALETTE.ink;
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(0, -38);
  ctx.lineTo(0, 44);
  ctx.moveTo(-29, 0);
  ctx.lineTo(29, 0);
  ctx.lineWidth = 2;
  ctx.strokeStyle = "rgba(43,33,24,0.6)";
  ctx.stroke();
  ctx.restore();
  ctx.strokeStyle = "rgba(43,33,24,0.65)";
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(8, 34);
  ctx.quadraticCurveTo(-16, 58, -34, 66);
  ctx.stroke();
}

function kiteShape(ctx, ox, oy) {
  ctx.beginPath();
  ctx.moveTo(ox, oy - 38);
  ctx.lineTo(ox + 29, oy);
  ctx.lineTo(ox, oy + 44);
  ctx.lineTo(ox - 29, oy);
  ctx.closePath();
}

export function drawStove(ctx, name) {
  // Iron stove with a steamer basket, fire glow, soup steam.
  ctx.fillStyle = "rgba(120,80,40,0.35)";
  ctx.beginPath();
  ctx.ellipse(8, 56, 46, 10, 0.1, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(-38, 52);
  ctx.lineTo(-32, -6);
  ctx.lineTo(32, -6);
  ctx.lineTo(38, 52);
  ctx.closePath();
  const iron = ctx.createLinearGradient(-38, 0, 38, 0);
  iron.addColorStop(0, "#5A6E86");
  iron.addColorStop(0.5, "#3E5069");
  iron.addColorStop(1, "#2A3A4E");
  ctx.fillStyle = iron;
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = PALETTE.ink;
  ctx.stroke();
  // Fire door with flames.
  ctx.beginPath();
  ctx.roundRect(-18, 12, 36, 30, 8);
  ctx.fillStyle = "#2B2118";
  ctx.fill();
  ctx.stroke();
  for (let i = 0; i < 3; i++) {
    const fx = -10 + i * 10;
    ctx.beginPath();
    ctx.moveTo(fx - 6, 40);
    ctx.quadraticCurveTo(fx, 18 + (i % 2) * 6, fx + 6, 40);
    ctx.closePath();
    ctx.fillStyle = i === 1 ? PALETTE.yellow : PALETTE.peachDeep;
    ctx.fill();
  }
  // Steamer basket on top with buns.
  ctx.beginPath();
  ctx.moveTo(-34, -8);
  ctx.lineTo(34, -8);
  ctx.lineTo(28, -34);
  ctx.lineTo(-28, -34);
  ctx.closePath();
  ctx.fillStyle = "#D9A75E";
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = PALETTE.ink;
  ctx.stroke();
  ctx.strokeStyle = "rgba(122,84,32,0.7)";
  ctx.lineWidth = 2;
  for (const wy of [-16, -24]) {
    ctx.beginPath();
    ctx.moveTo(-32, wy);
    ctx.lineTo(32, wy);
    ctx.stroke();
  }
  for (const bx of [-16, 2, 18]) {
    ctx.beginPath();
    ctx.arc(bx, -40, 11, 0, Math.PI * 2);
    ctx.fillStyle = "#FFF3DC";
    ctx.fill();
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = PALETTE.ink;
    ctx.stroke();
  }
  ctx.strokeStyle = "rgba(255,255,255,0.9)";
  ctx.lineWidth = 3;
  for (const sx of [-12, 12]) {
    ctx.beginPath();
    ctx.moveTo(sx, -56);
    ctx.quadraticCurveTo(sx - 7, -68, sx + 2, -78);
    ctx.stroke();
  }
  if (name.includes("Scarf") || name.includes("Umbrella")) {
    ctx.strokeStyle = PALETTE.coral;
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(30, -30);
    ctx.quadraticCurveTo(56, -18, 60, 8);
    ctx.stroke();
  }
}

export function drawStarObject(ctx, name) {
  // A pocket star: five-pointed, shaded, on a string with beads.
  ctx.strokeStyle = "rgba(43,33,24,0.6)";
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(0, -70);
  ctx.lineTo(0, -34);
  ctx.stroke();
  for (const by of [-58, -46]) {
    ctx.beginPath();
    ctx.arc(0, by, 4.5, 0, Math.PI * 2);
    ctx.fillStyle = PALETTE.coral;
    ctx.fill();
  }
  ctx.save();
  ctx.translate(7, 9);
  starPath(ctx, 0, 4, 46, 20);
  ctx.fillStyle = "rgba(120,80,40,0.35)";
  ctx.fill();
  ctx.restore();
  starPath(ctx, 0, 4, 46, 20);
  const gold = ctx.createRadialGradient(-14, -16, 6, 0, 4, 50);
  gold.addColorStop(0, "#FFE98A");
  gold.addColorStop(0.6, PALETTE.yellow);
  gold.addColorStop(1, "#D99A06");
  ctx.fillStyle = gold;
  ctx.fill();
  ctx.lineWidth = 3.5;
  ctx.strokeStyle = PALETTE.ink;
  ctx.stroke();
  ctx.save();
  starPath(ctx, 0, 4, 46, 20);
  ctx.clip();
  hatch(ctx, 6, -44, 44, 96, "rgba(150,100,10,0.30)", 7);
  ctx.restore();
  ctx.fillStyle = PALETTE.ink;
  ctx.beginPath();
  ctx.arc(-8, 0, 3.2, 0, Math.PI * 2);
  ctx.arc(9, 0, 3.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = PALETTE.ink;
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.arc(0, 6, 7, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.stroke();
  if (name.includes("Ledger") || name.includes("Abacus")) {
    ctx.fillStyle = PALETTE.paper;
    ctx.fillRect(22, 26, 34, 26);
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = PALETTE.ink;
    ctx.strokeRect(22, 26, 34, 26);
    ctx.strokeStyle = PALETTE.indigo;
    ctx.lineWidth = 2;
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.moveTo(27, 34 + i * 7);
      ctx.lineTo(51, 34 + i * 7);
      ctx.stroke();
    }
  }
}

function starPath(ctx, cx, cy, outer, inner) {
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const r = i % 2 ? inner : outer;
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const px = cx + Math.cos(a) * r;
    const py = cy + Math.sin(a) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
}
