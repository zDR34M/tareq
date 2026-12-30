import * as THREE from 'three';
import { buildChip } from './model';

export interface Pose {
  /** Position as a fraction of half the visible width / height. */
  x: number;
  y: number;
  scale: number;
  tilt: number;
  turn: number;
  /** 0 is assembled, 1 is fully apart. */
  open: number;
}

/** Studio strip lights, seen only as reflections in the gold and silicon. */
function studio(renderer: THREE.WebGLRenderer) {
  const room = new THREE.Scene();
  room.background = new THREE.Color('#2a3a30');
  const panel = (w: number, h: number, power: number, at: [number, number, number], color = '#fff4e2') => {
    const mesh = new THREE.Mesh(
      new THREE.PlaneGeometry(w, h),
      new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(power), side: THREE.DoubleSide }),
    );
    mesh.position.set(...at);
    mesh.lookAt(0, 0, 0);
    room.add(mesh);
  };
  panel(9, 3, 7, [0, 8, 2]);
  // Behind the chip: without these the lid mirrors a dark wall when it is seen from a low angle.
  panel(14, 4, 2.6, [0, 7, -6], '#ffe9c4');
  panel(14, 4, 1.5, [0, 2.5, -9], '#f3d9a8');
  panel(2.5, 9, 6, [-8, 3, 3]);
  panel(1.5, 9, 9, [8, 2, 1], '#ffe3b8');
  panel(8, 1.5, 4, [0, 2, 9]);
  panel(9, 4, 1.2, [0, -7, 0], '#8fd0b4');
  const pmrem = new THREE.PMREMGenerator(renderer);
  const map = pmrem.fromScene(room, 0.03).texture;
  pmrem.dispose();
  return map;
}

export async function createStage(canvas: HTMLCanvasElement) {
  // The engraving is drawn with the page's font, so wait for it.
  await document.fonts.load('400 100px Archivo').catch(() => {});

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.shadowMap.enabled = true;

  const scene = new THREE.Scene();
  scene.environment = studio(renderer);
  scene.environmentIntensity = 0.75;
  const camera = new THREE.PerspectiveCamera(26, 1, 1, 40);
  camera.position.z = 14;

  const key = new THREE.DirectionalLight('#fff3df', 2.2);
  key.position.set(-4, 8, 6);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  Object.assign(key.shadow.camera, { left: -5, right: 5, top: 5, bottom: -5, near: 1, far: 20 });
  key.shadow.radius = 5;
  key.shadow.normalBias = 0.02;
  scene.add(key);

  const { chip, open } = buildChip();
  scene.add(chip);

  const halfHeight = Math.tan(THREE.MathUtils.degToRad(13)) * 14;
  let halfWidth = halfHeight;

  return {
    resize(width: number, height: number) {
      renderer.setPixelRatio(Math.min(devicePixelRatio, width < 768 ? 1.75 : 2));
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      halfWidth = halfHeight * camera.aspect;
    },
    render(pose: Pose) {
      chip.position.set(pose.x * halfWidth, pose.y * halfHeight, 0);
      chip.scale.setScalar(pose.scale);
      chip.rotation.set(pose.tilt, pose.turn, 0);
      open(pose.open);
      renderer.render(scene, camera);
    },
    dispose() {
      renderer.dispose();
    },
  };
}

export type Stage = Awaited<ReturnType<typeof createStage>>;
