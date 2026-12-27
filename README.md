# Guitar Pi

今天开始学习一点和声知识吧！

站点基于 [KawaPress](https://kawapress.dev/) 构建，源码位于 `docs/` 目录，部署在 [Cloudflare Pages](https://pages.cloudflare.com/)。

## 本地开发

需要 Node.js 22.12 或更高版本。

```bash
npm install
npm run docs:dev
```

## 构建

```bash
npm run docs:build    # 构建到 dist/
npm run docs:preview  # 本地预览 dist/
```

## 部署到 Cloudflare Pages

先登录 Cloudflare：

```bash
npx wrangler login
```

然后执行：

```bash
npm run deploy
```

该命令会构建站点，并把 `dist/` 部署到 Cloudflare Pages 项目 `guitarpi` 的生产分支 `master`。项目已绑定自定义域名 `guitarpi.cn` 和 `www.guitarpi.cn`。

如果之后改为在 Cloudflare Pages 控制台连接 Git 仓库自动构建，请使用以下设置：

- 构建命令：`npm run docs:build`
- 输出目录：`dist`
- Node.js 版本：`22.12` 或更高（可设置环境变量 `NODE_VERSION=22.12`）
