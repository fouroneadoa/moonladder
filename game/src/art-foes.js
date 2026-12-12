// MOONLADDER foes: Wind Warden with his great saw, the Storm
// Mother, and the generic gust-spirit portrait every foe shape uses.
import { PALETTE, hatch, jitter } from "./ui.js";

export function drawWarden(ctx, x, y, s = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.lineCap = "round";
  ctx.fillStyle = "rgba(150,90,50,0.30)";
  ctx.beginPath();
  ctx.ellipse(46, 138, 76, 15, 0.3, 0, Math.PI * 2);
  ctx.fill();
  // Swirling gust body: layered translucent spirals.
  for (let layer = 0; layer < 3; layer++) {
    ctx.beginPath();
    const w = 74 - layer * 14;
    ctx.moveTo(-w, 130 - layer * 8);
    ctx.bezierCurveTo(-w - 26, 40, -40, -30 - layer * 12, 0, -78 - layer * 10);
    ctx.bezierCurveTo(46, -34 - layer * 10, w + 20, 44, w - 8, 128 - layer * 8);
    ctx.bezierCurveTo(30, 104 - layer * 6, -30, 112 - layer * 6, -w, 130 - layer * 8);
    ctx.closePath();
    ctx.fillStyle = ["rgba(120,170,190,0.55)", "rgba(170,205,220,0.65)", "rgba(220,238,244,0.8)"][layer];
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = "rgba(39,67,107,0.65)";
    ctx.stroke();
  }
  // Wind streaks curling around him.
  ctx.strokeStyle = "rgba(255,255,255,0.9)";
  ctx.lineWidth = 5;
  for (const [sx, sy, len] of [[-86, 30, 90], [-70, 76, 70], [30, 96, 84]]) {
    ctx.beginPath();
    ctx.moveTo(sx, sy);
    ctx.quadraticCurveTo(sx + len * 0.6, sy - 16, sx + len, sy + 2);
    ctx.quadraticCurveTo(sx + len + 14, sy + 12, sx + len - 6, sy + 16);
    ctx.stroke();
  }
  // Face: stern eyes under the cap, moustache of cloud.
  ctx.beginPath();
  ctx.arc(0, -66, 34, 0, Math.PI * 2);
  ctx.fillStyle = "#EAF4F8";
  ctx.fill();
  ctx.lineWidth = 3.5;
  ctx.strokeStyle = PALETTE.indigo;
  ctx.stroke();
  ctx.fillStyle = PALETTE.indigo;
  ctx.beginPath();
  ctx.arc(-12, -68, 4.4, 0, Math.PI * 2);
  ctx.arc(13, -68, 4.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = PALETTE.indigo;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(-22, -80);
  ctx.lineTo(-4, -74);
  ctx.moveTo(23, -80);
  ctx.lineTo(5, -74);
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(0, -46, 20, 8, 0, 0, Math.PI * 2);
  ctx.fillStyle = "#FFFFFF";
  ctx.fill();
  ctx.lineWidth = 2.5;
  ctx.stroke();
  // Warden cap with badge.
  ctx.beginPath();
  ctx.moveTo(-36, -88);
  ctx.quadraticCurveTo(0, -122, 36, -88);
  ctx.lineTo(40, -80);
  ctx.quadraticCurveTo(0, -94, -40, -80);
  ctx.closePath();
  ctx.fillStyle = PALETTE.teal;
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = PALETTE.ink;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(0, -98, 9, 0, Math.PI * 2);
  ctx.fillStyle = PALETTE.yellow;
  ctx.fill();
  ctx.stroke();
  // Arm + the great saw, teeth toward the ladder.
  ctx.strokeStyle = "rgba(170,205,220,0.95)";
  ctx.lineWidth = 17;
  ctx.beginPath();
  ctx.moveTo(-40, -6);
  ctx.quadraticCurveTo(-86, 16, -104, 44);
  ctx.stroke();
  drawSaw(ctx, -150, 66, 1.05, -0.5);
  ctx.restore();
}

export function drawSaw(ctx, x, y, s, rot) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.scale(s, s);
  ctx.fillStyle = "rgba(120,80,40,0.35)";
  sawBladePath(ctx, 7, 9);
  ctx.fill();
  sawBladePath(ctx, 0, 0);
  const steel = ctx.createLinearGradient(-70, -16, 40, 16);
  steel.addColorStop(0, "#F4F7F8");
  steel.addColorStop(0.6, "#C7D3D8");
  steel.addColorStop(1, "#93A8B2");
  ctx.fillStyle = steel;
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = PALETTE.ink;
  ctx.stroke();
  ctx.strokeStyle = "rgba(39,67,107,0.5)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-62, -6);
  ctx.lineTo(34, -6);
  ctx.stroke();
  // Wooden handle with grip hole.
  ctx.beginPath();
  ctx.moveTo(38, -20);
  ctx.quadraticCurveTo(78, -24, 80, 0);
  ctx.quadraticCurveTo(78, 24, 38, 20);
  ctx.closePath();
  ctx.fillStyle = "#B07A3E";
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = PALETTE.ink;
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(60, 0, 11, 8, 0, 0, Math.PI * 2);
  ctx.fillStyle = "#7A4E22";
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

function sawBladePath(ctx, ox, oy) {
  ctx.beginPath();
  ctx.moveTo(ox - 74, oy - 4);
  ctx.lineTo(ox + 40, oy - 17);
  ctx.lineTo(ox + 40, oy + 12);
  const teeth = 11;
  for (let i = 0; i < teeth; i++) {
    const tx = ox + 40 - (114 / teeth) * (i + 0.5);
    ctx.lineTo(tx, oy + 22);
    ctx.lineTo(ox + 40 - (114 / teeth) * (i + 1), oy + 12);
  }
  ctx.closePath();
}

// Storm Mother: the wind's mother, a towering storm-cloud matriarch
// with a shawl of rain and a saw like a sewing needle. ~340px.
export function drawStormMother(ctx, x, y, s = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.lineCap = "round";
  ctx.fillStyle = "rgba(120,80,60,0.32)";
  ctx.beginPath();
  ctx.ellipse(56, 176, 96, 17, 0.3, 0, Math.PI * 2);
  ctx.fill();
  // Storm skirt: stacked cloud banks, darker toward the hem.
  const banks = [
    [0, 128, 104, "#8FA8BC"], [0, 88, 92, "#A9BFD2"],
    [0, 48, 78, "#C3D4E2"], [0, 10, 62, "#DCE8F0"],
  ];
  for (const [bx, by, br, color] of banks) {
    for (let i = 0; i < 5; i++) {
      const px = bx - br + (2 * br * i) / 4 + jitter(i + by, 5);
      ctx.beginPath();
      ctx.arc(px, by + jitter(i + by + 40, 4), br * 0.42, 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.fill();
    }
  }
  ctx.strokeStyle = "rgba(39,67,107,0.55)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.ellipse(0, 92, 102, 86, 0, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.stroke();
  // Rain shawl streaks.
  ctx.strokeStyle = "rgba(90,140,180,0.65)";
  ctx.lineWidth = 3;
  for (let i = 0; i < 9; i++) {
    const rx = -72 + i * 18;
    ctx.beginPath();
    ctx.moveTo(rx, 58 + (i % 3) * 12);
    ctx.lineTo(rx - 8, 104 + (i % 3) * 12);
    ctx.stroke();
  }
  // Head: grand, stern, hair in a storm bun with lightning pins.
  ctx.beginPath();
  ctx.arc(0, -62, 42, 0, Math.PI * 2);
  ctx.fillStyle = "#F6E3CE";
  ctx.fill();
  ctx.lineWidth = 3.5;
  ctx.strokeStyle = PALETTE.indigo;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(0, -78, 43, Math.PI * 1.0, Math.PI * 2.0);
  ctx.quadraticCurveTo(30, -66, 16, -74);
  ctx.quadraticCurveTo(0, -84, -16, -74);
  ctx.quadraticCurveTo(-30, -66, -43, -78);
  ctx.closePath();
  ctx.fillStyle = "#5A6E86";
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(0, -112, 19, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.strokeStyle = PALETTE.yellow;
  ctx.lineWidth = 4;
  for (const lx of [-16, 14]) {
    ctx.beginPath();
    ctx.moveTo(lx, -128);
    ctx.lineTo(lx - 7, -108);
    ctx.lineTo(lx + 2, -108);
    ctx.lineTo(lx - 6, -90);
    ctx.stroke();
  }
  ctx.fillStyle = PALETTE.indigo;
  ctx.beginPath();
  ctx.arc(-15, -62, 4.6, 0, Math.PI * 2);
  ctx.arc(15, -62, 4.6, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = PALETTE.indigo;
  ctx.lineWidth = 4.5;
  ctx.beginPath();
  ctx.moveTo(-27, -76);
  ctx.lineTo(-6, -69);
  ctx.moveTo(27, -76);
  ctx.lineTo(6, -69);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(0, -38, 9, 1.15 * Math.PI, 1.85 * Math.PI);
  ctx.stroke();
  // Spectacles on a chain: she counts rungs very carefully.
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.arc(-15, -62, 11, 0, Math.PI * 2);
  ctx.arc(15, -62, 11, 0, Math.PI * 2);
  ctx.stroke();
  // Arm holding the needle-saw toward Nia's ladder.
  ctx.strokeStyle = "#C3D4E2";
  ctx.lineWidth = 20;
  ctx.beginPath();
  ctx.moveTo(-52, -8);
  ctx.quadraticCurveTo(-104, 18, -128, 52);
  ctx.stroke();
  drawSaw(ctx, -182, 78, 1.25, -0.42);
  ctx.restore();
}

// Generic foe portrait for non-screenshot rooms: a gust-spirit whose
// cap colour and accessory change by shape, so every foe reads.
export function drawFoe(ctx, foe, x, y, s = 1) {
  if (foe.shape === "stormmother") return drawStormMother(ctx, x, y, s);
  if (foe.shape === "warden") return drawWarden(ctx, x, y, s);
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.lineCap = "round";
  ctx.fillStyle = "rgba(150,90,50,0.28)";
  ctx.beginPath();
  ctx.ellipse(34, 118, 62, 12, 0.3, 0, Math.PI * 2);
  ctx.fill();
  const bodyColors = {
    twin: "#F2C49B", ghost: "#F4F7F8", imp: "#F0A868", gargoyle: "#9AA8A0",
    bandit: "#E8B4B8", ringer: "#D9C28A", shepherd: "#B8D4C8", moth: "#D8C8E8",
    cat: "#F2A65A", collector: "#C8D4E8", kettle: "#D8D8DC", poacher: "#A8C8A0",
    accountant: "#E8E0C8", rooster: "#F4E3C2", rival: "#E8C8D8",
    regent: "#E8D8A8", twins: "#F2C49B", shepherdking: "#A8C8B8",
    prime: "#D8DCE8", dawn: "#FFE3B0",
  };
  const body = bodyColors[foe.shape] || "#DCE8F0";
  ctx.beginPath();
  ctx.moveTo(-56, 112);
  ctx.bezierCurveTo(-70, 30, -44, -44, 0, -72);
  ctx.bezierCurveTo(46, -44, 68, 34, 54, 112);
  ctx.bezierCurveTo(24, 92, -26, 96, -56, 112);
  ctx.closePath();
  ctx.fillStyle = body;
  ctx.fill();
  ctx.lineWidth = 3.5;
  ctx.strokeStyle = PALETTE.ink;
  ctx.stroke();
  ctx.save();
  ctx.clip();
  hatch(ctx, 18, -76, 52, 192, "rgba(90,70,50,0.18)", 9);
  ctx.restore();
  ctx.beginPath();
  ctx.arc(0, -50, 30, 0, Math.PI * 2);
  ctx.fillStyle = "#FFF6E8";
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = PALETTE.ink;
  ctx.stroke();
  ctx.fillStyle = PALETTE.ink;
  ctx.beginPath();
  ctx.arc(-11, -52, 4, 0, Math.PI * 2);
  ctx.arc(11, -52, 4, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = PALETTE.ink;
  ctx.lineWidth = 3.6;
  ctx.beginPath();
  ctx.moveTo(-20, -64);
  ctx.lineTo(-4, -58);
  ctx.moveTo(20, -64);
  ctx.lineTo(4, -58);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(0, -34, 7, 1.1 * Math.PI, 1.9 * Math.PI);
  ctx.stroke();
  // Accessory by shape: ears, horns, cap, comb, spectacles.
  if (foe.shape === "cat" || foe.shape === "imp") {
    for (const ex of [-20, 20]) {
      ctx.beginPath();
      ctx.moveTo(ex - 10, -72);
      ctx.lineTo(ex, -98);
      ctx.lineTo(ex + 12, -70);
      ctx.closePath();
      ctx.fillStyle = body;
      ctx.fill();
      ctx.lineWidth = 3;
      ctx.strokeStyle = PALETTE.ink;
      ctx.stroke();
    }
  } else if (foe.shape === "rooster" || foe.shape === "dawn") {
    ctx.fillStyle = PALETTE.coral;
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.arc(-14 + i * 14, -84 - (i === 1 ? 6 : 0), 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.lineWidth = 2.6;
      ctx.strokeStyle = PALETTE.ink;
      ctx.stroke();
    }
  } else {
    ctx.beginPath();
    ctx.moveTo(-32, -70);
    ctx.quadraticCurveTo(0, -102, 32, -70);
    ctx.lineTo(36, -62);
    ctx.quadraticCurveTo(0, -76, -36, -62);
    ctx.closePath();
    ctx.fillStyle = foe.boss ? PALETTE.coral : PALETTE.teal;
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = PALETTE.ink;
    ctx.stroke();
  }
  ctx.restore();
}
