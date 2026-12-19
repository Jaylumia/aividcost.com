/**
 * 预渲染：把全部站点的 4 层决策卡、统计数字、筛选 Tabs、首屏活算账、7 日雷达写进 index.html 静态源码，
 * 让不执行 JS 的爬虫也能读到完整内容；JS 只做显示/隐藏与交互增强。
 * 用法：node prerender.js（改完 data.js / 价格后重跑；随后跑 build-detail.js、build-site.js）
 */
const fs = require("fs");
const path = require("path");

const dir = __dirname;
global.window = {};
require(path.join(dir, "data.js"));
require(path.join(dir, "detail-data.js"));
require(path.join(dir, "content-en.js"));
const SITES = window.SITES;
const CATS = window.CATS;
const SCENES = window.SCENES || [];
const PRICE = require(path.join(dir, "price-data.js"));
const card = require(path.join(dir, "card-lib.js"))({ PRICE, EN: window.EN, DETAIL: window.DETAIL || {} });

let html = fs.readFileSync(path.join(dir, "public", "index.html"), "utf8");

const esc = s => String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const isOk = s => !!s.u && s.v !== "unchecked";
const count = id => SITES.filter(s => s.c === id).length;

const cnN = SITES.filter(s => (s.rg || "cn") === "cn").length;
const intlN = SITES.filter(s => s.rg === "intl").length;
const okN = SITES.filter(isOk).length;
const unkN = SITES.filter(s => s.v === "unchecked").length;
const noN = SITES.filter(s => !s.u).length;
const offerN = SITES.filter(s => s.of).length;

const sub = `只收创作端工具：国内与海外，按五类分层，不含发行与分账。每张卡片写清单秒价与官网新人额度，悬停查看完整阶梯定价与避坑要点。`;

// 首屏只保留一行极简元信息（圆点分隔），不再用方框统计表
const stats =
  `<p class="hero-meta" id="stats"><span>${SITES.length} 个创作端工具</span><i aria-hidden="true"></i><span>单秒价人工核验</span><i aria-hidden="true"></i><span>2026-12 更新</span></p>`;

const chips =
  `<button type="button" class="chip on" data-f="cat" data-v="all">全部类型<span>${SITES.length}</span></button>` +
  CATS.map(c => `<button type="button" class="chip" data-f="cat" data-v="${c.id}">${esc(c.name)}<span>${count(c.id)}</span></button>`).join("");

/* 首屏「3 秒场景算账」静态默认态（场景 0、默认 2.5×、CNY；与 app.js 渲染结构一致，JS 接管后原地更新） */
function fmt(v) { return "¥" + Math.round(v).toLocaleString("en-US"); }
function rate(ps) { return ps[1] > ps[0] ? "¥" + ps[0] + "–" + ps[1] + "/秒" : "¥" + ps[0] + "/秒"; }
function calcHTML() {
  if (!SCENES.length) return "";
  const sc = SCENES[0], mult = 2.5;
  const tabs = SCENES.map((s, i) =>
    `<button type="button" class="calc-tab${i === 0 ? " on" : ""}" role="tab" aria-selected="${i === 0}" data-scene-idx="${i}">${esc(s.tab ? s.tab.zh : s.zh)}</button>`).join("");
  const rows = sc.items.map(it => ({ it, min: it.ps[0] * sc.sec * mult, max: it.ps[1] * sc.sec * mult }))
    .sort((a, b) => a.min - b.min).slice(0, 3);
  const base = rows.length ? rows[0].min : 0;
  const rowsHtml = rows.map((r, i) => {
    const nm = typeof r.it.n === "string" ? r.it.n : r.it.n.zh;
    const total = r.max > r.min ? fmt(r.min) + "–" + fmt(r.max).replace("¥", "") : fmt(r.min);
    const delta = i === 0 ? "最低" : "+" + fmt(r.min - base);
    return `<a class="cr${i === 0 ? " top" : ""}" href="${esc(r.it.href)}"><span class="cr-n">${esc(nm)}</span><span class="cr-t">${total}</span><span class="cr-p">${rate(r.it.ps)}</span><span class="cr-d${i === 0 ? " low" : " up"}">${delta}</span></a>`;
  }).join("");
  return `<div class="calc-inner"><div class="calc-head"><span class="ch-t">3 秒场景算账</span><span class="ch-r"><span class="ch-live">实时测算</span><span class="cur-seg" role="group" aria-label="货币"><button type="button" class="on" data-cur="CNY">CNY ¥</button><button type="button" data-cur="USD">USD $</button></span></span></div>` +
    `<div class="calc-tabs" role="tablist" aria-label="3 秒场景算账">${tabs}</div>` +
    `<div class="calc-ctrl"><label for="retryRange">抽卡倍率</label><input id="retryRange" type="range" min="1" max="5" step="0.5" value="2.5" style="--pct:37.5%" aria-label="抽卡倍率"><output>2.5×</output></div>` +
    `<div class="calc-meta" data-calc-meta>${esc(sc.tab ? sc.tab.zh : sc.zh)} · ${sc.sec} 秒 · 按 2.5× 倍率估算</div>` +
    `<div class="calc-results" data-calc-results>${rowsHtml}</div>` +
    `<div class="calc-foot"><span>口径：时长 × 单秒价 × 倍率，按区间下限排序</span><a href="pricing.html">打开 3 分钟测算器 →</a></div></div>`;
}

/* 7 日雷达：紧凑单行条，按事件去重（Seedance 2.6 / Muse Video 2 / Kling 4.5 Preview 各一条） */
const recent = (window.pickUpdates ? window.pickUpdates(3) : SITES.filter(s => s.lu).slice(0, 3));
const radarHtml =
  `<div class="radar-wrap" data-radar>
  <div class="radar radar-row" data-radar-list><span class="rl"><span class="rd-dot"></span>7 日更新</span>${recent.map(s =>
    `<div class="rd-item" data-upd="${s.lu.date}"><span class="rd-dot"></span><time>${s.lu.date.slice(5)}</time><b class="rd-nm">${esc(s.n)}</b><span class="rd-tx">${esc(s.lu.zh)}</span></div>`).join("")}</div>
  <div class="radar" data-radar-fallback hidden><span class="rl">最新核验单秒成本</span><span class="rd-item"><span class="rd-tx">MAGI-2 ¥0.5/秒（1080p）</span></span><span class="rd-item"><span class="rd-tx">Seedance 2.6 Flash ¥0.6/秒（720p）</span></span><span class="rd-item"><span class="rd-tx">可灵 API ¥0.6–1.2/秒</span></span></div>
</div>`;

const sections = CATS.map((c, i) => {
  const list = SITES.filter(s => s.c === c.id);
  return `
  <section class="sec" data-sec="${c.id}" id="sec-${c.id}">
    <div class="sec-hd">
      <span class="idx">${String(i + 1).padStart(2, "0")}</span>
      <h2>${esc(c.name)}</h2>
      <span class="nt">${esc(c.note)}</span>
      <span class="cnt" data-cnt="${c.id}">${list.length} 个站点</span>
    </div>
    <div class="grid">${list.map(s => card(s, "zh", "")).join("")}
    </div>
  </section>`;
}).join("");

function wrap(tag, content) {
  const re = new RegExp(`<!--PRERENDER_${tag}-->[\\s\\S]*?<!--/PRERENDER_${tag}-->`);
  if (!re.test(html)) throw new Error("marker missing: " + tag);
  return html.replace(re, `<!--PRERENDER_${tag}-->${content}<!--/PRERENDER_${tag}-->`);
}

html = wrap("SUB", `<p id="sub">${sub}</p>`);
html = wrap("STATS", stats);
html = wrap("HERO", `<div class="calc-hero" id="heroCalc" data-hero-calc aria-label="3 秒场景算账">${calcHTML()}</div>`);
html = wrap("RADAR", radarHtml);
html = wrap("CHIPS", chips);
html = wrap("SECTIONS", `<div id="sections">${sections}</div>`);

// 文案里的数量与数据同步
html = html.replace(/(<p class="eyebrow">)[\s\S]*?(<\/p>)/, `$1AI 视频创作工具索引$2`);
html = html.replace(/(<span class="ct">搜索 )\d+( 个平台…<\/span>)/, `$1${SITES.length}$2`);
html = html.replace(/(id="giftN">)[^<]*(<\/span>)/, `$1 (${offerN})$2`);
html = html.replace(/<title>[^<]*<\/title>/, `<title>AI 视频创作平台导航｜${SITES.length} 个 AI 短剧 / 漫剧制作工具（国内 + 海外）- aividcost</title>`);
html = html.replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="收录 ${SITES.length} 个 AI 视频创作平台：即梦、可灵、海螺、Seko、纳米漫剧流水线、Runway、LTX Studio 等，国内 ${cnN} 家 + 海外 ${intlN} 家，分模型层、一站式短剧平台、工业流水线、轻量成片、单点工具五类，标注真实报价与免费额度。">`);
html = html.replace(/<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="AI 视频创作平台导航｜${SITES.length} 个 AI 短剧 / 漫剧制作工具">`);
html = html.replace(/<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="国内 ${cnN} 家 + 海外 ${intlN} 家，按模型层、一站式平台、工业流水线、轻量成片、单点工具五类收录，标注真实报价与免费额度。">`);
html = html.replace(/<meta name="twitter:description" content="[^"]*">/, `<meta name="twitter:description" content="${SITES.length} 个 AI 视频创作平台，国内 + 海外，带报价与核验状态。">`);
html = html.replace(/"description": "收录 \d+ 个国内外 AI 视频创作平台[^"]*"/, `"description": "收录 ${SITES.length} 个国内外 AI 视频创作平台，含真实报价与链接核验状态。"`);

// JSON-LD 的 ItemList 从 data.js 重建，避免新增站点后结构化数据与页面卡片脱节
html = html.replace(/(<script type="application\/ld\+json">)([\s\S]*?)(<\/script>)/g, (all, open, body, close) => {
  if (!body.includes('"ItemList"')) return all;
  const graph = JSON.parse(body);
  const nodes = graph["@graph"] || [graph];
  const il = nodes.find(o => o["@type"] === "ItemList");
  if (!il) return all;
  const list = SITES.filter(s => s.u);
  il.numberOfItems = list.length;
  il.itemListElement = list.map((s, i) => ({
    "@type": "ListItem",
    position: i + 1,
    item: { "@type": "SoftwareApplication", name: s.n, applicationCategory: "MultimediaApplication", operatingSystem: "Web", url: "https://" + s.u }
  }));
  return open + "\n" + JSON.stringify(graph, null, 1) + "\n" + close;
});

fs.writeFileSync(path.join(dir, "public", "index.html"), html, "utf8");
// 同步一份 data.js 到站点根，供首页脚本与 ⌘K 读取（源文件在仓库根，public/ 才是部署目录）
fs.copyFileSync(path.join(dir, "data.js"), path.join(dir, "public", "data.js"));
console.log("prerendered:", SITES.length, "sites;", html.length, "bytes");
