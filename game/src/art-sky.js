// MOONLADDER sky art: peach dawn over teal rooftops, a giant Moon
// with Grandma on it, named clouds, kites and laundry. Light comes
// from the upper left; every shadow falls long, down and right.
import { PALETTE, text, jitter, hatch } from "./ui.js";
import { NAMED_CLOUDS } from "./data-world.js";

export function dawnSky(ctx, mood = "dawn") {
  const grad = ctx.createLinearGradient(0, 0, 0, 800);
  if (mood === "moon") {
    grad.addColorStop(0, "#FFE9C9");
    grad.addColorStop(0.45, "#FFD9A8");
    grad.addColorStop(1, "#FFB27D");
  } else if (mood === "morning") {
    grad.addColorStop(0, "#FFF3D0");
    grad.addColorStop(0.5, "#FFDFae");
    grad.addColorStop(1, "#FFBE8A");
  } else {
    grad.addColorStop(0, "#FFF1D6");
    grad.addColorStop(0.42, "#FFD9A8");
    grad.addColorStop(0.78, "#FFB27D");
    grad.addColorStop(1, "#F08A4B");
  }
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1280, 800);
  // Sun glow, upper left: the one light source for the whole game.
  const sun = ctx.createRadialGradient(150, 90, 10, 150, 90, 420);
  sun.addColorStop(0, "rgba(255,252,230,0.95)");
  sun.addColorStop(0.25, "rgba(255,230,170,0.55)");
  sun.addColorStop(1, "rgba(255,220,160,0)");
  ctx.fillStyle = sun;
  ctx.fillRect(0, 0, 760, 560);
  ctx.beginPath();
  ctx.arc(150, 90, 44, 0, Math.PI * 2);
  ctx.fillStyle = "#FFFBEF";
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = "rgba(240,138,75,0.8)";
  ctx.stroke();
}

export function giantMoon(ctx, cx, cy, r, withGrandma = true) {
  ctx.save();
  ctx.shadowColor = "rgba(180,110,50,0.45)";
  ctx.shadowBlur = 34;
  ctx.shadowOffsetX = 14;
  ctx.shadowOffsetY = 16;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  const grad = ctx.createRadialGradient(cx - r * 0.4, cy - r * 0.4, r * 0.1, cx, cy, r);
  grad.addColorStop(0, "#FFFBEF");
  grad.addColorStop(0.7, PALETTE.moon);
  grad.addColorStop(1, PALETTE.moonShade);
  ctx.fillStyle = grad;
  ctx.fill();
  ctx.restore();
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.lineWidth = 4;
  ctx.strokeStyle = "#D9BE82";
  ctx.stroke();
  // Craters, shaded on the lower-right side like everything else.
  const craters = [
    [-0.42, -0.18, 0.16], [0.18, -0.44, 0.12], [0.44, 0.08, 0.19],
    [-0.12, 0.34, 0.13], [0.3, 0.48, 0.09], [-0.55, 0.3, 0.08],
  ];
  for (const [dx, dy, dr] of craters) {
    ctx.beginPath();
    ctx.arc(cx + dx * r, cy + dy * r, dr * r, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(217,190,130,0.5)";
    ctx.fill();
    ctx.beginPath();
    ctx.arc(cx + dx * r + dr * r * 0.35, cy + dy * r + dr * r * 0.35, dr * r * 0.72, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(190,160,100,0.35)";
    ctx.fill();
  }
  if (withGrandma) grandmaOnMoon(ctx, cx - r * 0.52, cy - r * 0.86, r / 150);
}

// Grandma Moonkeeper: red scarf, waving from the Moon's shoulder.
export function grandmaOnMoon(ctx, x, y, s = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  // Long shadow down-right.
  ctx.fillStyle = "rgba(150,110,60,0.35)";
  ctx.beginPath();
  ctx.ellipse(26, 58, 34, 8, 0.25, 0, Math.PI * 2);
  ctx.fill();
  // Dress
  ctx.beginPath();
  ctx.moveTo(-16, 56);
  ctx.quadraticCurveTo(-12, 8, -6, -6);
  ctx.lineTo(10, -6);
  ctx.quadraticCurveTo(16, 20, 20, 56);
  ctx.closePath();
  ctx.fillStyle = PALETTE.indigo;
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = PALETTE.ink;
  ctx.stroke();
  // Apron
  ctx.beginPath();
  ctx.moveTo(-8, 54);
  ctx.lineTo(-4, 6);
  ctx.lineTo(8, 6);
  ctx.lineTo(12, 54);
  ctx.closePath();
  ctx.fillStyle = PALETTE.paper;
  ctx.fill();
  ctx.stroke();
  // Waving arm (up, left) and resting arm.
  ctx.lineWidth = 8;
  ctx.lineCap = "round";
  ctx.strokeStyle = PALETTE.indigo;
  ctx.beginPath();
  ctx.moveTo(-6, 2);
  ctx.quadraticCurveTo(-26, -16, -30, -38);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(10, 2);
  ctx.quadraticCurveTo(24, 14, 26, 30);
  ctx.stroke();
  ctx.fillStyle = "#F2C49B";
  ctx.beginPath();
  ctx.arc(-30, -42, 7, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(26, 33, 6, 0, Math.PI * 2);
  ctx.fill();
  // Head + red scarf with knot and tails.
  ctx.beginPath();
  ctx.arc(2, -22, 15, 0, Math.PI * 2);
  ctx.fillStyle = "#F2C49B";
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = PALETTE.ink;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(2, -27, 16, Math.PI * 0.95, Math.PI * 2.05);
  ctx.quadraticCurveTo(18, -12, 12, -8);
  ctx.quadraticCurveTo(2, -16, -10, -8);
  ctx.quadraticCurveTo(-15, -14, -14, -27);
  ctx.closePath();
  ctx.fillStyle = PALETTE.coral;
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(14, -12);
  ctx.quadraticCurveTo(30, -2, 34, 14);
  ctx.quadraticCurveTo(22, 12, 14, 2);
  ctx.closePath();
  ctx.fillStyle = PALETTE.coralDark;
  ctx.fill();
  ctx.stroke();
  // Smile + glasses.
  ctx.lineWidth = 2;
  ctx.strokeStyle = PALETTE.ink;
  ctx.beginPath();
  ctx.arc(-4, -20, 5, 0, Math.PI * 2);
  ctx.arc(8, -20, 5, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(2, -13, 5, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.stroke();
  ctx.restore();
}

export function namedCloud(ctx, x, y, s, name, seed) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.fillStyle = "rgba(190,120,70,0.28)";
  cloudPath(ctx, 12, 14, seed);
  ctx.fill();
  const grad = ctx.createLinearGradient(0, -34, 0, 26);
  grad.addColorStop(0, "#FFFDF6");
  grad.addColorStop(1, "#FFE3C2");
  ctx.fillStyle = grad;
  cloudPath(ctx, 0, 0, seed);
  ctx.fill();
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = "rgba(180,120,70,0.55)";
  ctx.stroke();
  ctx.restore();
  if (name) {
    text(ctx, name, x, y + 34 * s, 13, "rgba(122,78,40,0.85)", "center", 700);
  }
}

function cloudPath(ctx, ox, oy, seed) {
  ctx.beginPath();
  const puffs = [
    [-52, 8, 30], [-24, -12, 38], [12, -18, 44], [46, -4, 34], [66, 12, 24],
  ];
  for (let i = 0; i < puffs.length; i++) {
    const [px, py, pr] = puffs[i];
    ctx.moveTo(ox + px + pr + jitter(seed + i, 3), oy + py);
    ctx.arc(ox + px + jitter(seed + i, 3), oy + py + jitter(seed + i + 9, 2), pr, 0, Math.PI * 2);
  }
}

export function skyClouds(ctx, mood = "dawn") {
  namedCloud(ctx, 392, 222, 0.8, NAMED_CLOUDS[0], 11);
  namedCloud(ctx, 640, 150, 0.62, NAMED_CLOUDS[2], 23);
  namedCloud(ctx, 1080, 330, 0.7, NAMED_CLOUDS[5], 37);
  namedCloud(ctx, 180, 360, 0.55, NAMED_CLOUDS[3], 41);
  if (mood !== "moon") namedCloud(ctx, 880, 120, 0.5, NAMED_CLOUDS[6], 53);
  // Swallows: two-stroke birds, deterministic places.
  ctx.strokeStyle = "rgba(39,67,107,0.8)";
  ctx.lineWidth = 2.4;
  ctx.lineCap = "round";
  const birds = [[470, 120], [520, 96], [760, 210], [820, 180], [250, 270]];
  for (const [bx, by] of birds) {
    ctx.beginPath();
    ctx.moveTo(bx - 11, by);
    ctx.quadraticCurveTo(bx - 4, by - 7, bx, by);
    ctx.quadraticCurveTo(bx + 4, by - 7, bx + 11, by);
    ctx.stroke();
  }
}

export function kite(ctx, x, y, s, color, tailColor) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.rotate(0.18);
  ctx.fillStyle = "rgba(150,90,50,0.3)";
  kitePath(ctx, 7, 9);
  ctx.fill();
  kitePath(ctx, 0, 0);
  ctx.fillStyle = color;
  ctx.fill();
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = PALETTE.ink;
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(0, -34);
  ctx.lineTo(0, 40);
  ctx.moveTo(-26, 0);
  ctx.lineTo(26, 0);
  ctx.lineWidth = 1.6;
  ctx.strokeStyle = "rgba(43,33,24,0.55)";
  ctx.stroke();
  // Bow tail.
  ctx.strokeStyle = "rgba(43,33,24,0.6)";
  ctx.beginPath();
  ctx.moveTo(0, 40);
  ctx.quadraticCurveTo(-14, 74, 4, 108);
  ctx.stroke();
  for (let i = 0; i < 4; i++) {
    const tx = -6 + i * 3 + jitter(i + x, 3);
    const ty = 56 + i * 17;
    ctx.fillStyle = i % 2 ? tailColor : PALETTE.paper;
    ctx.beginPath();
    ctx.moveTo(tx - 8, ty - 5);
    ctx.lineTo(tx + 8, ty - 5);
    ctx.lineTo(tx, ty + 6);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}

function kitePath(ctx, ox, oy) {
  ctx.beginPath();
  ctx.moveTo(ox, oy - 34);
  ctx.lineTo(ox + 26, oy);
  ctx.lineTo(ox, oy + 40);
  ctx.lineTo(ox - 26, oy);
  ctx.closePath();
}

// Teal-tiled village roofs along the bottom, three depth layers:
// far roofs pale, near roofs dark with lit windows and laundry.
export function villageRoofs(ctx, baseY = 800) {
  roofRow(ctx, baseY - 96, 0.72, "#3E8B85", "#2C6B66", 7, false);
  roofRow(ctx, baseY - 58, 0.9, "#2C7A73", "#1F5E59", 19, true);
  roofRow(ctx, baseY - 14, 1.12, PALETTE.teal, PALETTE.tealDark, 31, true);
}

function roofRow(ctx, baseY, s, roof, roofDark, seed, windows) {
  let x = -30;
  let i = 0;
  while (x < 1300) {
    const w = (120 + ((seed * (i + 3) * 37) % 70)) * s;
    const h = (46 + ((seed * (i + 5) * 23) % 30)) * s;
    // Wall
    ctx.fillStyle = i % 2 ? "#F7E3C2" : "#F2D8B2";
    ctx.fillRect(x + 8 * s, baseY - h * 0.42, w - 16 * s, h * 0.42 + 60);
    // Roof: curved eaves, tile lines, hatched shade on the right.
    ctx.beginPath();
    ctx.moveTo(x - 8 * s, baseY - h * 0.34);
    ctx.quadraticCurveTo(x + w / 2, baseY - h * 1.28, x + w + 8 * s, baseY - h * 0.34);
    ctx.quadraticCurveTo(x + w / 2, baseY - h * 0.62, x - 8 * s, baseY - h * 0.34);
    ctx.closePath();
    ctx.fillStyle = roof;
    ctx.fill();
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = "rgba(20,60,57,0.8)";
    ctx.stroke();
    ctx.save();
    ctx.clip();
    hatch(ctx, x + w * 0.55, baseY - h * 1.3, w * 0.55, h, "rgba(10,45,42,0.25)", 8);
    ctx.strokeStyle = "rgba(255,248,232,0.35)";
    ctx.lineWidth = 1.6;
    for (let t = 0; t < 5; t++) {
      ctx.beginPath();
      ctx.moveTo(x + (w / 5) * t, baseY - h * 1.2);
      ctx.lineTo(x + (w / 5) * t - 6 * s, baseY - h * 0.3);
      ctx.stroke();
    }
    ctx.restore();
    // Ridge cap
    ctx.fillStyle = roofDark;
    roundCap(ctx, x + w * 0.3, baseY - h * 1.12, w * 0.4, 7 * s);
    if (windows) {
      for (let k = 0; k < 2; k++) {
        const wx = x + w * (0.28 + k * 0.4);
        const wy = baseY - h * 0.3;
        ctx.fillStyle = "#FFD66E";
        ctx.fillRect(wx, wy, 15 * s, 19 * s);
        ctx.lineWidth = 2;
        ctx.strokeStyle = PALETTE.ink;
        ctx.strokeRect(wx, wy, 15 * s, 19 * s);
        ctx.beginPath();
        ctx.moveTo(wx + 7.5 * s, wy);
        ctx.lineTo(wx + 7.5 * s, wy + 19 * s);
        ctx.stroke();
      }
    }
    x += w + 6 * s;
    i++;
  }
}

function roundCap(ctx, x, y, w, h) {
  ctx.beginPath();
  ctx.moveTo(x, y + h);
  ctx.quadraticCurveTo(x + w / 2, y - h, x + w, y + h);
  ctx.closePath();
  ctx.fill();
}

export function laundryLine(ctx, x1, y1, x2, y2, seed) {
  ctx.strokeStyle = "rgba(43,33,24,0.65)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + 26, x2, y2);
  ctx.stroke();
  const colors = [PALETTE.coral, PALETTE.paper, PALETTE.yellow, PALETTE.teal, "#F2C49B"];
  for (let i = 0; i < 5; i++) {
    const t = 0.14 + i * 0.18;
    const px = x1 + (x2 - x1) * t;
    const py = y1 + (y2 - y1) * t + Math.sin(t * Math.PI) * 24;
    const w = 30 + jitter(seed + i, 4);
    const h = 38 + jitter(seed + i + 20, 6);
    ctx.fillStyle = "rgba(150,90,50,0.3)";
    ctx.fillRect(px - w / 2 + 5, py + 6, w, h);
    ctx.fillStyle = colors[i % colors.length];
    ctx.beginPath();
    ctx.moveTo(px - w / 2, py);
    ctx.lineTo(px + w / 2, py);
    ctx.lineTo(px + w / 2 - 3, py + h);
    ctx.quadraticCurveTo(px, py + h - 7, px - w / 2 + 3, py + h);
    ctx.closePath();
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = "rgba(43,33,24,0.7)";
    ctx.stroke();
  }
}
