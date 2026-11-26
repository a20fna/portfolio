// 解析 Markdown 文件头部的 frontmatter（--- 包裹的 key: value 区块）
// 支持: 字符串、数字、[a, b, c] 形式的数组
export function parseProject(raw, path) {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) throw new Error(`项目文件缺少 frontmatter: ${path}`);

  const meta = {};
  for (const line of match[1].split(/\r?\n/)) {
    const idx = line.indexOf(':');
    if (idx === -1) continue;
    const key = line.slice(0, idx).trim();
    let value = line.slice(idx + 1).trim();
    if (value.startsWith('[') && value.endsWith(']')) {
      value = value.slice(1, -1).split(',').map((s) => s.trim().replace(/^["']|["']$/g, '')).filter(Boolean);
    } else {
      value = value.replace(/^["']|["']$/g, '');
    }
    meta[key] = value;
  }

  return {
    id: path.split('/').pop().replace(/\.md$/, ''),
    title: meta.title ?? '未命名项目',
    summary: meta.summary ?? '',
    tags: Array.isArray(meta.tags) ? meta.tags : [],
    repo: meta.repo ?? '',
    demo: meta.demo ?? '',
    order: Number(meta.order ?? 999),
    body: match[2],
  };
}

// 构建时读取 src/projects 下所有 .md 文件
const modules = import.meta.glob('../projects/*.md', { query: '?raw', import: 'default', eager: true });

export const projects = Object.entries(modules)
  .map(([path, raw]) => parseProject(raw, path))
  .sort((a, b) => a.order - b.order);
