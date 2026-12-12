// MOONLADDER characters: Nia in her yellow raincoat with the bun
// basket, the Wind Warden with his saw, the Storm Mother, and the
// hug at the top. Painted shapes with one light direction (upper
// left) and long shadows down-right — never flat icons.
import { PALETTE, hatch, jitter } from "./ui.js";

// Nia climbing: one hand on the rail, one foot on a rung, basket of
// buns on her back. (x, y) is her centre; s scales ~170px tall.
export function drawNia(ctx, x, y, s = 1, pose = "climb") {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.lineCap = "round";
  // Long shadow thrown down-right onto sky/roof.
  ctx.fillStyle = "rgba(150,90,50,0.30)";
  ctx.beginPath();
  ctx.ellipse(52, 96, 58, 13, 0.32, 0, Math.PI * 2);
  ctx.fill();
  // Basket on her back (behind body, left side) with buns.
  ctx.save();
  ctx.translate(-34, -6);
  ctx.rotate(-0.12);
  ctx.fillStyle = "rgba(120,76,36,0.35)";
  basketPath(ctx, 6, 8);
  ctx.fill();
  basketPath(ctx, 0, 0);
  const weave = ctx.createLinearGradient(-24, -20, 24, 34);
  weave.addColorStop(0, "#D9A75E");
  weave.addColorStop(1, "#A9762F");
  ctx.fillStyle = weave;
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = PALETTE.ink;
  ctx.stroke();
  ctx.save();
  basketPath(ctx, 0, 0);
  ctx.clip();
  hatch(ctx, 2, -22, 26, 58, "rgba(90,58,20,0.35)", 7);
  ctx.strokeStyle = "rgba(90,58,20,0.55)";
  ctx.lineWidth = 2;
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    ctx.moveTo(-26, -8 + i * 12);
    ctx.lineTo(26, -8 + i * 12);
    ctx.stroke();
  }
  ctx.restore();
  // Buns peeking out, steam curls.
  for (const [bx, by] of [[-13, -24], [4, -29], [17, -22]]) {
    ctx.beginPath();
    ctx.arc(bx, by, 11, 0, Math.PI * 2);
    ctx.fillStyle = "#FFF3DC";
    ctx.fill();
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = PALETTE.ink;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(bx - 3, by - 3, 4, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(240,180,110,0.8)";
    ctx.fill();
  }
  ctx.strokeStyle = "rgba(255,255,255,0.85)";
  ctx.lineWidth = 2.6;
  for (const sx of [-8, 10]) {
    ctx.beginPath();
    ctx.moveTo(sx, -42);
    ctx.quadraticCurveTo(sx - 6, -54, sx + 2, -64);
    ctx.quadraticCurveTo(sx + 8, -72, sx + 2, -80);
    ctx.stroke();
  }
  ctx.restore();
  // Legs: one bent up on a rung, one trailing. Red boots.
  ctx.strokeStyle = PALETTE.indigo;
  ctx.lineWidth = 15;
  ctx.beginPath();
  ctx.moveTo(-4, 44);
  ctx.quadraticCurveTo(22, 58, 34, 44);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(-8, 46);
  ctx.quadraticCurveTo(-20, 70, -12, 92);
  ctx.stroke();
  boot(ctx, 38, 42, 0.5);
  boot(ctx, -10, 96, -0.15);
  // Yellow raincoat: big trapezoid, shaded right side, belt, pockets.
  ctx.beginPath();
  ctx.moveTo(-26, 52);
  ctx.quadraticCurveTo(-30, -6, -14, -34);
  ctx.quadraticCurveTo(0, -44, 16, -34);
  ctx.quadraticCurveTo(30, -4, 28, 52);
  ctx.quadraticCurveTo(0, 62, -26, 52);
  ctx.closePath();
  const coat = ctx.createLinearGradient(-28, -40, 30, 56);
  coat.addColorStop(0, "#FFD23E");
  coat.addColorStop(0.55, PALETTE.yellow);
  coat.addColorStop(1, "#D99A06");
  ctx.fillStyle = coat;
  ctx.fill();
  ctx.lineWidth = 3.5;
  ctx.strokeStyle = PALETTE.ink;
  ctx.stroke();
  ctx.save();
  ctx.clip();
  hatch(ctx, 12, -44, 22, 108, "rgba(150,100,10,0.30)", 7);
  ctx.restore();
  ctx.strokeStyle = "rgba(43,33,24,0.75)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(2, -36);
  ctx.lineTo(2, 54);
  ctx.stroke();
  for (const by of [-18, 0, 18]) {
    ctx.beginPath();
    ctx.arc(2, by, 3.4, 0, Math.PI * 2);
    ctx.fillStyle = PALETTE.coral;
    ctx.fill();
  }
  ctx.fillStyle = "#C98A06";
  ctx.fillRect(-27, 30, 56, 9);
  ctx.strokeRect(-27, 30, 56, 9);
  // Arms: right reaching up the rail, left holding on.
  ctx.strokeStyle = PALETTE.yellow;
  ctx.lineWidth = 14;
  ctx.beginPath();
  ctx.moveTo(18, -24);
  ctx.quadraticCurveTo(44, -48, 52, -78);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(-18, -20);
  ctx.quadraticCurveTo(-40, -2, -44, 22);
  ctx.stroke();
  ctx.strokeStyle = "rgba(150,100,10,0.6)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(20, -18);
  ctx.quadraticCurveTo(44, -44, 51, -72);
  ctx.stroke();
  hand(ctx, 53, -82);
  hand(ctx, -45, 27);
  // Head: determined face, hair bun, red scarf tail flying.
  ctx.beginPath();
  ctx.moveTo(-12, -52);
  ctx.quadraticCurveTo(-52, -44, -70, -22);
  ctx.quadraticCurveTo(-44, -26, -14, -38);
  ctx.closePath();
  ctx.fillStyle = PALETTE.coral;
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = PALETTE.ink;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(2, -58, 21, 0, Math.PI * 2);
  ctx.fillStyle = "#F2C49B";
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(2, -66, 21, Math.PI * 1.02, Math.PI * 1.98);
  ctx.quadraticCurveTo(16, -58, 8, -62);
  ctx.quadraticCurveTo(-6, -66, -18, -58);
  ctx.quadraticCurveTo(-19, -64, -19, -66);
  ctx.closePath();
  ctx.fillStyle = "#3A2A1E";
  ctx.fill();
  ctx.beginPath();
  ctx.arc(-14, -80, 9, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = PALETTE.ink;
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.arc(10, -56, 2.6, 0, Math.PI * 2);
  ctx.fillStyle = PALETTE.ink;
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(4, -64);
  ctx.lineTo(15, -62);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(11, -46, 5, 0.1 * Math.PI, 0.7 * Math.PI);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(17, -50, 5, 0, Math.PI * 2);
  ctx.fillStyle = "rgba(232,69,44,0.35)";
  ctx.fill();
  if (pose === "wave") {
    ctx.strokeStyle = PALETTE.yellow;
    ctx.lineWidth = 14;
    ctx.beginPath();
    ctx.moveTo(18, -24);
    ctx.quadraticCurveTo(48, -40, 56, -70);
    ctx.stroke();
    hand(ctx, 57, -75);
  }
  ctx.restore();
}

function basketPath(ctx, ox, oy) {
  ctx.beginPath();
  ctx.moveTo(ox - 26, oy - 18);
  ctx.lineTo(ox + 26, oy - 18);
  ctx.lineTo(ox + 19, oy + 32);
  ctx.quadraticCurveTo(ox, oy + 40, ox - 19, oy + 32);
  ctx.closePath();
}

function boot(ctx, x, y, rot) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.beginPath();
  ctx.moveTo(-8, -12);
  ctx.lineTo(6, -12);
  ctx.lineTo(7, 4);
  ctx.lineTo(17, 8);
  ctx.lineTo(17, 14);
  ctx.lineTo(-8, 14);
  ctx.closePath();
  ctx.fillStyle = PALETTE.coral;
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = PALETTE.ink;
  ctx.stroke();
  ctx.restore();
}

function hand(ctx, x, y) {
  ctx.beginPath();
  ctx.arc(x, y, 8, 0, Math.PI * 2);
  ctx.fillStyle = "#F2C49B";
  ctx.fill();
  ctx.lineWidth = 2.6;
  ctx.strokeStyle = PALETTE.ink;
  ctx.stroke();
}

// Wind Warden: a tall gust-spirit in a warden's cap, holding the
// great saw he means to cut your ladder with. ~260px tall at s=1.
