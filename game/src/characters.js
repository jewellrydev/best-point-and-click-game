// characters.js — the people (and one gull) of Marrow Bay, drawn as readable
// silhouettes: Wren in her red coat, old Bram in his keeper's cap, and the
// cliff gull that guards the shed key.

import { paintGlow } from './paint.js';

// Wren, the apprentice: red coat, dark hair in a braid, a brass lantern.
export function drawWren(ctx, x, y, scale, opts = {}) {
  const s = scale || 1;
  const bob = opts.bob || 0;
  ctx.save();
  ctx.translate(x, y + bob);
  ctx.scale(s, s);
  // shadow
  ctx.fillStyle = 'rgba(0,0,0,0.35)';
  ctx.beginPath();
  ctx.ellipse(0, 0, 26, 7, 0, 0, Math.PI * 2);
  ctx.fill();
  // coat: a red A-line silhouette
  ctx.fillStyle = '#a33327';
  ctx.beginPath();
  ctx.moveTo(-14, -58);
  ctx.quadraticCurveTo(0, -66, 14, -58);
  ctx.lineTo(22, -6);
  ctx.lineTo(-22, -6);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#7e241b';
  ctx.fillRect(-22, -12, 44, 6);
  // head and hair
  ctx.fillStyle = '#e8b98d';
  ctx.beginPath();
  ctx.arc(0, -72, 11, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#2e2118';
  ctx.beginPath();
  ctx.arc(0, -75, 11.5, Math.PI, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(-11, -76, 5, 26); // braid
  // scarf
  ctx.fillStyle = '#d9a441';
  ctx.fillRect(-12, -62, 24, 6);
  ctx.fillRect(8, -58, 6, 14);
  // arm holding the lantern out
  ctx.strokeStyle = '#a33327';
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(10, -50);
  ctx.lineTo(30, -38);
  ctx.stroke();
  // lantern
  ctx.fillStyle = '#2b2b2b';
  ctx.fillRect(26, -40, 12, 16);
  ctx.fillStyle = '#ffd98a';
  ctx.fillRect(28, -37, 8, 10);
  if (opts.lit !== false) paintGlow(ctx, 32, -32, 46, 'rgba(255,205,110,0.55)', 0.8);
  // boots
  ctx.fillStyle = '#241a12';
  ctx.fillRect(-12, -8, 9, 8);
  ctx.fillRect(3, -8, 9, 8);
  ctx.restore();
}

// Bram, the old keeper: tall, white beard, navy coat, brass-buttoned cap.
export function drawBram(ctx, x, y, scale, opts = {}) {
  const s = scale || 1;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.fillStyle = 'rgba(0,0,0,0.35)';
  ctx.beginPath();
  ctx.ellipse(0, 0, 30, 7, 0, 0, Math.PI * 2);
  ctx.fill();
  // long navy coat
  ctx.fillStyle = '#27324a';
  ctx.beginPath();
  ctx.moveTo(-16, -84);
  ctx.quadraticCurveTo(0, -92, 16, -84);
  ctx.lineTo(24, 0);
  ctx.lineTo(-24, 0);
  ctx.closePath();
  ctx.fill();
  // brass buttons
  ctx.fillStyle = '#d9a441';
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    ctx.arc(0, -72 + i * 14, 2.4, 0, Math.PI * 2);
    ctx.fill();
  }
  // head, beard, cap
  ctx.fillStyle = '#d9a583';
  ctx.beginPath();
  ctx.arc(0, -98, 12, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#e8e4da';
  ctx.beginPath();
  ctx.moveTo(-11, -94);
  ctx.quadraticCurveTo(0, -70, 11, -94);
  ctx.quadraticCurveTo(6, -84, 0, -84);
  ctx.quadraticCurveTo(-6, -84, -11, -94);
  ctx.fill();
  ctx.fillStyle = '#1d2436';
  ctx.beginPath();
  ctx.arc(0, -106, 12.5, Math.PI, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(-13, -108, 26, 5);
  // spectacles (only once Wren returns them)
  if (opts.spectacles) {
    ctx.strokeStyle = '#c8a24a';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(-6, -98, 5, 0, Math.PI * 2);
    ctx.arc(6, -98, 5, 0, Math.PI * 2);
    ctx.stroke();
  }
  // arm leaning on his cane
  ctx.strokeStyle = '#27324a';
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-12, -70);
  ctx.lineTo(-30, -34);
  ctx.stroke();
  ctx.strokeStyle = '#6b4a2a';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(-30, -52);
  ctx.lineTo(-30, 0);
  ctx.stroke();
  ctx.fillStyle = '#d9a441';
  ctx.beginPath();
  ctx.arc(-30, -52, 4, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

// The cliff gull: white body, grey wings, orange beak, standing guard.
export function drawGull(ctx, x, y, scale, opts = {}) {
  const s = scale || 1;
  const flap = opts.flap ? Math.sin(opts.flap) * 0.25 : 0;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.fillStyle = 'rgba(0,0,0,0.25)';
  ctx.beginPath();
  ctx.ellipse(0, 0, 18, 4, 0, 0, Math.PI * 2);
  ctx.fill();
  // body
  ctx.fillStyle = '#f2f0e8';
  ctx.beginPath();
  ctx.ellipse(0, -14, 16, 11, 0, 0, Math.PI * 2);
  ctx.fill();
  // wing
  ctx.fillStyle = '#b9bec4';
  ctx.save();
  ctx.translate(-2, -16);
  ctx.rotate(-0.3 + flap);
  ctx.beginPath();
  ctx.ellipse(-6, 0, 14, 6, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  // head and beak
  ctx.fillStyle = '#f2f0e8';
  ctx.beginPath();
  ctx.arc(13, -26, 7, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#e07830';
  ctx.beginPath();
  ctx.moveTo(19, -27);
  ctx.lineTo(27, -24);
  ctx.lineTo(19, -22);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#1c1c1c';
  ctx.beginPath();
  ctx.arc(14, -28, 1.6, 0, Math.PI * 2);
  ctx.fill();
  // legs
  ctx.strokeStyle = '#e07830';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-4, -4);
  ctx.lineTo(-4, 0);
  ctx.moveTo(5, -4);
  ctx.lineTo(5, 0);
  ctx.stroke();
  ctx.restore();
}
