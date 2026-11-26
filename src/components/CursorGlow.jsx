import { useEffect, useRef } from 'react';

// 跟随鼠标的光环：悬停可交互元素时放大。仅在有精细指针（鼠标）时启用
export default function CursorGlow() {
  const ringRef = useRef(null);

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return undefined;
    const ring = ringRef.current;
    const target = { x: -100, y: -100 };
    const pos = { x: -100, y: -100 };
    let rafId = 0;

    function onMove(e) {
      target.x = e.clientX;
      target.y = e.clientY;
      const hot = e.target.closest?.('a, button, [data-hover]');
      ring.classList.toggle('is-hot', Boolean(hot));
    }

    function loop() {
      pos.x += (target.x - pos.x) * 0.2;
      pos.y += (target.y - pos.y) * 0.2;
      ring.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%)`;
      rafId = requestAnimationFrame(loop);
    }

    window.addEventListener('pointermove', onMove);
    rafId = requestAnimationFrame(loop);
    document.documentElement.classList.add('custom-cursor');

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onMove);
      document.documentElement.classList.remove('custom-cursor');
    };
  }, []);

  return <div ref={ringRef} className="cursor-ring" aria-hidden="true" />;
}
