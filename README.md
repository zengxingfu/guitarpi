# Guitar Pi

今天开始学习一点和声知识吧！

站点基于 [KawaPress](https://kawapress.dev/) 构建，源码位于 `site/` 目录。

## 本地开发

需要 Node.js 22.12 或更高版本。

```bash
npm install
npm run docs:dev
```

## 构建与部署

```bash
npm run build:pages
```

该命令会构建静态站点，并把产物同步到 `docs/` 目录。GitHub Pages 当前从 `master` 分支的 `docs/` 目录发布，提交并推送 `docs/` 下的构建产物即可完成部署。

其他可用命令：

```bash
npm run docs:build    # 仅构建到 dist/
npm run docs:preview  # 本地预览 dist/
```
