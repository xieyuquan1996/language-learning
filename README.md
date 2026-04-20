# 用中文学英文

150 张字卡 —— 从「不／没」到「舍不得」「谁让」。每个中文字对应英文的一个家族。

## 本地开发

```bash
npm install
npm run dev      # http://localhost:5173
```

## 构建

```bash
npm run build    # 产物在 .vitepress/dist
npm run preview  # 本地预览构建产物
```

## 部署到 Cloudflare Pages

### A. Git 连接（推荐）

Cloudflare Pages → 新建项目 → 连仓库：

| 项 | 值 |
| --- | --- |
| Framework preset | VitePress（或留空） |
| Build command | `npm run build` |
| Build output | `.vitepress/dist` |
| Environment variable | `NODE_VERSION = 20` |

推送 = 自动部署。

### B. Wrangler 直传

```bash
npm run build
npx wrangler pages deploy .vitepress/dist --project-name=english-learning
```

## 加新课

1. `lessons/lesson-N.md` 新建一个
2. `.vitepress/config.mts` 里把它加到 sidebar
3. 首页 `index.md` 的课程一览更新一下（可选）

## 改站点标题 / slogan

改 `.vitepress/config.mts` 的 `title / description` 和 `index.md` 的 `hero` 字段。
