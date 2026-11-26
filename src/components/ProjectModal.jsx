import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import ReactMarkdown from 'react-markdown';

// 内容按固定设计宽度 1200px 排版，再用 CSS zoom 等比缩放到弹层可用宽度。
// zoom 由浏览器完成排版，内容高度随图片和视频加载自动变化，不会被截断。
// 窄屏（手机）上若仍按 1200px 缩放，正文只剩约 30% 大小，无法阅读，
// 因此窄屏下改为按实际宽度排版、不缩放，文字保持正常字号并自然换行。
const DESIGN_WIDTH = 1200;
const NARROW_WIDTH = 700;

function FitContent({ children }) {
  const outerRef = useRef(null);
  const [layout, setLayout] = useState({ width: DESIGN_WIDTH, scale: 1 });

  useLayoutEffect(() => {
    const outer = outerRef.current;
    const update = () => {
      const available = outer.clientWidth;
      if (available < NARROW_WIDTH) {
        setLayout({ width: available, scale: 1 });
      } else {
        setLayout({ width: DESIGN_WIDTH, scale: available / DESIGN_WIDTH });
      }
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(outer);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={outerRef} className="fit-outer">
      <div className="fit-inner" style={{ width: layout.width, zoom: layout.scale }}>
        {children}
      </div>
    </div>
  );
}

// 项目详情弹层：占视口 90%，居中。内容等比缩放到弹层宽度，只保留竖向滚动条
export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" role="dialog" aria-modal="true" aria-label={project.title} onClick={(e) => e.stopPropagation()}>
        <button type="button" className="modal-close" onClick={onClose} aria-label="关闭">
          ×
        </button>
        <FitContent key={project.id}>
          <h2>{project.title}</h2>
          <ul className="tags">
            {project.tags.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          <div className="markdown">
            <ReactMarkdown>{project.body}</ReactMarkdown>
          </div>
          <div className="modal-links">
            {project.repo && (
              <a href={project.repo} target="_blank" rel="noreferrer">查看源码 →</a>
            )}
            {project.demo && (
              <a href={project.demo} target="_blank" rel="noreferrer">在线演示 →</a>
            )}
          </div>
        </FitContent>
      </div>
    </div>
  );
}
