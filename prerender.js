/**
 * 预渲染（中文首页）：把侧边栏、移动端控件、全部工具列表行、7 日更新条、横向算账条写进 index.html 静态源码，
 * 让不执行 JS 的爬虫也能读到完整内容；JS 只做显示/隐藏与交互增强。
 * 用法：node prerender.js（改完 data.js / 价格后重跑；随后跑 build-detail.js、build-site.js、scripts/build-md.mjs）
 */
const fs = require("fs");
const path = require("path");

const dir = __dirname;
global.window = {};
require(path.join(dir, "data.js"));
require(path.join(dir, "detail-data.js"));
require(path.join(dir, "content-en.js"));
require(path.join(dir, "data", "sponsors.js"));
const wb = require(path.join(dir, "workbench-lib.js"));
const { cleanHtml } = require(path.join(dir, "clean-urls.js"));
const { assertClean } = require(path.join(dir, "guard.js"));
const SITES = window.SITES;
const CATS = window.CATS;
const SCENES = window.SCENES || [];
const PRICE = require(path.join(dir, "price-data.js"));
const SPONSORS = window.SPONSORS || {};
const card = require(path.join(dir, "card-lib.js"))({ PRICE, EN: window.EN, DETAIL: window.DETAIL || {}, pinned: { zh: ((SPONSORS.zh || {}).pinned || []), en: ((SPONSORS.en || {}).pinned || []) } });

let html = fs.readFileSync(path.join(dir, "public", "index.html"), "utf8");

const esc = s => String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const isOk = s => !!s.u && s.v !== "unchecked";
const count = id => SITES.filter(s => s.c === id).length;

const cnN = SITES.filter(s => (s.rg || "cn") === "cn").length;
const intlN = SITES.filter(s => s.rg === "intl").length;
const okN = SITES.filter(isOk).length;
const offerN = SITES.filter(s => s.of).length;


/* 横向双层凹槽算账条：上半行 场景 Tabs + 倍率滑块 + 货币切换 + 完整测算器；下半行 3 列 Top3 结果（默认场景 0 / 2.5× / CNY） */
function fmt(v) { return "¥" + Math.round(v).toLocaleString("en-US"); }
function rate(ps) { return ps[1] > ps[0] ? "¥" + ps[0] + "–" + ps[1] + "/秒" : "¥" + ps[0] + "/秒"; }
function secText(sc, mult) { return String(Math.round(sc.sec * mult * 10) / 10); }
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
    return `<a class="cr${i === 0 ? " top" : ""}" href="${esc(r.it.href)}"><span class="cr-n">${esc(nm)}</span><span class="cr-d${i === 0 ? " low" : " up"}">${delta}</span><span class="cr-t">${total}</span><span class="cr-p">${esc(rate(r.it.ps))} × ${secText(sc, mult)} 秒</span></a>`;
  }).join("");
  return `<div class="calc-inner">` +
    `<div class="calc-top">` +
    `<div class="calc-tabs" role="tablist" aria-label="3 秒场景算账">${tabs}</div>` +
    `<div class="calc-ctrl"><label for="retryRange">抽卡倍率</label><input id="retryRange" type="range" min="1" max="5" step="0.5" value="2.5" style="--pct:37.5%" aria-label="抽卡倍率"><output>2.5×</output></div>` +
    `<span class="cur-seg" role="group" aria-label="货币"><button type="button" class="on" data-cur="CNY">CNY ¥</button><button type="button" data-cur="USD">USD $</button></span>` +
    `<a class="calc-more" href="pricing.html">完整测算器 →</a>` +
    `</div>` +
    `<div class="calc-results" data-calc-results>${rowsHtml}</div>` +
    `</div>`;
}

/* 7 日更新条：紧凑单行，按事件去重（Seedance 2.6 / Muse Video 2 / Kling 4.5 Preview 各一条） */
const recent = (window.pickUpdates ? window.pickUpdates(3) : SITES.filter(s => s.lu).slice(0, 3));
const radarHtml =
  `<div class="radar-wrap" data-radar>
  <div class="radar radar-row" data-radar-list><span class="rl"><span class="rd-dot"></span>7 日更新</span>${recent.map(s =>
    `<div class="rd-item" data-upd="${s.lu.date}"><span class="rd-dot"></span><time>${s.lu.date.slice(5)}</time><b class="rd-nm">${esc(s.n)}</b><span class="rd-tx">${esc(s.lu.zh)}</span></div>`).join("")}</div>
  <div class="radar" data-radar-fallback hidden><span class="rl">最新核验单秒成本</span><span class="rd-item"><span class="rd-tx">MAGI-2 ¥0.5/秒（1080p）</span></span><span class="rd-item"><span class="rd-tx">Seedance 2.6 Flash ¥0.6/秒（720p）</span></span><span class="rd-item"><span class="rd-tx">可灵 API ¥0.6–1.2/秒</span></span></div>
</div>`;

const PINNED_ZH = (SPONSORS.zh || {}).pinned || [];
const affActive = s => !!(s.affApproved || (s.affUrl && String(s.affUrl).trim()) || (s.a && String(s.a).trim()));
/* 已获批联盟工具置顶顺序（1–9 位），优先级高于国内地区加权；单价最低 / 最近更新排序不受影响 */
const AFF_ORDER = ["WaveSpeedAI", "Pollo AI", "getimg.ai", "Creatify", "Higgsfield", "OpusClip", "Vocuno", "Fish Audio", "AKOOL", "OpenArt", "Mureka"];
const affRank = s => affActive(s) ? (AFF_ORDER.indexOf(s.n) >= 0 ? AFF_ORDER.indexOf(s.n) + 1 : 99) : 100;
function pinFirst(list, pins) {
  return list.map((s, i) => ({ s, i })).sort((a, b) => {
    const ra = affRank(a.s), rb = affRank(b.s);
    if (ra !== rb) return ra - rb;
    const pa = (a.s.sponsored || pins.indexOf(a.s.n) !== -1) ? 1 : 0, pb = (b.s.sponsored || pins.indexOf(b.s.n) !== -1) ? 1 : 0;
    if (pa !== pb) return pb - pa;
    const ca = (a.s.rg || "cn") === "cn" ? 0 : 1, cb = (b.s.rg || "cn") === "cn" ? 0 : 1;
    if (ca !== cb) return ca - cb;
    return a.i - b.i;
  }).map(x => x.s);
}
const ALL_ZH = pinFirst(SITES, PINNED_ZH);
const sections = `
  <section class="sec" data-sec="all" id="sec-all">
    <div class="sec-hd">
      <span class="idx">01</span>
      <h2>全部工具</h2>
      <span class="nt">六大分类 · 默认推荐排序（已获批联盟工具置顶）</span>
      <span class="cnt" data-cnt="all">${SITES.length} 个站点</span>
    </div>
    <div class="grid">${ALL_ZH.map(s => card(s, "zh", "")).join("")}
    </div>
  </section>`;

function wrap(tag, content) {
  const re = new RegExp(`<!--PRERENDER_${tag}-->[\\s\\S]*?<!--/PRERENDER_${tag}-->`);
  if (!re.test(html)) throw new Error("marker missing: " + tag);
  return html.replace(re, `<!--PRERENDER_${tag}-->${content}<!--/PRERENDER_${tag}-->`);
}

html = wrap("SIDEBAR", wb.sidebarHTML("zh", ""));
html = wrap("MTOP", wb.mobileTopHTML("zh", ""));
html = wrap("LANG", wb.langSwitchHTML("zh", ""));
html = wrap("SPONSOR", wb.sponsorBarHTML("zh"));
html = wrap("SUBDLG", wb.submitDialogHTML("zh"));
html = wrap("SPONSORDLG", wb.sponsorDialogHTML("zh"));
html = wrap("TOOLBAR", wb.toolbarHTML("zh"));
html = wrap("MOBILE", wb.mobileControlsHTML("zh"));
const FX_RATE = 6.7, LOW_480 = 0.3, LOW_1080 = 0.5, HERO_MULT = 2.5;
const heroSec = (SCENES[0] && SCENES[0].sec) || 180;
const yuan = v => "¥" + Math.round(v).toLocaleString("en-US");
const yuanRate = v => "¥" + (Math.abs(v - Math.round(v)) < 1e-9 ? String(v) : v.toFixed(1));
const heroSummary = `当前最低单秒价：HappyWan 480p ${yuanRate(LOW_480)}/秒起（1080p 最低 MAGI-2 ${yuanRate(LOW_1080)}/秒）。3 分钟（${heroSec} 秒）成片：最低档 1× 约 ${yuan(LOW_480 * heroSec)}、${HERO_MULT}× 重试约 ${yuan(LOW_480 * heroSec * HERO_MULT)}；1080p 最低档 1× 约 ${yuan(LOW_1080 * heroSec)}、${HERO_MULT}× 重试约 ${yuan(LOW_1080 * heroSec * HERO_MULT)}。`;
html = wrap("HERO", `<div class="calc-hero" id="heroCalc" data-hero-calc aria-label="3 秒场景算账">${calcHTML()}</div><p class="note" data-calc-summary>${heroSummary} 音频工具另按分钟 / 每首 / 每千字符计费。<a href="pricing"><b>查看完整价格对照与测算 →</b></a></p>`);
html = wrap("RADAR", radarHtml);
html = wrap("SECTIONS", `<div id="sections">${sections}</div>`);

// 文案里的数量与数据同步
html = html.replace(/(id="giftN">)[^<]*(<\/span>)/, `$1 (${offerN})$2`);
html = html.replace(/<title>[^<]*<\/title>/, `<title>AI 视频与音频创作平台导航｜${SITES.length} 个 AI 短剧 / 漫剧 / 音频工具（国内 + 海外）- aividcost</title>`);
html = html.replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="收录 ${SITES.length} 个 AI 视频与音频创作平台：即梦、可灵、海螺、Seko、纳米漫剧流水线、Runway、LTX Studio、Suno、ElevenLabs 等，国内 ${cnN} 家 + 海外 ${intlN} 家，分模型层、一站式短剧平台、工业流水线、轻量成片、单点工具、AI 音频与音乐六类，标注真实报价与免费额度。">`);
if (!/<meta http-equiv="content-language"/i.test(html)) {
  html = html.replace(/<meta charset="UTF-8">/i, '<meta charset="UTF-8">\n<meta http-equiv="content-language" content="zh-CN">');
}
html = html.replace(/<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="AI 视频与音频创作平台导航｜${SITES.length} 个 AI 短剧 / 漫剧 / 音频工具">`);
html = html.replace(/<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="国内 ${cnN} 家 + 海外 ${intlN} 家，按模型层、一站式平台、工业流水线、轻量成片、单点工具、AI 音频与音乐六类收录，标注真实报价与免费额度。">`);
html = html.replace(/<meta name="twitter:description" content="[^"]*">/, `<meta name="twitter:description" content="${SITES.length} 个 AI 视频创作平台，国内 + 海外，带报价与核验状态。">`);
html = html.replace(/"description": "收录 \d+ 个国内外 AI 视频创作平台[^"]*"/, `"description": "收录 ${SITES.length} 个国内外 AI 视频创作平台，含真实报价与链接核验状态。"`);

// JSON-LD 的 ItemList 从 data.js 重建，避免新增站点后结构化数据与页面卡片脱节；同时补齐 Organization 节点
html = html.replace(/(<script type="application\/ld\+json">)([\s\S]*?)(<\/script>)/g, (all, open, body, close) => {
  if (!body.includes('"ItemList"')) return all;
  const graph = JSON.parse(body);
  const nodes = graph["@graph"] || [graph];
  const il = nodes.find(o => o["@type"] === "ItemList");
  if (!il) return all;
  const list = ALL_ZH.filter(s => s.u);
  il.numberOfItems = list.length;
  il.itemListElement = list.map((s, i) => ({
    "@type": "ListItem",
    position: i + 1,
    item: { "@type": "SoftwareApplication", name: s.n, applicationCategory: "MultimediaApplication", operatingSystem: "Web", url: /^https?:\/\//i.test(s.u) ? s.u : "https://" + s.u }
  }));
  if (!nodes.some(o => o["@type"] === "Organization")) {
    nodes.unshift({
      "@type": "Organization",
      "@id": "https://aividcost.com/#organization",
      "name": "aividcost",
      "url": "https://aividcost.com/",
      "logo": { "@type": "ImageObject", "url": "https://aividcost.com/favicon.svg" },
      "email": "hello@aividcost.com",
      "description": "中英双语 AI 视频与音频创作工具目录：人工核对单秒 / 按首 / 每千字符定价、免费额度、API 计费与避坑说明。"
    });
  }
  return open + "\n" + JSON.stringify(graph, null, 1) + "\n" + close;
});

const finalHtml = cleanHtml(html);
assertClean("index.html", finalHtml);
fs.writeFileSync(path.join(dir, "public", "index.html"), finalHtml, "utf8");
// 同步一份脱敏 data.js 到站点根，供首页脚本与 ⌘K 读取（源文件在仓库根，public/ 才是部署目录）
// 去掉联盟内部字段（affUrl / affApproved），客户端渲染只依赖 data-aff 属性与 search-index 的 "a" 字段。
const publicData = fs.readFileSync(path.join(dir, "data.js"), "utf8")
  .replace(/,\s*(?:affUrl|affApproved|"affUrl"|"affApproved")\s*:\s*(?:"[^"]*"|true|false)/g, "");
assertClean("public/data.js", publicData);
fs.writeFileSync(path.join(dir, "public", "data.js"), publicData, "utf8");
console.log("prerendered:", SITES.length, "sites;", html.length, "bytes");
