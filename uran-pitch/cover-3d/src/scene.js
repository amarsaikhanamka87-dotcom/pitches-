import * as THREE from 'three';
import { SHAPES } from './shapes.js';
import { createClothPiece } from './cloth.js';
import { createButton, createSpool } from './props.js';
import { createMascot } from './mascot.js';
import { toWorldX, toWorldY } from './layout.js';
import { moveHovering, moveDrifting, moveProp } from './wind.js';

function addPieces(scene, specs, seedOffset) {
  return specs.map((spec, index) => {
    const piece = createClothPiece(SHAPES[spec.shape], spec.fabric, seedOffset + index * 1.9);
    piece.cloth.scale.setScalar(spec.scale);
    scene.add(piece.shadow, piece.cloth);
    return piece;
  });
}

function addProps(scene, specs) {
  return specs.map((spec) => {
    const prop = spec.kind === 'spool' ? createSpool(spec.color) : createButton(spec.color, 1);
    scene.add(prop);
    return prop;
  });
}

export function createWindScene(layout, environment) {
  const scene = new THREE.Scene();
  scene.environment = environment;
  scene.environmentIntensity = 0.28;
  const sun = new THREE.DirectionalLight('#fff6ea', 1.9);
  sun.position.set(-4, 7, 9);
  scene.add(sun, new THREE.HemisphereLight('#ffffff', '#cfe2fb', 1.15));

  const hovering = addPieces(scene, layout.hovering, 0);
  const drifting = addPieces(scene, layout.drifting, 20);
  const props = addProps(scene, layout.props);

  const character = layout.mascot ? createMascot(createButton('#b8925a', 1)) : null;
  if (character) scene.add(character.mascot);

  function update(time, pointer) {
    hovering.forEach((piece, i) => moveHovering(piece, layout.hovering[i], i, time, pointer));
    drifting.forEach((piece, i) => moveDrifting(piece, layout.drifting[i], i, time));
    props.forEach((prop, i) => moveProp(prop, layout.props[i], i, time, pointer));
    if (character) character.update(time, pointer, toWorldX(layout.mascot.x), toWorldY(layout.mascot.y), layout.mascot.size);
  }

  return { scene, update };
}
