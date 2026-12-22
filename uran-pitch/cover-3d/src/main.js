import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { SCENES } from './layout.js';
import { createWindScene } from './scene.js';

const STAGE_WIDTH = 1920;
const STAGE_HEIGHT = 1080;
const MAX_BUFFER_WIDTH = 2560;
const FIELD_OF_VIEW = 30;
const STILL_TIME = 5; // the frame shown when the viewer asks for reduced motion

function createEnvironment(renderer) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  const texture = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  pmrem.dispose();
  return texture;
}

function createCamera() {
  const distance = STAGE_HEIGHT / 200 / Math.tan(THREE.MathUtils.degToRad(FIELD_OF_VIEW / 2));
  const camera = new THREE.PerspectiveCamera(FIELD_OF_VIEW, STAGE_WIDTH / STAGE_HEIGHT, 1, 60);
  camera.position.z = distance;
  return camera;
}

function startWind(stage, canvas) {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  const environment = createEnvironment(renderer);
  const camera = createCamera();
  const windScenes = new Map();
  const pointer = new THREE.Vector2();
  const pointerTarget = new THREE.Vector2();
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let activeId = null;
  let time = 0;
  let previous = 0;

  function resize() {
    const shownWidth = Math.min(window.innerWidth, (window.innerHeight * STAGE_WIDTH) / STAGE_HEIGHT);
    const width = Math.min(MAX_BUFFER_WIDTH, Math.round(shownWidth * window.devicePixelRatio));
    renderer.setSize(width, Math.round((width * STAGE_HEIGHT) / STAGE_WIDTH), false);
  }

  function getScene(id) {
    if (!windScenes.has(id)) windScenes.set(id, createWindScene(SCENES[id], environment));
    return windScenes.get(id);
  }

  function draw() {
    const windScene = getScene(activeId);
    windScene.update(time, pointer);
    renderer.render(windScene.scene, camera);
  }

  function tick(now) {
    time += Math.min(0.05, (now - previous) / 1000);
    previous = now;
    pointer.lerp(pointerTarget, 0.05);
    draw();
  }

  // Draw only while a slide with a scene is on screen, so the others stay light.
  function play() {
    renderer.setAnimationLoop(null);
    if (!activeId) return;
    if (reducedMotion.matches) { time = STILL_TIME; draw(); return; }
    time = 0;
    previous = performance.now();
    draw();
    renderer.setAnimationLoop(tick);
  }

  function followActiveSlide() {
    const slide = stage.querySelector(':scope > section.active');
    const id = slide && slide.id in SCENES ? slide.id : null;
    if (id === activeId) return;
    activeId = id;
    if (id) slide.append(canvas);
    play();
  }

  new MutationObserver(followActiveSlide).observe(stage, { subtree: true, attributes: true, attributeFilter: ['class'] });
  window.addEventListener('pointermove', (event) => {
    pointerTarget.set((event.clientX / window.innerWidth) * 2 - 1, 1 - (event.clientY / window.innerHeight) * 2);
  });
  window.addEventListener('resize', () => { resize(); if (activeId && reducedMotion.matches) draw(); });
  reducedMotion.addEventListener('change', play);

  resize();
  followActiveSlide();
}

const canvas = document.getElementById('cover-canvas');
try {
  startWind(document.getElementById('stage'), canvas);
} catch {
  // No WebGL: the slides still work without the flying pieces.
  canvas.remove();
}
