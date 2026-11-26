import { useEffect, useRef } from 'react';

// 三维星空：大量星星分布在三维立方体内，整体随光标绕中心缓慢旋转，
// 每颗星自身也有缓慢的随机漂移。远处的星星较暗、较小，近处的较亮、较大。

const COUNT_DIVISOR = 367; // 每 367 平方像素一颗星（比上一版多一半）
const MAX_STARS = 9000;
const CAMERA_D = 2.4; // 相机距离，越小透视越强
const MAX_ROT_Y = 0.5; // 光标从左到右时的最大水平旋转（弧度）
const MAX_ROT_X = 0.35; // 光标从上到下时的最大垂直旋转（弧度）

const rand = (min, max) => min + Math.random() * (max - min);

function randomStar() {
  const roll = Math.random();
  return {
    x: rand(-1, 1),
    y: rand(-1, 1),
    z: rand(-1, 1),
    vx: rand(-0.0006, 0.0006),
    vy: rand(-0.0006, 0.0006),
    vz: rand(-0.0006, 0.0006),
    r: 0.3 + Math.random() ** 3 * 1.5,
    color: roll < 0.72 ? [255, 255, 255] : roll < 0.9 ? [170, 200, 255] : [255, 226, 180],
    twinkle: Math.random() < 0.15,
    phase: Math.random() * Math.PI * 2,
  };
}

// 绕 Y 轴、再绕 X 轴旋转
function project(s, cosX, sinX, cosY, sinY) {
  const x1 = s.x * cosY + s.z * sinY;
  const z1 = -s.x * sinY + s.z * cosY;
  const y1 = s.y * cosX - z1 * sinX;
  const z2 = s.y * sinX + z1 * cosX;
  return { x: x1, y: y1, z: z2 };
}

export default function Starfield() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const pointer = { x: 0.5, y: 0.5 };
    const view = { rx: 0, ry: 0 };
    const state = { w: 0, h: 0, dpr: 1, stars: [] };
    let rafId = 0;

    function resize() {
      state.dpr = Math.min(window.devicePixelRatio || 1, 2);
      state.w = window.innerWidth;
      state.h = window.innerHeight;
      canvas.width = Math.round(state.w * state.dpr);
      canvas.height = Math.round(state.h * state.dpr);
      canvas.style.width = `${state.w}px`;
      canvas.style.height = `${state.h}px`;
      ctx.setTransform(state.dpr, 0, 0, state.dpr, 0, 0);

      const count = Math.min(MAX_STARS, Math.round((state.w * state.h) / COUNT_DIVISOR));
      state.stars = Array.from({ length: count }, randomStar);
    }

    function onPointerMove(e) {
      pointer.x = e.clientX / state.w;
      pointer.y = e.clientY / state.h;
    }

    function draw(now) {
      const { w, h } = state;
      const t = now * 0.001;

      // 光标位置决定整体旋转目标，插值平滑
      const targetRy = (pointer.x - 0.5) * 2 * MAX_ROT_Y;
      const targetRx = (pointer.y - 0.5) * -2 * MAX_ROT_X;
      view.ry += (targetRy - view.ry) * 0.03;
      view.rx += (targetRx - view.rx) * 0.03;

      const cosX = Math.cos(view.rx);
      const sinX = Math.sin(view.rx);
      const cosY = Math.cos(view.ry);
      const sinY = Math.sin(view.ry);
      const scale = Math.min(w, h) * 0.75;
      const ox = w * 0.5;
      const oy = h * 0.5;

      ctx.clearRect(0, 0, w, h);

      const projected = [];
      for (const s of state.stars) {
        if (!reduceMotion) {
          s.x += s.vx;
          s.y += s.vy;
          s.z += s.vz;
          if (s.x > 1 || s.x < -1) s.vx = -s.vx;
          if (s.y > 1 || s.y < -1) s.vy = -s.vy;
          if (s.z > 1 || s.z < -1) s.vz = -s.vz;
        }
        const p = project(s, cosX, sinX, cosY, sinY);
        const persp = CAMERA_D / (CAMERA_D - p.z);
        projected.push({ s, sx: ox + p.x * persp * scale, sy: oy + p.y * persp * scale, persp, z: p.z });
      }
      // 远的先画，近的覆盖在上面
      projected.sort((a, b) => a.z - b.z);

      for (const p of projected) {
        const { s } = p;
        const depthFade = Math.max(0.15, Math.min(1, (p.z + 1) / 2));
        const tw = s.twinkle && !reduceMotion ? 0.7 + 0.3 * Math.sin(t * 1.5 + s.phase) : 1;
        const [r, g, b] = s.color;
        ctx.fillStyle = `rgba(${r},${g},${b},${(depthFade * tw).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, Math.max(0.3, s.r * p.persp), 0, Math.PI * 2);
        ctx.fill();
      }

      rafId = requestAnimationFrame(draw);
    }

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onPointerMove);
    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, []);

  return <canvas ref={canvasRef} className="starfield" aria-hidden="true" />;
}
