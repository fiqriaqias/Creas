const DEMO_DURATION_MS = 17600;

const DEMO_LINES = [
  {
    start: 200,
    end: 3600,
    words: [
      { text: 'Drift', start: 200, end: 820 },
      { text: 'past', start: 820, end: 1380 },
      { text: 'the', start: 1380, end: 1800 },
      { text: 'silver', start: 1800, end: 2560 },
      { text: 'tide', start: 2560, end: 3600 },
    ],
  },
  {
    start: 3900,
    end: 7800,
    words: [
      { text: 'So', start: 3900, end: 4460 },
      { text: 'the', start: 4460, end: 4920 },
      { text: 'moon', start: 4920, end: 5720 },
      { text: 'can', start: 5720, end: 6420 },
      { text: 'hear', start: 6420, end: 7800 },
    ],
  },
  {
    start: 8100,
    end: 12000,
    words: [
      { text: 'Every', start: 8100, end: 8780 },
      { text: 'star', start: 8780, end: 9540 },
      { text: 'keeps', start: 9540, end: 10220 },
      { text: 'our', start: 10220, end: 10840 },
      { text: 'sound', start: 10840, end: 12000 },
    ],
  },
  {
    start: 12300,
    end: 16800,
    words: [
      { text: 'Waves', start: 12300, end: 13080 },
      { text: 'hold', start: 13080, end: 13840 },
      { text: 'the', start: 13840, end: 14380 },
      { text: 'quiet', start: 14380, end: 15280 },
      { text: 'night', start: 15280, end: 16800 },
    ],
  },
];

const STYLES = [
  { id: 'ship', name: 'Ship', category: '3D', desc: 'Words land one by one on a tilted wall that drifts in perspective.' },
  { id: 'fisheye', name: 'Fisheye', category: 'Lens', desc: 'A tight stack of three words, bulging softly through a lens.' },
  { id: 'visual', name: 'Visual', category: 'Icons', desc: 'A centered lyric stack paired with a clean icon for key words.' },
  { id: 'fisheye_visual', name: 'Fisheye Visual', category: 'Icons', desc: 'The fisheye stack with icons orbiting beside matching words.' },
  { id: 'codestyle', name: 'Codestyle', category: 'Code', desc: 'Each line types out like code beneath a blinking red cursor.' },
  { id: 'codestyle_visual', name: 'Codestyle Visual', category: 'Code', desc: 'Code-typed lyrics accented with small word icons on the line.' },
  { id: 'branches', name: 'Branches', category: 'Geometry', desc: 'A curved line draws itself forward and lights a node for every word.' },
  { id: 'web', name: 'Web', category: 'Geometry', desc: 'Every line spins into a spider web, with a radial strand per word.' },
  { id: 'constellation', name: 'Constellation', category: 'Geometry', desc: 'Lyrics traced star by star across the sky with thin light links.' },
  { id: 'native_design', name: 'Native Design', category: 'Interface', desc: 'The song plays out as a calm thread of rounded message bubbles.' },
  { id: 'wall', name: 'Wall', category: '3D', desc: 'The full verse rises together as each word pops bold letter by letter.' },
  { id: 'butter', name: 'Butter', category: 'Motion', desc: 'Short phrases glide across with icons and a soft passing sheen.' },
  { id: 'slot_machine', name: 'Slot Machine', category: 'Motion', desc: 'Three words drop into rolling reels beside an icon that shifts.' },
  { id: 'record', name: 'Record', category: 'Particles', desc: 'Spinning vinyl dots snap into each word and part around your pointer.' },
  { id: 'magnetic_rose', name: 'Magnetic Rose', category: 'Particles', desc: 'A swaying rose of dots whose petals form words and avoid your pointer.' },
  { id: 'silk', name: 'Silk', category: 'Focus', desc: 'Words come into crisp focus where they stand as the last line softens.' },
];

const PALETTES = {
  ocean: { lyric: '#f4f9ff', highlight: '#4cc2ff', secondary: '#8fb1cf', inkDark: '#061526' },
  amber: { lyric: '#fff6ea', highlight: '#f6aa4c', secondary: '#c7a480', inkDark: '#1c1206' },
  mint: { lyric: '#effffb', highlight: '#5eead4', secondary: '#84b8b1', inkDark: '#041f1c' },
};

const FONT_MAIN = '"Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
const FONT_MONO = '"JetBrains Mono", ui-monospace, SFMono-Regular, Consolas, monospace';

const canvas = document.getElementById('lyric-stage');
const ctx = canvas.getContext('2d');
const activeLabelEl = document.getElementById('active-style-label');
const pointerHintEl = document.getElementById('pointer-hint');
const playToggleEl = document.getElementById('play-toggle');
const styleIndexEl = document.getElementById('style-index');
const stageEl = document.getElementById('stage');

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let currentStyle = 'ship';
let currentPalette = 'ocean';
let isPlaying = !reducedMotion;
let virtualTimeMs = 5400; // Start right on "So the moon can hear" for immediate richness
let lastPerfMs = performance.now();
let rafId = 0;
let pageVisible = !document.hidden;

const pointer = { x: -9999, y: -9999, inside: false };

function hexToRgba(hex, alpha) {
  const clean = hex.replace('#', '');
  const n = parseInt(clean, 16);
  const r = (n >> 16) & 255;
  const g = (n >> 8) & 255;
  const b = n & 255;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function easeOutCubic(t) {
  const c = Math.max(0, Math.min(1, t));
  return 1 - Math.pow(1 - c, 3);
}

function clamp(v, lo, hi) {
  return Math.max(lo, Math.min(hi, v));
}

function resolveActive(timeMs) {
  let lineIndex = 0;
  for (let i = 0; i < DEMO_LINES.length; i++) {
    const l = DEMO_LINES[i];
    const nextStart = i + 1 < DEMO_LINES.length ? DEMO_LINES[i + 1].start : DEMO_DURATION_MS;
    if (timeMs >= l.start - 100 && timeMs < nextStart - 100) {
      lineIndex = i;
      break;
    }
  }
  const line = DEMO_LINES[lineIndex];
  const prevLine = lineIndex > 0 ? DEMO_LINES[lineIndex - 1] : DEMO_LINES[DEMO_LINES.length - 1];
  let wordIndex = 0;
  for (let w = 0; w < line.words.length; w++) {
    if (timeMs >= line.words[w].start) wordIndex = w;
  }
  const word = line.words[wordIndex];
  const progress = clamp((timeMs - word.start) / Math.max(80, word.end - word.start), 0, 1);
  return { lineIndex, wordIndex, line, prevLine, wordProgress: progress };
}

/* Word icon matcher & crisp vector drawer */
function getWordIcon(word) {
  const w = word.toLowerCase().replace(/[^a-z]/g, '');
  if (w === 'moon') return 'moon';
  if (w === 'star' || w === 'silver') return 'star';
  if (w === 'tide' || w === 'waves' || w === 'drift') return 'wave';
  if (w === 'hear' || w === 'sound') return 'sound';
  if (w === 'night' || w === 'quiet') return 'spark';
  if (w === 'hold' || w === 'keeps') return 'ring';
  if (w === 'every' || w === 'so') return 'dot';
  return null;
}

function drawIcon(c, kind, x, y, r, color) {
  c.save();
  c.translate(x, y);
  c.strokeStyle = color;
  c.fillStyle = color;
  c.lineWidth = Math.max(1.5, r * 0.14);
  c.lineCap = 'round';
  c.lineJoin = 'round';
  if (kind === 'moon') {
    c.beginPath();
    c.arc(0, 0, r * 0.72, 0.35, Math.PI * 1.65, false);
    c.quadraticCurveTo(r * 0.08, 0, Math.cos(0.35) * r * 0.72, Math.sin(0.35) * r * 0.72);
    c.closePath();
    c.fill();
  } else if (kind === 'star') {
    drawDiamondStar(c, 0, 0, r * 0.88, color);
  } else if (kind === 'wave') {
    for (let row = -1; row <= 1; row++) {
      c.beginPath();
      const oy = row * r * 0.36;
      c.moveTo(-r * 0.8, oy);
      c.bezierCurveTo(-r * 0.3, oy - r * 0.34, r * 0.3, oy + r * 0.34, r * 0.8, oy);
      c.stroke();
    }
  } else if (kind === 'sound') {
    for (let i = -2; i <= 2; i++) {
      const h = (3 - Math.abs(i)) * r * 0.28 + r * 0.15;
      c.beginPath();
      c.moveTo(i * r * 0.3, -h);
      c.lineTo(i * r * 0.3, h);
      c.stroke();
    }
  } else if (kind === 'spark') {
    c.beginPath();
    c.arc(0, 0, r * 0.24, 0, Math.PI * 2);
    c.fill();
    for (let a = 0; a < 4; a++) {
      const ang = (a * Math.PI) / 2;
      c.beginPath();
      c.moveTo(Math.cos(ang) * r * 0.42, Math.sin(ang) * r * 0.42);
      c.lineTo(Math.cos(ang) * r * 0.85, Math.sin(ang) * r * 0.85);
      c.stroke();
    }
  } else if (kind === 'ring') {
    c.beginPath();
    c.arc(0, 0, r * 0.62, 0, Math.PI * 2);
    c.stroke();
    c.beginPath();
    c.arc(0, 0, r * 0.22, 0, Math.PI * 2);
    c.fill();
  } else {
    c.beginPath();
    c.arc(0, 0, r * 0.38, 0, Math.PI * 2);
    c.fill();
  }
  c.restore();
}

function drawDiamondStar(c, x, y, r, color) {
  c.save();
  c.translate(x, y);
  c.fillStyle = color;
  c.beginPath();
  for (let i = 0; i < 8; i++) {
    const rad = i % 2 === 0 ? r : r * 0.3;
    const ang = (i * Math.PI) / 4;
    const px = Math.cos(ang) * rad;
    const py = Math.sin(ang) * rad;
    if (i === 0) c.moveTo(px, py);
    else c.lineTo(px, py);
  }
  c.closePath();
  c.fill();
  c.restore();
}

function drawRoundedRect(c, x, y, w, h, r) {
  const rad = Math.min(r, w / 2, h / 2);
  c.beginPath();
  c.moveTo(x + rad, y);
  c.arcTo(x + w, y, x + w, y + h, rad);
  c.arcTo(x + w, y + h, x, y + h, rad);
  c.arcTo(x, y + h, x, y, rad);
  c.arcTo(x, y, x + w, y, rad);
  c.closePath();
}

/* Particle Engine shared for Record & Magnetic Rose */
class ParticleStage {
  constructor(mode) {
    this.mode = mode;
    this.count = mode === 'record' ? 760 : 820;
    this.particles = [];
    this.off = document.createElement('canvas');
    this.offCtx = this.off.getContext('2d', { willReadFrequently: true });
    this.cachedKey = '';
    this.targets = [];
    this.initialized = false;
    this.init();
  }

  init() {
    this.particles = [];
    for (let i = 0; i < this.count; i++) {
      if (this.mode === 'record') {
        const ringR = 0.24 + Math.pow(i / this.count, 0.72) * 0.76;
        const angle = (i * 2.399963229728653) % (Math.PI * 2);
        this.particles.push({
          x: 0, y: 0, vx: 0, vy: 0,
          ringR, angle, size: i % 6 === 0 ? 2.5 : i % 3 === 0 ? 1.9 : 1.45,
          isHi: i % 4 === 0, role: 'ring',
        });
      } else {
        const petalCount = 660;
        const stemCount = 80;
        if (i < petalCount) {
          const layer = i % 4;
          const frac = i / petalCount;
          const theta = (i * 2.399963229728653) % (Math.PI * 2);
          const petals = 4 + layer;
          const wave = 0.24 + 0.76 * Math.abs(Math.cos(petals * 0.5 * theta + layer * 0.6));
          this.particles.push({
            x: 0, y: 0, vx: 0, vy: 0,
            role: 'petal', theta, layer,
            rNorm: wave * (layer === 0 ? 0.16 + frac * 0.34 : 0.32 + frac * 0.68),
            size: i % 6 === 0 ? 2.4 : 1.75,
            isHi: layer <= 1 || i % 3 === 0,
          });
        } else if (i < petalCount + stemCount) {
          const frac = (i - petalCount) / Math.max(1, stemCount - 1);
          this.particles.push({
            x: 0, y: 0, vx: 0, vy: 0,
            role: 'stem', frac, side: ((i % 3) - 1) * 0.7,
            size: 1.8, isHi: false,
          });
        } else {
          const idx = i - petalCount - stemCount;
          const side = idx % 2 === 0 ? -1 : 1;
          const u = Math.floor(idx / 2) / ((this.count - petalCount - stemCount) / 2);
          this.particles.push({
            x: 0, y: 0, vx: 0, vy: 0,
            role: 'leaf', u, side, stemFrac: side < 0 ? 0.44 : 0.6,
            size: 1.65, isHi: false,
          });
        }
      }
    }
  }

  sampleWord(word, w, h) {
    const tw = Math.min(480, Math.max(240, Math.round(w * 0.62)));
    const th = Math.min(180, Math.max(110, Math.round(h * 0.36)));
    this.off.width = tw;
    this.off.height = th;
    const oc = this.offCtx;
    oc.clearRect(0, 0, tw, th);
    const fs = clamp(Math.min(th * 0.74, w * 0.13), 40, 112);
    oc.font = `800 ${fs}px ${FONT_MAIN}`;
    const mw = oc.measureText(word).width;
    const finalFs = mw > tw * 0.88 ? fs * ((tw * 0.88) / mw) : fs;
    oc.font = `800 ${finalFs}px ${FONT_MAIN}`;
    oc.fillStyle = '#fff';
    oc.textAlign = 'center';
    oc.textBaseline = 'middle';
    oc.fillText(word, tw / 2, th / 2);
    const data = oc.getImageData(0, 0, tw, th).data;
    const pts = [];
    const maxPts = this.mode === 'record' ? 620 : 540;
    let stride = 4;
    for (let attempt = 0; attempt < 3; attempt++) {
      pts.length = 0;
      for (let y = 0; y < th; y += stride) {
        for (let x = 0; x < tw; x += stride) {
          if (data[(y * tw + x) * 4 + 3] > 140) {
            pts.push({
              x: w * 0.5 + (x - tw / 2),
              y: h * (this.mode === 'record' ? 0.5 : 0.44) + (y - th / 2),
            });
          }
        }
      }
      if (pts.length <= maxPts && pts.length >= 120) break;
      stride += pts.length > maxPts ? 1 : -1;
      if (stride < 2) stride = 2;
    }
    this.targets = pts;
  }

  render(w, h, timeMs, active, pal, snapInstant) {
    const word = active.line.words[active.wordIndex].text;
    const key = `${word}|${Math.round(w)}|${Math.round(h)}`;
    if (key !== this.cachedKey) {
      this.cachedKey = key;
      this.sampleWord(word, w, h);
    }

    const cx = w * 0.5;
    const cy = h * 0.5;
    const minD = Math.min(w, h);
    const t = timeMs * 0.001;
    const recordR = minD * 0.36;
    const stemLen = minD * 0.38;
    const baseY = h * 0.84;
    const headR = minD * 0.21;
    const swayAt = (f) => (Math.sin(t * 1.1) * 14 + Math.sin(t * 2.2) * 3.5) * Math.pow(f, 1.4);
    const headX = cx + swayAt(1);
    const headY = baseY - stemLen;

    if (this.mode === 'record') {
      ctx.save();
      const grad = ctx.createRadialGradient(cx, cy, 4, cx, cy, recordR * 0.24);
      grad.addColorStop(0, hexToRgba(pal.highlight, 0.22));
      grad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(cx, cy, recordR * 0.24, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = hexToRgba(pal.secondary, 0.14);
      ctx.lineWidth = 1;
      for (let g = 1; g <= 3; g++) {
        ctx.beginPath();
        ctx.arc(cx, cy, recordR * (0.28 + g * 0.22), t * 0.5 + g, t * 0.5 + g + 1.5);
        ctx.stroke();
      }
      ctx.restore();
    }

    const repR = 96;
    const repR2 = repR * repR;
    const tLen = this.targets.length;
    const forceInit = !this.initialized || snapInstant;
    this.initialized = true;

    for (let i = 0; i < this.count; i++) {
      const p = this.particles[i];
      let tx;
      let ty;
      let inWord = false;

      if (this.mode === 'record') {
        if (i < tLen) {
          tx = this.targets[i].x;
          ty = this.targets[i].y;
          inWord = true;
        } else {
          const a = p.angle + t * 0.45;
          tx = cx + Math.cos(a) * p.ringR * recordR;
          ty = cy + Math.sin(a) * p.ringR * recordR;
        }
      } else {
        if (p.role === 'petal') {
          if (i < tLen) {
            tx = this.targets[i].x;
            ty = this.targets[i].y;
            inWord = true;
          } else {
            const a = p.theta + t * 0.18 + p.layer * 0.2;
            const r = p.rNorm * headR;
            tx = headX + Math.cos(a) * r;
            ty = headY + Math.sin(a) * r;
          }
        } else if (p.role === 'stem') {
          tx = cx + swayAt(p.frac) + p.side * 2;
          ty = baseY - p.frac * stemLen;
        } else {
          const ax = cx + swayAt(p.stemFrac);
          const ay = baseY - p.stemFrac * stemLen;
          const len = minD * 0.12;
          const spread = Math.sin(p.u * Math.PI) * minD * 0.032;
          tx = ax + p.side * p.u * len;
          ty = ay - p.u * len * 0.4 + Math.sin(i * 11.7) * spread;
        }
      }

      if (forceInit) {
        p.x = tx;
        p.y = ty;
        p.vx = 0;
        p.vy = 0;
      } else {
        const k = inWord ? 0.17 : 0.075;
        p.vx = (p.vx + (tx - p.x) * k) * 0.74;
        p.vy = (p.vy + (ty - p.y) * k) * 0.74;
        if (pointer.inside) {
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const d2 = dx * dx + dy * dy;
          if (d2 > 1 && d2 < repR2) {
            const d = Math.sqrt(d2);
            const f = Math.pow(1 - d / repR, 2) * 16;
            p.vx += (dx / d) * f;
            p.vy += (dy / d) * f;
          }
        }
        p.x += p.vx;
        p.y += p.vy;
      }

      if (inWord) {
        ctx.fillStyle = hexToRgba(p.isHi ? pal.highlight : pal.lyric, 0.96);
      } else if (p.role === 'stem' || p.role === 'leaf') {
        ctx.fillStyle = p.role === 'leaf' ? 'rgba(94, 210, 198, 0.48)' : 'rgba(116, 184, 182, 0.42)';
      } else {
        ctx.fillStyle = hexToRgba(p.isHi ? pal.highlight : pal.secondary, this.mode === 'record' ? 0.36 : 0.44);
      }

      ctx.beginPath();
      ctx.arc(p.x, p.y, inWord ? p.size * 1.15 : p.size * 0.85, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}

let particleEngine = null;

function ensureParticleEngine(style) {
  if (style === 'record' || style === 'magnetic_rose') {
    if (!particleEngine || particleEngine.mode !== style) {
      particleEngine = new ParticleStage(style);
      return true;
    }
    return false;
  }
  particleEngine = null;
  return false;
}

/* Individual Style Renderers */
function renderShip(w, h, active, pal) {
  const words = active.line.words;
  const fs = clamp(Math.min(w * 0.056, h * 0.116), 28, 54);
  ctx.save();
  ctx.translate(w * 0.54, h * 0.44);
  ctx.rotate(-0.042);
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'center';

  const rowH = fs * 1.02;
  const totalH = (words.length - 1) * rowH;
  for (let i = 0; i < words.length; i++) {
    const word = words[i].text;
    const isActive = i === active.wordIndex;
    const isPast = i < active.wordIndex;
    const staggerX = (i - (words.length - 1) / 2) * (fs * 0.6);
    const y = -totalH / 2 + i * rowH;

    if (isActive || i === active.wordIndex - 1) {
      ctx.save();
      ctx.font = `800 ${fs}px ${FONT_MAIN}`;
      const tw = ctx.measureText(word).width;
      const padX = fs * 0.34;
      const padY = fs * 0.12;
      ctx.translate(staggerX, y);
      ctx.rotate(isActive ? -0.04 : 0.035);
      ctx.fillStyle = isActive ? hexToRgba(pal.lyric, 0.94) : hexToRgba(pal.lyric, 0.72);
      drawRoundedRect(ctx, -tw / 2 - padX, -fs / 2 - padY, tw + padX * 2, fs + padY * 2, 6);
      ctx.fill();
      ctx.fillStyle = pal.inkDark;
      ctx.fillText(word, 0, 2);
      ctx.restore();
    } else if (isPast) {
      ctx.font = `700 ${fs * 0.86}px ${FONT_MAIN}`;
      ctx.fillStyle = hexToRgba(pal.lyric, 0.78);
      ctx.fillText(word, staggerX, y);
    } else {
      ctx.font = `600 ${fs * 0.82}px ${FONT_MAIN}`;
      ctx.fillStyle = hexToRgba(pal.secondary, 0.38);
      ctx.fillText(word, staggerX, y);
    }
  }
  ctx.restore();
}

function renderFisheye(w, h, active, pal, withIcons) {
  const words = active.line.words;
  const cx = w * 0.5;
  const cy = h * 0.48;
  const maxFs = clamp(Math.min(w * 0.095, h * 0.19), 42, 86);
  ctx.save();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  for (let offset = -1; offset <= 1; offset++) {
    const idx = active.wordIndex + offset;
    if (idx < 0 || idx >= words.length) continue;
    const text = words[idx].text;
    const isCenter = offset === 0;
    const scale = isCenter ? 1 + easeOutCubic(active.wordProgress) * 0.06 : 0.58;
    const fs = maxFs * scale;
    const y = cy + offset * maxFs * 0.92;
    ctx.font = `${isCenter ? 800 : 600} ${fs}px ${FONT_MAIN}`;
    ctx.fillStyle = isCenter ? pal.highlight : hexToRgba(pal.lyric, 0.4);
    ctx.fillText(text, cx, y);

    if (withIcons) {
      const icon = getWordIcon(text) || (isCenter ? 'spark' : null);
      if (icon) {
        const tw = ctx.measureText(text).width;
        drawIcon(ctx, icon, cx + tw / 2 + fs * 0.46, y, fs * 0.3, isCenter ? pal.lyric : hexToRgba(pal.secondary, 0.55));
      }
    }
  }
  ctx.restore();
}

function renderVisual(w, h, active, pal) {
  const words = active.line.words;
  const fs = clamp(Math.min(w * 0.068, h * 0.13), 30, 58);
  const gap = fs * 0.36;
  ctx.save();
  ctx.font = `700 ${fs}px ${FONT_MAIN}`;
  const metrics = words.map((wd) => ctx.measureText(wd.text).width);
  const totalW = metrics.reduce((a, b) => a + b, 0) + gap * (words.length - 1);
  let x = w * 0.5 - totalW / 2;
  const y = h * 0.5;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';

  for (let i = 0; i < words.length; i++) {
    const isCur = i === active.wordIndex;
    const isPast = i < active.wordIndex;
    ctx.fillStyle = isCur ? pal.highlight : isPast ? pal.lyric : hexToRgba(pal.secondary, 0.32);
    ctx.font = `${isCur ? 800 : 600} ${fs}px ${FONT_MAIN}`;
    ctx.fillText(words[i].text, x, y);

    const icon = getWordIcon(words[i].text);
    if (icon) {
      const lift = isCur ? -fs * 0.92 - easeOutCubic(active.wordProgress) * 6 : -fs * 0.85;
      drawIcon(ctx, icon, x + metrics[i] / 2, y + lift, fs * 0.34, isCur ? pal.highlight : hexToRgba(pal.lyric, isPast ? 0.72 : 0.25));
    }
    x += metrics[i] + gap;
  }
  ctx.restore();
}

function renderCodestyle(w, h, timeMs, active, pal, withIcons) {
  const words = active.line.words;
  const fs = clamp(Math.min(w * 0.036, h * 0.068), 16, 28);
  const padX = Math.max(28, w * 0.14);
  const yBase = h * 0.48;
  ctx.save();
  ctx.font = `500 ${fs}px ${FONT_MONO}`;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';

  // Faint line numbers
  ctx.fillStyle = hexToRgba(pal.secondary, 0.32);
  ctx.fillText('01', padX - fs * 2.1, yBase - fs * 1.55);
  ctx.fillText('02', padX - fs * 2.1, yBase);
  ctx.fillText('03', padX - fs * 2.1, yBase + fs * 1.55);

  ctx.fillStyle = hexToRgba(pal.secondary, 0.42);
  ctx.fillText(`// ${active.prevLine.words.map((x) => x.text).join(' ')}`, padX, yBase - fs * 1.55);

  const prefix = 'const lyric = "';
  ctx.fillStyle = hexToRgba(pal.highlight, 0.88);
  ctx.fillText('const ', padX, yBase);
  let cx = padX + ctx.measureText('const ').width;
  ctx.fillStyle = hexToRgba(pal.lyric, 0.88);
  ctx.fillText('lyric', cx, yBase);
  cx += ctx.measureText('lyric').width;
  ctx.fillStyle = hexToRgba(pal.secondary, 0.75);
  ctx.fillText(' = "', cx, yBase);
  cx += ctx.measureText(' = "').width;

  const built = [];
  for (let i = 0; i <= active.wordIndex; i++) {
    const wd = words[i].text;
    if (i === active.wordIndex) {
      const chars = Math.max(1, Math.ceil(wd.length * easeOutCubic(active.wordProgress * 1.25)));
      built.push(wd.slice(0, chars));
    } else {
      built.push(wd);
    }
  }
  const typed = built.join(' ');
  ctx.fillStyle = pal.lyric;
  ctx.fillText(typed, cx, yBase);
  cx += ctx.measureText(typed).width;

  if (Math.floor(timeMs / 460) % 2 === 0) {
    ctx.fillStyle = '#ff5c5c';
    ctx.fillRect(cx + 3, yBase - fs * 0.62, Math.max(2.5, fs * 0.14), fs * 1.24);
  }

  ctx.fillStyle = hexToRgba(pal.secondary, 0.42);
  ctx.fillText(`emit(word: "${words[active.wordIndex].text}", sync: true);`, padX, yBase + fs * 1.55);

  if (withIcons) {
    const icon = getWordIcon(words[active.wordIndex].text) || 'sound';
    drawIcon(ctx, icon, w - padX * 0.65, yBase, fs * 0.85, pal.highlight);
  }
  ctx.restore();
}

function renderBranches(w, h, active, pal) {
  const words = active.line.words;
  const pts = words.map((_, i) => {
    const u = i / Math.max(1, words.length - 1);
    return {
      x: w * 0.16 + u * w * 0.68,
      y: h * 0.48 + Math.sin(u * Math.PI * 2 + 0.4) * h * 0.14,
    };
  });
  ctx.save();
  // Unlit base branch
  ctx.strokeStyle = hexToRgba(pal.secondary, 0.24);
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(pts[0].x, pts[0].y);
  for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
  ctx.stroke();

  // Lit branch
  ctx.strokeStyle = pal.highlight;
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.moveTo(pts[0].x, pts[0].y);
  for (let i = 1; i <= active.wordIndex; i++) ctx.lineTo(pts[i].x, pts[i].y);
  ctx.stroke();

  const fs = clamp(Math.min(w * 0.036, h * 0.068), 18, 30);
  ctx.textAlign = 'center';
  for (let i = 0; i < pts.length; i++) {
    const isLit = i <= active.wordIndex;
    const isCur = i === active.wordIndex;
    ctx.fillStyle = isCur ? pal.highlight : isLit ? pal.lyric : hexToRgba(pal.secondary, 0.35);
    ctx.beginPath();
    ctx.arc(pts[i].x, pts[i].y, isCur ? 8 : isLit ? 5 : 3.5, 0, Math.PI * 2);
    ctx.fill();

    // Small twig
    if (isLit) {
      const dir = i % 2 === 0 ? -1 : 1;
      ctx.strokeStyle = hexToRgba(pal.highlight, 0.4);
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(pts[i].x, pts[i].y);
      ctx.lineTo(pts[i].x, pts[i].y + dir * 22);
      ctx.stroke();
    }

    const dir = i % 2 === 0 ? -1 : 1;
    ctx.font = `${isCur ? 800 : 600} ${isCur ? fs * 1.2 : fs}px ${FONT_MAIN}`;
    ctx.fillStyle = isCur ? pal.lyric : isLit ? hexToRgba(pal.lyric, 0.72) : hexToRgba(pal.secondary, 0.32);
    ctx.fillText(words[i].text, pts[i].x, pts[i].y + dir * 42);
  }
  ctx.restore();
}

function renderWeb(w, h, active, pal) {
  const words = active.line.words;
  const cx = w * 0.5;
  const cy = h * 0.5;
  const R = Math.min(w * 0.34, h * 0.36);
  ctx.save();
  for (let ring = 1; ring <= 3; ring++) {
    ctx.strokeStyle = hexToRgba(pal.secondary, 0.14);
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(cx, cy, (R * ring) / 3, 0, Math.PI * 2);
    ctx.stroke();
  }

  const fs = clamp(Math.min(w * 0.036, h * 0.072), 18, 30);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  for (let i = 0; i < words.length; i++) {
    const ang = -Math.PI / 2 + (i * Math.PI * 2) / words.length;
    const tx = cx + Math.cos(ang) * R;
    const ty = cy + Math.sin(ang) * R;
    const isCur = i === active.wordIndex;
    const isLit = i <= active.wordIndex;
    ctx.strokeStyle = isCur ? pal.highlight : isLit ? hexToRgba(pal.lyric, 0.5) : hexToRgba(pal.secondary, 0.22);
    ctx.lineWidth = isCur ? 2.4 : 1.2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(tx, ty);
    ctx.stroke();

    ctx.font = `${isCur ? 800 : 600} ${isCur ? fs * 1.22 : fs * 0.94}px ${FONT_MAIN}`;
    ctx.fillStyle = isCur ? pal.highlight : isLit ? pal.lyric : hexToRgba(pal.secondary, 0.38);
    ctx.fillText(words[i].text, cx + Math.cos(ang) * (R + 28), cy + Math.sin(ang) * (R + 22));
  }
  ctx.fillStyle = pal.highlight;
  ctx.beginPath();
  ctx.arc(cx, cy, 4.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function renderConstellation(w, h, active, pal) {
  const words = active.line.words;
  const coords = [
    { x: 0.78, y: 0.64 },
    { x: 0.62, y: 0.63 },
    { x: 0.46, y: 0.54 },
    { x: 0.28, y: 0.45 },
    { x: 0.42, y: 0.31 },
  ];
  const pts = words.map((_, i) => {
    const c = coords[i % coords.length];
    return { x: w * c.x, y: h * c.y };
  });

  ctx.save();
  // Subtle background dust stars
  for (let s = 0; s < 26; s++) {
    const sx = ((s * 97.3) % 100) * 0.01 * w;
    const sy = ((s * 53.7) % 100) * 0.01 * h;
    ctx.fillStyle = hexToRgba(pal.lyric, 0.14 + (s % 3) * 0.06);
    ctx.beginPath();
    ctx.arc(sx, sy, s % 5 === 0 ? 1.6 : 1, 0, Math.PI * 2);
    ctx.fill();
  }

  for (let i = 0; i < pts.length - 1; i++) {
    ctx.strokeStyle = i < active.wordIndex ? hexToRgba(pal.lyric, 0.62) : hexToRgba(pal.secondary, 0.22);
    ctx.lineWidth = i < active.wordIndex ? 1.6 : 1;
    ctx.beginPath();
    ctx.moveTo(pts[i].x, pts[i].y);
    ctx.lineTo(pts[i + 1].x, pts[i + 1].y);
    ctx.stroke();
  }

  const fs = clamp(Math.min(w * 0.044, h * 0.088), 20, 42);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'top';
  for (let i = 0; i < pts.length; i++) {
    const isCur = i === active.wordIndex;
    const isLit = i <= active.wordIndex;
    drawDiamondStar(ctx, pts[i].x, pts[i].y, isCur ? 16 : isLit ? 9.5 : 6, isCur ? pal.highlight : isLit ? pal.lyric : hexToRgba(pal.secondary, 0.42));
    ctx.font = `${isCur ? 800 : 500} ${isCur ? fs : fs * 0.44}px ${FONT_MAIN}`;
    ctx.fillStyle = isCur ? pal.lyric : hexToRgba(pal.lyric, isLit ? 0.68 : 0.32);
    ctx.fillText(words[i].text, pts[i].x, pts[i].y + (isCur ? 22 : 14));
  }
  ctx.restore();
}

function renderNativeDesign(w, h, active, pal) {
  const prevText = active.prevLine.words.map((x) => x.text).join(' ');
  const curText = active.line.words.slice(0, active.wordIndex + 1).map((x) => x.text).join(' ');
  const fs = clamp(Math.min(w * 0.03, h * 0.058), 16, 24);
  const bx = w * 0.5;
  ctx.save();
  ctx.font = `500 ${fs}px ${FONT_MAIN}`;
  const pw = ctx.measureText(prevText).width + 40;
  const cw = ctx.measureText(curText).width + 48;

  // Previous bubble
  ctx.fillStyle = 'rgba(18, 34, 58, 0.66)';
  ctx.strokeStyle = hexToRgba(pal.secondary, 0.24);
  ctx.lineWidth = 1;
  drawRoundedRect(ctx, bx - Math.min(w * 0.36, 260), h * 0.34, Math.min(pw, w * 0.7), fs * 2.2, 18);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = hexToRgba(pal.lyric, 0.65);
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(prevText, bx - Math.min(w * 0.36, 260) + 20, h * 0.34 + fs * 1.1);

  // Active bubble
  const activeW = Math.max(120, Math.min(cw, w * 0.72));
  const activeX = bx + Math.min(w * 0.36, 260) - activeW;
  const activeY = h * 0.52;
  ctx.fillStyle = hexToRgba(pal.highlight, 0.22);
  ctx.strokeStyle = hexToRgba(pal.highlight, 0.62);
  ctx.lineWidth = 1.4;
  drawRoundedRect(ctx, activeX, activeY, activeW, fs * 2.45, 20);
  ctx.fill();
  ctx.stroke();
  ctx.font = `700 ${fs * 1.06}px ${FONT_MAIN}`;
  ctx.fillStyle = pal.lyric;
  ctx.fillText(curText, activeX + 24, activeY + fs * 1.24);
  ctx.restore();
}

function renderWall(w, h, active, pal) {
  const fs = clamp(Math.min(w * 0.044, h * 0.088), 22, 42);
  ctx.save();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const lineH = fs * 1.48;
  const anchorY = h * 0.48 - active.lineIndex * lineH * 0.45;
  for (let li = 0; li < DEMO_LINES.length; li++) {
    const line = DEMO_LINES[li];
    const y = anchorY + (li - active.lineIndex * 0.55) * lineH;
    const isCurLine = li === active.lineIndex;
    const text = line.words.map((wd) => wd.text).join(' ');
    ctx.font = `${isCurLine ? 800 : 600} ${isCurLine ? fs * 1.06 : fs * 0.86}px ${FONT_MAIN}`;
    if (!isCurLine) {
      ctx.fillStyle = hexToRgba(pal.secondary, li < active.lineIndex ? 0.38 : 0.2);
      ctx.fillText(text, w * 0.5, y);
    } else {
      const gap = fs * 0.32;
      const ws = line.words.map((wd) => ctx.measureText(wd.text).width);
      let x = w * 0.5 - (ws.reduce((a, b) => a + b, 0) + gap * (ws.length - 1)) / 2;
      ctx.textAlign = 'left';
      for (let wi = 0; wi < line.words.length; wi++) {
        const isCur = wi === active.wordIndex;
        ctx.fillStyle = isCur ? pal.highlight : wi < active.wordIndex ? pal.lyric : hexToRgba(pal.secondary, 0.35);
        ctx.fillText(line.words[wi].text, x, isCur ? y - 4 : y);
        x += ws[wi] + gap;
      }
      ctx.textAlign = 'center';
    }
  }
  ctx.restore();
}

function renderButter(w, h, active, pal) {
  const words = active.line.words;
  const start = Math.max(0, active.wordIndex - 1);
  const phrase = words.slice(start, start + 3);
  const fs = clamp(Math.min(w * 0.068, h * 0.14), 30, 62);
  const glideX = (0.5 - easeOutCubic(active.wordProgress)) * 26;

  ctx.save();
  const full = phrase.map((wd) => wd.text).join(' ');
  const grad = ctx.createLinearGradient(w * 0.22, 0, w * 0.78, 0);
  grad.addColorStop(0, hexToRgba(pal.lyric, 0.65));
  grad.addColorStop(clamp(0.2 + active.wordProgress * 0.6, 0.05, 0.95), pal.highlight);
  grad.addColorStop(1, hexToRgba(pal.lyric, 0.85));

  ctx.font = `700 ${fs}px ${FONT_MAIN}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = grad;
  ctx.fillText(full, w * 0.5 + glideX, h * 0.49);

  const icon = getWordIcon(words[active.wordIndex].text) || 'spark';
  drawIcon(ctx, icon, w * 0.5 + glideX, h * 0.49 - fs * 0.92, fs * 0.32, pal.highlight);
  ctx.restore();
}

function renderSlotMachine(w, h, active, pal) {
  const words = active.line.words;
  const fs = clamp(Math.min(w * 0.05, h * 0.105), 24, 48);
  const slotW = Math.min(w * 0.18, 175);
  const gap = 14;
  const totalW = slotW * 3 + gap * 2 + 84;
  const startX = w * 0.5 - totalW / 2;
  const cy = h * 0.48;

  ctx.save();
  for (let i = 0; i < 3; i++) {
    const idx = active.wordIndex - 1 + i;
    const label = idx >= 0 && idx < words.length ? words[idx].text : '';
    const isCur = i === 1;
    const x = startX + i * (slotW + gap);
    ctx.fillStyle = isCur ? hexToRgba(pal.highlight, 0.18) : 'rgba(11, 24, 43, 0.58)';
    ctx.strokeStyle = isCur ? hexToRgba(pal.highlight, 0.6) : hexToRgba(pal.secondary, 0.22);
    ctx.lineWidth = 1.2;
    drawRoundedRect(ctx, x, cy - fs * 0.92, slotW, fs * 1.84, 14);
    ctx.fill();
    ctx.stroke();

    if (label) {
      ctx.font = `${isCur ? 800 : 600} ${fs * 0.86}px ${FONT_MAIN}`;
      ctx.fillStyle = isCur ? pal.lyric : hexToRgba(pal.secondary, 0.55);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(label, x + slotW / 2, cy + (isCur ? 0 : (i === 0 ? -4 : 4)));
    }
  }

  const ix = startX + slotW * 3 + gap * 3;
  ctx.fillStyle = 'rgba(11, 24, 43, 0.7)';
  ctx.strokeStyle = hexToRgba(pal.highlight, 0.48);
  drawRoundedRect(ctx, ix, cy - fs * 0.92, 70, fs * 1.84, 14);
  ctx.fill();
  ctx.stroke();
  drawIcon(ctx, getWordIcon(words[active.wordIndex].text) || 'sound', ix + 35, cy, 18, pal.highlight);
  ctx.restore();
}

function renderSilk(w, h, active, pal) {
  const prevText = active.prevLine.words.map((x) => x.text).join(' ');
  const curWords = active.line.words;
  const fs = clamp(Math.min(w * 0.056, h * 0.115), 26, 52);
  ctx.save();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  // Soft trailing previous line
  ctx.font = `500 ${fs * 0.72}px ${FONT_MAIN}`;
  ctx.filter = 'blur(3.2px)';
  ctx.fillStyle = hexToRgba(pal.secondary, 0.36);
  ctx.fillText(prevText, w * 0.5, h * 0.37);
  ctx.filter = 'none';

  // Focusing active line word by word
  ctx.font = `700 ${fs}px ${FONT_MAIN}`;
  const gap = fs * 0.34;
  const widths = curWords.map((wd) => ctx.measureText(wd.text).width);
  let x = w * 0.5 - (widths.reduce((a, b) => a + b, 0) + gap * (curWords.length - 1)) / 2;
  ctx.textAlign = 'left';
  for (let i = 0; i < curWords.length; i++) {
    const isLit = i <= active.wordIndex;
    const isCur = i === active.wordIndex;
    const blurAmt = isLit ? (isCur ? Math.max(0, (1 - active.wordProgress) * 3.5) : 0) : 5.2;
    ctx.filter = blurAmt > 0.2 ? `blur(${blurAmt.toFixed(1)}px)` : 'none';
    ctx.fillStyle = isCur ? pal.highlight : isLit ? pal.lyric : hexToRgba(pal.secondary, 0.32);
    ctx.fillText(curWords[i].text, x, h * 0.52);
    x += widths[i] + gap;
  }
  ctx.filter = 'none';
  ctx.restore();
}

/* Main Render Loop */
function drawFrame(snapInstant) {
  const rect = canvas.getBoundingClientRect();
  const w = Math.max(300, rect.width);
  const h = Math.max(220, rect.height);
  const dpr = Math.min(1.5, window.devicePixelRatio || 1);
  const bw = Math.round(w * dpr);
  const bh = Math.round(h * dpr);
  if (canvas.width !== bw || canvas.height !== bh) {
    canvas.width = bw;
    canvas.height = bh;
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);

  const pal = PALETTES[currentPalette];
  const active = resolveActive(virtualTimeMs % DEMO_DURATION_MS);

  const freshParticle = ensureParticleEngine(currentStyle);

  switch (currentStyle) {
    case 'ship':
      renderShip(w, h, active, pal);
      break;
    case 'fisheye':
      renderFisheye(w, h, active, pal, false);
      break;
    case 'fisheye_visual':
      renderFisheye(w, h, active, pal, true);
      break;
    case 'visual':
      renderVisual(w, h, active, pal);
      break;
    case 'codestyle':
      renderCodestyle(w, h, virtualTimeMs, active, pal, false);
      break;
    case 'codestyle_visual':
      renderCodestyle(w, h, virtualTimeMs, active, pal, true);
      break;
    case 'branches':
      renderBranches(w, h, active, pal);
      break;
    case 'web':
      renderWeb(w, h, active, pal);
      break;
    case 'constellation':
      renderConstellation(w, h, active, pal);
      break;
    case 'native_design':
      renderNativeDesign(w, h, active, pal);
      break;
    case 'wall':
      renderWall(w, h, active, pal);
      break;
    case 'butter':
      renderButter(w, h, active, pal);
      break;
    case 'slot_machine':
      renderSlotMachine(w, h, active, pal);
      break;
    case 'record':
    case 'magnetic_rose':
      particleEngine.render(w, h, virtualTimeMs, active, pal, snapInstant || freshParticle);
      break;
    case 'silk':
      renderSilk(w, h, active, pal);
      break;
    default:
      renderShip(w, h, active, pal);
      break;
  }
}

function tick(now) {
  if (!pageVisible || !isPlaying) {
    rafId = 0;
    return;
  }
  const dt = Math.min(64, now - lastPerfMs);
  lastPerfMs = now;
  virtualTimeMs = (virtualTimeMs + dt) % DEMO_DURATION_MS;
  drawFrame(false);
  rafId = requestAnimationFrame(tick);
}

function ensureLoop() {
  if (isPlaying && pageVisible && !rafId) {
    lastPerfMs = performance.now();
    rafId = requestAnimationFrame(tick);
  } else if (!isPlaying || !pageVisible) {
    if (rafId) cancelAnimationFrame(rafId);
    rafId = 0;
  }
}

function setStyle(styleId, scrollToStage) {
  currentStyle = styleId;
  const meta = STYLES.find((s) => s.id === styleId);
  if (meta && activeLabelEl) activeLabelEl.textContent = meta.name;
  if (pointerHintEl) pointerHintEl.hidden = styleId !== 'record' && styleId !== 'magnetic_rose';

  document.querySelectorAll('.pill-btn').forEach((btn) => {
    const active = btn.dataset.style === styleId;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', String(active));
  });

  document.querySelectorAll('.style-row').forEach((row) => {
    const active = row.dataset.style === styleId;
    row.classList.toggle('is-active', active);
    const tag = row.querySelector('.style-row-tag');
    if (tag) tag.textContent = active ? 'Showing on stage' : row.dataset.category;
  });

  drawFrame(true);
  if (scrollToStage && stageEl) {
    const r = stageEl.getBoundingClientRect();
    if (r.top < 0 || r.bottom > window.innerHeight + 120) {
      stageEl.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'center' });
    }
  }
}

/* Populate 16-Style Index */
STYLES.forEach((s) => {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = s.id === currentStyle ? 'style-row is-active' : 'style-row';
  btn.dataset.style = s.id;
  btn.dataset.category = s.category;
  btn.setAttribute('role', 'listitem');
  btn.innerHTML = `
    <span class="style-row-head">
      <span class="style-row-name">${s.name}</span>
      <span class="style-row-tag">${s.id === currentStyle ? 'Showing on stage' : s.category}</span>
    </span>
    <span class="style-row-desc">${s.desc}</span>
  `;
  btn.addEventListener('click', () => setStyle(s.id, true));
  styleIndexEl.appendChild(btn);
});

/* Wire Stage Controls */
document.querySelectorAll('.pill-btn').forEach((btn) => {
  btn.setAttribute('aria-pressed', String(btn.dataset.style === currentStyle));
  btn.addEventListener('click', () => setStyle(btn.dataset.style, false));
});

document.querySelectorAll('.palette-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    currentPalette = btn.dataset.palette;
    document.querySelectorAll('.palette-btn').forEach((b) => {
      const active = b.dataset.palette === currentPalette;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-pressed', String(active));
    });
    drawFrame(false);
  });
});

playToggleEl.addEventListener('click', () => {
  isPlaying = !isPlaying;
  playToggleEl.textContent = isPlaying ? 'Pause' : 'Play';
  playToggleEl.setAttribute('aria-pressed', String(isPlaying));
  playToggleEl.setAttribute('aria-label', isPlaying ? 'Pause preview' : 'Play preview');
  ensureLoop();
});

if (!isPlaying) {
  playToggleEl.textContent = 'Play';
  playToggleEl.setAttribute('aria-pressed', 'false');
  playToggleEl.setAttribute('aria-label', 'Play preview');
}

canvas.addEventListener('pointermove', (e) => {
  const rect = canvas.getBoundingClientRect();
  pointer.x = e.clientX - rect.left;
  pointer.y = e.clientY - rect.top;
  pointer.inside = true;
});

canvas.addEventListener('pointerleave', () => {
  pointer.inside = false;
});

document.addEventListener('visibilitychange', () => {
  pageVisible = !document.hidden;
  ensureLoop();
});

window.addEventListener('resize', () => drawFrame(true));

/* Copy SHA-256 Checksums */
const copyBtn = document.getElementById('copy-checksums');
const checksumEl = document.getElementById('checksum-text');
if (copyBtn && checksumEl) {
  copyBtn.addEventListener('click', async () => {
    const text = checksumEl.textContent.trim();
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    copyBtn.textContent = 'Copied';
    setTimeout(() => {
      copyBtn.textContent = 'Copy checksums';
    }, 1800);
  });
}

/* Initial render & loop */
drawFrame(true);
ensureLoop();
