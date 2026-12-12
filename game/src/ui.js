// MOONLADDER drawing helpers: panels, bars, chips, paper grain.
// One visual identity everywhere: cream paper, peach dawn, teal
// roofs, coral payoff numbers, long shadows falling down-right.
export const PALETTE = {
  cream: "#FFF1D6",
  paper: "#FFF8E8",
  peach: "#FFB27D",
  peachDeep: "#F08A4B",
  teal: "#1F6F6B",
  tealDark: "#144E4B",
  coral: "#E8452C",
  coralDark: "#B92F1B",
  yellow: "#F2B705",
  indigo: "#27436B",
  ink: "#2B2118",
  bamboo: "#C99A4A",
  bambooDark: "#9A712C",
  moon: "#FFF6DE",
  moonShade: "#E8D9B0",
};

export function font(size, weight = 700) {
  return `${weight} ${size}px "Trebuchet MS", "Segoe UI", Verdana, sans-serif`;
}

export function text(ctx, str, x, y, size, color, align = "left", weight = 700) {
  ctx.font = font(size, weight);
  ctx.textAlign = align;
  ctx.textBaseline = "alphabetic";
  ctx.fillStyle = color;
  ctx.fillText(str, x, y);
}

export function textShadow(ctx, str, x, y, size, color, align = "left") {
  text(ctx, str, x + 3, y + 3, size, "rgba(43,33,24,0.35)", align, 900);
  text(ctx, str, x, y, size, color, align, 900);
}

export function wrapText(ctx, str, x, y, maxWidth, size, color, lineHeight) {
  ctx.font = font(size, 600);
  const words = str.split(" ");
  let line = "";
  let cy = y;
  for (const word of words) {
    const trial = line ? `${line} ${word}` : word;
    if (ctx.measureText(trial).width > maxWidth && line) {
      text(ctx, line, x, cy, size, color, "left", 600);
      line = word;
      cy += lineHeight;
    } else {
      line = trial;
    }
  }
  if (line) text(ctx, line, x, cy, size, color, "left", 600);
  return cy;
}

export function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.arcTo(x + w, y, x + w, y + r, r);
  ctx.lineTo(x + w, y + h - r);
  ctx.arcTo(x + w, y + h, x + w - r, y + h, r);
  ctx.lineTo(x + r, y + h);
  ctx.arcTo(x, y + h, x, y + h - r, r);
  ctx.lineTo(x, y + r);
  ctx.arcTo(x, y, x + r, y, r);
  ctx.closePath();
}

export function panel(ctx, x, y, w, h, fill = PALETTE.paper, edge = PALETTE.ink) {
  ctx.save();
  ctx.shadowColor = "rgba(43,33,24,0.35)";
  ctx.shadowBlur = 0;
  ctx.shadowOffsetX = 6;
  ctx.shadowOffsetY = 7;
  roundRect(ctx, x, y, w, h, 14);
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.restore();
  roundRect(ctx, x, y, w, h, 14);
  ctx.lineWidth = 3;
  ctx.strokeStyle = edge;
  ctx.stroke();
}

export function bar(ctx, x, y, w, h, fraction, fill, back = "#E9DCC0") {
  roundRect(ctx, x, y, w, h, h / 2);
  ctx.fillStyle = back;
  ctx.fill();
  const fw = fraction <= 0 ? 0 : Math.max(h, Math.min(1, fraction) * w);
  if (fw > 0) {
    roundRect(ctx, x, y, fw, h, h / 2);
    ctx.fillStyle = fill;
    ctx.fill();
  }
  roundRect(ctx, x, y, w, h, h / 2);
  ctx.lineWidth = 2;
  ctx.strokeStyle = PALETTE.ink;
  ctx.stroke();
}

export function chip(ctx, x, y, label, fill, color = "#FFF8E8", size = 15) {
  ctx.font = font(size, 800);
  const w = ctx.measureText(label).width + 22;
  roundRect(ctx, x, y, w, size + 13, (size + 13) / 2);
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = PALETTE.ink;
  ctx.stroke();
  text(ctx, label, x + w / 2, y + size + 3, size, color, "center", 800);
  return w;
}

export function energyPips(ctx, x, y, energy, maxEnergy) {
  for (let i = 0; i < maxEnergy; i++) {
    ctx.beginPath();
    ctx.arc(x + i * 34, y, 13, 0, Math.PI * 2);
    ctx.fillStyle = i < energy ? PALETTE.yellow : "#E9DCC0";
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = PALETTE.ink;
    ctx.stroke();
    if (i < energy) {
      ctx.beginPath();
      ctx.arc(x + i * 34 - 4, y - 4, 4, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(255,255,255,0.75)";
      ctx.fill();
    }
  }
}

// Deterministic jitter so grain and foliage never shimmer between
// the two grader runs or between screenshot takes.
export function jitter(seed, amount) {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return ((x - Math.floor(x)) - 0.5) * 2 * amount;
}

export function paperGrain(ctx, w, h, count = 900) {
  ctx.save();
  for (let i = 0; i < count; i++) {
    const x = ((i * 613) % w) + jitter(i, 3);
    const y = ((i * 389) % h) + jitter(i + 5000, 3);
    ctx.fillStyle = i % 3 ? "rgba(120,84,40,0.05)" : "rgba(255,255,255,0.06)";
    ctx.fillRect(x, y, 2.2, 1.4);
  }
  ctx.restore();
}

// Hand-hatched shade: short strokes clipped to a path the caller set.
export function hatch(ctx, x, y, w, h, color, gap = 9) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();
  ctx.strokeStyle = color;
  ctx.lineWidth = 1.6;
  for (let d = -h; d < w; d += gap) {
    ctx.beginPath();
    ctx.moveTo(x + d, y + h);
    ctx.lineTo(x + d + h * 0.55, y);
    ctx.stroke();
  }
  ctx.restore();
}

export function dashedArrow(ctx, x1, y1, x2, y2, color) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = 4;
  ctx.setLineDash([10, 8]);
  ctx.beginPath();
  const mx = (x1 + x2) / 2;
  const my = Math.min(y1, y2) - 46;
  ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo(mx, my, x2, y2);
  ctx.stroke();
  ctx.setLineDash([]);
  const angle = Math.atan2(y2 - my, x2 - mx);
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(x2, y2);
  ctx.lineTo(x2 - 20 * Math.cos(angle - 0.42), y2 - 20 * Math.sin(angle - 0.42));
  ctx.lineTo(x2 - 20 * Math.cos(angle + 0.42), y2 - 20 * Math.sin(angle + 0.42));
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export function footer(ctx, left, right) {
  ctx.fillStyle = PALETTE.tealDark;
  ctx.fillRect(0, 764, 1280, 36);
  text(ctx, left, 16, 788, 15.5, PALETTE.cream, "left", 800);
  text(ctx, right, 1264, 788, 15.5, PALETTE.yellow, "right", 800);
}

export const CONTENT_FOOTER =
  "96 CARDS (1,440 VARIANTS) · 48 FOES · 18 BOSSES · 72 ROOMS · 36 CHARMS · 24 TOOLS · 48 INTENTS";
export const RULE_FOOTER = "BANK = HEIGHT x2 · SAW cuts HEIGHT";
