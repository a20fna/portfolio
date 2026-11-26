import { useRef } from 'react';

// 桌面端卡片随鼠标倾斜；点击或按回车打开详情。触摸设备不做倾斜
export default function ProjectCard({ project, index, onOpen }) {
  const ref = useRef(null);

  function handleMove(e) {
    if (!window.matchMedia('(pointer: fine)').matches) return;
    const el = ref.current;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `perspective(900px) rotateX(${-y * 10}deg) rotateY(${x * 12}deg)`;
  }

  function handleLeave() {
    if (ref.current) ref.current.style.transform = '';
  }

  return (
    <article
      ref={ref}
      className="project-card"
      data-hover
      role="button"
      tabIndex={0}
      style={{ animationDelay: `${index * 120}ms` }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      onClick={() => onOpen(project)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onOpen(project);
        }
      }}
    >
      <span className="card-index">{String(index + 1).padStart(2, '0')}</span>
      <h2>{project.title}</h2>
      <p>{project.summary}</p>
      <ul className="tags">
        {project.tags.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
    </article>
  );
}
