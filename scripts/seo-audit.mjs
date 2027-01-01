// aividcost.com 8 字段 SEO 体检（零依赖，Node 18+）
// 用法：node scripts/seo-audit.mjs
// 检查：Title、Meta description、Canonical、Hreflang（按双语配对校验）、og:image 文件存在性、
//       H1 数量、正文字数、站内死链、锚文本“蚕食”冲突（同一锚文本指向多个 URL）、sitemap 漏链/多余项。
//       强制护栏（含 404.html）：Bing 4 项基础标签（title / description / html lang + content-language / h1）、
//       旧 HTML 跳转壳检查、sitemap 禁止收录 .md/.txt/.json/.xml/.html 与错误页/空白跳转页。

import fs from "node:fs";
import path from "node:path";

const DOMAIN = "https://aividcost.com";
const ROOT_CANDIDATES = ["public", "dist", "."];
const SITE_ROOT =
  ROOT_CANDIDATES.find((dir) => fs.existsSync(path.join(dir, "index.html"))) || ".";

const IGNORE_DIRS = new Set(["node_modules", ".git", "functions", "scripts", "src"]);
const GENERIC_ANCHORS = new Set([
  "详情", "查看", "查看详情", "立即查看", "官网", "访问官网", "价格", "比价",
  "首页", "返回首页", "中文", "english", "en", "zh", "read more", "details",
  "pricing", "compare", "official", "official site", "home", "learn more", "view"
]);

function walkHtml(dir, list = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (IGNORE_DIRS.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkHtml(full, list);
    else if (entry.isFile() && entry.name.endsWith(".html")) list.push(full);
  }
  return list;
}

function fileToUrl(filePath) {
  let rel = path.relative(SITE_ROOT, filePath).replace(/\\/g, "/");
  if (rel === "index.html") return `${DOMAIN}/`;
  if (rel.endsWith("/index.html")) return `${DOMAIN}/${rel.slice(0, -10)}`;
  if (rel.endsWith(".html")) return `${DOMAIN}/${rel.slice(0, -5)}`;
  return `${DOMAIN}/${rel}`;
}

function counterpartUrl(expectedUrl) {
  const rest = expectedUrl.slice(DOMAIN.length);
  if (rest === "/") return `${DOMAIN}/en/`;
  if (rest.startsWith("/en/")) return DOMAIN + rest.slice(3);
  return DOMAIN + "/en" + rest;
}

function resolveInternalPath(href, currentFile) {
  const clean = href.split("#")[0].split("?")[0].trim();
  if (!clean || clean.startsWith("mailto:") || clean.startsWith("tel:") || clean.startsWith("javascript:")) {
    return null;
  }
  if (/^https?:\/\//i.test(clean)) {
    if (!clean.startsWith(DOMAIN)) return null;
    return clean.slice(DOMAIN.length) || "/";
  }
  const currentRelDir = path.dirname(path.relative(SITE_ROOT, currentFile)).replace(/\\/g, "/");
  const baseDir = currentRelDir === "." ? "/" : `/${currentRelDir}/`;
  const resolved = path.posix.resolve(baseDir, clean);
  return clean.endsWith("/") && !resolved.endsWith("/") ? `${resolved}/` : resolved;
}

function localPathExists(urlPath) {
  const trimmed = urlPath.replace(/^\/+/, "");
  if (!trimmed) return fs.existsSync(path.join(SITE_ROOT, "index.html"));
  const direct = path.join(SITE_ROOT, trimmed);
  if (fs.existsSync(direct) && fs.statSync(direct).isFile()) return true;
  if (fs.existsSync(path.join(direct, "index.html"))) return true;
  if (fs.existsSync(`${direct}.html`)) return true;
  return false;
}

const decodeEnt = (s) => String(s || "")
  .replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">")
  .replace(/&quot;/g, "\u0022").replace(/&#39;/g, "\u0027").trim();

function stripTags(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function extractAttr(tag, attr) {
  // 用同一个引号字符作定界，避免 content="Runway's ..." 里的撇号提前截断
  const m = tag.match(new RegExp(`${attr}\\s*=\\s*(["'])([\\s\\S]*?)\\1`, "i"));
  return m ? m[2].trim() : "";
}

// allHtmlFiles 含 404.html：基础 SEO 标签（Bing 4 项）全量强制校验；
// htmlFiles 排除错误页：canonical / hreflang / sitemap 等收录类体检仍只针对正式页面
const allHtmlFiles = walkHtml(SITE_ROOT).sort();
const htmlFiles = allHtmlFiles.filter((f) => !/[\\/]404\.html$/.test(f));
const sitemapPath = path.join(SITE_ROOT, "sitemap.xml");
const sitemapUrls = new Set();

if (fs.existsSync(sitemapPath)) {
  const xml = fs.readFileSync(sitemapPath, "utf8");
  for (const m of xml.matchAll(/<loc>\s*([^<]+?)\s*<\/loc>/gi)) {
    sitemapUrls.add(m[1].trim());
  }
}

const fixes = [];
const pageSummaries = [];
const anchorMap = { zh: new Map(), en: new Map() };

// Markdown for Agents（$0 内容协商）：每个 HTML 页必须有同名 .md 镜像；.md 不得进入 sitemap.xml
for (const f of htmlFiles) {
  const mdFile = f.endsWith(".html") ? f.slice(0, -5) + ".md" : f + ".md";
  if (!fs.existsSync(mdFile)) fixes.push(`[FIX] ${fileToUrl(f)} 缺少 Markdown 镜像: ${path.relative(SITE_ROOT, mdFile).split(path.sep).join("/")}`);
}
for (const sUrl of sitemapUrls) {
  if (/\.(md|txt|json|xml|html)(?:\?|#|$)/i.test(sUrl)) fixes.push(`[FIX] sitemap.xml 不应包含机器可读或非规范扩展名页面: ${sUrl}`);
  if (/\/404(?:\.html)?(?:\?|#|$)/i.test(sUrl)) fixes.push(`[FIX] sitemap.xml 不应包含错误页: ${sUrl}`);
}

// Agent Readiness：RFC 9727 API Catalog（.well-known/api-catalog，无扩展名）+ /api/pricing.json
{
  const catPath = path.join(SITE_ROOT, ".well-known", "api-catalog");
  if (!fs.existsSync(catPath)) {
    fixes.push("[FIX] 缺少 RFC 9727 API Catalog: .well-known/api-catalog（注意无扩展名）");
  } else {
    try {
      const cat = JSON.parse(fs.readFileSync(catPath, "utf8"));
      const keys = Object.keys(cat);
      if (keys.length !== 1 || keys[0] !== "linkset" || !Array.isArray(cat.linkset) || cat.linkset.length === 0) {
        fixes.push("[FIX] .well-known/api-catalog 必须是顶层仅含 linkset 数组的 RFC 9264 linkset JSON");
      } else {
        for (const entry of cat.linkset) {
          if (!entry.anchor) fixes.push("[FIX] api-catalog linkset 条目缺少 anchor");
          for (const rel of ["service-desc", "service-doc"]) {
            for (const link of entry[rel] || []) {
              if (!link.href || !link.type) {
                fixes.push(`[FIX] api-catalog ${rel} 条目缺少 href/type`);
              } else if (link.href.startsWith(DOMAIN)) {
                const local = link.href.slice(DOMAIN.length).replace(/^\/+/, "");
                if (!local || !fs.existsSync(path.join(SITE_ROOT, local))) fixes.push(`[FIX] api-catalog 引用的资源不存在: ${link.href}`);
              }
            }
          }
        }
      }
    } catch (e) {
      fixes.push(`[FIX] .well-known/api-catalog 不是合法 JSON: ${e.message}`);
    }
  }
  const pjPath = path.join(SITE_ROOT, "api", "pricing.json");
  if (!fs.existsSync(pjPath)) {
    fixes.push("[FIX] 缺少 api/pricing.json（api-catalog 的 service-desc 目标）");
  } else {
    try {
      const pj = JSON.parse(fs.readFileSync(pjPath, "utf8"));
      if (pj.url !== `${DOMAIN}/api/pricing.json`) fixes.push("[FIX] api/pricing.json 的 url 字段与实际地址不一致");
      if (!Array.isArray(pj.tools) || pj.tools.length === 0) fixes.push("[FIX] api/pricing.json 的 tools 为空");
      else if (pj.count !== pj.tools.length) fixes.push("[FIX] api/pricing.json count 与 tools 数量不一致");
    } catch (e) {
      fixes.push(`[FIX] api/pricing.json 不是合法 JSON: ${e.message}`);
    }
  }
  for (const sUrl of sitemapUrls) {
    if (/\/api\/|api-catalog|ai-catalog\.json/i.test(sUrl)) fixes.push(`[FIX] sitemap.xml 不应包含机器可读数据文件: ${sUrl}`);
  }
}

// 第一遍：收集全部页面 URL，用于判断某页是否存在双语镜像
const allPageUrls = new Set(htmlFiles.map((f) => fileToUrl(f)));

for (const file of htmlFiles) {
  const html = fs.readFileSync(file, "utf8");
  const expectedUrl = fileToUrl(file);
  const lang = /\/en\//.test(expectedUrl) || expectedUrl.endsWith("/en/") ? "en" : "zh";

  const title = decodeEnt((html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] || ""));
  const metaDescTag = html.match(/<meta[^>]*name=["']description["'][^>]*>/i)?.[0] || "";
  const metaDesc = extractAttr(metaDescTag, "content");
  const canonicalTag = html.match(/<link[^>]*rel=["']canonical["'][^>]*>/i)?.[0] || "";
  const canonical = extractAttr(canonicalTag, "href");
  const ogImgTag = html.match(/<meta[^>]*property=["']og:image["'][^>]*>/i)?.[0] || "";
  const ogImg = extractAttr(ogImgTag, "content");

  const hreflangs = [...html.matchAll(/<link[^>]*rel=["']alternate["'][^>]*>/gi)].map((m) => ({
    lang: extractAttr(m[0], "hreflang"),
    href: extractAttr(m[0], "href")
  }));

  // 链接与标题只看可见 HTML，避免把内联脚本里的模板字符串当成真实链接
  const visible = html.replace(/<script[\s\S]*?<\/script>/gi, " ").replace(/<style[\s\S]*?<\/style>/gi, " ");
  const h1List = [...visible.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/gi)].map((m) => stripTags(m[1]));
  const h2List = [...visible.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/gi)].map((m) => stripTags(m[1]));
  const bodyText = stripTags(html.match(/<body[\s\S]*<\/body>/i)?.[0] || html);
  const textLen = lang === "en" ? bodyText.split(/\s+/).filter(Boolean).length : bodyText.replace(/\s+/g, "").length;

  const pageFixes = [];
  const titleMax = lang === "en" ? 95 : 75;
  if (!title || title.length < 15 || title.length > titleMax) pageFixes.push(`Title 异常(${title.length}字)`);
  if (!metaDesc || metaDesc.length < 40) pageFixes.push(`Meta description 过短/缺失(${metaDesc.length}字)`);
  if (canonical !== expectedUrl) pageFixes.push(`Canonical 不匹配: 实际="${canonical}" 预期="${expectedUrl}"`);
  if (h1List.length !== 1) pageFixes.push(`H1 数量应为 1，实际为 ${h1List.length}`);
  if (textLen < 120) pageFixes.push(`正文过薄(${textLen}${lang === "en" ? " words" : " 字"})`);

  // Hreflang：自身语言的 hreflang 必须指向自己；若存在双语镜像，则两种语言都必须声明；x-default 必须存在
  const hlMap = new Map(hreflangs.map((h) => [h.lang, h.href]));
  const selfKey = lang === "en" ? "en" : "zh-CN";
  const pairExists = allPageUrls.has(counterpartUrl(expectedUrl));
  if (hlMap.get(selfKey) !== expectedUrl) {
    pageFixes.push(`hreflang ${selfKey} 未指向本页: ${hlMap.get(selfKey) || "缺失"}`);
  }
  if (!hlMap.get("x-default")) pageFixes.push("缺少 hreflang x-default");
  if (pairExists) {
    const otherKey = lang === "en" ? "zh-CN" : "en";
    if (hlMap.get(otherKey) !== counterpartUrl(expectedUrl)) {
      pageFixes.push(`hreflang ${otherKey} 未指向配对页: ${hlMap.get(otherKey) || "缺失"}`);
    }
  }
  for (const hl of hreflangs) {
    if (!hl.href.startsWith(DOMAIN)) pageFixes.push(`hreflang 非正式绝对路径: ${hl.href}`);
  }

  if (!ogImg || !ogImg.startsWith(DOMAIN)) {
    pageFixes.push(`og:image 缺失或非绝对路径: ${ogImg}`);
  } else if (!localPathExists(ogImg.slice(DOMAIN.length))) {
    pageFixes.push(`og:image 本地文件不存在: ${ogImg}`);
  }

  if (/yourdomain\.com|example\.com|\.pages\.dev|\.workers\.dev/i.test(html)) {
    pageFixes.push("页面包含占位域名或预览域名残留");
  }

  let internalCount = 0;
  for (const m of visible.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/gi)) {
    const href = extractAttr(m[1], "href");
    const internalPath = resolveInternalPath(href, file);
    if (!internalPath) continue;
    internalCount++;

    if (!localPathExists(internalPath)) {
      pageFixes.push(`站内死链: ${href} -> ${internalPath}`);
    }

    const anchorText = stripTags(m[2]).toLowerCase();
    if (anchorText.length >= 4 && !GENERIC_ANCHORS.has(anchorText)) {
      const normalizedTarget = internalPath.endsWith("/index.html")
        ? internalPath.slice(0, -10)
        : internalPath.endsWith("index.html") && !internalPath.includes("/", 1)
          ? "/"
          : internalPath;
      if (!anchorMap[lang].has(anchorText)) anchorMap[lang].set(anchorText, new Set());
      anchorMap[lang].get(anchorText).add(normalizedTarget);
    }
  }

  const inSitemap = sitemapUrls.has(expectedUrl);
  if (!inSitemap) pageFixes.push("未收录进 sitemap.xml");

  for (const f of pageFixes) fixes.push(`[FIX] ${expectedUrl} -> ${f}`);

  pageSummaries.push(
    `${pageFixes.length === 0 ? "PASS" : "FIX "} | ${expectedUrl} | T:${title.length} | H1:${h1List.length} H2:${h2List.length} | Len:${textLen} | InLinks:${internalCount} | Sitemap:${inSitemap ? "Y" : "N"}`
  );
}

// 0. Bing Site Scan / 4 项基础标签 + 标题/描述长度、img alt、H1 去重、英文页纯 USD（覆盖全部 HTML，含 404.html）
const VIDEO_GUIDE_META = {
  "/en/guides/veo-3-1-pricing/": { checked: "Dec 30, 2026", iso: "2026-12-30" },
  "/en/guides/muse-video-2-pricing/": { checked: "Dec 30, 2026", iso: "2026-12-30" },
  "/en/alternatives/openai-sora/": { checked: "Dec 30, 2026", iso: "2026-12-30" },
  "/en/compare/best-ai-ugc-ad-tools/": { checked: "Dec 30, 2026", iso: "2026-12-30" },
  "/en/alternatives/higgsfield/": { checked: "Dec 30, 2026", iso: "2026-12-30" },
  "/en/compare/fal-ai-vs-replicate/": { checked: "Dec 30, 2026", iso: "2026-12-30" },
  "/en/guides/happywan-pricing/": { checked: "Jan 1, 2027", iso: "2027-01-01" },
  "/en/alternatives/canva-video/": { checked: "Jan 1, 2027", iso: "2027-01-01" }
};
const VIDEO_GUIDE_PATHS = Object.keys(VIDEO_GUIDE_META);
for (const file of allHtmlFiles) {
  const html = fs.readFileSync(file, "utf8");
  const url = fileToUrl(file);
  const isEn = (/\/en\//.test(url) || url.endsWith("/en/"));
  const wantLang = isEn ? "en" : "zh-CN";
  const visible = html.replace(/<script[\s\S]*?<\/script>/gi, " ").replace(/<style[\s\S]*?<\/style>/gi, " ");
  const title = decodeEnt((html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] || ""));
  const descTag = html.match(/<meta[^>]*name=["']description["'][^>]*>/i)?.[0] || "";
  const desc = decodeEnt(extractAttr(descTag, "content"));
  const htmlLang = extractAttr(html.match(/<html[^>]*>/i)?.[0] || "", "lang");
  const cl = extractAttr(html.match(/<meta[^>]*http-equiv=["']content-language["'][^>]*>/i)?.[0] || "", "content");
  const h1s = [...visible.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/gi)].map(m => decodeEnt(stripTags(m[1])));

  if (!title) fixes.push(`[FIX] ${url} -> 缺少 Title tag`);
  else if (title.length > 65) fixes.push(`[FIX] ${url} -> Title 超过 65 字符（${title.length}）`);
  if (!desc) fixes.push(`[FIX] ${url} -> 缺少 Meta Description tag`);
  else if (desc.length > 160) fixes.push(`[FIX] ${url} -> Meta Description 超过 160 字符（${desc.length}）`);
  if (!htmlLang && !cl) fixes.push(`[FIX] ${url} -> 缺少 Meta Language tag（html lang 与 content-language 均无）`);
  else {
    if (htmlLang !== wantLang) fixes.push(`[FIX] ${url} -> html lang 应为 "${wantLang}"，实际 "${htmlLang || "缺失"}"`);
    if (cl.toLowerCase() !== wantLang.toLowerCase()) fixes.push(`[FIX] ${url} -> meta content-language 应为 "${wantLang}"，实际 "${cl || "缺失"}"`);
  }
  if (h1s.length !== 1 || !h1s[0]) fixes.push(`[FIX] ${url} -> 缺少或重复 H1 tag（实际 ${h1s.length}）`);
  else if (title === h1s[0]) fixes.push(`[FIX] ${url} -> H1 与 Title 逐字重复`);
  for (const imgTag of visible.matchAll(/<img\b[^>]*>/gi)) {
    if (!/\balt\s*=/i.test(imgTag[0])) fixes.push(`[FIX] ${url} -> <img> 缺少 alt 属性: ${imgTag[0].slice(0, 120)}`);
  }
  if (isEn && /¥/.test(html)) fixes.push(`[FIX] ${url} -> 英文页残留 ¥ 符号（应统一 USD）`);
  if (/<meta[^>]*http-equiv=["']refresh["']/i.test(html) || /\b(?:window\.)?location\.(?:replace|href)\s*=/.test(visible)) {
    fixes.push(`[FIX] ${url} -> 疑似旧 HTML 跳转壳，应移除并由 Worker 301 重定向`);
  }
  const gm = VIDEO_GUIDE_META[url.slice(DOMAIN.length)];
  if (gm) {
    if (desc.length < 120 || desc.length > 155) fixes.push(`[FIX] ${url} -> 高密度视频专题 Meta Description 应为 120–155 字符（实际 ${desc.length}）`);
    if (!visible.includes("Last checked: " + gm.checked)) fixes.push(`[FIX] ${url} -> 缺少 Last checked: ${gm.checked}`);
    for (const type of ["BreadcrumbList", "FAQPage", "Article"]) {
      if (!html.includes(`"@type": "${type}"`)) fixes.push(`[FIX] ${url} -> JSON-LD 缺少 ${type}`);
    }
    if (!new RegExp('"dateModified"\\s*:\\s*"' + gm.iso + '"').test(html)) fixes.push(`[FIX] ${url} -> JSON-LD 缺少 dateModified ${gm.iso}`);
  }
}
// 英文 .md 镜像同样保持纯 USD
{
  const enDir = path.join(SITE_ROOT, "en");
  const enMd = (function walk(dir, list = []) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(full, list);
      else if (entry.isFile() && entry.name.endsWith(".md")) list.push(full);
    }
    return list;
  })(enDir);
  let mdYen = 0;
  for (const f of enMd) {
    if (/¥/.test(fs.readFileSync(f, "utf8"))) {
      mdYen++;
      fixes.push(`[FIX] 英文 Markdown 镜像残留 ¥: ${path.relative(SITE_ROOT, f).split(path.sep).join("/")}`);
    }
  }
  console.log(`\n=== 英文币种隔离检查: ${enMd.length} 个 .md 镜像，¥ 残留 ${mdYen} 处 ===`);
}
console.log(`\n=== Bing 4 项基础标签 + 标题/描述/alt/H1 检查: ${allHtmlFiles.length} 个 HTML（含 404） ===`);

// 1. Sitemap 指向不存在页面 / 空白跳转页
for (const sUrl of sitemapUrls) {
  if (!allPageUrls.has(sUrl)) {
    fixes.push(`[FIX] sitemap.xml 包含不存在的本地页面: ${sUrl}`);
    continue;
  }
  const rel = sUrl.slice(DOMAIN.length).replace(/^\/+/, "");
  const local = !rel
    ? path.join(SITE_ROOT, "index.html")
    : (fs.existsSync(path.join(SITE_ROOT, rel, "index.html"))
        ? path.join(SITE_ROOT, rel, "index.html")
        : path.join(SITE_ROOT, rel + ".html"));
  if (!fs.existsSync(local)) continue;
  const html = fs.readFileSync(local, "utf8");
  const bodyText = stripTags(html.match(/<body[\s\S]*<\/body>/i)?.[0] || html);
  const isEn = /^\/en(\/|$)/.test(sUrl.slice(DOMAIN.length));
  const tooThin = isEn ? bodyText.split(/\s+/).filter(Boolean).length < 30 : bodyText.replace(/\s+/g, "").length < 60;
  if (tooThin || /<meta[^>]*http-equiv=["']refresh["']/i.test(html)) {
    fixes.push(`[FIX] sitemap.xml 收录了空白或跳转页: ${sUrl}`);
  }
}

// 2. 必备页面（Seedance 2.6 / 3.0 双语）
const requiredUrls = [
  `${DOMAIN}/seedance/`,
  `${DOMAIN}/seedance/2-6/`,
  `${DOMAIN}/seedance/3-0/`,
  `${DOMAIN}/en/seedance/`,
  `${DOMAIN}/en/seedance/2-6/`,
  `${DOMAIN}/en/seedance/3-0/`,
  `${DOMAIN}/en/pricing/elevenlabs/`,
  `${DOMAIN}/en/pricing/tts-api/`,
  `${DOMAIN}/en/pricing/ai-music/`,
  `${DOMAIN}/en/alternatives/elevenlabs/`,
  `${DOMAIN}/en/alternatives/suno/`,
  `${DOMAIN}/en/alternatives/udio/`,
  `${DOMAIN}/en/vs/seedance-vs-kling`,
  ...VIDEO_GUIDE_PATHS.map(p => DOMAIN + p)
];
for (const reqUrl of requiredUrls) {
  if (!allPageUrls.has(reqUrl)) fixes.push(`[FIX] 缺少目标页面: ${reqUrl}`);
}

// 3. 锚文本蚕食冲突（同一语言下，同一锚文本指向多个不同目标）
for (const lang of ["zh", "en"]) {
  for (const [anchor, targets] of anchorMap[lang].entries()) {
    if (targets.size > 1) {
      fixes.push(`[FIX] 锚文本蚕食(${lang}): "${anchor}" 同时指向了 ${[...targets].join(" 和 ")}`);
    }
  }
}

// 4. 泄露熔断（P0）：未解析模板占位 ${ 与内部联盟备注不得出现在任何公开产物
{
  const SKIP_DIRS = new Set(["node_modules", ".git", "functions", "scripts", "src", "assets"]);
  const leakExt = /\.(html|md|txt|json|xml)$/i;
  const artifactFiles = [];
  (function walk(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (entry.isDirectory()) { if (!SKIP_DIRS.has(entry.name)) walk(path.join(dir, entry.name)); continue; }
      const full = path.join(dir, entry.name);
      if (entry.isFile() && (leakExt.test(entry.name) || entry.name === "api-catalog")) artifactFiles.push(full);
    }
  })(SITE_ROOT);
  const LEAKS = [
    { re: /\$\{/, label: "未解析模板占位 ${" },
    { re: /affUrl/i, label: "affUrl" },
    { re: /\bPartnerStack\b/i, label: "PartnerStack" },
    { re: /待获批/, label: "待获批" },
    { re: /slot reserved/i, label: "slot reserved" },
    { re: /\bplaceholder\b(?!\s*=)/i, label: "placeholder" },
    { re: /占位/, label: "占位" },
    { re: /\b\d{1,2}%\s*(?:recurring|复购)/i, label: "联盟佣金比例" },
    { re: /recurring affiliate/i, label: "recurring affiliate" },
    { re: /affiliate (?:slot|pending|programme runs)/i, label: "affiliate 内部备注" },
    { re: /pending approval/i, label: "pending approval" }
  ];
  let leakHits = 0;
  for (const f of artifactFiles) {
    const text = fs.readFileSync(f, "utf8");
    for (const { re, label } of LEAKS) {
      const m = re.exec(text);
      if (!m) continue;
      leakHits++;
      const i = m.index;
      const ctx = text.slice(Math.max(0, i - 35), i + m[0].length + 35).replace(/\s+/g, " ");
      fixes.push(`[FIX] 敏感内容泄露(${label}): ${path.relative(SITE_ROOT, f).split(path.sep).join("/")} → …${ctx}…`);
      break;
    }
  }
  if (leakHits === 0) console.log(`\n=== 泄露检查: ${artifactFiles.length} 个公开产物文件，0 处 ${"$"}{ 占位 / 0 处内部联盟备注 ===`);

  // 4b. E-E-A-T / GEO 结构护栏：Direct Answer、Organization、专题页 dateModified
  const detailHtml = htmlFiles.filter(f => /[\\/](en[\\/])?tools[\\/][a-z0-9-]+[\\/]index\.html$/.test(f));
  for (const f of detailHtml) {
    const html = fs.readFileSync(f, "utf8");
    if (!/data-direct-answer/.test(html)) fixes.push(`[FIX] ${fileToUrl(f)} 缺少 Direct Answer 块`);
    if (!/"dateModified"\s*:\s*"20\d{2}-\d{2}-\d{2}"/.test(html)) fixes.push(`[FIX] ${fileToUrl(f)} JSON-LD 缺少 dateModified`);
  }
  for (const f of [path.join(SITE_ROOT, "index.html"), path.join(SITE_ROOT, "en", "index.html")]) {
    if (fs.existsSync(f) && !/"@type":\s*"Organization"/.test(fs.readFileSync(f, "utf8"))) fixes.push(`[FIX] ${fileToUrl(f)} 首页 JSON-LD 缺少 Organization`);
  }
  const datedRel = [
    "pricing.html", "en/pricing.html", "en/vs/seedance-vs-kling.html", "en/alternatives/runway-alternatives.html",
    "seedance/index.html", "seedance/2-6/index.html", "seedance/3-0/index.html", "seedance/2-5/index.html", "seedance/2-0/index.html",
    "en/seedance/index.html", "en/seedance/2-6/index.html", "en/seedance/3-0/index.html", "en/seedance/2-5/index.html", "en/seedance/2-0/index.html",
    ...["en/pricing/elevenlabs", "en/pricing/tts-api", "en/pricing/ai-music", "en/alternatives/elevenlabs", "en/alternatives/suno", "en/alternatives/udio"].map(d => d + "/index.html")
  ];
  for (const rel of datedRel) {
    const f = path.join(SITE_ROOT, rel);
    if (!fs.existsSync(f)) continue;
    if (!/"dateModified"\s*:\s*"20\d{2}-\d{2}-\d{2}"/.test(fs.readFileSync(f, "utf8"))) fixes.push(`[FIX] ${fileToUrl(f)} 专题/价格页 JSON-LD 缺少 dateModified`);
  }
}

console.log(`\n=== aividcost.com 8字段压缩体检报告 (根目录: ${SITE_ROOT}, 共 ${htmlFiles.length} 页) ===\n`);
console.log(pageSummaries.join("\n"));
console.log(`\n=== 诊断汇总: ${fixes.length === 0 ? "ALL PASS (0 FIX)" : `${fixes.length} 项待修复`} ===\n`);
if (fixes.length > 0) {
  console.log(fixes.join("\n"));
  process.exit(1);
}
