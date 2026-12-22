import * as THREE from 'three';

function glossy(color) {
  return new THREE.MeshPhysicalMaterial({ color, roughness: 0.28, clearcoat: 0.8, clearcoatRoughness: 0.2 });
}

export function createButton(color, radius) {
  const disc = new THREE.Shape().absarc(0, 0, radius, 0, Math.PI * 2);
  const offset = radius * 0.26;
  for (const [x, y] of [[1, 1], [-1, 1], [-1, -1], [1, -1]]) {
    disc.holes.push(new THREE.Path().absarc(x * offset, y * offset, radius * 0.13, 0, Math.PI * 2, true));
  }
  const body = new THREE.ExtrudeGeometry(disc, {
    depth: radius * 0.16, bevelEnabled: true, bevelSize: radius * 0.05, bevelThickness: radius * 0.07,
    bevelSegments: 5, curveSegments: 48,
  });
  const material = glossy(color);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(radius * 0.86, radius * 0.14, 20, 64), material);
  rim.position.z = radius * 0.18;
  return new THREE.Group().add(new THREE.Mesh(body, material), rim);
}

export function createSpool(threadColor) {
  const wood = glossy('#f3d9b1');
  const spool = new THREE.Group();
  for (const y of [-0.5, 0.5]) {
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.13, 48), wood);
    cap.position.y = y;
    spool.add(cap);
  }
  const profile = [];
  for (let i = 0; i <= 160; i++) {
    const t = i / 160;
    profile.push(new THREE.Vector2(0.33 + Math.abs(Math.sin(t * Math.PI * 14)) * 0.025, -0.44 + t * 0.88));
  }
  const thread = new THREE.MeshStandardMaterial({ color: threadColor, roughness: 0.6 });
  spool.add(new THREE.Mesh(new THREE.LatheGeometry(profile, 48), thread));

  const tail = new THREE.CatmullRomCurve3([
    [0.33, -0.3, 0.1], [0.6, -0.55, 0.2], [0.5, -0.95, 0.1], [0.95, -1.1, 0], [1.25, -0.8, 0.1], [1.6, -1, 0],
  ].map((p) => new THREE.Vector3(...p)));
  spool.add(new THREE.Mesh(new THREE.TubeGeometry(tail, 80, 0.022, 8), thread));
  return spool;
}
