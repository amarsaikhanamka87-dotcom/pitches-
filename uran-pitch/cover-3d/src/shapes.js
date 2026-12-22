// Sewing pattern outlines in a 0..1 box (y points down), sampled to polylines.
// A segment is [x, y] for a line or [c1x, c1y, c2x, c2y, x, y] for a cubic curve.

const CURVE_STEPS = 18;

function samplePath(start, segments) {
  const points = [start];
  for (const segment of segments) {
    const [x0, y0] = points[points.length - 1];
    if (segment.length === 2) { points.push(segment); continue; }
    const [x1, y1, x2, y2, x3, y3] = segment;
    for (let i = 1; i <= CURVE_STEPS; i++) {
      const t = i / CURVE_STEPS;
      const u = 1 - t;
      const a = u * u * u, b = 3 * u * u * t, c = 3 * u * t * t, d = t * t * t;
      points.push([a * x0 + b * x1 + c * x2 + d * x3, a * y0 + b * y1 + c * y2 + d * y3]);
    }
  }
  return points;
}

/** Right half from centre top to centre bottom, mirrored like fabric cut on the fold. */
function cutOnFold(start, segments) {
  const right = samplePath(start, segments);
  const left = right.slice(1, -1).reverse().map(([x, y]) => [1 - x, y]);
  return right.concat(left);
}

export const SHAPES = {
  bodice: {
    width: 2.5, height: 3,
    outline: cutOnFold([0.5, 0.17], [
      [0.6, 0.17, 0.665, 0.11, 0.68, 0.03], [0.92, 0.1],
      [0.87, 0.2, 0.84, 0.33, 0.97, 0.4], [0.93, 0.6, 0.93, 0.8, 0.95, 0.95],
      [0.8, 0.97, 0.65, 0.975, 0.5, 0.975],
    ]),
  },
  sleeve: {
    width: 2.5, height: 2.2,
    outline: cutOnFold([0.5, 0.03], [
      [0.68, 0.03, 0.72, 0.36, 0.975, 0.44], [0.86, 0.95], [0.74, 0.97, 0.62, 0.975, 0.5, 0.975],
    ]),
  },
  skirt: {
    width: 2.7, height: 3,
    outline: cutOnFold([0.5, 0.07], [
      [0.56, 0.07, 0.63, 0.055, 0.69, 0.03], [0.77, 0.2, 0.86, 0.52, 0.975, 0.86],
      [0.84, 0.94, 0.66, 0.975, 0.5, 0.975],
    ]),
  },
  trouser: {
    width: 1.7, height: 3.4,
    outline: samplePath([0.25, 0.03], [
      [0.74, 0.03], [0.75, 0.14, 0.77, 0.27, 0.96, 0.33], [0.82, 0.48, 0.78, 0.7, 0.75, 0.97],
      [0.29, 0.97], [0.27, 0.7, 0.08, 0.46, 0.1, 0.28], [0.12, 0.17, 0.19, 0.1, 0.25, 0.04],
    ]),
  },
  collar: {
    width: 2.4, height: 1,
    outline: samplePath([0.03, 0.42], [
      [0.25, 1.1, 0.75, 1.1, 0.97, 0.42], [0.87, 0.06], [0.7, 0.5, 0.3, 0.5, 0.13, 0.06], [0.035, 0.41],
    ]),
  },
  pocket: {
    width: 1.1, height: 1.2,
    outline: samplePath([0.06, 0.05], [[0.94, 0.05], [0.94, 0.7], [0.5, 0.96], [0.06, 0.7], [0.06, 0.06]]),
  },
};
