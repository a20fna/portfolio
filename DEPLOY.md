# 部署说明（国内免费托管：Gitee Pages）

## 1. 本地开发与构建

```powershell
cd portfolio
npm install
npm run dev      # 本地预览，http://localhost:5173
npm run build    # 生成 dist/ 静态文件
```

## 2. 新增或修改作品

作品放在 `src/projects/*.md`，文件名前缀的数字不影响排序，排序只看 `order`。frontmatter 字段：

```markdown
---
title: 项目名称
summary: 一句话简介
tags: [React, Vite]
repo: https://github.com/你的账号/仓库
demo: https://在线演示地址   # 没有可留空 ""
order: 1
---

正文用 Markdown 书写。
```

## 3. 部署到 Gitee Pages

1. 在 Gitee 新建公开仓库，例如 `portfolio`。
2. 把 `dist/` 目录里的内容推送到仓库的 `master` 分支（或 `pages` 分支，以 Gitee 页面提示为准）。
   - 推荐做法：本地 `dist` 目录单独生成一个仓库，或使用 `gh-pages` 类的部署脚本。
3. 进入仓库 **服务 → Gitee Pages**，点击 **启动**，部署完成后得到地址：
   `https://<用户名>.gitee.io/portfolio/`
4. 每次修改后重新 `npm run build`，再把新的 `dist/` 内容推送，Gitee Pages 中点击 **更新**。

> 本项目使用相对路径 `base: './'`，因此可以直接部署在 `/仓库名/` 子路径下。

## 4. 生成二维码

- 用任意二维码工具（如草料、或本地 Python 的 `qrcode` 库）编码 Gitee Pages 地址。
- 纠错级别选 M 或 H，打印尺寸不小于 2.5 cm 见方。
- 二维码旁边印上短链接文字，作为扫码失败时的备用入口。
- 生成后用手机相机实际扫描一次，确认能打开。

## 5. 移动端检查清单

- iPhone Safari 与 Android Chrome 各测一次。
- 确认星空动画流畅，卡片点击能打开详情弹层，弹层能滚动并能关闭。
- 手机上不显示自定义鼠标光环（代码已按 `pointer: fine` 判断）。

## 6. 注意事项

- 当前内容中的 `你的名字`、仓库地址、`demo` 链接都是占位内容，需要替换。
- 若后续要绑定自定义域名，国内域名需要完成 ICP 备案，备案期间 Gitee Pages 可以先用默认地址。
