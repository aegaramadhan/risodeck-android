import { getInkColor } from '../data/palettes';
import type { EffectLayer, FormShape } from '../types/studio';

/** Deterministic PRNG so Reroll produces reproducible graphic scatter layouts. */
export function mulberry32(seed: number): () => number {
  let t = seed >>> 0;
  return () => {
    t += 0x6d2b79f5;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  const full = clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean;
  const n = parseInt(full, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

export function drawFormPath(
  ctx: CanvasRenderingContext2D,
  shape: FormShape,
  cx: number,
  cy: number,
  size: number,
  rotation = 0
): void {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(rotation);
  ctx.beginPath();

  const r = size * 0.5;
  switch (shape) {
    case 'circle': {
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      break;
    }
    case 'square': {
      const s = r * 1.65;
      const rad = s * 0.14;
      ctx.roundRect(-s / 2, -s / 2, s, s, rad);
      break;
    }
    case 'star': {
      const spikes = 5;
      const outer = r;
      const inner = r * 0.46;
      for (let i = 0; i < spikes * 2; i++) {
        const rad = i % 2 === 0 ? outer : inner;
        const angle = (i * Math.PI) / spikes - Math.PI / 2;
        const x = Math.cos(angle) * rad;
        const y = Math.sin(angle) * rad;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
      break;
    }
    case 'heart': {
      const s = r * 0.95;
      ctx.moveTo(0, s * 0.85);
      ctx.bezierCurveTo(-s * 1.3, s * 0.1, -s * 1.15, -s * 0.95, 0, -s * 0.32);
      ctx.bezierCurveTo(s * 1.15, -s * 0.95, s * 1.3, s * 0.1, 0, s * 0.85);
      ctx.closePath();
      break;
    }
    case 'bug': {
      // Stylized geometric beetle glyph (body + head + 6 legs)
      ctx.ellipse(0, r * 0.08, r * 0.46, r * 0.62, 0, 0, Math.PI * 2);
      ctx.moveTo(r * 0.25, -r * 0.56);
      ctx.arc(0, -r * 0.56, r * 0.24, 0, Math.PI * 2);
      const legY = [-0.24, 0.06, 0.36];
      for (const ly of legY) {
        ctx.moveTo(-r * 0.42, r * ly);
        ctx.lineTo(-r * 0.86, r * (ly - 0.18));
        ctx.moveTo(r * 0.42, r * ly);
        ctx.lineTo(r * 0.86, r * (ly - 0.18));
      }
      break;
    }
  }
  ctx.restore();
}

function createBuffer(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return [c, c.getContext('2d')!];
}

function applyStencilLayer(
  base: HTMLCanvasElement,
  layer: EffectLayer,
  seed: number
): HTMLCanvasElement {
  const { width: w, height: h } = base;
  const [out, ctx] = createBuffer(w, h);
  ctx.drawImage(base, 0, 0);

  const ink = hexToRgb(getInkColor(layer.colorId).hex);
  const img = ctx.getImageData(0, 0, w, h);
  const d = img.data;
  const threshold = 168 - Math.round((layer.mix - 50) * 0.45);

  // Split high-luminance regions (e.g. sky/highlights) into vivid graphic ink, keep shadows crisp
  for (let i = 0; i < d.length; i += 4) {
    const lum = 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2];
    if (lum > threshold) {
      d[i] = ink[0];
      d[i + 1] = ink[1];
      d[i + 2] = ink[2];
    } else {
      const c = Math.max(0, Math.min(255, Math.round((lum - 128) * 1.15 + 128)));
      d[i] = Math.round(d[i] * 0.55 + c * 0.45);
      d[i + 1] = Math.round(d[i + 1] * 0.55 + c * 0.45);
      d[i + 2] = Math.round(d[i + 2] * 0.55 + c * 0.45);
    }
  }
  ctx.putImageData(img, 0, 0);

  // Scatter geometric form cutouts / stamps over the composition
  const rng = mulberry32(seed + 101);
  const count = 12 + Math.round((layer.mix / 100) * 14);
  for (let i = 0; i < count; i++) {
    const cx = (0.08 + rng() * 0.84) * w;
    const cy = (0.06 + rng() * 0.88) * h;
    const size = Math.max(16, w * (0.045 + rng() * 0.035));
    const rot = (rng() - 0.5) * 1.1;

    ctx.save();
    drawFormPath(ctx, layer.form, cx, cy, size, rot);
    if (cy < h * 0.52) {
      ctx.clip();
      ctx.drawImage(base, cx - size * 0.5, cy - size * 0.5, size, size, cx - size * 0.5, cy - size * 0.5, size, size);
      ctx.restore();
      ctx.save();
      drawFormPath(ctx, layer.form, cx, cy, size, rot);
      ctx.strokeStyle = 'rgba(18, 18, 22, 0.72)';
      ctx.lineWidth = Math.max(1.5, w * 0.004);
      ctx.stroke();
    } else {
      ctx.fillStyle = getInkColor(layer.colorId).hex;
      ctx.fill();
      if (layer.form === 'bug') {
        ctx.strokeStyle = getInkColor(layer.colorId).hex;
        ctx.lineWidth = Math.max(1.8, size * 0.08);
        ctx.stroke();
      }
    }
    ctx.restore();
  }

  return out;
}

function applyHalftoneLayer(
  base: HTMLCanvasElement,
  layer: EffectLayer
): HTMLCanvasElement {
  const { width: w, height: h } = base;
  const [out, ctx] = createBuffer(w, h);
  const ink = getInkColor(layer.colorId).hex;

  ctx.fillStyle = '#101014';
  ctx.fillRect(0, 0, w, h);

  const srcCtx = base.getContext('2d')!;
  const data = srcCtx.getImageData(0, 0, w, h).data;
  const step = Math.max(8, Math.round(w / (34 - Math.round((layer.mix / 100) * 10))));

  ctx.fillStyle = ink;
  ctx.strokeStyle = ink;
  for (let y = Math.floor(step / 2); y < h; y += step) {
    for (let x = Math.floor(step / 2); x < w; x += step) {
      const idx = (y * w + x) * 4;
      const lum = (0.299 * data[idx] + 0.587 * data[idx + 1] + 0.114 * data[idx + 2]) / 255;
      const radius = step * (0.25 + lum * 0.72);
      drawFormPath(ctx, layer.form, x, y, radius, 0);
      ctx.fill();
    }
  }
  return out;
}

function applyMaskLayer(
  base: HTMLCanvasElement,
  layer: EffectLayer,
  seed: number
): HTMLCanvasElement {
  const { width: w, height: h } = base;
  const [out, ctx] = createBuffer(w, h);
  const ink = getInkColor(layer.colorId).hex;

  // Tinted inverted backdrop outside mask apertures
  ctx.drawImage(base, 0, 0);
  ctx.fillStyle = ink;
  ctx.globalAlpha = 0.42 + (layer.mix / 100) * 0.35;
  ctx.fillRect(0, 0, w, h);
  ctx.globalAlpha = 1;

  // Punch crisp geometric mask apertures showing crisp original photo inside
  const rng = mulberry32(seed + 307);
  const apertures = 3 + Math.round((layer.mix / 100) * 4);
  for (let i = 0; i < apertures; i++) {
    const cx = i === 0 ? w * 0.5 : (0.18 + rng() * 0.64) * w;
    const cy = i === 0 ? h * 0.46 : (0.18 + rng() * 0.64) * h;
    const size = i === 0 ? w * 0.56 : w * (0.18 + rng() * 0.22);
    const rot = i === 0 ? 0 : (rng() - 0.5) * 0.8;

    ctx.save();
    drawFormPath(ctx, layer.form, cx, cy, size, rot);
    ctx.clip();
    ctx.drawImage(base, 0, 0);
    ctx.restore();

    ctx.save();
    drawFormPath(ctx, layer.form, cx, cy, size, rot);
    ctx.strokeStyle = '#f5f5f2';
    ctx.lineWidth = Math.max(2, w * 0.006);
    ctx.stroke();
    ctx.restore();
  }
  return out;
}

function applyCdRomLayer(
  base: HTMLCanvasElement,
  layer: EffectLayer,
  seed: number
): HTMLCanvasElement {
  const { width: w, height: h } = base;
  const [out, ctx] = createBuffer(w, h);
  const ink = getInkColor(layer.colorId).hex;

  ctx.drawImage(base, 0, 0);
  const rng = mulberry32(seed + 509);
  const cx = w * (0.44 + (rng() - 0.5) * 0.14);
  const cy = h * (0.44 + (rng() - 0.5) * 0.14);
  const radius = w * (0.34 + (layer.mix / 100) * 0.14);

  // Subtle holographic tint wash
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  const prism = ctx.createConicGradient(rng() * Math.PI, cx, cy);
  prism.addColorStop(0, ink);
  prism.addColorStop(0.25, '#38bdf8');
  prism.addColorStop(0.5, '#f472b6');
  prism.addColorStop(0.75, '#facc15');
  prism.addColorStop(1, ink);
  ctx.fillStyle = prism;
  ctx.globalAlpha = 0.35 + (layer.mix / 100) * 0.35;
  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Concentric disc rings + center cutout form
  ctx.save();
  ctx.strokeStyle = 'rgba(255,255,255,0.65)';
  ctx.lineWidth = Math.max(1.5, w * 0.005);
  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(cx, cy, radius * 0.34, 0, Math.PI * 2);
  ctx.stroke();

  drawFormPath(ctx, layer.form, cx, cy, radius * 0.3, 0);
  ctx.fillStyle = '#0a0a0c';
  ctx.fill();
  ctx.restore();

  return out;
}

function applyDuotoneLayer(
  base: HTMLCanvasElement,
  layer: EffectLayer,
  seed: number
): HTMLCanvasElement {
  const { width: w, height: h } = base;
  const [out, ctx] = createBuffer(w, h);
  ctx.drawImage(base, 0, 0);

  const ink = hexToRgb(getInkColor(layer.colorId).hex);
  const img = ctx.getImageData(0, 0, w, h);
  const d = img.data;
  const rng = mulberry32(seed + 701);
  const grainAmp = 10 + (layer.mix / 100) * 26;

  for (let i = 0; i < d.length; i += 4) {
    const lum = (0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2]) / 255;
    const noise = (rng() - 0.5) * grainAmp;
    const t = Math.max(0, Math.min(1, lum + noise / 255));
    // Deep shadow (#101014) -> chosen ink -> crisp paper highlight (#f4f4ef)
    if (t < 0.6) {
      const k = t / 0.6;
      d[i] = Math.round(16 + (ink[0] - 16) * k);
      d[i + 1] = Math.round(16 + (ink[1] - 16) * k);
      d[i + 2] = Math.round(20 + (ink[2] - 20) * k);
    } else {
      const k = (t - 0.6) / 0.4;
      d[i] = Math.round(ink[0] + (244 - ink[0]) * k);
      d[i + 1] = Math.round(ink[1] + (244 - ink[1]) * k);
      d[i + 2] = Math.round(ink[2] + (239 - ink[2]) * k);
    }
  }
  ctx.putImageData(img, 0, 0);
  return out;
}

function renderSingleLayer(
  current: HTMLCanvasElement,
  layer: EffectLayer,
  seed: number
): HTMLCanvasElement {
  switch (layer.type) {
    case 'stencil':
      return applyStencilLayer(current, layer, seed);
    case 'halftone':
      return applyHalftoneLayer(current, layer);
    case 'mask':
      return applyMaskLayer(current, layer, seed);
    case 'cdrom':
      return applyCdRomLayer(current, layer, seed);
    case 'duotone':
      return applyDuotoneLayer(current, layer, seed);
  }
}

/**
 * Renders the full ordered stack of enabled EffectLayers onto targetCanvas.
 */
export function renderComposition(
  source: HTMLCanvasElement,
  targetCanvas: HTMLCanvasElement,
  layers: EffectLayer[],
  seed: number
): void {
  const w = source.width;
  const h = source.height;
  if (targetCanvas.width !== w) targetCanvas.width = w;
  if (targetCanvas.height !== h) targetCanvas.height = h;

  let current = source;
  const active = layers.filter((l) => l.enabled);

  for (const layer of active) {
    const processed = renderSingleLayer(current, layer, seed);
    const [blended, bctx] = createBuffer(w, h);
    bctx.drawImage(current, 0, 0);
    bctx.globalAlpha = Math.max(0.05, Math.min(1, layer.mix / 100));
    bctx.drawImage(processed, 0, 0);
    bctx.globalAlpha = 1;
    current = blended;
  }

  const outCtx = targetCanvas.getContext('2d')!;
  outCtx.clearRect(0, 0, w, h);
  outCtx.drawImage(current, 0, 0);
}

/** Scales an arbitrary HTMLImageElement down safely for interactive preview / export. */
export function imageToScaledCanvas(img: HTMLImageElement, maxEdge = 720): HTMLCanvasElement {
  const ratio = Math.min(1, maxEdge / Math.max(img.naturalWidth || img.width, img.naturalHeight || img.height));
  const w = Math.max(1, Math.round((img.naturalWidth || img.width) * ratio));
  const h = Math.max(1, Math.round((img.naturalHeight || img.height) * ratio));
  const [canvas, ctx] = createBuffer(w, h);
  ctx.drawImage(img, 0, 0, w, h);
  return canvas;
}
