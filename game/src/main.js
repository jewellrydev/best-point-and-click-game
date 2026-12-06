// main.js — The Last Light of Marrow Bay: boot, the game loop, input, and the
// frame: painted scene, dialogue box, inventory strip, title and ending screens.
// Wren, the lighthouse keeper's apprentice, must relight the lamp before dawn:
// three rooms, eight puzzles, an NPC who remembers, and three endings.

import { ROOMS, hotspotAt } from './rooms.js';
import { makeDialogue, say, tickDialogue, advanceDialogue, dialogueActive, currentText } from './dialogue.js';
import { slotAt, paintInventory } from './inventory.js';
import { useItem, chooseEnding } from './puzzles.js';
import { applyShot } from './shots.js';
import { roundRect } from './paint.js';
import { unlockAudio, playClick, playPickup, playSuccess, playGull, playLampLit, toggleMute } from './audio.js';

const W = 1280;
const H = 720;
const SCENE_H = 560;
const DLG = { x: 40, y: 566, w: 1200, h: 96 };
const CHOICE_H = 36;

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const statusEl = document.getElementById('status');

const params = new URLSearchParams(location.search);
const shot = params.get('shot');

const state = {
  room: 'cottage',
  flags: {},
  inv: ['taper', 'fish'],
  selected: null,
  hover: null,
  hoverSlot: -1,
  started: false,
  finished: false,
  mouse: { x: 0, y: 0 },
};

const dlg = makeDialogue();
let lastTime = 0;
let titleShown = true;

function newGame() {
  state.room = 'cottage';
  state.flags = {};
  state.inv = ['taper', 'fish'];
  state.selected = null;
  state.finished = false;
  dlg.queue = [];
  dlg.current = null;
  titleShown = false;
  say(dlg, [
    { who: 'Wren', text: 'The last night of the lighthouse. Bram says the lamp is dark, a ship is due before dawn, and I am the only keeper left who can climb the stairs.' },
  ]);
}

function startShotMode() {
  titleShown = false;
  state.started = true;
  if (!applyShot(state, dlg, shot)) {
    newGame();
  }
}

// ---- input ----

function toStage(e) {
  const r = canvas.getBoundingClientRect();
  return {
    x: (e.clientX - r.left) * (W / r.width),
    y: (e.clientY - r.top) * (H / r.height),
  };
}

function inDlgBox(x, y) {
  return x >= DLG.x && x <= DLG.x + DLG.w && y >= DLG.y && y <= DLG.y + DLG.h;
}

function choiceAt(x, y) {
  if (!dlg.current || !dlg.current.choices) return null;
  const cw = 360;
  const gap = 20;
  const total = dlg.current.choices.length * cw + (dlg.current.choices.length - 1) * gap;
  const x0 = (W - total) / 2;
  const cy = DLG.y - CHOICE_H - 6;
  for (let i = 0; i < dlg.current.choices.length; i++) {
    const cx = x0 + i * (cw + gap);
    if (x >= cx && x <= cx + cw && y >= cy && y <= cy + CHOICE_H) {
      return dlg.current.choices[i].id;
    }
  }
  return null;
}

canvas.addEventListener('pointermove', (e) => {
  const p = toStage(e);
  state.mouse = p;
  state.hoverSlot = slotAt(p.x, p.y);
  state.hover = p.y < SCENE_H ? hotspotAt(state.room, p.x, p.y) : null;
  updateCursor();
});

function updateCursor() {
  if (state.hoverSlot >= 0) { canvas.style.cursor = 'pointer'; return; }
  if (state.hover) { canvas.style.cursor = 'pointer'; return; }
  if (inDlgBox(state.mouse.x, state.mouse.y) && dialogueActive(dlg)) { canvas.style.cursor = 'pointer'; return; }
  canvas.style.cursor = 'default';
}

canvas.addEventListener('pointerdown', (e) => {
  unlockAudio();
  const p = toStage(e);
  if (titleShown) {
    titleShown = false;
    state.started = true;
    newGame();
    playClick();
    return;
  }
  // ending screen: click to play again
  if (state.finished) {
    newGame();
    playClick();
    return;
  }
  // ending choice buttons
  const choice = choiceAt(p.x, p.y);
  if (choice) {
    chooseEnding(state, dlg, choice);
    if (choice === 'hero') playSuccess();
    state.finished = true;
    return;
  }
  // inventory strip
  const slot = slotAt(p.x, p.y);
  if (slot >= 0) {
    const id = state.inv[slot];
    if (id) {
      state.selected = state.selected === id ? null : id;
      playClick();
      if (state.selected) {
        const names = { taper: 'Taper', litTaper: 'Lit taper', fish: 'Dried fish', spectacles: 'Spectacles', oil: 'Oil can', shedKey: 'Shed key', brassKey: 'Brass key', wick: 'Spare wick', letter: "Captain's letter" };
        statusEl.textContent = names[id] + ' selected. Click something in the scene to use it.';
      }
    }
    return;
  }
  // dialogue box: advance the line
  if (inDlgBox(p.x, p.y) && dialogueActive(dlg)) {
    advanceDialogue(dlg);
    playClick();
    return;
  }
  // scene hotspots
  if (p.y < SCENE_H) {
    const h = hotspotAt(state.room, p.x, p.y);
    if (h) {
      const before = state.inv.length;
      const hadLamp = state.flags.lampLit;
      const item = state.selected;
      if (item) {
        useItem(state, dlg, item, h.id);
        state.selected = null;
      } else {
        useItem(state, dlg, null, h.id);
      }
      if (state.inv.length > before) playPickup();
      else if (state.flags.lampLit && !hadLamp) playLampLit();
      else if (h.id === 'gull' && state.flags.gullFed) playGull();
      else playClick();
      return;
    }
  }
  // clicking empty scene space deselects
  state.selected = null;
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    state.selected = null;
    if (dialogueActive(dlg)) advanceDialogue(dlg);
  } else if (e.key === ' ' || e.key === 'Enter') {
    if (titleShown) { titleShown = false; state.started = true; newGame(); }
    else if (state.finished) newGame();
    else if (dialogueActive(dlg)) advanceDialogue(dlg);
    e.preventDefault();
  } else if (e.key.toLowerCase() === 'm') {
    toggleMute();
  } else if (e.key.toLowerCase() === 'r' && state.finished) {
    newGame();
  } else if (e.key === 'Tab') {
    // cycle the room's hotspots, for keyboard play
    const list = ROOMS[state.room].hotspots;
    const idx = state.hover ? list.indexOf(state.hover) : -1;
    const next = list[(idx + 1) % list.length];
    state.hover = next;
    state.mouse = { x: next.x + next.w / 2, y: next.y + next.h / 2 };
    e.preventDefault();
  }
});

// ---- painting the frame ----

function paintDialogue() {
  ctx.fillStyle = '#1c150e';
  roundRect(ctx, DLG.x, DLG.y, DLG.w, DLG.h, 10);
  ctx.fill();
  ctx.strokeStyle = '#6b5636';
  ctx.lineWidth = 2;
  ctx.stroke();
  if (dlg.current) {
    ctx.fillStyle = '#f4c542';
    ctx.font = 'bold 16px Georgia, serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    ctx.fillText(dlg.current.who, DLG.x + 18, DLG.y + 22);
    ctx.fillStyle = '#e8dcc0';
    ctx.font = '17px Georgia, serif';
    wrapText(currentText(dlg), DLG.x + 18, DLG.y + 46, DLG.w - 36, 20);
    if (dlg.done && !dlg.current.choices) {
      ctx.fillStyle = '#8a7a5a';
      ctx.font = '13px Georgia, serif';
      ctx.textAlign = 'right';
      ctx.fillText('click ▸', DLG.x + DLG.w - 14, DLG.y + DLG.h - 8);
      ctx.textAlign = 'left';
    }
  } else {
    ctx.fillStyle = '#8a7a5a';
    ctx.font = 'italic 15px Georgia, serif';
    ctx.fillText('Click a glowing hotspot — or a face — to see what it has to say.', DLG.x + 18, DLG.y + 32);
  }
  // ending choices, floating just above the dialogue box
  if (dlg.current && dlg.current.choices) {
    const cw = 360;
    const gap = 20;
    const total = dlg.current.choices.length * cw + (dlg.current.choices.length - 1) * gap;
    const x0 = (W - total) / 2;
    dlg.current.choices.forEach((c, i) => {
      const cx = x0 + i * (cw + gap);
      const cy = DLG.y - CHOICE_H - 6;
      const hov = state.mouse.x >= cx && state.mouse.x <= cx + cw && state.mouse.y >= cy && state.mouse.y <= cy + CHOICE_H;
      ctx.fillStyle = hov ? '#4a3a24' : '#2e2418';
      roundRect(ctx, cx, cy, cw, CHOICE_H, 8);
      ctx.fill();
      ctx.strokeStyle = '#d9a441';
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.fillStyle = '#f4e9d4';
      ctx.font = '15px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText(c.label, cx + cw / 2, cy + 23);
      ctx.textAlign = 'left';
    });
  }
}

function wrapText(text, x, y, maxW, lh) {
  const words = text.split(' ');
  let line = '';
  let yy = y;
  for (const w of words) {
    const test = line ? line + ' ' + w : w;
    if (ctx.measureText(test).width > maxW && line) {
      ctx.fillText(line, x, yy);
      line = w;
      yy += lh;
    } else {
      line = test;
    }
  }
  if (line) ctx.fillText(line, x, yy);
}

function paintHotspotMarkers(t) {
  const room = ROOMS[state.room];
  for (const h of room.hotspots) {
    const isHover = state.hover === h;
    const pulse = 0.55 + Math.sin(t * 0.004 + h.x) * 0.25;
    const cx = h.x + h.w / 2;
    const cy = h.y + h.h / 2;
    ctx.save();
    ctx.globalAlpha = isHover ? 0.95 : pulse * 0.6;
    ctx.fillStyle = '#f4c542';
    ctx.beginPath();
    ctx.arc(cx, cy, isHover ? 9 : 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = isHover ? 0.5 : 0.25;
    ctx.beginPath();
    ctx.arc(cx, cy, isHover ? 18 : 13, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    if (isHover) {
      ctx.fillStyle = 'rgba(20,16,10,0.85)';
      const label = h.label + (state.selected ? '  —  use ' + state.selected : '');
      ctx.font = 'bold 15px Georgia, serif';
      const tw = ctx.measureText(label).width;
      roundRect(ctx, cx - tw / 2 - 10, h.y - 30, tw + 20, 24, 6);
      ctx.fill();
      ctx.fillStyle = '#f4e9d4';
      ctx.textAlign = 'center';
      ctx.fillText(label, cx, h.y - 13);
      ctx.textAlign = 'left';
    }
  }
}

function paintTitle() {
  ctx.fillStyle = 'rgba(8,10,18,0.72)';
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#f4c542';
  ctx.font = 'bold 54px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('The Last Light', W / 2, 250);
  ctx.fillText('of Marrow Bay', W / 2, 315);
  ctx.fillStyle = '#e8dcc0';
  ctx.font = 'italic 21px Georgia, serif';
  ctx.fillText('A point and click adventure in three rooms, eight puzzles, three endings.', W / 2, 365);
  ctx.font = '17px Georgia, serif';
  ctx.fillText('The lamp is dark. A ship is due before dawn. You are the only keeper left.', W / 2, 400);
  ctx.fillStyle = '#8a7a5a';
  ctx.font = '15px Georgia, serif';
  ctx.fillText('Click to begin  ·  click hotspots to look and use  ·  M mutes the wind', W / 2, 460);
  ctx.fillStyle = '#f4c542';
  ctx.font = 'bold 19px Georgia, serif';
  ctx.fillText('— click anywhere to begin —', W / 2, 520);
  ctx.textAlign = 'left';
}

function paintEnding() {
  ctx.fillStyle = 'rgba(8,10,18,0.55)';
  ctx.fillRect(0, 0, W, 240);
  ctx.fillStyle = '#f4c542';
  ctx.font = 'bold 40px Georgia, serif';
  ctx.textAlign = 'center';
  const titles = { hero: 'The Light Burns Bright', low: 'The Light Burns Low', dark: 'The Light Goes Out' };
  ctx.fillText(titles[state.flags.ending] || 'The End', W / 2, 90);
  ctx.fillStyle = '#e8dcc0';
  ctx.font = 'italic 19px Georgia, serif';
  ctx.fillText('Three endings wait in the lamp room. This was yours — click to play again.', W / 2, 130);
  ctx.textAlign = 'left';
}

function frame(t) {
  const dt = Math.min(50, t - lastTime || 16);
  lastTime = t;
  tickDialogue(dlg, dt);
  ctx.clearRect(0, 0, W, H);
  // the painted scene
  ROOMS[state.room].paint(ctx, state, t);
  // room name plate
  ctx.fillStyle = 'rgba(20,16,10,0.8)';
  roundRect(ctx, 16, 14, 250, 34, 8);
  ctx.fill();
  ctx.fillStyle = '#f4e9d4';
  ctx.font = 'bold 17px Georgia, serif';
  ctx.fillText(ROOMS[state.room].name, 30, 37);
  ctx.fillStyle = '#8a7a5a';
  ctx.font = '14px Georgia, serif';
  ctx.fillText('Marrow Bay · the last night', 290, 37);
  if (state.started && !state.finished) paintHotspotMarkers(t);
  paintDialogue();
  paintInventory(ctx, state, state.hoverSlot);
  if (titleShown) paintTitle();
  if (state.finished) paintEnding();
  requestAnimationFrame(frame);
}

// ---- boot ----
if (shot) {
  startShotMode();
} else {
  titleShown = true;
  state.started = false;
}
requestAnimationFrame(frame);
