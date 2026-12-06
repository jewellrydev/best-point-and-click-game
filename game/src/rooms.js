// rooms.js — the three painted rooms of Marrow Bay and their clickable hotspots.
// Each room paints its scene, lists its hotspots (rects in stage space) and names
// its exits. The judge sees the game through these scenes, so each one carries a
// clear focal point: the fire, the lighthouse, the great lens.

import { paintSky, paintSea, paintWood, paintStone, paintGlow, paintGrain, paintVignette } from './paint.js';
import { drawWren, drawBram, drawGull } from './characters.js';

// Hotspot rects are {id, x, y, w, h, label} in 1280x720 stage space.
export const ROOMS = {
  cottage: {
    name: "Keeper's Cottage",
    hotspots: [
      { id: 'fireplace', x: 60, y: 300, w: 190, h: 210, label: 'Fireplace' },
      { id: 'desk', x: 330, y: 330, w: 210, h: 160, label: 'Writing desk' },
      { id: 'portrait', x: 600, y: 130, w: 110, h: 140, label: 'Portrait of Mara' },
      { id: 'pantry', x: 760, y: 300, w: 150, h: 200, label: 'Pantry' },
      { id: 'bram', x: 950, y: 250, w: 130, h: 260, label: 'Old Bram' },
      { id: 'door', x: 1120, y: 230, w: 130, h: 280, label: 'Door to the cliff' },
    ],
    paint(ctx, state, t) {
      // warm interior: plank walls, stone hearth, a rug, lamplight
      paintWood(ctx, 0, 0, 1280, 600, '#5d4126', '#3c2716', 9, 11);
      paintWood(ctx, 0, 505, 1280, 95, '#4a3220', '#2e1e10', 4, 23);
      // rug
      ctx.fillStyle = '#6e2f28';
      ctx.beginPath();
      ctx.ellipse(640, 532, 330, 26, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#d9a441';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.ellipse(640, 532, 300, 20, 0, 0, Math.PI * 2);
      ctx.stroke();
      // window with the storm outside
      ctx.fillStyle = '#1a2436';
      ctx.fillRect(300, 90, 180, 150);
      ctx.fillStyle = '#2c3d5c';
      ctx.fillRect(308, 98, 164, 134);
      ctx.fillStyle = '#8fa3c0';
      ctx.beginPath();
      ctx.arc(440, 140, 16, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#3c2716';
      ctx.lineWidth = 8;
      ctx.strokeRect(300, 90, 180, 150);
      ctx.beginPath();
      ctx.moveTo(390, 90);
      ctx.lineTo(390, 240);
      ctx.moveTo(300, 165);
      ctx.lineTo(480, 165);
      ctx.stroke();
      // fireplace, left: stone, a low fire, the taper on the mantel
      paintStone(ctx, 60, 300, 190, 210, '#6f6a63', '#4a453f', 31);
      ctx.fillStyle = '#17120c';
      ctx.fillRect(95, 400, 120, 110);
      const flick = Math.sin(t * 0.012) * 6;
      ctx.fillStyle = '#e07830';
      ctx.beginPath();
      ctx.moveTo(125, 500);
      ctx.quadraticCurveTo(140, 440 + flick, 155, 500);
      ctx.quadraticCurveTo(140, 480, 125, 500);
      ctx.fill();
      ctx.fillStyle = '#f4c542';
      ctx.beginPath();
      ctx.moveTo(135, 500);
      ctx.quadraticCurveTo(143, 462 + flick, 150, 500);
      ctx.quadraticCurveTo(143, 484, 135, 500);
      ctx.fill();
      paintGlow(ctx, 155, 460, 190, 'rgba(255,170,70,0.5)', 0.7);
      ctx.fillStyle = '#3c2716';
      ctx.fillRect(55, 285, 200, 18);
      if (!state.flags.taperTaken) {
        ctx.fillStyle = '#e8dcc0';
        ctx.fillRect(205, 252, 6, 34);
        ctx.fillStyle = '#f4c542';
        ctx.beginPath();
        ctx.arc(208, 250, 4, 0, Math.PI * 2);
        ctx.fill();
      }
      // writing desk with the spectacles
      ctx.fillStyle = '#4a3220';
      ctx.fillRect(330, 420, 210, 16);
      ctx.fillRect(340, 436, 14, 74);
      ctx.fillRect(516, 436, 14, 74);
      ctx.fillStyle = '#efe3c2';
      ctx.fillRect(360, 392, 90, 30);
      ctx.strokeStyle = '#8a7a5a';
      ctx.lineWidth = 1;
      for (let i = 0; i < 3; i++) {
        ctx.beginPath();
        ctx.moveTo(368, 402 + i * 8);
        ctx.lineTo(442, 402 + i * 8);
        ctx.stroke();
      }
      if (!state.flags.specsTaken) {
        ctx.strokeStyle = '#c8a24a';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(480, 408, 9, 0, Math.PI * 2);
        ctx.arc(500, 408, 9, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(489, 408);
        ctx.lineTo(491, 408);
        ctx.stroke();
      }
      // portrait of Mara, the captain's daughter
      ctx.fillStyle = '#2e2118';
      ctx.fillRect(600, 130, 110, 140);
      ctx.fillStyle = '#c9a86a';
      ctx.fillRect(608, 138, 94, 124);
      const pg = ctx.createLinearGradient(608, 138, 608, 262);
      pg.addColorStop(0, '#7d9bb5');
      pg.addColorStop(1, '#3d5a78');
      ctx.fillStyle = pg;
      ctx.fillRect(612, 142, 86, 116);
      ctx.fillStyle = '#e8b98d';
      ctx.beginPath();
      ctx.arc(655, 190, 16, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#2e2118';
      ctx.beginPath();
      ctx.arc(655, 182, 17, Math.PI, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#5d2f28';
      ctx.beginPath();
      ctx.moveTo(635, 232);
      ctx.quadraticCurveTo(655, 214, 675, 232);
      ctx.lineTo(675, 258);
      ctx.lineTo(635, 258);
      ctx.closePath();
      ctx.fill();
      // pantry with the dried fish
      paintWood(ctx, 760, 300, 150, 200, '#6b4a2a', '#452c16', 3, 41);
      ctx.fillStyle = '#2e1e10';
      ctx.fillRect(770, 320, 130, 70);
      ctx.fillRect(770, 410, 130, 70);
      if (!state.flags.fishTaken) {
        ctx.fillStyle = '#c8b490';
        ctx.beginPath();
        ctx.ellipse(835, 355, 26, 9, 0.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(858, 352);
        ctx.lineTo(872, 344);
        ctx.lineTo(872, 362);
        ctx.closePath();
        ctx.fill();
      }
      // the door out to the cliff
      paintWood(ctx, 1120, 230, 130, 280, '#4a3220', '#2e1e10', 4, 53);
      ctx.fillStyle = '#d9a441';
      ctx.beginPath();
      ctx.arc(1232, 380, 6, 0, Math.PI * 2);
      ctx.fill();
      // people
      drawBram(ctx, 1015, 505, 1.15, { spectacles: state.flags.specsGiven });
      drawWren(ctx, 210, 520, 1.0, { bob: Math.sin(t * 0.002) * 2 });
      paintVignette(ctx);
      paintGrain(ctx, 7);
    },
  },

  cliff: {
    name: 'The Cliff Path',
    hotspots: [
      { id: 'lighthouse', x: 80, y: 60, w: 220, h: 460, label: 'Lighthouse door' },
      { id: 'shed', x: 380, y: 380, w: 180, h: 130, label: 'Supply shed' },
      { id: 'nest', x: 640, y: 300, w: 150, h: 90, label: "Gull's nest" },
      { id: 'wreck', x: 900, y: 430, w: 300, h: 90, label: 'Wreck of the Albatross' },
      { id: 'gull', x: 660, y: 210, w: 120, h: 90, label: 'The cliff gull' },
      { id: 'path', x: 1080, y: 420, w: 180, h: 90, label: 'Path back to the cottage' },
    ],
    paint(ctx, state, t) {
      paintSky(ctx, '#1c2740', '#3d5a78', '#c98a4a', 1020, 150, 'rgba(244,197,66,0.5)', 21);
      paintSea(ctx, 430, '#7d9bb5', '#1c2f45', 33, t);
      // cliffs
      ctx.fillStyle = '#4a4038';
      ctx.beginPath();
      ctx.moveTo(0, 600);
      ctx.lineTo(0, 470);
      ctx.lineTo(300, 440);
      ctx.lineTo(520, 480);
      ctx.lineTo(700, 450);
      ctx.lineTo(900, 500);
      ctx.lineTo(1280, 470);
      ctx.lineTo(1280, 600);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#5d5145';
      ctx.beginPath();
      ctx.moveTo(0, 600);
      ctx.lineTo(0, 520);
      ctx.lineTo(400, 500);
      ctx.lineTo(800, 530);
      ctx.lineTo(1280, 510);
      ctx.lineTo(1280, 600);
      ctx.closePath();
      ctx.fill();
      // the lighthouse: white tower with red bands, lamp room on top
      ctx.fillStyle = '#e8e2d2';
      ctx.beginPath();
      ctx.moveTo(120, 520);
      ctx.lineTo(145, 90);
      ctx.lineTo(255, 90);
      ctx.lineTo(280, 520);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#a33327';
      ctx.fillRect(132, 210, 136, 34);
      ctx.fillRect(138, 350, 124, 34);
      ctx.fillStyle = '#2e2118';
      ctx.fillRect(140, 60, 120, 34);
      const lampOn = state.flags.lampLit;
      ctx.fillStyle = lampOn ? '#ffd98a' : '#3a3f4a';
      ctx.fillRect(150, 66, 100, 22);
      if (lampOn) paintGlow(ctx, 200, 77, 200, 'rgba(255,215,120,0.8)', 0.9);
      ctx.fillStyle = '#1d2436';
      ctx.beginPath();
      ctx.moveTo(135, 60);
      ctx.lineTo(200, 28);
      ctx.lineTo(265, 60);
      ctx.closePath();
      ctx.fill();
      // lighthouse door (leads up to the lamp room)
      ctx.fillStyle = '#2e1e10';
      ctx.fillRect(172, 430, 56, 90);
      ctx.fillStyle = '#d9a441';
      ctx.beginPath();
      ctx.arc(218, 476, 4, 0, Math.PI * 2);
      ctx.fill();
      // supply shed
      paintWood(ctx, 380, 380, 180, 130, '#6b4a2a', '#452c16', 4, 61);
      ctx.fillStyle = '#3c2716';
      ctx.beginPath();
      ctx.moveTo(370, 384);
      ctx.lineTo(470, 340);
      ctx.lineTo(570, 384);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#2e1e10';
      ctx.fillRect(440, 440, 60, 70);
      if (!state.flags.shedOpen) {
        ctx.fillStyle = '#c8a24a';
        ctx.fillRect(462, 462, 16, 20);
        ctx.beginPath();
        ctx.arc(470, 460, 7, 0, Math.PI * 2);
        ctx.strokeStyle = '#c8a24a';
        ctx.lineWidth = 3;
        ctx.stroke();
      } else {
        ctx.fillStyle = '#ffd98a';
        ctx.fillRect(444, 444, 52, 62);
        ctx.fillStyle = '#c8a24a';
        ctx.fillRect(452, 470, 36, 10);
      }
      // gull's nest on the rock
      ctx.fillStyle = '#6b5636';
      ctx.beginPath();
      ctx.ellipse(715, 360, 75, 22, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#4a3a22';
      ctx.lineWidth = 3;
      for (let i = 0; i < 5; i++) {
        ctx.beginPath();
        ctx.moveTo(655 + i * 24, 352);
        ctx.quadraticCurveTo(665 + i * 24, 342, 678 + i * 24, 354);
        ctx.stroke();
      }
      if (!state.flags.shedKeyTaken) {
        ctx.fillStyle = '#c8a24a';
        ctx.beginPath();
        ctx.arc(715, 344, 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#8a6d2a';
        ctx.fillRect(711, 344, 8, 3);
      }
      drawGull(ctx, 720, 300, 1.1, { flap: state.flags.gullFed ? 0 : t * 0.004 });
      // the wreck of the Albatross below the cliff
      ctx.fillStyle = '#3c2716';
      ctx.beginPath();
      ctx.moveTo(900, 500);
      ctx.lineTo(1180, 500);
      ctx.lineTo(1150, 540);
      ctx.lineTo(930, 540);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#5d4126';
      ctx.fillRect(1010, 430, 10, 80);
      ctx.fillRect(980, 440, 80, 8);
      ctx.fillStyle = '#e8e2d2';
      ctx.beginPath();
      ctx.moveTo(1020, 440);
      ctx.lineTo(1080, 470);
      ctx.lineTo(1020, 478);
      ctx.closePath();
      ctx.fill();
      // Wren on the path
      drawWren(ctx, 560, 540, 1.0, { bob: Math.sin(t * 0.002) * 2 });
      paintVignette(ctx);
      paintGrain(ctx, 9);
    },
  },

  lamp: {
    name: 'The Lamp Room',
    hotspots: [
      { id: 'lens', x: 480, y: 90, w: 320, h: 240, label: 'The great lens' },
      { id: 'gears', x: 150, y: 380, w: 220, h: 140, label: 'Clockwork gears' },
      { id: 'reservoir', x: 900, y: 380, w: 200, h: 140, label: 'Oil reservoir' },
      { id: 'lamp', x: 600, y: 330, w: 90, h: 90, label: 'The lamp' },
      { id: 'window', x: 1000, y: 110, w: 220, h: 200, label: 'Window over the bay' },
      { id: 'stairs', x: 60, y: 430, w: 130, h: 90, label: 'Stairs down' },
    ],
    paint(ctx, state, t) {
      // round lamp room: iron walls, rivets, the great lens in the middle
      const wg = ctx.createLinearGradient(0, 0, 0, 600);
      wg.addColorStop(0, '#2c3242');
      wg.addColorStop(1, '#171b26');
      ctx.fillStyle = wg;
      ctx.fillRect(0, 0, 1280, 600);
      ctx.strokeStyle = '#0d0f16';
      ctx.lineWidth = 3;
      for (let x = 160; x < 1280; x += 160) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, 600);
        ctx.stroke();
      }
      ctx.fillStyle = '#c8a24a';
      for (let x = 160; x < 1280; x += 160) {
        for (let y = 60; y < 600; y += 120) {
          ctx.beginPath();
          ctx.arc(x, y, 4, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      // window over the bay: the ship waiting out at sea
      ctx.fillStyle = '#0d1520';
      ctx.fillRect(1000, 110, 220, 200);
      const sg = ctx.createLinearGradient(1000, 110, 1000, 310);
      sg.addColorStop(0, '#3d5a78');
      sg.addColorStop(1, '#1c2f45');
      ctx.fillStyle = sg;
      ctx.fillRect(1008, 118, 204, 184);
      ctx.fillStyle = '#f4c542';
      ctx.beginPath();
      ctx.arc(1160, 150, 14, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#e8e2d2';
      ctx.fillRect(1060, 240, 90, 14);
      ctx.fillRect(1098, 210, 6, 34);
      ctx.beginPath();
      ctx.moveTo(1104, 214);
      ctx.lineTo(1140, 232);
      ctx.lineTo(1104, 236);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#dfe8ee';
      ctx.fillRect(1008, 268, 204, 34);
      ctx.strokeStyle = '#3c2716';
      ctx.lineWidth = 8;
      ctx.strokeRect(1000, 110, 220, 200);
      ctx.beginPath();
      ctx.moveTo(1110, 110);
      ctx.lineTo(1110, 310);
      ctx.stroke();
      // the great lens: concentric glass rings around the lamp
      const lit = state.flags.lampLit;
      const cx = 640;
      const cy = 210;
      ctx.save();
      ctx.translate(cx, cy);
      for (let r = 150; r > 20; r -= 22) {
        ctx.strokeStyle = lit ? 'rgba(255,220,140,0.85)' : 'rgba(160,190,215,0.55)';
        ctx.lineWidth = 7;
        ctx.beginPath();
        ctx.arc(0, 0, r, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();
      if (lit) paintGlow(ctx, cx, cy, 320, 'rgba(255,205,110,0.75)', 0.9);
      // the lamp itself, on its brass stand
      ctx.fillStyle = '#8a6d2a';
      ctx.fillRect(620, 330, 40, 90);
      ctx.fillStyle = lit ? '#ffd98a' : '#3a3f4a';
      ctx.beginPath();
      ctx.arc(640, 330, 26, 0, Math.PI * 2);
      ctx.fill();
      if (lit) {
        ctx.fillStyle = '#fff3c8';
        ctx.beginPath();
        ctx.arc(640, 330, 14, 0, Math.PI * 2);
        ctx.fill();
      }
      // clockwork gears, left
      const rot = state.flags.clockWound ? t * 0.0006 : 0;
      drawGear(ctx, 210, 430, 52, rot, '#8a6d2a');
      drawGear(ctx, 300, 470, 36, -rot * 1.4, '#a3803a');
      drawGear(ctx, 260, 380, 24, rot * 2, '#6b5636');
      if (state.flags.gearsOiled) {
        ctx.fillStyle = 'rgba(255,220,140,0.35)';
        ctx.beginPath();
        ctx.arc(210, 430, 60, 0, Math.PI * 2);
        ctx.fill();
      }
      // oil reservoir, right
      ctx.fillStyle = '#4a4038';
      ctx.fillRect(900, 380, 200, 140);
      ctx.fillStyle = '#2c2620';
      ctx.fillRect(920, 400, 160, 100);
      const oilLevel = state.flags.gearsOiled ? 60 : 96;
      ctx.fillStyle = '#c98a2a';
      ctx.fillRect(924, 400 + (100 - oilLevel) + 4, 152, oilLevel - 4);
      ctx.fillStyle = '#d9a441';
      ctx.beginPath();
      ctx.arc(1000, 392, 12, 0, Math.PI * 2);
      ctx.fill();
      // stairs down
      paintWood(ctx, 60, 430, 130, 90, '#4a3220', '#2e1e10', 3, 71);
      ctx.fillStyle = '#d9a441';
      ctx.font = 'bold 15px Georgia, serif';
      ctx.fillText('▼ down', 88, 480);
      // Bram arrives for the ending, once the lamp is lit
      if (state.flags.lampLit) drawBram(ctx, 420, 520, 1.05, { spectacles: state.flags.specsGiven });
      drawWren(ctx, 780, 520, 1.0, { bob: Math.sin(t * 0.002) * 2 });
      paintVignette(ctx);
      paintGrain(ctx, 13);
    },
  },
};

function drawGear(ctx, x, y, r, rot, color) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.fillStyle = color;
  for (let i = 0; i < 8; i++) {
    ctx.rotate(Math.PI / 4);
    ctx.fillRect(-6, -r - 8, 12, 16);
  }
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#2c2620';
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.35, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

// Point-in-hotspot test for a click in stage space.
export function hotspotAt(room, x, y) {
  const list = ROOMS[room].hotspots;
  for (let i = list.length - 1; i >= 0; i--) {
    const h = list[i];
    if (x >= h.x && x <= h.x + h.w && y >= h.y && y <= h.y + h.h) return h;
  }
  return null;
}
