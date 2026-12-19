// Cloudflare Workers Static Assets 入口（免费版即可）
// 1) geo_hint Cookie：按访问者国家下发 ZH / EN 提示（不做 301/302 强跳，爬虫双站可抓）
// 2) *.workers.dev 预览域加 X-Robots-Tag: noindex, nofollow
// 3) $0 版 Markdown for Agents：Accept: text/markdown 时返回同名 .md 镜像（x-markdown-tokens、Vary: Accept、
//    Content-Signal、Link），普通浏览器只拿 HTML；缺失 .md 时平滑回退 HTML，绝不 500。
// 4) 安全响应头（Worker 经手的响应不会套用 _headers）

const DOM = "https://aividcost.com";
const LINKS = [
  `<${DOM}/sitemap.xml>; rel="sitemap"; type="application/xml"`,
  `<${DOM}/llms.txt>; rel="describedby"; type="text/markdown"`,
  `<${DOM}/.well-known/ai-catalog.json>; rel="service-desc"; type="application/json"`
].join(", ");
const CONTENT_SIGNAL = "search=yes, ai-input=yes, ai-train=yes";
const MARKDOWN_TYPE = "text/markdown; charset=utf-8";
const PASSTHROUGH_EXT = /\.(css|js|mjs|png|jpe?g|gif|webp|avif|svg|ico|xml|json|txt|woff2?|ttf|otf|map|mp4|webm|pdf)$/i;

function parseQ(accept, target) {
  let q = 0;
  for (const part of String(accept).split(",")) {
    const segs = part.trim().toLowerCase().split(";");
    if ((segs[0] || "").trim() !== target) continue;
    let val = 1;
    for (const p of segs.slice(1)) {
      const m = p.trim().match(/^q=([0-9.]+)$/);
      if (m) val = parseFloat(m[1]);
    }
    if (!Number.isNaN(val)) q = Math.max(q, val);
  }
  return q;
}

// 仅当客户端显式声明 text/markdown、q>0 且权重不低于 HTML（含 text/* 与 */*）时才协商为 Markdown
function wantsMarkdown(accept) {
  if (!accept || !/text\/markdown/i.test(accept)) return false;
  const mdQ = parseQ(accept, "text/markdown");
  if (mdQ <= 0) return false;
  const htmlQ = Math.max(parseQ(accept, "text/html"), parseQ(accept, "text/*"), parseQ(accept, "*/*"));
  return mdQ >= htmlQ;
}

function mdCandidates(pathname) {
  let p = pathname;
  try { p = decodeURIComponent(pathname); } catch { /* keep raw */ }
  const clean = p.replace(/\/+$/, "");
  if (clean === "") return ["/index.md"];
  const out = [];
  if (/\.html?$/i.test(clean)) out.push(clean.replace(/\.html?$/i, "") + ".md");
  if (/\/$/.test(p)) { out.push(clean + "/index.md", clean + ".md"); }
  else { out.push(clean + ".md", clean + "/index.md"); }
  return Array.from(new Set(out));
}

function mdHrefFor(pathname) {
  let p = pathname;
  try { p = decodeURIComponent(pathname); } catch { /* keep raw */ }
  if (/\.html?$/i.test(p)) p = p.replace(/\.html?$/i, "");
  if (p.endsWith("/")) return p + "index.md";
  return p + ".md";
}

function applySecurity(headers, url) {
  headers.set("X-Content-Type-Options", "nosniff");
  headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  headers.set("X-Frame-Options", "SAMEORIGIN");
  headers.set("Strict-Transport-Security", "max-age=31536000; includeSubDomains");
  if (url.hostname.endsWith(".workers.dev")) headers.set("X-Robots-Tag", "noindex, nofollow");
}

async function serveMarkdown(request, env, url, mdPath) {
  const assetUrl = new URL(mdPath, url.origin);
  const assetRes = await env.ASSETS.fetch(new Request(assetUrl.toString(), { method: "GET", headers: { Accept: "*/*" } }));
  if (assetRes.status !== 200) return null;
  const text = await assetRes.text();
  const headers = new Headers();
  headers.set("Content-Type", MARKDOWN_TYPE);
  headers.set("Vary", "Accept");
  headers.set("Content-Signal", CONTENT_SIGNAL);
  headers.set("Link", LINKS);
  headers.set("x-markdown-tokens", String(Math.ceil(text.length / 4)));
  headers.set("Cache-Control", "public, max-age=0, must-revalidate");
  applySecurity(headers, url);
  return new Response(request.method.toUpperCase() === "HEAD" ? null : text, { status: 200, headers });
}

async function htmlResponse(request, env, url, extra) {
  const res = await env.ASSETS.fetch(request);
  const headers = new Headers(res.headers);
  applySecurity(headers, url);
  const ct = headers.get("content-type") || "";
  if (ct.includes("text/html")) {
    headers.set("Vary", "Accept");
    headers.set("Content-Signal", CONTENT_SIGNAL);
    const link = res.status === 200 && !/\.md$/i.test(url.pathname)
      ? `${LINKS}, <${DOM}${mdHrefFor(url.pathname)}>; rel="alternate"; type="text/markdown"`
      : LINKS;
    headers.set("Link", link);
    if (extra && extra.geo) {
      const country = (request.cf && request.cf.country) || "";
      const hint = country === "CN" ? "ZH" : "EN";
      headers.append("Set-Cookie", `geo_hint=${hint}; Path=/; Max-Age=86400; SameSite=Lax; Secure`);
    }
  }
  return new Response(res.body, { status: res.status, statusText: res.statusText, headers });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const method = request.method.toUpperCase();

    if (method !== "GET" && method !== "HEAD") {
      const res = await env.ASSETS.fetch(request);
      const headers = new Headers(res.headers);
      applySecurity(headers, url);
      return new Response(res.body, { status: res.status, statusText: res.statusText, headers });
    }

    const pathname = url.pathname;

    // 1) 直接请求 .md（如 /en/pricing.md）：直出 Markdown，带同样的协商响应头
    if (/\.md$/i.test(pathname)) {
      const md = await serveMarkdown(request, env, url, pathname);
      if (md) return md;
      return htmlResponse(request, env, url, { geo: false });
    }

    // 2) 非页面资源（css/js/图片/站点地图/robots/llms/well-known）：直接透传，不参与内容协商
    if (PASSTHROUGH_EXT.test(pathname)) {
      const res = await env.ASSETS.fetch(request);
      const headers = new Headers(res.headers);
      applySecurity(headers, url);
      return new Response(res.body, { status: res.status, statusText: res.statusText, headers });
    }

    // 3) 内容协商：Accept 显式偏好 text/markdown → 返回同名 .md；找不到则回退 HTML
    if (wantsMarkdown(request.headers.get("Accept") || "")) {
      for (const cand of mdCandidates(pathname)) {
        const md = await serveMarkdown(request, env, url, cand);
        if (md) return md;
      }
    }

    // 4) 普通 HTML 请求（含 404 页面）
    return htmlResponse(request, env, url, { geo: true });
  }
};
