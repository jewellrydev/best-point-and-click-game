// paint.js — the painted look: every background is drawn from gradients, layered
// shapes and a little seeded grain, so the game ships no image files at all.
// All helpers take the canvas context and draw in the 1280x720 stage space.

export function mulberry(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function lerp(a, b, t) { return a + (b - a) * t; }

// A vertical sky gradient with a low sun/moon glow and drifting cloud bands.
export function paintSky(ctx, top, mid, low, glowX, glowY, glowColor, seed) {
  const g = ctx.createLinearGradient(0, 0, 0, 460);
  g.addColorStop(0, top);
  g.addColorStop(0.55, mid);
  g.addColorStop(1, low);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 1280, 470);
  const glow = ctx.createRadialGradient(glowX, glowY, 8, glowX, glowY, 260);
  glow.addColorStop(0, glowColor);
  glow.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 1280, 470);
  const rnd = mulberry(seed);
  ctx.save();
  ctx.globalAlpha = 0.16;
  for (let i = 0; i < 9; i++) {
    const y = 30 + rnd() * 300;
    const w = 180 + rnd() * 320;
    const x = rnd() * 1280 - 100;
    ctx.fillStyle = '#f4e9d4';
    ctx.beginPath();
    ctx.ellipse(x, y, w / 2, 12 + rnd() * 16, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

// A restless sea: dark bands, a pale horizon line and moving foam flecks.
export function paintSea(ctx, y, horizonColor, deepColor, seed, t) {
  const g = ctx.createLinearGradient(0, y, 0, 600);
  g.addColorStop(0, horizonColor);
  g.addColorStop(1, deepColor);
  ctx.fillStyle = g;
  ctx.fillRect(0, y, 1280, 600 - y);
  const rnd = mulberry(seed);
  ctx.save();
  ctx.globalAlpha = 0.35;
  ctx.strokeStyle = '#dfe8ee';
  ctx.lineWidth = 1.4;
  for (let i = 0; i < 26; i++) {
    const yy = y + 8 + rnd() * (560 - y);
    const xx = rnd() * 1280;
    const len = 20 + rnd() * 70;
    const wob = Math.sin(t * 0.001 + i) * 6;
    ctx.beginPath();
    ctx.moveTo(xx, yy + wob);
    ctx.lineTo(xx + len, yy + wob);
    ctx.stroke();
  }
  ctx.restore();
}

// Wooden planks with grain lines and nail dots, for floors, walls and doors.
export function paintWood(ctx, x, y, w, h, base, dark, planks, seed) {
  ctx.fillStyle = base;
  ctx.fillRect(x, y, w, h);
  const rnd = mulberry(seed);
  const ph = h / planks;
  for (let i = 0; i < planks; i++) {
    ctx.fillStyle = i % 2 ? 'rgba(0,0,0,0.10)' : 'rgba(255,255,255,0.05)';
    ctx.fillRect(x, y + i * ph, w, ph);
    ctx.fillStyle = dark;
    ctx.fillRect(x, y + i * ph, w, 2);
    ctx.save();
    ctx.globalAlpha = 0.25;
    ctx.strokeStyle = dark;
    ctx.lineWidth = 1;
    for (let k = 0; k < 3; k++) {
      const gy = y + i * ph + 6 + rnd() * (ph - 12);
      ctx.beginPath();
      ctx.moveTo(x + 8, gy);
      ctx.bezierCurveTo(x + w * 0.3, gy + 3, x + w * 0.6, gy - 3, x + w - 8, gy + 1);
      ctx.stroke();
    }
    ctx.restore();
  }
}

// Rough stone blocks for the lighthouse walls and the cliff.
export function paintStone(ctx, x, y, w, h, base, dark, seed) {
  ctx.fillStyle = base;
  ctx.fillRect(x, y, w, h);
  const rnd = mulberry(seed);
  const rows = Math.max(3, Math.floor(h / 46));
  const rh = h / rows;
  for (let r = 0; r < rows; r++) {
    const off = r % 2 ? 34 : 0;
    for (let cx = -1; cx < w / 68 + 1; cx++) {
      const bx = x + cx * 68 + off;
      const by = y + r * rh;
      ctx.fillStyle = rnd() > 0.5 ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.12)';
      ctx.fillRect(bx + 2, by + 2, 64, rh - 4);
      ctx.strokeStyle = dark;
      ctx.lineWidth = 1.5;
      ctx.strokeRect(bx + 2, by + 2, 64, rh - 4);
    }
  }
}

// Warm lamplight glow pooled on the floor or wall.
export function paintGlow(ctx, x, y, radius, color, alpha) {
  const g = ctx.createRadialGradient(x, y, 4, x, y, radius);
  g.addColorStop(0, color);
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = g;
  ctx.fillRect(x - radius, y - radius, radius * 2, radius * 2);
  ctx.restore();
}

// A soft dark vignette so the painted scene has a clear focal point.
export function paintVignette(ctx) {
  const g = ctx.createRadialGradient(640, 330, 260, 640, 330, 820);
  g.addColorStop(0, 'rgba(0,0,0,0)');
  g.addColorStop(1, 'rgba(0,0,0,0.42)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 1280, 720);
}

// Sparse film grain over the whole stage; seeded so every render matches.
export function paintGrain(ctx, seed) {
  const rnd = mulberry(seed);
  ctx.save();
  ctx.globalAlpha = 0.05;
  ctx.fillStyle = '#ffffff';
  for (let i = 0; i < 900; i++) {
    ctx.fillRect(rnd() * 1280, rnd() * 720, 1.4, 1.4);
  }
  ctx.fillStyle = '#000000';
  for (let i = 0; i < 700; i++) {
    ctx.fillRect(rnd() * 1280, rnd() * 720, 1.4, 1.4);
  }
  ctx.restore();
}

// Rounded-rectangle path helper shared by panels and buttons.
export function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}
