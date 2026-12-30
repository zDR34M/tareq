import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

/*
 * A ceramic pin-grid chip, built from code: gold pins, ceramic base with gold traces,
 * silicon die with bond wires, ceramic frame, engraved gold lid.
 * Units: the package is 4 wide. y is up, through the layers.
 */

const GOLD = '#e6b660';
const CERAMIC = '#ece9e2';

function canvas(size: number, draw: (ctx: CanvasRenderingContext2D, size: number) => void) {
  const el = document.createElement('canvas');
  el.width = el.height = size;
  draw(el.getContext('2d')!, size);
  const texture = new THREE.CanvasTexture(el);
  texture.anisotropy = 8;
  return texture;
}

/** Gold tracks that fan out from the inner edge to the outer edge with 45° bends. */
function traceMask(inner: number, outer: number) {
  return canvas(2048, (ctx, size) => {
    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, size, size);
    ctx.translate(size / 2, size / 2);
    ctx.strokeStyle = ctx.fillStyle = '#fff';
    ctx.lineWidth = 7;
    const unit = size / 4;
    const count = 14;
    for (let side = 0; side < 4; side++) {
      ctx.rotate(Math.PI / 2);
      for (let i = 0; i < count; i++) {
        const t = (i / (count - 1)) * 2 - 1;
        const x0 = t * inner * 0.84 * unit;
        const x1 = t * outer * 0.92 * unit;
        const y0 = inner * unit;
        const reach = (outer - (i % 2) * 0.16) * unit;
        const bend = y0 + (reach - y0) * 0.22;
        ctx.beginPath();
        ctx.moveTo(x0, y0);
        ctx.lineTo(x0, bend);
        ctx.lineTo(x1, Math.min(bend + Math.abs(x1 - x0), reach));
        ctx.lineTo(x1, reach);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(x1, reach, 15, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  });
}

/** The floorplan of the silicon: memory arrays and logic blocks. */
function dieTexture() {
  const texture = canvas(1024, (ctx, size) => {
    let seed = 7;
    const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const colors = ['#46657a', '#6b5a86', '#3f7a72', '#8a7450', '#545c8c', '#7c5168'];
    ctx.fillStyle = '#20262f';
    ctx.fillRect(0, 0, size, size);
    const split = (x: number, y: number, w: number, h: number, depth: number) => {
      if (depth > 0 && Math.max(w, h) > 90) {
        const cut = 0.3 + random() * 0.4;
        if (w > h) {
          split(x, y, w * cut, h, depth - 1);
          split(x + w * cut, y, w * (1 - cut), h, depth - 1);
        } else {
          split(x, y, w, h * cut, depth - 1);
          split(x, y + h * cut, w, h * (1 - cut), depth - 1);
        }
        return;
      }
      ctx.fillStyle = colors[Math.floor(random() * colors.length)];
      ctx.fillRect(x + 4, y + 4, w - 8, h - 8);
      ctx.fillStyle = 'rgba(255,255,255,0.16)';
      const step = 7 + Math.floor(random() * 3) * 5;
      if (random() > 0.5) for (let i = x + 10; i < x + w - 10; i += step) ctx.fillRect(i, y + 8, 2, h - 16);
      else for (let i = y + 10; i < y + h - 10; i += step) ctx.fillRect(x + 8, i, w - 16, 2);
    };
    split(50, 50, size - 100, size - 100, 6);
    ctx.fillStyle = GOLD;
    for (let i = 0; i < 14; i++) {
      const p = 62 + i * ((size - 146) / 13);
      ctx.fillRect(p, 12, 24, 24);
      ctx.fillRect(p, size - 36, 24, 24);
      ctx.fillRect(12, p, 24, 24);
      ctx.fillRect(size - 36, p, 24, 24);
    }
  });
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function engraving() {
  return canvas(2048, (ctx, size) => {
    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, size, size);
    ctx.strokeStyle = ctx.fillStyle = '#fff';
    ctx.lineWidth = 5;
    ctx.strokeRect(150, 150, size - 300, size - 300);
    ctx.beginPath();
    ctx.arc(270, 270, 34, 0, Math.PI * 2);
    ctx.fill();
    ctx.textAlign = 'center';
    ctx.fontStretch = 'expanded';
    ctx.font = '400 250px Archivo, sans-serif';
    ctx.fillText('Tareq', size / 2, 960);
    ctx.fillText('Suliman', size / 2, 1240);
    ctx.font = '400 84px Archivo, sans-serif';
    ctx.fillText('Technion', size / 2, 1700);
  });
}

function decal(size: number, material: THREE.Material) {
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(size, size), material);
  mesh.rotation.x = -Math.PI / 2;
  mesh.receiveShadow = true;
  return mesh;
}

export function buildChip() {
  const gold = new THREE.MeshStandardMaterial({ color: GOLD, metalness: 1, roughness: 0.24 });
  const ceramic = new THREE.MeshPhysicalMaterial({ color: CERAMIC, roughness: 0.42, clearcoat: 0.5, clearcoatRoughness: 0.3 });
  const tracks = (inner: number, outer: number) =>
    new THREE.MeshStandardMaterial({
      color: '#cf9a45', metalness: 1, roughness: 0.3, transparent: true, alphaMap: traceMask(inner, outer),
    });

  // Pins
  const pins = new THREE.Group();
  const spots: [number, number][] = [];
  for (let x = -6; x <= 6; x++) for (let z = -6; z <= 6; z++) if (Math.max(Math.abs(x), Math.abs(z)) > 3) spots.push([x * 0.285, z * 0.285]);
  const pinShape = mergeGeometries([
    new THREE.CylinderGeometry(0.04, 0.03, 0.55, 12).translate(0, -0.3, 0),
    new THREE.CylinderGeometry(0.075, 0.075, 0.03, 16),
  ]);
  const pinMesh = new THREE.InstancedMesh(pinShape, gold, spots.length);
  const m = new THREE.Matrix4();
  spots.forEach(([x, z], i) => pinMesh.setMatrixAt(i, m.makeTranslation(x, 0, z)));
  pins.add(pinMesh);

  // Base
  const base = new THREE.Group();
  const slab = new THREE.Mesh(new RoundedBoxGeometry(4, 0.16, 4, 3, 0.05), ceramic);
  const baseTracks = decal(4, tracks(1.0, 1.85));
  baseTracks.position.y = 0.082;
  const pads = new THREE.InstancedMesh(new THREE.BoxGeometry(0.05, 0.016, 0.1), gold, 56);
  const turn = new THREE.Matrix4();
  const wires: THREE.BufferGeometry[] = [];
  for (let side = 0; side < 4; side++) {
    turn.makeRotationY((side * Math.PI) / 2);
    for (let i = 0; i < 14; i++) {
      const t = (i / 13) * 2 - 1;
      pads.setMatrixAt(side * 14 + i, m.makeTranslation(t * 0.84, 0.088, 0.96).premultiply(turn));
      const arc = new THREE.CatmullRomCurve3([
        new THREE.Vector3(t * 0.52, 0.035, 0.57),
        new THREE.Vector3(t * 0.55, 0.14, 0.63),
        new THREE.Vector3(t * 0.68, 0.11, 0.78),
        new THREE.Vector3(t * 0.84, -0.02, 0.95),
      ]);
      wires.push(new THREE.TubeGeometry(arc, 14, 0.0085, 6).applyMatrix4(turn));
    }
  }
  base.add(slab, baseTracks, pads);

  // Die and bond wires
  const die = new THREE.Group();
  const silicon = new THREE.Mesh(
    new THREE.BoxGeometry(1.2, 0.07, 1.2),
    new THREE.MeshStandardMaterial({ color: '#2b313b', metalness: 0.7, roughness: 0.3 }),
  );
  const floorplan = decal(
    1.19,
    new THREE.MeshPhysicalMaterial({
      map: dieTexture(), metalness: 0.75, roughness: 0.26, iridescence: 1, iridescenceIOR: 1.7, iridescenceThicknessMinimum: 240, iridescenceThicknessMaximum: 480,
    }),
  );
  floorplan.position.y = 0.036;
  die.add(silicon, floorplan, new THREE.Mesh(mergeGeometries(wires), gold));

  // Frame
  const frame = new THREE.Group();
  const outline = new THREE.Shape();
  const r = 1.95, c = 0.06;
  outline.moveTo(-r + c, -r).lineTo(r - c, -r).quadraticCurveTo(r, -r, r, -r + c).lineTo(r, r - c).quadraticCurveTo(r, r, r - c, r)
    .lineTo(-r + c, r).quadraticCurveTo(-r, r, -r, r - c).lineTo(-r, -r + c).quadraticCurveTo(-r, -r, -r + c, -r);
  const window_ = (half: number) => new THREE.Path([
    new THREE.Vector2(-half, -half), new THREE.Vector2(-half, half), new THREE.Vector2(half, half), new THREE.Vector2(half, -half),
  ]);
  outline.holes.push(window_(1.12));
  const ring = new THREE.Mesh(
    new THREE.ExtrudeGeometry(outline, { depth: 0.12, bevelEnabled: true, bevelSize: 0.04, bevelThickness: 0.03, bevelSegments: 3 })
      .rotateX(-Math.PI / 2).translate(0, -0.06, 0),
    ceramic,
  );
  const seal = new THREE.Shape([
    new THREE.Vector2(-1.33, -1.33), new THREE.Vector2(1.33, -1.33), new THREE.Vector2(1.33, 1.33), new THREE.Vector2(-1.33, 1.33),
  ]);
  seal.holes.push(window_(1.12));
  const sealMesh = new THREE.Mesh(new THREE.ExtrudeGeometry(seal, { depth: 0.012, bevelEnabled: false }).rotateX(-Math.PI / 2), gold);
  sealMesh.position.y = 0.09;
  const frameTracks = decal(4, tracks(1.33, 1.84));
  frameTracks.position.y = 0.093;
  frame.add(ring, sealMesh, frameTracks);

  // Lid
  const lid = new THREE.Group();
  const plate = new THREE.Mesh(
    new RoundedBoxGeometry(2.56, 0.08, 2.56, 4, 0.035),
    new THREE.MeshPhysicalMaterial({ color: GOLD, metalness: 1, roughness: 0.3, clearcoat: 0.3, clearcoatRoughness: 0.2 }),
  );
  const mark = decal(
    2.5,
    new THREE.MeshStandardMaterial({ color: '#4a2f0c', metalness: 0.4, roughness: 0.75, transparent: true, alphaMap: engraving() }),
  );
  mark.position.y = 0.0415;
  lid.add(plate, mark);

  const chip = new THREE.Group();
  chip.add(pins, base, die, frame, lid);
  chip.traverse((o) => {
    if (o instanceof THREE.Mesh && o.geometry.type !== 'PlaneGeometry') o.castShadow = o.receiveShadow = true;
  });

  // Resting height of each layer, and where it travels to when the chip is open.
  const layers = [
    { group: pins, closed: -0.09, open: -1.95 },
    { group: base, closed: 0, open: -1.15 },
    { group: die, closed: 0.12, open: 0.95 },
    { group: frame, closed: 0.17, open: -0.2 },
    { group: lid, closed: 0.31, open: 2.7 },
  ];

  return {
    chip,
    open(amount: number) {
      for (const layer of layers) layer.group.position.y = THREE.MathUtils.lerp(layer.closed, layer.open, amount);
    },
  };
}
