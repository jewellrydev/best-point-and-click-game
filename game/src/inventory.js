// inventory.js — what Wren carries: the strip along the bottom of the screen,
// its eight slots, the item icons drawn in code, and selection by click.

export const ITEMS = {
  taper: { name: 'Taper', blurb: 'A wax taper, unlit. The fire in the cottage could light it.' },
  litTaper: { name: 'Lit taper', blurb: 'A taper burning with a steady little flame. Enough to wake a lamp.' },
  fish: { name: 'Dried fish', blurb: 'A dried fish from the pantry. The cliff gull would trade a kingdom for it.' },
  spectacles: { name: 'Spectacles', blurb: "Bram's spectacles. Without them the old keeper is blind as a bat." },
  oil: { name: 'Oil can', blurb: 'Whale oil, thick and gold. The clockwork gears drink it.' },
  shedKey: { name: 'Shed key', blurb: 'A small iron key, still warm from the gull’s nest.' },
  brassKey: { name: 'Brass key', blurb: 'The winding key for the lamp-room clockwork. Heavy as a promise.' },
  wick: { name: 'Spare wick', blurb: 'A fresh wick for the lamp, coiled like a sleeping snake.' },
  letter: { name: "Captain's letter", blurb: 'A sealed letter from the wreck. It names the ship — and who is aboard.' },
};

export const STRIP = { x: 0, y: 668, w: 1280, h: 52, slots: 8, slotW: 64, slotH: 40, gap: 10 };
// Slots start after the "Satchel" label; keep this in step with paintInventory.
export const SLOT_X0 = 134;

export function hasItem(state, id) {
  return state.inv.includes(id);
}

export function giveItem(state, id) {
  if (!state.inv.includes(id)) state.inv.push(id);
}

export function takeItem(state, id) {
  const i = state.inv.indexOf(id);
  if (i >= 0) state.inv.splice(i, 1);
  if (state.selected === id) state.selected = null;
}

// Which slot, if any, a click in stage space lands on.
export function slotAt(x, y) {
  const s = STRIP;
  if (y < s.y || y >= s.y + s.h) return -1;
  const idx = Math.floor((x - SLOT_X0) / (s.slotW + s.gap));
  if (idx < 0 || idx >= s.slots) return -1;
  const sx = SLOT_X0 + idx * (s.slotW + s.gap);
  if (x < sx || x > sx + s.slotW) return -1;
  return idx;
}

// Draw one item's icon inside a slot, in code: no image files.
export function drawItemIcon(ctx, id, x, y, w, h) {
  ctx.save();
  ctx.translate(x + w / 2, y + h / 2);
  ctx.scale(Math.min(w, h) / 44, Math.min(w, h) / 44);
  ctx.lineWidth = 2;
  if (id === 'taper' || id === 'litTaper') {
    ctx.fillStyle = '#e8dcc0';
    ctx.fillRect(-3, -12, 6, 24);
    if (id === 'litTaper') {
      ctx.fillStyle = '#f4c542';
      ctx.beginPath();
      ctx.moveTo(0, -20);
      ctx.quadraticCurveTo(6, -12, 0, -8);
      ctx.quadraticCurveTo(-6, -12, 0, -20);
      ctx.fill();
    }
  } else if (id === 'fish') {
    ctx.fillStyle = '#c8b490';
    ctx.beginPath();
    ctx.ellipse(0, 0, 14, 6, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(13, 0);
    ctx.lineTo(20, -5);
    ctx.lineTo(20, 5);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#1c1c1c';
    ctx.beginPath();
    ctx.arc(-9, -2, 1.5, 0, Math.PI * 2);
    ctx.fill();
  } else if (id === 'spectacles') {
    ctx.strokeStyle = '#c8a24a';
    ctx.beginPath();
    ctx.arc(-8, 0, 7, 0, Math.PI * 2);
    ctx.arc(8, 0, 7, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-1, 0);
    ctx.lineTo(1, 0);
    ctx.stroke();
  } else if (id === 'oil') {
    ctx.fillStyle = '#8a6d2a';
    ctx.beginPath();
    ctx.moveTo(-10, -6);
    ctx.lineTo(10, -6);
    ctx.lineTo(12, 12);
    ctx.lineTo(-12, 12);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#c98a2a';
    ctx.fillRect(-8, -2, 16, 4);
    ctx.strokeStyle = '#8a6d2a';
    ctx.beginPath();
    ctx.moveTo(8, -6);
    ctx.lineTo(16, -12);
    ctx.stroke();
  } else if (id === 'shedKey' || id === 'brassKey') {
    ctx.strokeStyle = id === 'brassKey' ? '#d9a441' : '#9aa0a8';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(-8, -6, 6, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-2, -6);
    ctx.lineTo(14, -6);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(10, -6);
    ctx.lineTo(10, 2);
    ctx.moveTo(14, -6);
    ctx.lineTo(14, 4);
    ctx.stroke();
  } else if (id === 'wick') {
    ctx.strokeStyle = '#e8dcc0';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(0, 0, 10, 0.5, Math.PI * 2 - 0.5);
    ctx.arc(0, 0, 5, 0.5, Math.PI * 2 - 0.5);
    ctx.stroke();
  } else if (id === 'letter') {
    ctx.fillStyle = '#efe3c2';
    ctx.fillRect(-12, -9, 24, 18);
    ctx.strokeStyle = '#8a7a5a';
    ctx.lineWidth = 1;
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.moveTo(-8, -4 + i * 5);
      ctx.lineTo(8, -4 + i * 5);
      ctx.stroke();
    }
    ctx.fillStyle = '#a33327';
    ctx.beginPath();
    ctx.arc(8, 6, 4, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

// Paint the inventory strip: parchment bar, eight slots, the carried items,
// and the name of whatever the cursor rests on.
export function paintInventory(ctx, state, hoverSlot) {
  const s = STRIP;
  ctx.fillStyle = '#221a12';
  ctx.fillRect(s.x, s.y, s.w, s.h);
  ctx.fillStyle = '#3a2c1c';
  ctx.fillRect(s.x, s.y, s.w, 2);
  ctx.fillStyle = '#d9c9a0';
  ctx.font = 'italic 15px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('Satchel', 24, s.y + 12);
  const startX = SLOT_X0;
  for (let i = 0; i < s.slots; i++) {
    const sx = startX + i * (s.slotW + s.gap);
    const sy = s.y + 6;
    ctx.fillStyle = i === hoverSlot ? '#4a3a24' : '#2e2418';
    ctx.fillRect(sx, sy, s.slotW, s.slotH);
    ctx.strokeStyle = state.selected && state.inv[i] === state.selected ? '#f4c542' : '#6b5636';
    ctx.lineWidth = state.selected && state.inv[i] === state.selected ? 3 : 1.5;
    ctx.strokeRect(sx + 0.5, sy + 0.5, s.slotW - 1, s.slotH - 1);
    const id = state.inv[i];
    if (id) drawItemIcon(ctx, id, sx, sy, s.slotW, s.slotH);
  }
  // item name line, right side
  const hovered = hoverSlot >= 0 && state.inv[hoverSlot] ? ITEMS[state.inv[hoverSlot]] : null;
  const selected = state.selected ? ITEMS[state.selected] : null;
  const shown = hovered || selected;
  if (shown) {
    ctx.fillStyle = '#e8dcc0';
    ctx.font = '15px Georgia, serif';
    ctx.textAlign = 'right';
    ctx.fillText(shown.name + ' — ' + shown.blurb, s.w - 20, s.y + s.h / 2);
    ctx.textAlign = 'left';
  }
  ctx.textBaseline = 'alphabetic';
}
