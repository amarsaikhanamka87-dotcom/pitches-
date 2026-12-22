import * as THREE from 'three';

const BLINK_EVERY = 3.6;
const BLINK_SECONDS = 0.16;

const shiny = (color) => new THREE.MeshPhysicalMaterial({ color, roughness: 0.3, clearcoat: 0.7, clearcoatRoughness: 0.25 });
const matte = (color) => new THREE.MeshStandardMaterial({ color, roughness: 0.65 });

function ball(radius, material, x, y, z) {
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(radius, 32, 24), material);
  mesh.position.set(x, y, z);
  return mesh;
}

function limb(points, material, endMaterial, endRadius) {
  const curve = new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p)));
  const tip = points[points.length - 1];
  return new THREE.Group().add(
    new THREE.Mesh(new THREE.TubeGeometry(curve, 24, 0.045, 12), material),
    ball(endRadius, endMaterial, ...tip),
  );
}

function createBody(wood, thread) {
  const body = new THREE.Group();
  const profile = [];
  for (let i = 0; i <= 200; i++) {
    const t = i / 200;
    profile.push(new THREE.Vector2(0.62 + Math.abs(Math.sin(t * Math.PI * 13)) * 0.025, -0.5 + t));
  }
  body.add(new THREE.Mesh(new THREE.LatheGeometry(profile, 64), thread));
  for (const y of [-0.58, 0.58]) {
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.78, 0.78, 0.17, 64), wood);
    cap.position.y = y;
    body.add(cap);
  }
  return body;
}

function createFace() {
  const dark = shiny('#2a1515');
  const face = new THREE.Group();
  const eyes = [-0.22, 0.22].map((x) => {
    const eye = new THREE.Group().add(ball(0.095, dark, 0, 0, 0), ball(0.032, matte('#ffffff'), 0.03, 0.04, 0.078));
    eye.position.set(x, 0.1, 0.6);
    face.add(eye);
    const cheek = ball(0.085, matte('#e08a72'), x * 1.75, -0.07, 0.5);
    cheek.scale.set(1.15, 0.7, 0.5);
    cheek.rotation.y = x * 2.4;
    face.add(cheek);
    return eye;
  });
  const smile = new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.024, 12, 24, Math.PI), dark);
  smile.position.set(0, -0.03, 0.65);
  smile.rotation.z = Math.PI;
  face.add(smile);
  return { face, eyes };
}

/** A smiling thread spool that bobs, blinks and waves. `hat` sits on its head. */
export function createMascot(hat) {
  const wood = shiny('#e2c9a2');
  const thread = matte('#b3332b');
  const { face, eyes } = createFace();
  const leftArm = limb([[-0.6, -0.05, 0.1], [-0.85, -0.2, 0.2], [-0.82, -0.42, 0.35]], thread, wood, 0.1);
  const rightArm = limb([[0, 0, 0], [0.24, 0.08, 0.05], [0.4, 0.38, 0.1]], thread, wood, 0.1);
  rightArm.position.set(0.6, -0.02, 0.1);
  const shoe = shiny('#6b1d26');
  const legs = [-0.25, 0.25].map((x) => limb([[x, -0.62, 0], [x, -0.82, 0.02], [x * 1.1, -1, 0.1]], thread, shoe, 0.13));
  hat.position.set(0.2, 0.86, 0.1);
  hat.rotation.set(-0.9, 0.15, -0.25);
  hat.scale.setScalar(0.34);

  const mascot = new THREE.Group().add(createBody(wood, thread), face, leftArm, rightArm, ...legs, hat);

  function update(time, pointer, x, y, size) {
    const hop = Math.abs(Math.sin(time * 1.9));
    const squash = 1 + (hop - 0.5) * 0.05;
    mascot.position.set(x, y + hop * 0.16, 1.4);
    mascot.scale.set(size / squash, size * squash, size / squash);
    mascot.rotation.set(0.1 - pointer.y * 0.15, Math.sin(time * 0.8) * 0.16 + pointer.x * 0.35, Math.sin(time * 1.9) * 0.045);
    rightArm.rotation.z = 0.1 + Math.sin(time * 6) * 0.32;
    const isBlinking = time % BLINK_EVERY < BLINK_SECONDS;
    eyes.forEach((eye) => { eye.scale.y = isBlinking ? 0.12 : 1; });
  }

  return { mascot, update };
}
