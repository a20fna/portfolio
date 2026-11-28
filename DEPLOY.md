# GitHub Pages 部署

本项目通过 GitHub Actions 构建并发布到 GitHub Pages。每次推送到 `main` 分支后会自动部署。

## 首次发布

1. 在 GitHub 创建一个公开仓库，例如 `portfolio`。
2. 将本项目推送到该仓库的 `main` 分支。
3. 打开仓库的 **Settings → Pages**，将 **Build and deployment → Source** 设为 **GitHub Actions**。
4. 在仓库的 **Actions** 页面查看部署任务。成功后，站点地址为 `https://<用户名>.github.io/<仓库名>/`。

GitHub Pages 对 GitHub Free 用户的公开仓库免费提供。公开站点可通过链接访问，也可将站点地址生成二维码分享。

## 本地检查

```powershell
npm ci
npm run dev      # 本地预览，http://localhost:5173
npm run build    # 生成 dist/ 静态文件
```

作品放在 `src/projects/*.md`，图片放在 `public/project-images/`。更新内容后提交并推送到 `main`，GitHub Actions 会自动重新发布。

## 二维码

部署成功后，用站点地址生成二维码。建议在手机上扫描验证页面能打开，并在二维码旁保留可手动输入的链接。
