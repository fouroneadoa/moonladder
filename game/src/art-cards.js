// MOONLADDER card art: every card shows a real object with a cast
// shadow — a hook, a ladder, a kite in wind, a stove, a star —
// never an abstract diamond. Suit colours frame the object.
import { PALETTE, text, wrapText, roundRect, hatch } from "./ui.js";
import { SUITS } from "./data-cards.js";
import {
  drawHook, drawMiniLadder, drawWindKite, drawStove, drawStarObject,
} from "./art-objects.js";

export function suitOf(card) {
  return SUITS.find((s) => s.id === card.suit);
}

export function drawCard(ctx, card, x, y, w, h, opts = {}) {
  const suit = suitOf(card);
  ctx.save();
  if (opts.tilt) {
    ctx.translate(x + w / 2, y + h / 2);
    ctx.rotate(opts.tilt);
    ctx.translate(-w / 2, -h / 2);
    x = 0;
    y = 0;
  }
  // Cast shadow down-right, then the card body.
  ctx.save();
  ctx.shadowColor = "rgba(90,55,25,0.45)";
  ctx.shadowBlur = 0;
  ctx.shadowOffsetX = 7;
  ctx.shadowOffsetY = 9;
  roundRect(ctx, x, y, w, h, 14);
  ctx.fillStyle = PALETTE.paper;
  ctx.fill();
  ctx.restore();
  roundRect(ctx, x, y, w, h, 14);
  ctx.lineWidth = opts.selected ? 5 : 3;
  ctx.strokeStyle = opts.selected ? PALETTE.coral : PALETTE.ink;
  ctx.stroke();
  // Suit header band with name.
  ctx.save();
  roundRect(ctx, x, y, w, h, 14);
  ctx.clip();
  ctx.fillStyle = suit.color;
  ctx.fillRect(x, y, w, 40);
  hatch(ctx, x + w * 0.62, y, w * 0.38, 40, "rgba(0,0,0,0.18)", 7);
  // Art window: dawn gradient + ground shadow ellipse.
  const art = ctx.createLinearGradient(0, y + 40, 0, y + h * 0.62);
  art.addColorStop(0, "#FFE9C9");
  art.addColorStop(1, "#FFC98F");
  ctx.fillStyle = art;
  ctx.fillRect(x, y + 40, w, h * 0.62 - 40);
  ctx.beginPath();
  ctx.ellipse(x + w * 0.56, y + h * 0.58, w * 0.34, 11, 0.12, 0, Math.PI * 2);
  ctx.fillStyle = "rgba(150,90,50,0.35)";
  ctx.fill();
  ctx.restore();
  text(ctx, suit.name.toUpperCase(), x + w / 2, y + 26, 12,
    "#FFF8E8", "center", 900);
  // Cost orb, top-left, overlapping the band.
  ctx.beginPath();
  ctx.arc(x + 20, y + 20, 17, 0, Math.PI * 2);
  ctx.fillStyle = PALETTE.yellow;
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = PALETTE.ink;
  ctx.stroke();
  text(ctx, String(card.cost), x + 20, y + 28, 20, PALETTE.ink, "center", 900);
  // The object itself.
  drawCardObject(ctx, card, x + w / 2, y + h * 0.42, Math.min(w, h) / 150);
  // Name plate, full width above the ribbon.
  const ribbonY = y + h * 0.62;
  ctx.fillStyle = PALETTE.paper;
  ctx.fillRect(x + 6, ribbonY - 33, w - 12, 29);
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = PALETTE.ink;
  ctx.strokeRect(x + 6, ribbonY - 33, w - 12, 29);
  let nameSize = 15;
  ctx.font = `900 ${nameSize}px 'Trebuchet MS', Verdana, sans-serif`;
  while (ctx.measureText(card.name.toUpperCase()).width > w - 22 && nameSize > 9) {
    nameSize -= 1;
    ctx.font = `900 ${nameSize}px 'Trebuchet MS', Verdana, sans-serif`;
  }
  text(ctx, card.name.toUpperCase(), x + w / 2, ribbonY - 12, nameSize,
    PALETTE.ink, "center", 900);
  // Value ribbon: this card becomes a rung of +value.
  ctx.fillStyle = PALETTE.coral;
  ctx.fillRect(x + 8, ribbonY, w - 16, 30);
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = PALETTE.coralDark;
  ctx.strokeRect(x + 8, ribbonY, w - 16, 30);
  text(ctx, `RUNG +${card.value} HEIGHT`, x + w / 2, ribbonY + 21, w < 150 ? 13 : 16, "#FFF8E8", "center", 900);
  // Power line + rules text.
  const powerLabel = card.suit === "hearth" ? `BLOCK ${card.power}` : `DAMAGE ${card.power}`;
  text(ctx, powerLabel, x + w / 2, ribbonY + 52, 17, suit.color, "center", 900);
  if (h > 210) {
    wrapText(ctx, card.text, x + 12, ribbonY + 72, w - 24, 12.5, "#5A4632", 15);
  }
  if (opts.keyHint) {
    chipKey(ctx, x + w - 18, y + 20, opts.keyHint);
  }
  ctx.restore();
}

function chipKey(ctx, x, y, label) {
  ctx.beginPath();
  ctx.arc(x, y, 13, 0, Math.PI * 2);
  ctx.fillStyle = PALETTE.paper;
  ctx.fill();
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = PALETTE.ink;
  ctx.stroke();
  text(ctx, label, x, y + 6, 15, PALETTE.ink, "center", 900);
}

export function drawCardObject(ctx, card, cx, cy, s) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(s, s);
  ctx.lineCap = "round";
  if (card.name.includes("Moonhook") || card.name.includes("Starhook") ||
      card.name.includes("Galehook")) {
    drawHook(ctx, card.suit);
  } else if (card.suit === "rung") {
    drawMiniLadder(ctx);
  } else if (card.suit === "gale") {
    drawWindKite(ctx);
  } else if (card.suit === "hearth") {
    drawStove(ctx, card.name);
  } else {
    drawStarObject(ctx, card.name);
  }
  ctx.restore();
}

