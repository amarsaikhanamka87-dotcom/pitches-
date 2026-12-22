// Everything is placed in slide pixels (1920 x 1080); 100 px = 1 world unit.

// Atelier palette: kraft pattern paper, linen, oxblood cloth, ink denim.
const GINGHAM = { fill: 'gingham', base: '#f2ece2', accent: '#c9ae86', line: '#6b1d26' };
const PINK = { fill: 'paper', base: '#d6bf9c', accent: '#8a6a44', line: '#6b1d26' };
const CREAM = { fill: 'paper', base: '#ece2d0', accent: '#b8925a', line: '#6b1d26' };
const ROSE = { fill: 'plain', base: '#6b1d26', line: '#e9a38c' };
const BROWN = { fill: 'denim', base: '#2a221d', line: '#d6bf9c' };

/**
 * One scene per slide id.
 * hovering: pieces that stay near a home spot and lift when a gust passes.
 * mascot: an optional spool character.
 * drifting: pieces the wind carries across the slide, again and again.
 */
export const SCENES = {
  cover: {
    hovering: [
      { shape: 'bodice', fabric: GINGHAM, x: 790, y: 235, scale: 0.9, tilt: 0.2 },
      { shape: 'sleeve', fabric: CREAM, x: 1210, y: 190, scale: 0.72, tilt: -0.3 },
      { shape: 'skirt', fabric: PINK, x: 740, y: 955, scale: 0.62, tilt: -0.25 },
      { shape: 'collar', fabric: ROSE, x: 440, y: 200, scale: 0.75, tilt: 0.16 },
      { shape: 'pocket', fabric: CREAM, x: 1815, y: 850, scale: 0.85, tilt: -0.2 },
    ],
    drifting: [
      { shape: 'pocket', fabric: ROSE, y: 1010, scale: 0.6, seconds: 18, delay: 8 },
      { shape: 'sleeve', fabric: PINK, y: 50, scale: 0.45, seconds: 21, delay: 3 },
    ],
    props: [
      { kind: 'button', color: '#d6bf9c', size: 0.36, x: 560, y: 330 },
      { kind: 'button', color: '#f2ece2', size: 0.36, x: 1600, y: 200 },
      { kind: 'spool', color: '#b3332b', size: 0.8, x: 300, y: 920 },
    ],
  },
  weeks: {
    mascot: { x: 1564, y: 282, size: 0.9 },
    hovering: [],
    drifting: [],
    props: [
      { kind: 'button', color: '#6b1d26', size: 0.3, x: 1375, y: 345 },
      { kind: 'button', color: '#b3332b', size: 0.26, x: 1715, y: 345 },
    ],
  },
  must: {
    mascot: { x: 1614, y: 268, size: 0.9 },
    hovering: [],
    drifting: [],
    props: [
      { kind: 'button', color: '#6b1d26', size: 0.3, x: 1440, y: 170 },
      { kind: 'spool', color: '#6b1d26', size: 0.6, x: 250, y: 400 },
    ],
  },
  closing: {
    hovering: [
      { shape: 'bodice', fabric: GINGHAM, x: 1600, y: 820, scale: 0.8, tilt: 0.25 },
      { shape: 'collar', fabric: PINK, x: 330, y: 240, scale: 0.75, tilt: 0.1 },
      { shape: 'sleeve', fabric: CREAM, x: 1640, y: 250, scale: 0.75, tilt: -0.2 },
    ],
    drifting: [
      { shape: 'pocket', fabric: CREAM, y: 60, scale: 0.55, seconds: 17, delay: 4 },
    ],
    props: [
      { kind: 'button', color: '#d6bf9c', size: 0.36, x: 1380, y: 170 },
      { kind: 'spool', color: '#d6bf9c', size: 0.75, x: 330, y: 860 },
    ],
  },
};

export const toWorldX = (px) => (px - 960) / 100;
export const toWorldY = (px) => (540 - px) / 100;
