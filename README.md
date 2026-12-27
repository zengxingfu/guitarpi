# Guitar Pi

今天开始学习一点和声知识吧！

本站基于 [KawaPress](https://kawapress.dev/) 构建，使用 [Cloudflare Pages](https://pages.cloudflare.com/) 部署，线上地址为 <https://guitarpi.cn>。

## 目录结构

```text
.
├─ docs/                  # 站点源码和 Markdown 文档
│  ├─ index.md            # 首页
│  ├─ README.md           # 写在前面
│  ├─ self-learning.md    # 自主学习
│  ├─ songs/              # 歌曲分析文章
│  └─ public/             # 图标、图片等静态资源
├─ kawapress.config.ts    # 站点配置（导航、侧边栏、插件等）
├─ wrangler.toml          # Cloudflare Pages 配置
└─ package.json           # 依赖和命令
```

`dist/` 是构建产物目录，不需要提交到 Git。

## 环境要求

- Node.js 22.12 或更高版本
- npm

首次使用先安装依赖：

```bash
npm install
```

## 更新文档

### 修改已有页面

直接编辑 `docs/` 下对应的 Markdown 文件，例如：

- 频道介绍：`docs/README.md`
- 自主学习：`docs/self-learning.md`
- 歌曲文章：`docs/songs/*.md`
- 首页：`docs/index.md`

### 新增歌曲文章

1. 在 `docs/songs/` 下新建 Markdown 文件，例如 `docs/songs/12_new-song.md`，页面会自动进入侧边栏。
2. 如需自定义侧边栏显示文案和顺序，在 `docs/songs/_meta.json` 中追加一项：

```json
{ "type": "file", "name": "12_new-song", "label": "#12 歌手《歌名》" }
```

不需要修改 `kawapress.config.ts`。未写入 `_meta.json` 的新文章会自动排在末尾，并以页面的一级标题作为侧边栏文案。

### 图片和静态资源

需要随站点发布的图片、图标、下载文件放在 `docs/public/` 下，在 Markdown 中使用根路径引用，例如：

```md
![图片说明](/images/example.png)
```

也可以继续使用外部图片链接。

### 本地预览

```bash
npm run docs:dev
```

默认打开 `http://localhost:5173`，修改 Markdown 或配置后会自动刷新。

## 构建和检查

发布前建议先执行一次生产构建和本地预览：

```bash
npm run docs:build    # 构建到 dist/
npm run docs:preview  # 预览构建结果，默认 http://localhost:4173
```

构建时会检查站内死链和 Frontmatter，如果有错误需要先修复。

## Git 提交与推送

确认文档修改无误后，提交并推送当前分支：

```bash
git status
git add .
git commit -m "docs: 更新文档内容"
git push origin <当前分支名>
```

例如当前分支是 `refactor/kawapress`：

```bash
git push origin refactor/kawapress
```

如果 HTTPS 推送要求认证，可以把远端地址改为 SSH：

```bash
git remote set-url origin git@github.com:zengxingfu/guitarpi.git
```

## 部署上线到 Cloudflare Pages

当前 Cloudflare Pages 项目名是 `guitarpi`，生产分支为 `master`，使用 Wrangler 直接上传 `dist/` 部署。**推送到 GitHub 不会自动触发上线**，发布还需要执行部署命令。

首次在本机部署前，先登录 Cloudflare：

```bash
npx wrangler login
```

之后每次发布上线执行：

```bash
npm run deploy
```

该命令会依次执行：

1. `npm run docs:build`：重新构建站点到 `dist/`；
2. `wrangler pages deploy dist --project-name guitarpi --branch master`：上传到 Cloudflare Pages 生产环境。

部署成功后会输出形如 `https://<hash>.guitarpi.pages.dev` 的本次部署地址，并自动更新以下地址：

- <https://guitarpi.pages.dev>
- <https://guitarpi.cn>
- <https://www.guitarpi.cn>

### 一次完整的更新上线流程

```bash
# 1. 本地修改文档并预览
npm run docs:dev

# 2. 构建检查
npm run docs:build
npm run docs:preview

# 3. 提交并推送代码
git add .
git commit -m "docs: 更新文档内容"
git push origin <当前分支名>

# 4. 部署到 Cloudflare Pages 生产环境
npm run deploy

# 5. 验证线上页面
curl -I https://guitarpi.cn/
```

## 可选：使用 Cloudflare Pages Git 自动部署

当前项目是 Wrangler 直接上传模式（Cloudflare Pages 控制台显示 Git Provider 为 `No`）。如果以后把 GitHub 仓库连接到 Cloudflare Pages，可在控制台使用以下设置：

- 生产分支：`master`
- 构建命令：`npm run docs:build`
- 输出目录：`dist`
- Node.js 版本：`22.12` 或更高（可添加环境变量 `NODE_VERSION=22.12`）

配置成功后，推送到 `master` 就会自动构建和部署，不再需要手动执行 `npm run deploy`。

## 常用命令

| 命令 | 说明 |
| --- | --- |
| `npm run docs:dev` | 启动本地开发服务器 |
| `npm run docs:build` | 构建静态站点到 `dist/` |
| `npm run docs:preview` | 预览构建结果 |
| `npm run deploy` | 构建并部署到 Cloudflare Pages 生产环境 |
