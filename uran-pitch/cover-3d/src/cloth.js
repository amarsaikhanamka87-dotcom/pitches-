import * as THREE from 'three';
import { createPieceTexture, createShadowTexture } from './textures.js';

const FLUTTER_GLSL = /* glsl */ `
  uniform float uTime;
  uniform float uAmp;
  uniform float uSeed;
  float flutter(vec2 p) {
    float wave = sin(p.x * 2.1 - uTime * 1.9 + uSeed) * 0.55
      + sin(p.y * 2.7 - uTime * 1.3 + uSeed * 2.0) * 0.3
      + sin((p.x + p.y) * 4.3 - uTime * 2.6 + uSeed) * 0.12;
    return uAmp * (wave + 0.22 * p.x * p.x);
  }
`;

// Normals come from the same wave, so folds catch the light.
const NORMAL_GLSL = /* glsl */ `
  float e = 0.02;
  float dx = (flutter(position.xy + vec2(e, 0.0)) - flutter(position.xy - vec2(e, 0.0))) / (2.0 * e);
  float dy = (flutter(position.xy + vec2(0.0, e)) - flutter(position.xy - vec2(0.0, e))) / (2.0 * e);
  vec3 objectNormal = normalize(vec3(-dx, -dy, 1.0));
`;

function addFlutter(material, uniforms, hasNormals) {
  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, uniforms);
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\n' + FLUTTER_GLSL)
      .replace('#include <begin_vertex>', 'vec3 transformed = position + vec3(0.0, 0.0, flutter(position.xy));');
    if (hasNormals) {
      shader.vertexShader = shader.vertexShader.replace('#include <beginnormal_vertex>', NORMAL_GLSL);
    }
  };
}

export function createClothPiece(shape, fabric, seed) {
  const uniforms = { uTime: { value: 0 }, uAmp: { value: 0.16 }, uSeed: { value: seed } };

  const clothMaterial = new THREE.MeshStandardMaterial({
    map: createPieceTexture(shape, fabric),
    roughness: 0.85,
    transparent: true, alphaTest: 0.4, side: THREE.DoubleSide,
  });
  addFlutter(clothMaterial, uniforms, true);
  const cloth = new THREE.Mesh(new THREE.PlaneGeometry(shape.width, shape.height, 40, 40), clothMaterial);

  const shadowMaterial = new THREE.MeshBasicMaterial({
    map: createShadowTexture(shape), transparent: true, opacity: 0.26, depthWrite: false, side: THREE.DoubleSide,
  });
  addFlutter(shadowMaterial, uniforms, false);
  const shadow = new THREE.Mesh(
    new THREE.PlaneGeometry(shape.width / 0.8, shape.height / 0.8, 16, 16), shadowMaterial);
  shadow.renderOrder = -1;

  return { cloth, shadow, uniforms };
}
