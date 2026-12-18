# 上线清单（aividcost.com · Cloudflare Workers Static Assets）

部署架构：一个 Worker（`src/worker.js`）+ `public/` 下的静态资源，`wrangler deploy` 一次推上去。不用 Cloudflare Pages，也不再用 `functions/_middleware.js` 和 `_routes.json`（已删除）。

## 目录职责

```
ai-video-dir/               仓库根
├── public/                 静态产物目录（assets.directory），wrangler 上传的就是这里
│   ├── index.html / pricing.html / about.html ...
│   ├── en/ tools/ category/ seedance/ workflows/
│   ├── assets/             calc.js + og/*.png
│   ├── _headers            静态资源响应头（/assets/* 长缓存 + 安全头）
│   ├── robots.txt
│   └── sitemap.xml
├── src/worker.js           边缘入口：geo_hint Cookie、屏蔽 *.workers.dev 收录、安全头
├── wrangler.jsonc          Worker 配置（name: ai-video-dir, assets.directory: ./public）
├── prerender.js / build-detail.js / build-site.js   生成 public/ 下 HTML 的脚本（输出路径已指向 public/）
├── data.js / detail-data.js / content-*.js          数据源
└── check-links.js          每周死链巡检
```

## 本地构建命令（改数据后）

```bash
node prerender.js      # 中文首页（70 张卡片静态化 + title/description 同步）→ public/index.html
node build-detail.js   # 12 家详情页 × 中英 = 24 页 → public/tools/ public/en/tools/
node build-site.js     # 其余 38 页 + sitemap.xml（64 URL）→ public/
node check-links.js    # 巡检 51 个域名连通性，写 links-report.json
```

## 部署

```bash
npx wrangler deploy        # 读取 wrangler.jsonc，上传 src/worker.js 与 public/
```

GitHub 推送到 `main` 后 Cloudflare 的 Workers 构建会自动重新部署。

## 绑定域名与规则（Cloudflare 后台）

1. Workers 项目 `ai-video-dir` → Settings → Domains & Routes → Add custom domain：`aividcost.com`，再加 `www.aividcost.com`。
2. SSL/TLS → Overview：加密模式 `Full (strict)`；Edge Certificates 打开 `Always Use HTTPS`。
3. Redirect Rule：`Hostname equals www.aividcost.com` → Dynamic `concat("https://aividcost.com", http.request.uri.path)` → 301，勾选 Preserve query string（保留 `?q=`）。

## 线上验收

- `https://aividcost.com/en/pricing.html` 返回 200，响应头有 `set-cookie: geo_hint=...`
- `https://www.aividcost.com/en/` 301 到 `https://aividcost.com/en/`
- `https://ai-video-dir.<subdomain>.workers.dev/` 响应头有 `x-robots-tag: noindex, nofollow`（预览域不进索引）
- `/robots.txt`、`/sitemap.xml`、`/assets/og/home-zh.png` 均 200，内容含 `aividcost.com`
- Rich Results Test 抽测首页与 `/en/seedance/2-5.html`
- Google Search Console：添加网域资源 `aividcost.com` → 授权 Cloudflare DNS 验证 → 提交 `sitemap.xml` → 对 `/en/`、`/en/pricing.html`、`/en/seedance/`、`/en/seedance/2-5.html` 请求编入索引。
