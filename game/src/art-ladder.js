// MOONLADDER ladder art: the giant bamboo ladder is the game board.
// Rungs are labelled with the card that became them and its value;
// the checkpoint is a flagged line the ladder falls back to on bank.
import { PALETTE, text, jitter } from "./ui.js";

// Draw the ladder from (x1,y1) ground to (x2,y2) top. `segments` are
// {name, value, suit} bottom-to-top; labels sit on the right rail.
// Returns the point at a given fraction for placing Nia.
export function drawLadder(ctx, x1, y1, x2, y2, segments, opts = {}) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy);
  const ux = dx / len;
  const uy = dy / len;
  const px = -uy;
  const py = ux;
  const half = opts.halfWidth || 34;
  const total = segments.reduce((s, r) => s + r.value, 0) || 1;
  // Long shadow of the whole ladder, down-right.
  ctx.save();
  ctx.strokeStyle = "rgba(150,90,50,0.28)";
  ctx.lineWidth = half * 1.5;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(x1 + 46, y1 + 34);
  ctx.lineTo(x2 + 46, y2 + 34);
  ctx.stroke();
  ctx.restore();
  // Rungs first (under rails at the joints), each a bamboo pole with
  // rope lashings and a name+value tag.
  let acc = 0;
  const rungPoints = [];
  for (let i = 0; i < segments.length; i++) {
    const seg = segments[i];
    const f0 = acc / total;
    acc += seg.value;
    const f1 = acc / total;
    const fm = (f0 + f1) / 2;
    const cx = x1 + dx * fm;
    const cy = y1 + dy * fm;
    rungPoints.push({ x: cx, y: cy, f: fm, seg });
    // Segment band: alternating warm tints so each rung reads.
    ctx.save();
    ctx.strokeStyle = i % 2 ? "rgba(242,183,5,0.16)" : "rgba(31,111,107,0.13)";
    ctx.lineWidth = half * 2 + 16;
    ctx.beginPath();
    ctx.moveTo(x1 + dx * f0, y1 + dy * f0);
    ctx.lineTo(x1 + dx * f1, y1 + dy * f1);
    ctx.stroke();
    ctx.restore();
  }
  // Rails: two bamboo poles with node rings and hatched shade.
  for (const side of [-1, 1]) {
    const ox = px * half * side;
    const oy = py * half * side;
    ctx.save();
    ctx.strokeStyle = PALETTE.bambooDark;
    ctx.lineWidth = 17;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(x1 + ox + 5, y1 + oy + 6);
    ctx.lineTo(x2 + ox + 5, y2 + oy + 6);
    ctx.stroke();
    const railGrad = ctx.createLinearGradient(x1 + ox - 8, y1, x1 + ox + 10, y1);
    railGrad.addColorStop(0, "#E4BC72");
    railGrad.addColorStop(0.55, PALETTE.bamboo);
    railGrad.addColorStop(1, PALETTE.bambooDark);
    ctx.strokeStyle = railGrad;
    ctx.lineWidth = 14;
    ctx.beginPath();
    ctx.moveTo(x1 + ox, y1 + oy);
    ctx.lineTo(x2 + ox, y2 + oy);
    ctx.stroke();
    // Bamboo nodes.
    ctx.strokeStyle = "rgba(122,84,32,0.75)";
    ctx.lineWidth = 3;
    const nodes = Math.floor(len / 64);
    for (let i = 1; i < nodes; i++) {
      const f = i / nodes;
      const nx = x1 + dx * f + ox;
      const ny = y1 + dy * f + oy;
      ctx.beginPath();
      ctx.moveTo(nx - px * 8, ny - py * 8);
      ctx.lineTo(nx + px * 8, ny + py * 8);
      ctx.stroke();
    }
    ctx.restore();
  }
  // Cross rungs every ~46px, plus one fat labelled rung per segment.
  const crossCount = Math.floor(len / 46);
  for (let i = 1; i < crossCount; i++) {
    const f = i / crossCount;
    const cx = x1 + dx * f;
    const cy = y1 + dy * f;
    ctx.save();
    ctx.strokeStyle = PALETTE.bambooDark;
    ctx.lineWidth = 9;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(cx - px * half + 3, cy - py * half + 4);
    ctx.lineTo(cx + px * half + 3, cy + py * half + 4);
    ctx.stroke();
    ctx.strokeStyle = "#D9A75E";
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(cx - px * half, cy - py * half);
    ctx.lineTo(cx + px * half, cy + py * half);
    ctx.stroke();
    ctx.restore();
  }
  for (const rp of rungPoints) {
    ctx.save();
    ctx.strokeStyle = PALETTE.coralDark;
    ctx.lineWidth = 13;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(rp.x - px * (half + 8), rp.y - py * (half + 8) + 4);
    ctx.lineTo(rp.x + px * (half + 8), rp.y + py * (half + 8) + 4);
    ctx.stroke();
    ctx.strokeStyle = PALETTE.coral;
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.moveTo(rp.x - px * (half + 8), rp.y - py * (half + 8));
    ctx.lineTo(rp.x + px * (half + 8), rp.y + py * (half + 8));
    ctx.stroke();
    // Rope lashings at both rails.
    ctx.strokeStyle = "#7A4E22";
    ctx.lineWidth = 3;
    for (const side of [-1, 1]) {
      const lx = rp.x + px * half * side;
      const ly = rp.y + py * half * side;
      for (let k = -1; k <= 1; k++) {
        ctx.beginPath();
        ctx.moveTo(lx - ux * 7 + px * k * 4, ly - uy * 7 + py * k * 4);
        ctx.lineTo(lx + ux * 7 + px * k * 4, ly + uy * 7 + py * k * 4);
        ctx.stroke();
      }
    }
    ctx.restore();
    if (opts.labels !== false && rp.seg.name !== "Checkpoint") {
      rungTag(ctx, rp, px, py, (opts.labelSides && opts.labelSides[rungPoints.indexOf(rp)]) || opts.labelSide || 1);
    }
  }
  // Checkpoint flag line across the ladder.
  if (opts.checkpoint && total >= opts.checkpoint) {
    const f = opts.checkpoint / total;
    const cx = x1 + dx * f;
    const cy = y1 + dy * f;
    ctx.save();
    ctx.strokeStyle = PALETTE.teal;
    ctx.lineWidth = 4;
    ctx.setLineDash([9, 7]);
    ctx.beginPath();
    ctx.moveTo(cx - px * (half + 44), cy - py * (half + 44));
    ctx.lineTo(cx + px * (half + 44), cy + py * (half + 44));
    ctx.stroke();
    ctx.setLineDash([]);
    const fx = cx - px * (half + 44);
    const fy = cy - py * (half + 44);
    ctx.fillStyle = PALETTE.teal;
    ctx.beginPath();
    ctx.moveTo(fx, fy);
    ctx.lineTo(fx - 44, fy + 11);
    ctx.lineTo(fx, fy + 22);
    ctx.closePath();
    ctx.fill();
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = PALETTE.ink;
    ctx.stroke();
    text(ctx, `CHECKPOINT ${opts.checkpoint}`, fx - 50, fy + 16, 15, PALETTE.tealDark, "right", 900);
    ctx.restore();
  }
  return {
    pointAt(f) {
      return { x: x1 + dx * f, y: y1 + dy * f };
    },
    rungPoints,
    total,
  };
}

function rungTag(ctx, rp, px, py, side) {
  const tx = rp.x + px * 58 * side;
  const ty = rp.y + py * 58 * side;
  const label = `${rp.seg.name} +${rp.seg.value}`;
  ctx.font = "800 15px 'Trebuchet MS', Verdana, sans-serif";
  const w = ctx.measureText(label).width + 18;
  const x = side > 0 ? tx : tx - w;
  ctx.save();
  ctx.shadowColor = "rgba(43,33,24,0.35)";
  ctx.shadowOffsetX = 4;
  ctx.shadowOffsetY = 4;
  ctx.beginPath();
  ctx.roundRect(x, ty - 14, w, 27, 8);
  ctx.fillStyle = PALETTE.paper;
  ctx.fill();
  ctx.restore();
  ctx.beginPath();
  ctx.roundRect(x, ty - 14, w, 27, 8);
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = PALETTE.coralDark;
  ctx.stroke();
  text(ctx, label, x + w / 2, ty + 5, 15, PALETTE.ink, "center", 800);
}

// Vertical HEIGHT gauge beside the ladder: fills to HEIGHT, tick at
// the checkpoint, bank value written at the top.
export function heightGauge(ctx, x, y, h, height, checkpoint, banked) {
  const maxH = Math.max(100, height + 12);
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(x, y, 34, h, 10);
  ctx.fillStyle = "rgba(255,248,232,0.92)";
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = PALETTE.ink;
  ctx.stroke();
  const fillH = (height / maxH) * (h - 8);
  ctx.beginPath();
  ctx.roundRect(x + 4, y + h - 4 - fillH, 26, fillH, 7);
  const grad = ctx.createLinearGradient(0, y + h, 0, y);
  grad.addColorStop(0, PALETTE.teal);
  grad.addColorStop(0.6, PALETTE.yellow);
  grad.addColorStop(1, PALETTE.coral);
  ctx.fillStyle = grad;
  ctx.fill();
  const cpY = y + h - 4 - (checkpoint / maxH) * (h - 8);
  ctx.strokeStyle = PALETTE.tealDark;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x - 6, cpY);
  ctx.lineTo(x + 40, cpY);
  ctx.stroke();
  text(ctx, "HEIGHT", x + 17, y - 34, 15, PALETTE.ink, "center", 900);
  text(ctx, String(height), x + 17, y - 8, 30, PALETTE.coralDark, "center", 900);
  text(ctx, `bank ${banked}`, x + 17, y + h + 24, 15, PALETTE.tealDark, "center", 900);
  ctx.restore();
}

// Saw-cut marker: jagged red notch + falling rung chips, used when
// an intent is about to cut (and in the decision panel icon).
export function sawNotch(ctx, x, y, s = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.fillStyle = PALETTE.coral;
  ctx.beginPath();
  ctx.moveTo(-26, -10);
  for (let i = 0; i < 6; i++) {
    ctx.lineTo(-26 + (52 / 6) * (i + 0.5), 12);
    ctx.lineTo(-26 + (52 / 6) * (i + 1), -10);
  }
  ctx.closePath();
  ctx.fill();
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = PALETTE.coralDark;
  ctx.stroke();
  for (let i = 0; i < 5; i++) {
    ctx.save();
    ctx.translate(-20 + i * 11 + jitter(i, 3), 26 + (i % 2) * 12);
    ctx.rotate(jitter(i + 30, 0.7));
    ctx.fillStyle = PALETTE.bamboo;
    ctx.fillRect(-7, -3, 14, 6);
    ctx.strokeStyle = PALETTE.bambooDark;
    ctx.lineWidth = 1.6;
    ctx.strokeRect(-7, -3, 14, 6);
    ctx.restore();
  }
  ctx.restore();
}
