import * as THREE from 'three';

const PX_PER_UNIT = 300;
const SEAM_INSET = 26;

/** Moves every outline point inward along its normal: the stitching line. */
function insetOutline(points, distance) {
  const area = points.reduce((sum, [x, y], i) => {
    const [nx, ny] = points[(i + 1) % points.length];
    return sum + x * ny - nx * y;
  }, 0);
  const direction = Math.sign(area) * distance;
  return points.map(([x, y], i) => {
    const [ax, ay] = points[(i - 2 + points.length) % points.length];
    const [bx, by] = points[(i + 2) % points.length];
    const length = Math.hypot(bx - ax, by - ay) || 1;
    return [x - ((by - ay) / length) * direction, y + ((bx - ax) / length) * direction];
  });
}

function tracePath(ctx, points) {
  ctx.beginPath();
  points.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.closePath();
}

const FILLS = {
  gingham(ctx, w, h, { base, accent }) {
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = accent;
    ctx.globalAlpha = 0.5;
    for (let x = 0; x < w; x += 56) ctx.fillRect(x, 0, 28, h);
    for (let y = 0; y < h; y += 56) ctx.fillRect(0, y, w, 28);
    ctx.globalAlpha = 1;
  },
  // Pattern paper with a 1 cm style grid.
  paper(ctx, w, h, { base, accent }) {
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = accent;
    ctx.globalAlpha = 0.28;
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let x = 0; x < w; x += 40) { ctx.moveTo(x, 0); ctx.lineTo(x, h); }
    for (let y = 0; y < h; y += 40) { ctx.moveTo(0, y); ctx.lineTo(w, y); }
    ctx.stroke();
    ctx.globalAlpha = 1;
  },
  // Diagonal twill with worn, lighter patches.
  denim(ctx, w, h, { base }) {
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 14; i++) {
      const x = Math.random() * w, y = Math.random() * h, radius = 90 + Math.random() * 160;
      const worn = ctx.createRadialGradient(x, y, 0, x, y, radius);
      worn.addColorStop(0, 'rgba(255, 255, 255, 0.16)');
      worn.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = worn;
      ctx.fillRect(0, 0, w, h);
    }
    ctx.lineWidth = 2;
    for (let x = -h; x < w; x += 6) {
      ctx.strokeStyle = `rgba(255, 255, 255, ${0.1 + Math.random() * 0.2})`;
      ctx.beginPath();
      ctx.moveTo(x, h);
      ctx.lineTo(x + h, 0);
      ctx.stroke();
    }
  },
  plain(ctx, w, h, { base }) {
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, w, h);
  },
};

function drawGrainline(ctx, w, h) {
  const top = h * 0.36, bottom = h * 0.74, x = w / 2, head = 16;
  ctx.setLineDash([]);
  ctx.beginPath();
  ctx.moveTo(x, top); ctx.lineTo(x, bottom);
  ctx.moveTo(x - head, top + head * 1.4); ctx.lineTo(x, top); ctx.lineTo(x + head, top + head * 1.4);
  ctx.moveTo(x - head, bottom - head * 1.4); ctx.lineTo(x, bottom); ctx.lineTo(x + head, bottom - head * 1.4);
  ctx.stroke();
}

function toTexture(canvas) {
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

function createCanvas(width, height) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  return canvas;
}

export function createPieceTexture(shape, fabric) {
  const w = Math.round(shape.width * PX_PER_UNIT);
  const h = Math.round(shape.height * PX_PER_UNIT);
  const canvas = createCanvas(w, h);
  const ctx = canvas.getContext('2d');
  const outline = shape.outline.map(([x, y]) => [x * w, y * h]);

  ctx.save();
  tracePath(ctx, outline);
  ctx.clip();
  FILLS[fabric.fill](ctx, w, h, fabric);
  ctx.strokeStyle = fabric.line;
  ctx.lineWidth = 9;
  tracePath(ctx, outline);
  ctx.stroke();
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.setLineDash([18, 14]);
  tracePath(ctx, insetOutline(outline, SEAM_INSET));
  ctx.stroke();
  if (shape.height > 1.5) drawGrainline(ctx, w, h);
  ctx.restore();
  return toTexture(canvas);
}

/** Same silhouette, blurred: a cheap soft shadow that bends with the cloth. */
export function createShadowTexture(shape) {
  const size = 256;
  const canvas = createCanvas(size, size);
  const ctx = canvas.getContext('2d');
  ctx.filter = 'blur(9px)';
  ctx.fillStyle = '#3a2a18';
  tracePath(ctx, shape.outline.map(([x, y]) => [(0.1 + x * 0.8) * size, (0.1 + y * 0.8) * size]));
  ctx.fill();
  return toTexture(canvas);
}
