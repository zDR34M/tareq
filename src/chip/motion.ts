import Lenis from 'lenis';
import type { Pose, Stage } from './stage';

const TAU = Math.PI * 2;
const clamp = (n: number, min = 0, max = 1) => Math.min(max, Math.max(min, n));
const ease = (t: number) => t * t * (3 - 2 * t);
const keys: (keyof Pose)[] = ['x', 'y', 'scale', 'tilt', 'turn', 'open'];

interface Stop {
  at: number;
  pose: Pose;
}

/** Where the chip should be at each point of the page. Edit these numbers to direct the scene. */
function storyboard(width: number, height: number): Stop[] {
  const box = (id: string) => {
    const rect = document.getElementById(id)!.getBoundingClientRect();
    return { top: rect.top + scrollY, bottom: rect.bottom + scrollY };
  };
  const about = box('about');
  const projects = box('projects');
  const end = document.documentElement.scrollHeight - height;
  const pinned = (t: number) => about.top + (about.bottom - about.top - height) * t;

  const aspect = width / height;
  if (aspect < 1) {
    const s = Math.min(0.74, aspect * 1.12);
    return [
      { at: 0, pose: { x: 0, y: 0.3, scale: s, tilt: 0.85, turn: -0.55, open: 0 } },
      { at: pinned(0.05), pose: { x: 0, y: 0.42, scale: s * 0.9, tilt: 0.65, turn: 0.3, open: 0 } },
      { at: pinned(0.36), pose: { x: 0, y: 0.64, scale: s * 0.8, tilt: 0.5, turn: 0.7, open: 0.85 } },
      { at: pinned(0.63), pose: { x: 0, y: 0.22, scale: s * 0.95, tilt: 0.7, turn: 0.3, open: 0.85 } },
      { at: pinned(0.95), pose: { x: 0, y: 0.02, scale: s * 0.9, tilt: 0.75, turn: -0.3, open: 0.85 } },
      { at: projects.top, pose: { x: 0, y: 1.9, scale: s * 0.8, tilt: 0.5, turn: 0.4, open: 0 } },
      { at: end - height * 0.9, pose: { x: 0, y: 1.9, scale: s, tilt: 0.7, turn: TAU - 1.2, open: 0 } },
      { at: end, pose: { x: 0, y: 0.38, scale: s, tilt: 1.15, turn: TAU - 0.12, open: 0 } },
    ];
  }

  const s = Math.min(1, aspect / 1.55);
  return [
    { at: 0, pose: { x: 0.36, y: 0.12, scale: 1.18 * s, tilt: 0.8, turn: -0.6, open: 0 } },
    { at: pinned(0.05), pose: { x: 0.43, y: 0, scale: 0.94 * s, tilt: 0.66, turn: 0.35, open: 0 } },
    { at: pinned(0.36), pose: { x: 0.44, y: 0.32, scale: 0.92 * s, tilt: 0.46, turn: 0.75, open: 1 } },
    { at: pinned(0.63), pose: { x: 0.4, y: -0.17, scale: 1.08 * s, tilt: 0.72, turn: 0.35, open: 1 } },
    { at: pinned(0.95), pose: { x: 0.44, y: -0.6, scale: 1.12 * s, tilt: 0.78, turn: -0.35, open: 1 } },
    { at: projects.top, pose: { x: 0.56, y: 0, scale: 0.68 * s, tilt: 0.65, turn: 0.5, open: 0 } },
    { at: projects.bottom - height, pose: { x: 0.56, y: 0, scale: 0.68 * s, tilt: 0.7, turn: TAU - 0.9, open: 0 } },
    { at: end, pose: { x: 0.42, y: 0.08, scale: 1.12 * s, tilt: 1.12, turn: TAU - 0.18, open: 0 } },
  ];
}

function poseAt(stops: Stop[], scroll: number): Pose {
  let i = 0;
  while (i < stops.length - 2 && scroll > stops[i + 1].at) i++;
  const a = stops[i], b = stops[i + 1];
  const t = ease(clamp((scroll - a.at) / Math.max(1, b.at - a.at)));
  const pose = { ...a.pose };
  for (const k of keys) pose[k] += (b.pose[k] - a.pose[k]) * t;
  return pose;
}

export function startMotion(canvas: HTMLCanvasElement) {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const about = document.getElementById('about')!;
  const steps = [...document.querySelectorAll<HTMLElement>('[data-step]')];
  const titles = [...document.querySelectorAll<HTMLElement>('[data-title]')];
  const lenis = still ? null : new Lenis({ lerp: 0.085, anchors: true });

  let stage: Stage | undefined;
  let stops = storyboard(innerWidth, innerHeight);
  let dirty = true;
  let stopped = false;
  let frame = 0;
  let last = performance.now();
  // It arrives open and turned away, then settles together: the one entrance on the page.
  const now: Pose = still ? { ...stops[0].pose } : { ...stops[0].pose, open: 0.9, turn: -2.4, tilt: 0.35 };
  const pointer = { x: 0, y: 0 };

  const measure = () => {
    stops = storyboard(innerWidth, innerHeight);
    stage?.resize(canvas.clientWidth, canvas.clientHeight);
    dirty = true;
  };

  const moveText = () => {
    const rect = about.getBoundingClientRect();
    const position = clamp(-rect.top / (rect.height - innerHeight)) * steps.length;
    steps.forEach((step, i) => {
      const offset = i + 0.5 - position;
      const atEdge = (i === 0 && offset > 0) || (i === steps.length - 1 && offset < 0);
      const shown = atEdge ? 1 : clamp((0.5 - Math.abs(offset)) / 0.16);
      step.style.opacity = String(shown);
      step.style.transform = atEdge ? '' : `translateY(${offset * 5}rem)`;
    });

    // Titles widen as they reach the middle of the screen.
    const middle = innerHeight / 2;
    const boxes = titles.map((title) => title.getBoundingClientRect());
    boxes.forEach((box, i) => {
      if (box.bottom < -200 || box.top > innerHeight + 200) return;
      const near = 1 - clamp(Math.abs(box.top + box.height / 2 - middle) / (innerHeight * 0.5));
      titles[i].style.setProperty('--near', ease(near).toFixed(3));
    });
  };

  const tick = (time: number) => {
    if (stopped) return;
    frame = requestAnimationFrame(tick);
    lenis?.raf(time);
    const dt = Math.min(0.05, (time - last) / 1000);
    last = time;
    moveText();

    if (!stage) return;
    const target = poseAt(stops, scrollY);
    target.turn += pointer.x * 0.16;
    target.tilt += pointer.y * 0.09;
    const follow = 1 - Math.exp(-dt * 4.5);
    let change = 0;
    for (const k of keys) {
      const step = (target[k] - now[k]) * follow;
      now[k] += step;
      change = Math.max(change, Math.abs(step));
    }
    // Only draw while something is moving.
    if (dirty || change > 0.00004) {
      stage.render(now);
      dirty = false;
    }
  };

  const onPointer = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') return;
    pointer.x = (e.clientX / innerWidth) * 2 - 1;
    pointer.y = (e.clientY / innerHeight) * 2 - 1;
  };

  // three.js is large, so it loads after the page is readable. Without WebGL the page still works.
  import('./stage')
    .then(({ createStage }) => createStage(canvas))
    .then((created) => {
      if (stopped) return created.dispose();
      stage = created;
      measure();
      stage.render(now);
      canvas.style.opacity = '1';
    })
    .catch((error) => console.warn('The 3D chip could not be shown:', error));

  const observer = new ResizeObserver(() => {
    measure();
    if (still) stage?.render(now);
  });
  observer.observe(document.body);
  observer.observe(canvas);

  if (!still) {
    addEventListener('pointermove', onPointer, { passive: true });
    frame = requestAnimationFrame(tick);
  }

  return () => {
    stopped = true;
    cancelAnimationFrame(frame);
    removeEventListener('pointermove', onPointer);
    observer.disconnect();
    lenis?.destroy();
    stage?.dispose();
  };
}
