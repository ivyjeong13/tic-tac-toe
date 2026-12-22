import * as THREE from 'three';

const canvas = document.getElementById('scene');
const startScreen = document.getElementById('start-screen');
const startBtn = document.getElementById('start-btn');

const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x10131c);

const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 100);
camera.position.set(0, 3, 7);
camera.lookAt(0, 0, 0);

scene.add(new THREE.AmbientLight(0xffffff, 0.6));
const key = new THREE.DirectionalLight(0xffffff, 2);
key.position.set(4, 6, 5);
scene.add(key);

// Decorative rotating board preview for the start screen
const board = new THREE.Group();
const barMat = new THREE.MeshStandardMaterial({ color: 0x4cc9f0, roughness: 0.4 });
for (const p of [-0.5, 0.5]) {
  const v = new THREE.Mesh(new THREE.BoxGeometry(0.08, 3, 0.08), barMat);
  v.position.x = p * 1.0 * 1.0;
  const h = new THREE.Mesh(new THREE.BoxGeometry(3, 0.08, 0.08), barMat);
  h.position.y = p * 1.0;
  board.add(v, h);
}
board.position.y = 1.2;
scene.add(board);

function resize() {
  const { innerWidth: w, innerHeight: h } = window;
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
}
window.addEventListener('resize', resize);
resize();

const clock = new THREE.Clock();
renderer.setAnimationLoop(() => {
  board.rotation.y = Math.sin(clock.getElapsedTime() * 0.5) * 0.5;
  renderer.render(scene, camera);
});

startBtn.addEventListener('click', () => {
  startScreen.classList.add('hidden');
  // TODO: start game
});
