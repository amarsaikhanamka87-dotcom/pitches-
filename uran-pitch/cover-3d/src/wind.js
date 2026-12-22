import { toWorldX, toWorldY } from './layout.js';

const INTRO_SECONDS = 1.9;
const easeOut = (t) => 1 - Math.pow(1 - t, 3);

/** 0..1 strength of the gust at a given x: it sweeps from left to right about every 9 s. */
function gustAt(time, x) {
  return Math.pow(Math.max(0, Math.sin(time * 0.7 - x * 0.16 - 1.2)), 5);
}

function placeShadow(piece) {
  const { cloth, shadow } = piece;
  shadow.position.set(cloth.position.x + 0.2, cloth.position.y - 0.3, cloth.position.z - 0.9);
  shadow.rotation.copy(cloth.rotation);
  shadow.scale.copy(cloth.scale);
}

export function moveHovering(piece, spec, index, time, pointer) {
  const { cloth, uniforms } = piece;
  const homeX = toWorldX(spec.x), homeY = toWorldY(spec.y);
  const arrival = easeOut(Math.min(1, Math.max(0, (time - index * 0.13) / INTRO_SECONDS)));
  const away = 1 - arrival;
  const gust = gustAt(time, homeX);
  const phase = index * 1.7;
  const depth = 0.6 + (index % 3) * 0.5;

  cloth.position.set(
    homeX - away * (14 + index) + gust * 0.45 + Math.sin(time * 0.5 + phase) * 0.1 + pointer.x * 0.14 * depth,
    homeY + away * Math.sin(index * 2.1) * 4 + gust * 0.3 + Math.sin(time * 0.8 + phase) * 0.12 + pointer.y * 0.1 * depth,
    depth + gust * 0.7,
  );
  cloth.rotation.set(
    Math.sin(time * 0.6 + phase) * 0.2 - gust * 0.35 + away * 2,
    Math.cos(time * 0.45 + phase) * 0.26 + gust * 0.6 + away * 3 + pointer.x * 0.08,
    spec.tilt + Math.sin(time * 0.4 + phase) * 0.06 - gust * 0.18 + away * 1.5,
  );
  uniforms.uTime.value = time;
  uniforms.uAmp.value = 0.13 + gust * 0.14 + away * 0.15;
  placeShadow(piece);
}

export function moveDrifting(piece, spec, index, time) {
  const { cloth, uniforms } = piece;
  const progress = ((time + spec.delay) % spec.seconds) / spec.seconds;
  cloth.position.set(
    -12 + progress * 24,
    toWorldY(spec.y) + Math.sin(progress * Math.PI * 5 + index) * 0.35,
    1.2,
  );
  cloth.rotation.set(Math.sin(time * 0.9 + index) * 0.7, Math.sin(time * 0.7 + index * 2) * 0.8, time * 0.35 + index);
  uniforms.uTime.value = time * 1.3;
  uniforms.uAmp.value = 0.2;
  placeShadow(piece);
}

export function moveProp(prop, spec, index, time, pointer) {
  const arrival = easeOut(Math.min(1, Math.max(0, (time - 0.7 - index * 0.12) / 1)));
  const gust = gustAt(time, toWorldX(spec.x));
  prop.position.set(
    toWorldX(spec.x) + gust * 0.2 + pointer.x * 0.22,
    toWorldY(spec.y) + Math.sin(time * 0.9 + index * 2) * 0.1 + gust * 0.15 + pointer.y * 0.16,
    1.6,
  );
  prop.scale.setScalar(Math.max(0.001, arrival) * spec.size);
  prop.rotation.set(
    0.35 + Math.sin(time * 0.7 + index) * 0.25,
    Math.sin(time * 0.55 + index * 2) * 0.5 + gust * 0.8,
    0.3 + Math.sin(time * 0.4 + index) * 0.2,
  );
}
