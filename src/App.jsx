import { useCallback, useState } from 'react';
import Starfield from './components/Starfield.jsx';
import CursorGlow from './components/CursorGlow.jsx';
import ProjectCard from './components/ProjectCard.jsx';
import ProjectModal from './components/ProjectModal.jsx';
import { projects } from './lib/parseProject.js';

export default function App() {
  const [active, setActive] = useState(null);
  const close = useCallback(() => setActive(null), []);

  return (
    <>
      <Starfield />
      <CursorGlow />
      <main className="page">
        <header className="hero">
          <p className="eyebrow">PERSONAL PORTFOLIO</p>
          <h1 className="title" data-text="个人作品集">个人作品集</h1>
          <p className="lead">精选代码项目，点击卡片查看个人作品、设计思路、技术实现与评估结果。</p>
          <a className="scroll-hint" href="#works" data-hover>向下探索 ↓</a>
        </header>

        <section id="works" className="works">
          <h3 className="section-title">
            项目作品 <span>{projects.length}</span>
          </h3>
          <div className="grid">
            {projects.map((p, i) => (
              <ProjectCard key={p.id} project={p} index={i} onOpen={setActive} />
            ))}
          </div>
        </section>

        <footer className="footer">点击卡片查看详情</footer>
      </main>
      <ProjectModal project={active} onClose={close} />
    </>
  );
}
