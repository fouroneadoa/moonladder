// MOONLADDER combat screen: the equation banner is the biggest type
// on the frame, payoff numbers are huge, a PLAN line pre-computes
// the turn, and three numbered priced choices sit under the foe.
import {
  PALETTE, text, textShadow, panel, bar, chip, energyPips,
  dashedArrow, footer, CONTENT_FOOTER, RULE_FOOTER, paperGrain,
} from "./ui.js";
import {
  dawnSky, giantMoon, skyClouds, villageRoofs, kite, laundryLine,
  grandmaOnMoon,
} from "./art-sky.js";
import { drawNia } from "./art-people.js";
import { drawFoe } from "./art-foes.js";
import { drawLadder, heightGauge, sawNotch } from "./art-ladder.js";
import { drawCard } from "./art-cards.js";
import { bankValue, cardDamage, currentRoom } from "./engine.js";
import { intentText } from "./data-foes.js";

// The three priced choices, computed from live state. Choice 1 plays
// the best damage card in hand; 2 banks; 3 ends the turn into intent.
export function combatChoices(state) {
  let best = null;
  state.hand.forEach((card, index) => {
    if (card.suit === "hearth") return;
    const damage = cardDamage(state, card);
    if (!best || damage > best.damage) best = { card, index, damage };
  });
  const foe = state.foe;
  const saw = foe ? foe.intents.find((i) => i.kind === "SAW") : null;
  const gust = foe
    ? foe.intents.find((i) => i.kind === "GUST" || i.kind === "GALE")
    : null;
  const through = gust ? Math.max(0, gust.amount - state.block) : 0;
  return {
    best,
    bank: bankValue(state),
    sawCut: saw ? saw.amount : 0,
    heightAfterSaw: saw ? state.height - saw.amount : state.height,
    gustThrough: through,
    hpAfter: state.hp - through,
  };
}

export function renderCombat(ctx, state, opts = {}) {
  const room = currentRoom(state);
  const boss = room.type === "boss";
  const choices = combatChoices(state);
  dawnSky(ctx, boss ? "moon" : "dawn");
  skyClouds(ctx, boss ? "moon" : "dawn");
  if (boss) moonGround(ctx);
  else villageRoofs(ctx, 800);
  kite(ctx, 120, 300, 0.8, PALETTE.coral, PALETTE.yellow);
  kite(ctx, 250, 470, 0.55, PALETTE.teal, PALETTE.coral);
  if (!boss) laundryLine(ctx, 24, 520, 230, 486, 5);
  // Giant Moon upper right; Grandma waves from its shoulder.
  giantMoon(ctx, 1146, 318, 196, true);
  // The ladder: diagonal, centre frame, labelled rungs.
  const segments = boss
    ? [
        { name: "Checkpoint", value: state.checkpoint, suit: "rung" },
        ...state.rungs,
      ]
    : state.rungs;
  const ladder = drawLadder(ctx, 392, 618, 726, 208, segments, {
    checkpoint: state.checkpoint,
    labelSide: 1,
    labelSides: boss ? [1, 1, 1, 1] : [-1, -1, 1, 1, 1],
    halfWidth: 32,
  });
  const niaPoint = ladder.pointAt(boss ? 0.62 : 0.56);
  drawNia(ctx, niaPoint.x - 6, niaPoint.y - 34, boss ? 0.98 : 1.04);
  heightGauge(ctx, 238, 252, 300, state.height, state.checkpoint, choices.bank);
  // Foe, large, right of the ladder, in front of the Moon.
  const foeX = boss ? 1032 : 1018;
  const foeY = boss ? 438 : 416;
  if (state.foe) drawFoe(ctx, state.foe, foeX, foeY, boss ? 0.94 : 1.02);
  // Dashed arrow: best card -> foe, payoff written on the arc.
  if (choices.best && state.foe) {
    const cardX = 240 + choices.best.index * 132 + 64;
    dashedArrow(ctx, cardX, 574, foeX - 120, foeY - 30, PALETTE.coral);
    const kills = choices.best.damage >= state.foe.hp;
    textShadow(
      ctx,
      `-${choices.best.damage}${kills ? " · KILLS" : ""}`,
      818, 434, 38, PALETTE.coral, "center",
    );
  }
  banner(ctx, state, room, choices, boss);
  planLine(ctx, state, choices, boss);
  hudPanel(ctx, state, room);
  if (state.foe) intentPanel(ctx, state, boss);
  if (boss) grandmaSpeech(ctx);
  else grandmaOnMoon(ctx, 856, 368, 0.85);
  decisionPanel(ctx, state, choices, boss);
  handRow(ctx, state, opts.selectedCard);
  footer(ctx, CONTENT_FOOTER, RULE_FOOTER);
  paperGrain(ctx, 1280, 800, 700);
}

function banner(ctx, state, room, choices, boss) {
  panel(ctx, 12, 10, 1256, 140, PALETTE.paper, PALETTE.ink);
  text(ctx, "MOONLADDER", 30, 52, 34, PALETTE.tealDark, "left", 900);
  text(ctx, `Room ${room.number}/72 · ${room.name}`, 30, 82, 19, PALETTE.ink, "left", 800);
  text(ctx, `Act ${room.act} · Turn ${state.turn}`, 30, 108, 17, "#7A5A38", "left", 700);
  text(ctx, boss ? "BOSS" : room.type.toUpperCase(), 30, 134, 16, PALETTE.coral, "left", 900);
  const best = choices.best;
  let equation;
  let sub;
  if (boss && best) {
    equation = `${best.card.power} x 2 = ${best.damage}`;
    sub = `${best.card.name.toUpperCase()} · 3 RUNGS UP DOUBLES IT · HEIGHT ${state.height}`;
  } else if (best) {
    equation = `${state.height} + ${best.card.value} = ${state.height + best.card.value}`;
    sub = `${best.card.name.toUpperCase()} BECOMES A RUNG · BANK NOW ${state.height} x 2 = ${choices.bank}`;
  } else {
    equation = `HEIGHT ${state.height}`;
    sub = `BANK NOW ${state.height} x 2 = ${choices.bank}`;
  }
  textShadow(ctx, equation, 612, 88, 66, PALETTE.ink, "center");
  text(ctx, sub, 612, 126, 20, PALETTE.tealDark, "center", 900);
  if (best && state.foe) {
    const kills = best.damage >= state.foe.hp;
    textShadow(ctx, `-${best.damage}${kills ? " KILLS" : ""}`, 1246, 76, 58, PALETTE.coral, "right");
  }
  textShadow(ctx, `+${choices.bank} BANK`, 1246, 128, 42, PALETTE.teal, "right");
}

function planLine(ctx, state, choices, boss) {
  ctx.fillStyle = "rgba(39,67,107,0.92)";
  ctx.fillRect(12, 158, 1256, 34);
  const best = choices.best;
  let plan;
  if (boss && best) {
    plan = `PLAN: ${best.card.name} ${best.damage} fells the Storm Mother (${state.foe.hp} HP) · or BANK ${choices.bank} first, then GALE ${state.foe.intents[1].amount} - BLOCK ${state.block} = ${choices.gustThrough} through, you live at ${choices.hpAfter}`;
  } else if (best) {
    const newHeight = state.height + best.card.value;
    plan = `PLAN: 1 ${best.card.name} kills the ${state.foe.kind}, HEIGHT ${newHeight} · next turn BANK ${newHeight} x 2 = ${newHeight * 2} · or BANK ${choices.bank} now and fall to checkpoint ${state.checkpoint}`;
  } else {
    plan = `PLAN: bank ${choices.bank} before the saw, or climb higher first`;
  }
  text(ctx, plan, 640, 182, plan.length > 118 ? 16.5 : 18.5, PALETTE.cream, "center", 800);
}

function hudPanel(ctx, state, room) {
  panel(ctx, 14, 202, 208, 338);
  text(ctx, "NIA, 12", 30, 234, 20, PALETTE.ink, "left", 900);
  text(ctx, `HP ${state.hp}/${state.maxHp}`, 206, 234, 19, PALETTE.coralDark, "right", 900);
  bar(ctx, 30, 244, 176, 18, state.hp / state.maxHp, PALETTE.coral);
  text(ctx, `BLOCK ${state.block}`, 30, 292, 18, PALETTE.indigo, "left", 900);
  text(ctx, "ENERGY", 30, 326, 16, PALETTE.ink, "left", 800);
  energyPips(ctx, 116, 318, state.energy, state.maxEnergy);
  text(ctx, `${state.energy}/${state.maxEnergy}`, 206, 362, 15, "#7A5A38", "right", 800);
  text(ctx, "HEIGHT", 30, 362, 16, PALETTE.ink, "left", 800);
  text(ctx, String(state.height), 206, 368, 34, PALETTE.coralDark, "right", 900);
  text(ctx, `checkpoint ${state.checkpoint}`, 30, 390, 15, "#7A5A38", "left", 700);
  text(ctx, "BANKED", 30, 424, 16, PALETTE.ink, "left", 800);
  text(ctx, `${state.banked}`, 206, 430, 26, PALETTE.tealDark, "right", 900);
  text(ctx, "Moonmarks", 30, 448, 14, "#7A5A38", "left", 700);
  const deckTotal = state.drawPile.length + state.hand.length + state.discardPile.length;
  text(ctx, `DRAW ${state.drawPile.length}`, 30, 482, 16, PALETTE.indigo, "left", 900);
  text(ctx, `DISCARD ${state.discardPile.length}`, 206, 482, 16, PALETTE.indigo, "right", 900);
  text(ctx, `HAND ${state.hand.length} · DECK ${deckTotal}`, 118, 508, 16, PALETTE.ink, "center", 900);
  text(ctx, `${state.charms.length} charms · ${state.tools.length} tools`, 118, 534, 14.5, "#7A5A38", "center", 700);
  if (state.statuses.length) {
    chip(ctx, 30, 544, state.statuses[0].id.toUpperCase(), PALETTE.indigo, PALETTE.cream, 13);
  }
}

function intentPanel(ctx, state, boss) {
  const foe = state.foe;
  panel(ctx, 884, 202, 382, 104, "#FFF3DC", PALETTE.coralDark);
  text(ctx, foe.name.toUpperCase(), 902, 236, foe.name.length > 18 ? 21 : 24,
    PALETTE.ink, "left", 900);
  text(ctx, `HP ${foe.hp}/${foe.maxHp}`, 1248, 236, 21, PALETTE.coralDark, "right", 900);
  bar(ctx, 902, 246, 346, 16, foe.hp / foe.maxHp, PALETTE.coral);
  text(ctx, `INTENT  ${intentText(foe.intents)}`, 902, 292, 24, PALETTE.coralDark, "left", 900);
  sawNotch(ctx, 1218, 282, 0.62);
}

function grandmaSpeech(ctx) {
  grandmaOnMoon(ctx, 336, 478, 1.15);
  panel(ctx, 238, 300, 322, 86, PALETTE.paper, PALETTE.coral);
  text(ctx, "GRANDMA MOONKEEPER", 256, 330, 15, PALETTE.coralDark, "left", 900);
  text(ctx, '"Nia! The wind is counting', 256, 356, 19, PALETTE.ink, "left", 800);
  text(ctx, 'your rungs too."', 256, 380, 19, PALETTE.ink, "left", 800);
  ctx.beginPath();
  ctx.moveTo(282, 386);
  ctx.lineTo(292, 424);
  ctx.lineTo(318, 386);
  ctx.closePath();
  ctx.fillStyle = PALETTE.paper;
  ctx.fill();
}

function decisionPanel(ctx, state, choices, boss) {
  const x = 884;
  const y = 548;
  const w = 382;
  panel(ctx, x, y, w, 208, PALETTE.paper, PALETTE.ink);
  text(ctx, "CHOOSE · Q / W / E", x + 18, y + 32, 17, PALETTE.tealDark, "left", 900);
  const foe = state.foe;
  const best = choices.best;
  const rows = [];
  if (best && foe) {
    rows.push({
      key: "1",
      title: `PLAY ${best.card.name.toUpperCase()} ${best.damage}`,
      line: boss
        ? `${best.card.power} x 2 (3 rungs) = ${best.damage} · boss falls (${foe.hp} HP)`
        : `HEIGHT ${state.height}+${best.card.value}=${state.height + best.card.value} · kills ${foe.hp} HP foe`,
      color: PALETTE.coral,
    });
  }
  rows.push({
    key: "2",
    title: `BANK NOW · 1 ENERGY`,
    line: `${state.height} x 2 = ${choices.bank} marks · fall to checkpoint ${state.checkpoint}`,
    color: PALETTE.teal,
  });
  if (foe) {
    const gust = foe.intents.find((i) => i.kind === "GUST" || i.kind === "GALE");
    rows.push({
      key: "3",
      title: "END TURN",
      line: boss
        ? `SAW ${choices.sawCut}: HEIGHT ${state.height} -> ${choices.heightAfterSaw} · ${choices.gustThrough} through`
        : `SAW ${choices.sawCut}: HEIGHT ${state.height} -> ${choices.heightAfterSaw} · take ${gust.amount}-${state.block}=${choices.gustThrough}`,
      color: PALETTE.indigo,
    });
  }
  rows.forEach((row, i) => {
    const ry = y + 48 + i * 54;
    ctx.beginPath();
    ctx.arc(x + 30, ry + 16, 16, 0, Math.PI * 2);
    ctx.fillStyle = row.color;
    ctx.fill();
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = PALETTE.ink;
    ctx.stroke();
    text(ctx, row.key, x + 30, ry + 23, 19, "#FFF8E8", "center", 900);
    text(ctx, row.title, x + 56, ry + 14, 18.5, PALETTE.ink, "left", 900);
    text(ctx, row.line, x + 56, ry + 38, 14.5, "#5A4632", "left", 700);
  });
}

function handRow(ctx, state, selected) {
  const w = 126;
  const h = 176;
  const startX = 232;
  const y = 574;
  state.hand.slice(0, 6).forEach((card, i) => {
    const tilt = (i - (state.hand.length - 1) / 2) * 0.035;
    drawCard(ctx, card, startX + i * 129, y + Math.abs(i - 2) * 4, w, h, {
      tilt,
      selected: selected === i,
      keyHint: String(i + 1),
    });
  });
  if (state.hand.length === 0) {
    text(ctx, "hand empty — end the turn (Space)", 560, 660, 20, PALETTE.ink, "center", 800);
  }
}

function moonGround(ctx) {
  ctx.beginPath();
  ctx.moveTo(0, 800);
  ctx.lineTo(0, 690);
  ctx.quadraticCurveTo(320, 622, 640, 668);
  ctx.quadraticCurveTo(980, 716, 1280, 656);
  ctx.lineTo(1280, 800);
  ctx.closePath();
  const grad = ctx.createLinearGradient(0, 620, 0, 800);
  grad.addColorStop(0, "#F7E7C4");
  grad.addColorStop(1, "#E3C896");
  ctx.fillStyle = grad;
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = "#C9A86A";
  ctx.stroke();
  for (const [cx, cy, r] of [[180, 724, 44], [520, 748, 30], [900, 730, 52], [1170, 706, 34]]) {
    ctx.beginPath();
    ctx.ellipse(cx, cy, r, r * 0.32, 0, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(190,160,100,0.45)";
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(cx + 6, cy + 5, r * 0.7, r * 0.2, 0, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(160,130,80,0.35)";
    ctx.fill();
  }
  // Grandma's garden fence + moon flowers, left foreground.
  ctx.strokeStyle = PALETTE.tealDark;
  ctx.lineWidth = 5;
  for (let i = 0; i < 6; i++) {
    const fx = 36 + i * 34;
    ctx.beginPath();
    ctx.moveTo(fx, 716);
    ctx.lineTo(fx, 664);
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.moveTo(24, 686);
  ctx.lineTo(224, 686);
  ctx.stroke();
  for (let i = 0; i < 7; i++) {
    const fx = 52 + i * 28;
    ctx.strokeStyle = PALETTE.teal;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(fx, 722);
    ctx.quadraticCurveTo(fx + 4, 700, fx, 688);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(fx, 682, 8, 0, Math.PI * 2);
    ctx.fillStyle = i % 2 ? PALETTE.coral : PALETTE.yellow;
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = PALETTE.ink;
    ctx.stroke();
  }
}
