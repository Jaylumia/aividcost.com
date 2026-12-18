# 上线清单（aividcost.com · Cloudflare Pages）

本地已完成的准备：

- 全站 70 个文件里的 `YOUR-DOMAIN` 已替换为 `aividcost.com`（canonical / hreflang / og:image / og:url / JSON-LD / 联系人邮箱 `hello@aividcost.com` / `robots.txt` / `sitemap.xml`）。
- 新增 `functions/_middleware.js`：按 `cf.country` 下发 `geo_hint` Cookie（仅提示，不做 301/302）；给 `*.pages.dev` 加 `X-Robots-Tag: noindex, nofollow`；补安全响应头。
- 新增 `_routes.json`：`/assets/*`、`/robots.txt`、`/sitemap.xml` 等不走 Function，省 10 万次/天的免费额度。
- `deploy/nginx.conf` 的 `server_name` 同步改为 `aividcost.com`（仅当你改走 VPS 时用）。

## 剩余操作

1. 部署（二选一）
   - 方式 A（推荐）：推 GitHub 私有仓库 → Cloudflare Pages 连接 Git；Build command 留空，Build output directory 填 `/`。
   - 方式 B：`npx wrangler login` 后 `npx wrangler pages deploy . --project-name=aividcost`。
   - 不要用后台网页拖拽上传，拖拽不走 `functions/`。
2. 绑定自定义域：Pages 项目 → Custom domains → 依次绑定 `aividcost.com` 与 `www.aividcost.com`。
3. SSL/TLS：加密模式 `Full (strict)`；Edge Certificates 打开 `Always Use HTTPS`。
4. Redirect Rule：`Hostname equals www.aividcost.com` → Dynamic `concat("https://aividcost.com", http.request.uri.path)`，301，勾选 Preserve query string（保留 `?q=`）。
5. 线上验收：
   - `/en/pricing.html` 返回 200，响应头有 `set-cookie: geo_hint=...`
   - `https://www.aividcost.com/en/` 301 到 `https://aividcost.com/en/`
   - `/robots.txt`、`/sitemap.xml`、`/assets/og/home-zh.png` 均 200，内容含 `aividcost.com`
   - Rich Results Test 抽测首页与 `/en/seedance/2-5.html`
6. Google Search Console：添加“网域”资源 `aividcost.com` → 授权 Cloudflare DNS 验证 → 提交 `sitemap.xml` → 对 `/en/`、`/en/pricing.html`、`/en/seedance/`、`/en/seedance/2-5.html` 请求编入索引。

## 本地构建命令（改数据后）

```bash
node prerender.js      # 中文首页（70 张卡片静态化 + title/description 同步）
node build-detail.js   # 12 家详情页 × 中英 = 24 页
node build-site.js     # 其余 38 页 + sitemap.xml（64 URL）
node check-links.js    # 每周巡检 51 个域名连通性，写 links-report.json
```
