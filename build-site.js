/**
 * 双站（zh 根目录 + /en/ 镜像）页面构建：node build-site.js
 * 生成：5 分类页、Seedance 集群（3 页×2 语言）、3 工作流×2、合规 4 页+提交页 ×2、
 *      英文首页、英文价格页、2 篇英文 VS/平替页；并重写 sitemap.xml（含 hreflang）。
 * 前置：data.js / detail-data.js / content-en.js / content-pages.js
 */
const fs = require("fs");
const path = require("path");
const dir = __dirname;
global.window = {};
require(path.join(dir, "data.js"));
require(path.join(dir, "detail-data.js"));
require(path.join(dir, "content-en.js"));
require(path.join(dir, "content-pages.js"));
require(path.join(dir, "data", "sponsors.js"));

const SITES = window.SITES, CATS = window.CATS, DETAIL = window.DETAIL;
const EN = window.EN, PAGES = window.PAGES;
const DOM = "https://aividcost.com";
const PRICE = require(path.join(dir, "price-data.js"));
const makeCard = require(path.join(dir, "card-lib.js"));
const wb = require(path.join(dir, "workbench-lib.js"));
const { cleanHtml } = require(path.join(dir, "clean-urls.js"));
const { assertClean } = require(path.join(dir, "guard.js"));
const { GUIDES: AUDIO_GUIDES, renderGuide: renderAudioGuide } = require(path.join(dir, "audio-guides.js"));
const { GUIDES: VIDEO_GUIDES, renderVideoGuide, videoGuideJsonLd } = require(path.join(dir, "video-guides.js"));

const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const S = SITES;
const byName = Object.fromEntries(SITES.map(s => [s.n, s]));
const CAT_SLUG = { model: "models", onestop: "all-in-one", industrial: "pipeline", light: "lightweight", single: "specialized", audio: "audio-music" };
const DETAILS = Object.keys(DETAIL);
const hasDetail = n => !!DETAIL[n];
const cnN = SITES.filter(s => (s.rg || "cn") === "cn").length;
const intlN = SITES.filter(s => s.rg === "intl").length;
const SPONSORS = window.SPONSORS || {};
const cardHTML = makeCard({ PRICE, EN, DETAIL, pinned: { zh: ((SPONSORS.zh || {}).pinned || []), en: ((SPONSORS.en || {}).pinned || []) } });
const PINNED_EN = (SPONSORS.en || {}).pinned || [];
const PINNED_ZH = (SPONSORS.zh || {}).pinned || [];
const affActive = s => !!(s.affApproved || (s.affUrl && String(s.affUrl).trim()) || (s.a && String(s.a).trim()));
/* 已获批联盟工具置顶顺序（中英文统一 1–11 位） */
const AFF_ORDER = ["WaveSpeedAI", "Pollo AI", "getimg.ai", "Creatify", "Higgsfield", "OpusClip", "Vocuno", "Fish Audio", "AKOOL", "OpenArt", "Mureka"];
const affRank = s => affActive(s) ? (AFF_ORDER.indexOf(s.n) >= 0 ? AFF_ORDER.indexOf(s.n) + 1 : 99) : 100;
function pinFirstEn(list, catLead) {
  return list.map((s, i) => ({ s, i })).sort((a, b) => {
    if (catLead) {
      const la = a.s.n === catLead ? 0 : 1, lb = b.s.n === catLead ? 0 : 1;
      if (la !== lb) return la - lb;
    }
    const ra = affRank(a.s), rb = affRank(b.s);
    if (ra !== rb) return ra - rb;
    const pa = (a.s.sponsored || PINNED_EN.indexOf(a.s.n) !== -1) ? 1 : 0, pb = (b.s.sponsored || PINNED_EN.indexOf(b.s.n) !== -1) ? 1 : 0;
    if (pa !== pb) return pb - pa;
    return a.i - b.i;
  }).map(x => x.s);
}
function pinFirstZh(list, catLead) {
  return list.map((s, i) => ({ s, i })).sort((a, b) => {
    if (catLead) {
      const la = a.s.n === catLead ? 0 : 1, lb = b.s.n === catLead ? 0 : 1;
      if (la !== lb) return la - lb;
    }
    const ra = affRank(a.s), rb = affRank(b.s);
    if (ra !== rb) return ra - rb;
    const pa = (a.s.sponsored || PINNED_ZH.indexOf(a.s.n) !== -1) ? 1 : 0, pb = (b.s.sponsored || PINNED_ZH.indexOf(b.s.n) !== -1) ? 1 : 0;
    if (pa !== pb) return pb - pa;
    const ca = (a.s.rg || "cn") === "cn" ? 0 : 1, cb = (b.s.rg || "cn") === "cn" ? 0 : 1;
    if (ca !== cb) return ca - cb;
    return a.i - b.i;
  }).map(x => x.s);
}

// 英文页：面向全球、支持英文界面与国际支付的工具排第一排，其余海外站次之，仅国内版最后；组内保持原顺序
const EN_GLOBAL_FIRST = ["Runway", "可灵 AI", "海螺 AI", "即梦", "Vidu", "Luma Dream Machine", "Pika", "Google Veo 3.1 / Flow", "Muse", "Higgsfield", "Krea", "LTX Studio", "Kavel AI", "CapCut", "WaveSpeedAI", "OpenArt", "getimg.ai", "Creatify"];
function orderEn(list) {
  const rank = s => { const i = EN_GLOBAL_FIRST.indexOf(s.n); return i >= 0 ? i : (s.rg === "intl" ? 1000 : 2000); };
  return list.map((s, i) => ({ s, i })).sort((a, b) => rank(a.s) - rank(b.s) || a.i - b.i).map(x => x.s);
}


const pageUrlPath = (p) => (p === "index.html" ? "" : p.endsWith("/index.html") ? p.slice(0, -10) : p.replace(/\.html$/, ""));
const absUrl = (p) => `${DOM}/${pageUrlPath(p)}`;

const LOGO_SVG = `<svg class="brand-icon" width="28" height="28" viewBox="0 0 32 32" fill="none" aria-hidden="true"><rect x="1" y="1" width="30" height="30" rx="8" fill="#111113" stroke="rgba(255,255,255,0.14)" stroke-width="1"/><path d="M11.2 8.4C11.2 7.3 12.4 6.6 13.3 7.2L23.2 13.4C24.1 14 24.1 15.2 23.2 15.8L13.3 22C12.4 22.6 11.2 21.9 11.2 20.8V8.4Z" fill="#FAFAFA"/><rect x="6.5" y="17" width="19" height="5" rx="1" fill="#111113"/><rect x="7.5" y="18" width="17" height="3.2" rx="0.8" fill="#10B981"/><path d="M10 18V19.5M12.5 18V19M15 18V19.7M17.5 18V19M20 18V19.5M22.5 18V19" stroke="#111113" stroke-width="1.1" stroke-linecap="square"/></svg>`;
const MAG_SVG = `<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="7" cy="7" r="4.6"/><path d="M10.4 10.4L14 14"/></svg>`;

function topbar(lang, pre, active, otherHref, searchN) {
  const t = lang === "zh";
  const home = pre + (t ? "index.html" : "en/index.html");
  const pricing = pre + (t ? "pricing.html" : "en/pricing.html");
  const seed = pre + (t ? "seedance/index.html" : "en/seedance/index.html");
  return `<header class="hd"><div class="wrap hd-in">
  <a class="brand-logo" href="${home}" aria-label="aividcost home">${LOGO_SVG}<span class="brand-wordmark">aivid<span class="brand-accent">cost</span></span></a>
  <nav class="nav" aria-label="${t ? "主导航" : "Primary"}">
    <a href="${pricing}"${active === "pricing" ? ' class="on" aria-current="page"' : ""}>${t ? "比价" : "Pricing"}</a>
    <a href="${seed}"${active === "seedance" ? ' class="on"' : ""}>Seedance</a>
  </nav>
  <span class="sp"></span>
  <button type="button" class="cmdk-btn" data-cmdk aria-label="${t ? "打开搜索面板" : "Open command palette"}">${MAG_SVG}<span class="ct">${t ? "搜索 " + searchN + " 个平台…" : "Search " + searchN + " tools…"}</span><kbd data-cmdk-kbd>Ctrl K</kbd></button>
  <a class="lng" href="${otherHref}" data-lang-switch>${t ? "EN" : "中文"}</a>
</div></header>`;
}

function footBlock(lang, pre) {
  const t = lang === "zh";
  const items = t ? [
    ["独立人工核验", "价格与免费额度按官网公开页逐项核对，链接分「已核验 / 未检测 / 待核验」三态，不售卖排名。"],
    ["更新节奏", "Seedance 2.6 / 3.0 等版本变动 24 小时内更新；价格核对日期标注在每张卡片与价格页。"],
    ["零折扣码", "本站不放任何伪造折扣码或倒计时，所有新人福利均指向目标官网官方活动页。"]
  ] : [
    ["Independent checks", "Pricing and free tiers are checked against official pages. Links carry three states: Verified / Unchecked / Pending. Ranking is not for sale."],
    ["Update cadence", "Version and price changes such as Seedance 2.6 / 3.0 are updated within 24 hours; check dates are stamped on every card and pricing table."],
    ["No fake codes", "No invented discount codes or fake countdowns. Every signup perk points to the destination's own official page."]
  ];
  const disc = t
    ? "<b>联盟披露（FTC）：</b>本站部分外链为联盟推广链接。您通过链接注册或购买，我们可能获得佣金，不影响您的支付价格；「推荐」排序会优先展示已合作工具，「最低价 / 最近更新」排序、核验状态、单价与「避坑」说明保持独立。"
    : "<b>Affiliate disclosure (FTC):</b> Some outbound links on this site are affiliate links. If you sign up or purchase through them we may earn a commission, at no extra cost to you. The Recommended sort may place partner tools first; the Lowest price / Recently updated sorts, verification status, rates and Watch out notes stay independent.";
  const links = (t
    ? [["关于", "about.html"], ["隐私", "privacy.html"], ["免责声明", "disclaimer.html"], ["联系", "contact.html"], ["提交工具", "submit.html"], ["商务合作", "media-kit.html"]]
    : [["About", "en/about.html"], ["Privacy", "en/privacy.html"], ["Disclaimer", "en/disclaimer.html"], ["Contact", "en/contact.html"], ["Submit", "en/submit.html"], ["Partnership", "en/media-kit.html"]]
  ).map(([x, h]) => (h === "media-kit.html" || h === "en/media-kit.html") ? `<button type="button" data-open-sponsor>${x}</button>` : `<a href="${pre}${h}">${x}</a>`).join("");
  const checked = t
    ? "价格核对 2026-12-19 · 链接巡检 2026-12-19 · 汇率基准 1 USD = 6.7 CNY · 收录不等于推荐。"
    : "Prices checked 2026-12-19 · Links checked 2026-12-19 · FX baseline 1 USD = 6.7 CNY · Listing is not an endorsement.";
  return `<footer class="ft">
  <div class="ft-note">${items.map(([b, s]) => `<div class="fn"><b>${b}</b><span>${s}</span></div>`).join("")}</div>
  <p class="ft-disc">${disc}</p>
  <p>${checked}</p>
  <div class="fl">${links}</div>
  <p class="ft-mail"><span>${t ? "联络" : "Contact"}：</span><a href="mailto:hello@aividcost.com">hello@aividcost.com</a><span>·</span><a href="mailto:partners@aividcost.com">partners@aividcost.com</a></p>
</footer>`;
}

function clipText(s, max) {
  const t = String(s || "").trim();
  if (t.length <= max) return t;
  const cut = t.slice(0, max);
  const sp = cut.lastIndexOf(" ");
  return (sp > max * 0.7 ? cut.slice(0, sp) : cut).replace(/[,;:\-–—\s]+$/, "");
}
function headMeta(p) {
  const title = clipText(p.title, 65);
  const desc = clipText(p.desc, 160);
  const url = absUrl(p.path);
  let hreflang = "";
  if (p.alt) {
    if (p.alt.zh) hreflang += `<link rel="alternate" hreflang="zh-CN" href="${absUrl(p.alt.zh)}">\n`;
    if (p.alt.en) hreflang += `<link rel="alternate" hreflang="en" href="${absUrl(p.alt.en)}">\n`;
    hreflang += `<link rel="alternate" hreflang="x-default" href="${absUrl(p.alt.en || p.alt.zh)}">\n`;
  }
  return `<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta http-equiv="content-language" content="${p.lang === "zh" ? "zh-CN" : "en"}">
<link rel="canonical" href="${url}">
${hreflang}<meta name="robots" content="index,follow,max-image-preview:large">
<meta name="theme-color" content="#F3F3F5">
<link rel="icon" type="image/svg+xml" href="/favicon.svg">
<meta property="og:type" content="${p.ogtype || "website"}">
<meta property="og:site_name" content="aividcost">
<meta property="og:locale" content="${p.lang === "zh" ? "zh_CN" : "en_US"}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${DOM}/assets/og/${p.og || "default"}-${p.lang}.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(desc)}">
<meta name="twitter:image" content="${DOM}/assets/og/${p.og || "default"}-${p.lang}.png">
${(p.jsonld || []).map(j => `<script type="application/ld+json">\n${JSON.stringify(j, null, 1)}\n</script>`).join("\n")}`;
}

function shell(p, body, pre) {
  const t = p.lang === "zh";
  const otherLang = t ? "en" : "zh";
  const otherHref = p.alt && p.alt[otherLang] ? pre + p.alt[otherLang] : (t ? pre + "en/index.html" : pre + "index.html");
  const geo = t
    ? { msg: "检测到您的浏览器语言为英文，是否切换至英文版？", btn: "Switch to English", no: "无需切换" }
    : { msg: "It looks like your browser is in Chinese. Switch to 中文?", btn: "切换到中文", no: "Dismiss" };
  if (p.appShell) {
    return `<!DOCTYPE html>
<html lang="${t ? "zh-CN" : "en"}">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
${headMeta(p)}
<link rel="stylesheet" href="/assets/css/ds.css?v=14">
</head>
<body class="app-body">
<div class="shell" id="shell">
${wb.sidebarHTML(p.lang, pre)}
<div class="main" id="main">
${wb.mobileTopHTML(p.lang, pre)}
<main class="work" id="top">
${body}
</main>
</div>
</div>
<div id="geobanner" class="geo-banner" hidden data-lang="${p.lang}" data-msg="${esc(geo.msg)}" data-btn="${esc(geo.btn)}" data-no="${esc(geo.no)}"></div>
<div class="tip" id="tip" role="tooltip"></div>
<div class="sb-tip" id="sbTip" role="tooltip"></div>
${wb.submitDialogHTML(p.lang)}
${wb.sponsorDialogHTML(p.lang)}
<script src="${pre}data.js" defer></script>
<script src="${pre}assets/js/search-index.js" defer></script>
<script src="${pre}assets/js/app.js" defer></script>
</body>
</html>`;
  }
  return `<!DOCTYPE html>
<html lang="${t ? "zh-CN" : "en"}">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
${headMeta(p)}
<link rel="stylesheet" href="/assets/css/ds.css?v=14">
</head>
<body>
${topbar(p.lang, pre, p.active || "", otherHref, SITES.length)}
<main class="wrap${p.narrow ? " narrow" : ""}">
${body}
${p.noFooter ? "" : footBlock(p.lang, pre)}
</main>
<div id="geobanner" class="geo-banner" hidden data-lang="${p.lang}" data-msg="${esc(geo.msg)}" data-btn="${esc(geo.btn)}" data-no="${esc(geo.no)}"></div>
<div class="tip" id="tip" role="tooltip"></div>
${wb.submitDialogHTML(p.lang)}
${wb.sponsorDialogHTML(p.lang)}
<script src="${pre}data.js" defer></script>
<script src="${pre}assets/js/search-index.js" defer></script>
<script src="${pre}assets/js/app.js" defer></script>
</body>
</html>`;
}


function write(p, html) { const clean = cleanHtml(html); assertClean(p, clean); fs.mkdirSync(path.dirname(path.join(dir, "public", p)), { recursive: true }); fs.writeFileSync(path.join(dir, "public", p), clean, "utf8"); out.push(p); }
const out = [];
function build(p) { write(p.path, shell(p, p.body(p.pre || "../".repeat(p.path.split("/").length - 1)), p.pre || "../".repeat(p.path.split("/").length - 1))); }

/* ---------------- category pages ---------------- */
CATS.forEach(c => {
  /* 单点补位工具 / Single-step Tools 分类：AKOOL 固定置首；其余分类与全站推荐维持统一 AFF_ORDER */
  const catLead = c.id === "single" ? "AKOOL" : "";
  const list = pinFirstZh(SITES.filter(s => s.c === c.id), catLead);
  const listEn = pinFirstEn(orderEn(SITES.filter(s => s.c === c.id)), catLead);
  const slug = CAT_SLUG[c.id];
  const zh = {
    lang: "zh", path: `category/${slug}.html`, og: "default", ogtype: "website",
    alt: { zh: `category/${slug}.html`, en: `en/category/${slug}.html` },
    title: `${c.name}：${list.length} 个平台收录与选型｜aividcost`,
    desc: `${c.name}共 ${list.length} 个：${list.slice(0, 5).map(s => s.n).join("、")} 等。${c.note}。含定价、适用与不适用的客观说明。`,
    jsonld: [{ "@context": "https://schema.org", "@type": "CollectionPage", "name": c.name, "url": DOM + `/category/${slug}.html`, "inLanguage": "zh-CN", "isPartOf": { "@id": DOM + "/#website" }, "mainEntity": { "@type": "ItemList", "numberOfItems": list.length, "itemListElement": list.map((s, i) => ({ "@type": "ListItem", "position": i + 1, "name": s.n })) } }],
    body: pre => `
<nav class="crumb"><a href="${pre}index.html">首页</a> / <span>${esc(c.name)}</span></nav>
<header class="hero"><h1>${esc(c.name)}</h1><p class="lead">${esc(c.note)}。共 <b>${list.length}</b> 个平台，按收录顺序排列。</p></header>
<section class="sec"><div class="grid">${list.map(s => cardHTML(s, "zh", pre)).join("")}</div></section>
<section><h2>相关阅读</h2><div class="rel"><a href="${pre}index.html">全部 ${SITES.length} 个平台 →</a><a href="${pre}pricing.html">价格对照 →</a><a href="${pre}seedance/index.html">Seedance 专题 →</a><a href="${pre}workflows/free-stack.html">三套工作流 →</a></div></section>`
  };
  build(zh);
  const en = {
    lang: "en", path: `en/category/${slug}.html`, og: "default", ogtype: "website",
    alt: { zh: `category/${slug}.html`, en: `en/category/${slug}.html` },
    title: `${EN.cats[c.id].name}: ${list.length} tools compared`,
    desc: `${EN.cats[c.id].name} — ${listEn.length} tools including ${listEn.slice(0, 5).map(s => (EN.tools[s.n] || {}).n || s.n).join(", ")}. Pricing, strengths and who each is not for.`,
    jsonld: [{ "@context": "https://schema.org", "@type": "CollectionPage", "name": EN.cats[c.id].name, "url": DOM + `/en/category/${slug}.html`, "inLanguage": "en", "mainEntity": { "@type": "ItemList", "numberOfItems": list.length, "itemListElement": listEn.map((s, i) => ({ "@type": "ListItem", "position": i + 1, "name": (EN.tools[s.n] || {}).n || s.n })) } }],
    body: pre => `
<nav class="crumb"><a href="${pre}en/index.html">Home</a> / <span>${esc(EN.cats[c.id].name)}</span></nav>
<header class="hero"><h1>${esc(EN.cats[c.id].name)}</h1><p class="lead">${esc(EN.cats[c.id].note)}. <b>${listEn.length}</b> tools in this layer.</p></header>
<section class="sec"><div class="grid">${listEn.map(s => cardHTML(s, "en", pre)).join("")}</div></section>
<section><h2>Keep reading</h2><div class="rel"><a href="${pre}en/index.html">All ${SITES.length} tools →</a><a href="${pre}en/pricing.html">Pricing comparison →</a><a href="${pre}en/seedance/index.html">Seedance hub →</a><a href="${pre}en/workflows/free-stack.html">Workflow stacks →</a></div></section>`
  };
  build(en);
});

/* ---------------- seedance cluster ---------------- */
function sLink(lang, pre, file) {
  const base = lang === "zh" ? "seedance/" : "en/seedance/";
  if (!file || file === "index.html") return pre + base;
  return pre + base + file.replace(/\.html$/, "") + "/";
}
function seedanceHub(lang, pre) {
  const T = PAGES.seedance[lang];
  const isZh = lang === "zh";
  return `
<nav class="crumb"><a href="${pre}${isZh ? "index.html" : "en/index.html"}">${isZh ? "首页" : "Home"}</a> / <span>Seedance</span></nav>
<header class="hero">
  <h1>${isZh ? "Seedance 是什么？" : "What is Seedance?"}</h1>
  <p class="lead">${esc(T.hero)}</p>
  <div class="meta"><span class="tag ac">${isZh ? "字节跳动 Seed" : "ByteDance Seed"}</span><span class="tag">${isZh ? "最新 2.6 · 3.0 预告" : "Latest 2.6 · 3.0 announced"}</span><span class="tag">${isZh ? "核对 2026-12-19" : "Checked 2026-12-19"}</span></div>
</header>
<section><div class="note"><b>${isZh ? "当前版本：" : "Current version:"}</b> ${isZh ? "Seedance 2.6 已于 2026-12-16 发布、12-18 上线 API（旗舰版与 Flash 两档）。3.0 仍处于开发中，官方口径为 2027 年初。" : "Seedance 2.6 was released on Dec 16, 2026 and its API went live on Dec 18 (flagship and Flash). 3.0 is still in development, officially expected in early 2027."} <a href="${sLink(lang, pre, "2-6.html")}"><b>${isZh ? "查看 Seedance 2.6 →" : "Seedance 2.6 details →"}</b></a> · <a href="${sLink(lang, pre, "3-0.html")}">${isZh ? "查看 Seedance 3.0 进展 →" : "Seedance 3.0 status →"}</a></div></section>
<section><h2>${isZh ? "版本演进" : "Version history"}</h2>
<div style="overflow-x:auto"><table><thead><tr><th>${isZh ? "版本" : "Version"}</th><th>${isZh ? "时间" : "Date"}</th><th>${isZh ? "要点" : "What changed"}</th></tr></thead><tbody>
${T.versions.map(v => `<tr><td><b>${esc(v[0])}</b></td><td class="num">${esc(v[1])}</td><td>${esc(v[2])}</td></tr>`).join("")}
</tbody></table></div></section>
<section><h2>${isZh ? "价格：每秒多少钱" : "Price: cost per second"}</h2><p>${esc(T.price)}</p>
<div class="cta"><a class="btn" href="${sLink(lang, pre, "2-6.html")}">${isZh ? "查看 Seedance 2.6 →" : "Seedance 2.6 details →"}</a><a class="btn ghost" href="${pre}${isZh ? "pricing.html" : "en/pricing.html"}">${isZh ? "完整价格对照 →" : "Full pricing table →"}</a></div></section>
<section><h2>${isZh ? "在哪里用" : "Where to use it"}</h2>
<div style="overflow-x:auto"><table><thead><tr><th>${isZh ? "入口" : "Entry"}</th><th>${isZh ? "说明" : "Notes"}</th></tr></thead><tbody>
${T.where.map(w => `<tr><td><b>${esc(w[0])}</b></td><td>${esc(w[1])}</td></tr>`).join("")}
</tbody></table></div></section>
<section><h2>${isZh ? "同价位替代" : "Same-budget alternatives"}</h2><p>${esc(T.alt)}</p>
${!isZh ? `<p class="note">Kling is the closest subscription-first rival. <a href="${pre}en/vs/seedance-vs-kling">See the full Seedance vs Kling price comparison →</a></p>` : `<p class="note">英文深度对比：<a href="${pre}en/vs/seedance-vs-kling">Seedance vs Kling 英文定价对比</a>（英文深度对比）· <a href="${pre}en/seedance/2-6/">Seedance 2.6 英文定价专题</a>（英文深度对比）</p>`}
<div class="rel"><a href="${pre}${isZh ? "tools/kling-ai/" : "en/tools/kling-ai/"}">Kling 4.5 Preview</a><a href="${pre}${isZh ? "tools/runway/" : "en/tools/runway/"}">Runway</a><a href="${pre}${isZh ? "tools/jimeng/" : "en/tools/jimeng/"}">${isZh ? "即梦" : "Jimeng"}</a><a href="${sLink(lang, pre, "2-0.html")}">Seedance 2.0</a></div></section>
<section><h2>FAQ</h2><div class="faq">${T.faq.map(q => `<details><summary>${esc(q[0])}</summary><p>${esc(q[1])}</p></details>`).join("")}</div></section>`;
}
function seedance26(lang, pre) {
  const T = PAGES.seedance[lang].s26;
  const isZh = lang === "zh";
  return `
<nav class="crumb"><a href="${pre}${isZh ? "index.html" : "en/index.html"}">${isZh ? "首页" : "Home"}</a> / <a href="${sLink(lang, pre, "index.html")}">Seedance</a> / <span>2.6</span></nav>
<header class="hero"><h1>${esc(T.h1)}</h1>
<p class="lead">${esc(T.lead)}</p>
<div class="meta">${T.badges.map((b, i) => `<span class="tag${i === 0 ? " ok" : i === 3 ? "" : " ac"}">${esc(b)}</span>`).join("")}</div></header>
<section><h2>${isZh ? "核心参数与价格对照" : "Specs and pricing at a glance"}</h2>
<div style="overflow-x:auto"><table><thead><tr>${T.tableHead.map((h, i) => `<th${i ? ' class="num"' : ""}>${esc(h)}</th>`).join("")}</tr></thead><tbody>
${T.rows.map(r => `<tr><td><b>${esc(r[0])}</b></td><td>${esc(r[1])}</td><td>${esc(r[2])}</td></tr>`).join("")}
</tbody></table></div>
<div class="note">${isZh ? "价格来源：火山引擎方舟 / BytePlus ModelArk 公开刊例，核对于 2026-12-19。实际扣费以官方结算页为准。" : "Prices: Volcengine Ark and BytePlus ModelArk public list prices, checked 2026-12-19. Actual billing follows the official checkout."}</div></section>
<section><h2>${isZh ? "相对 2.5 的主要变化" : "What changed from 2.5"}</h2>
<ul style="margin:8px 0;padding-left:18px;color:var(--tx-2);line-height:1.85">${T.changes.map(c => `<li>${esc(c)}</li>`).join("")}</ul></section>
<section><h2>${isZh ? "一集 3 分钟要多少钱" : "What a 3-minute episode costs"}</h2><p>${esc(T.episode)}</p>
${!isZh ? `<p class="note">Deciding between Seedance 2.6 and its subscription-first rival? <a href="${pre}en/vs/seedance-vs-kling">See the full Seedance vs Kling price comparison →</a></p>` : `<p class="note">英文深度对比：<a href="${pre}en/vs/seedance-vs-kling">Seedance vs Kling 英文定价对比</a>（英文深度对比）· <a href="${pre}en/tools/jimeng/">Jimeng 英文详情页</a>（英文深度对比）</p>`}
<div class="note"><b>${isZh ? "工作流建议：" : "Workflow tips:"}</b> ${T.tips.map(esc).join(isZh ? " " : " ")}</div>
<div class="cta"><a class="btn" href="${pre}${isZh ? "pricing.html" : "en/pricing.html"}">${isZh ? "完整价格对照与测算 →" : "Full pricing table and calculator →"}</a><a class="btn ghost" href="${sLink(lang, pre, "2-5.html")}">${isZh ? "对比 Seedance 2.5" : "Compare Seedance 2.5"}</a></div></section>
<section id="sources"><h2>${isZh ? "已核验来源与各渠道报价" : "Verified sources & channel rates"}</h2>
<div style="overflow-x:auto"><table><thead><tr><th>${isZh ? "来源 / 渠道" : "Source / channel"}</th><th>${isZh ? "报价（每 720p / 1080p / 4K 或单秒）" : "Rate (720p / 1080p / 4K or per second)"}</th><th class="num">${isZh ? "核验日期" : "Checked"}</th></tr></thead><tbody>
${T.sources.map(r => `<tr><td><b>${esc(r[0])}</b></td><td>${esc(r[1])}</td><td class="num">${esc(r[2])}</td></tr>`).join("")}
</tbody></table></div>
<div class="note">${isZh ? "官方价以 BytePlus ModelArk 刊例为基准；WaveSpeedAI 为聚合渠道实价；OpenRouter / Yotta / Revana 在 2026-12-19 快照中只确认了路由，未抓到单秒价，按结账页为准，不做估算。" : "Official rates follow the BytePlus ModelArk list price; WaveSpeedAI is a live aggregator price. OpenRouter, Yotta and Revana were confirmed as routing options in the 2026-12-19 snapshot, but their per-second rates were not captured — check at checkout rather than trusting an estimate."}</div></section>
<section><h2>FAQ</h2><div class="faq">${T.faq.map(q => `<details${1 ? " open" : ""}><summary>${esc(q[0])}</summary><p>${esc(q[1])}</p></details>`).join("")}</div></section>
<section><div class="rel"><a href="${sLink(lang, pre, "index.html")}">← ${isZh ? "Seedance 总览" : "Seedance hub"}</a><a href="${sLink(lang, pre, "2-5.html")}">Seedance 2.5</a><a href="${sLink(lang, pre, "3-0.html")}">Seedance 3.0</a><a href="${pre}${isZh ? "pricing.html" : "en/pricing.html"}">${isZh ? "价格对照" : "Pricing"}</a></div></section>`;
}
function seedance30(lang, pre) {
  const T = PAGES.seedance[lang].s30;
  const isZh = lang === "zh";
  return `
<nav class="crumb"><a href="${pre}${isZh ? "index.html" : "en/index.html"}">${isZh ? "首页" : "Home"}</a> / <a href="${sLink(lang, pre, "index.html")}">Seedance</a> / <span>3.0</span></nav>
<header class="hero"><h1>${esc(T.h1)}</h1>
<p class="lead">${esc(T.lead)}</p>
<div class="meta">${T.badges.map((b, i) => `<span class="tag${i === 0 ? " warn" : i === 3 ? "" : " ac"}">${esc(b)}</span>`).join("")}</div></header>
<section><h2>${isZh ? "已确认与未公布" : "Confirmed vs not published"}</h2>
<div style="overflow-x:auto"><table><thead><tr><th style="width:26%">${esc(T.factsHead[0])}</th><th>${esc(T.factsHead[1])}</th></tr></thead><tbody>
${T.facts.map(r => `<tr><td><b>${esc(r[0])}</b></td><td>${esc(r[1])}</td></tr>`).join("")}
</tbody></table></div></section>
<section><h2>${isZh ? "现在想用 Seedance，怎么选" : "Need Seedance now? What to use instead"}</h2>
<p>${isZh ? "Seedance 3.0 发布前，可用版本为 Seedance 2.6 与 2.6 Flash（2026-12-16 发布，12-18 上线 API）。现在积累的提示词、参考图与工作流在 3.0 发布后仍可复用，不必为等待新版本停工。" : "Until Seedance 3.0 ships, the available versions are Seedance 2.6 and 2.6 Flash (released Dec 16, 2026; API live Dec 18). Prompts, reference images and workflows built now carry over when 3.0 arrives, so there is no reason to stop production while waiting."}</p>
<div class="rel"><a href="${sLink(lang, pre, "2-6.html")}">${isZh ? "Seedance 2.6（最新版本）→" : "Seedance 2.6 (latest version) →"}</a><a href="${pre}${isZh ? "pricing.html" : "en/pricing.html"}">${isZh ? "单秒成本与 3 分钟测算 →" : "Per-second costs and 3-minute budget →"}</a><a href="${sLink(lang, pre, "index.html")}">${isZh ? "Seedance 版本总览 →" : "Seedance version history →"}</a></div></section>
<section><h2>FAQ</h2><div class="faq">${T.faq.map(q => `<details><summary>${esc(q[0])}</summary><p>${esc(q[1])}</p></details>`).join("")}</div></section>`;
}
function seedanceVersion(lang, pre, ver) {
  const isZh = lang === "zh";
  const T = PAGES.seedance[lang];
  if (ver === "2-5") {
    const S = T.s25;
    const ep = isZh
      ? "按约 ¥3.74/秒（旧快照）算，3 分钟（180 秒）约 ¥673；按 2.5 次重试约 ¥1,683。作为对比：Seedance 2.6 Flash 1080p ¥1.2/秒（3 分钟约 ¥216），2.6 旗舰版 1080p ¥3.7/秒（约 ¥666），HappyWan 480p 起 ¥0.3/秒，MAGI-2 1080p ¥0.5/秒。"
      : "At about $0.56/s (legacy snapshot, converted from CNY at 6.7) a 3-minute (180s) episode costs about $101; with 2.5× retries about $252. For comparison: Seedance 2.6 Flash 1080p is ~$0.204/s (~$37 per 3 minutes), the 2.6 flagship 1080p is ~$0.622/s (~$112), HappyWan starts at $0.05/s (480p) and MAGI-2 is ~$0.075/s at 1080p.";
    const priceLine = isZh ? "按 token 计费，约 ¥3.74/秒（30 秒约 ¥37.4）" : "Token-billed, about $0.56/sec (converted from ~CNY 3.74/s at 6.7; legacy snapshot); 30s ≈ $17";
    const whereLine = isZh ? "即梦、火山引擎方舟（BytePlus ModelArk）、LibTV" : "Jimeng, BytePlus ModelArk / Volcengine Ark, LibTV";
    return `
<nav class="crumb"><a href="${pre}${isZh ? "index.html" : "en/index.html"}">${isZh ? "首页" : "Home"}</a> / <a href="${sLink(lang, pre, "index.html")}">Seedance</a> / <span>2.5</span></nav>
<header class="hero"><div class="note" style="margin-top:0"><b>${isZh ? "2.6 已发布：" : "2.6 is out:"}</b> ${isZh ? "2026-12-16 发布旗舰版与 2.6 Flash，取消 480p，旗舰版支持原生 4K；国内刊例价与 2.5 持平。" : "Released Dec 16, 2026 with a flagship and 2.6 Flash; 480p is dropped and the flagship adds native 4K; the 480p-free lineup is priced from ~$0.102/s (Flash 720p) to ~$1.011/s (flagship 4K)."} <a href="${sLink(lang, pre, "2-6.html")}"><b>${isZh ? "查看 Seedance 2.6 →" : "See Seedance 2.6 →"}</b></a></div>
<h1>${isZh ? "Seedance 2.5 是什么？价格、入口与 2.0 对比" : "Seedance 2.5: price, API access and 2.6 comparison"}</h1>
<p class="lead">${esc(S.lead)}</p>
<div class="meta"><span class="tag ok">${isZh ? "在运行" : "Available"}</span><span class="tag">${isZh ? "30 秒直出" : "30s output"}</span><span class="tag">${isZh ? "按 token 计费" : "Token-billed"}</span><span class="tag">${isZh ? "上一代版本" : "Previous version"}</span><span class="tag">${isZh ? "核对 2026-12-19" : "Checked 2026-12-19"}</span></div></header>
<section><h2>${isZh ? "关键参数" : "Key facts"}</h2>
<div style="overflow-x:auto"><table><tr><td>${isZh ? "厂商" : "Vendor"}</td><td><b>${isZh ? "字节跳动 Seed" : "ByteDance Seed"}</b></td></tr>
<tr><td>${isZh ? "单次时长" : "Clip length"}</td><td>30 ${isZh ? "秒" : "seconds"}</td></tr>
<tr><td>${isZh ? "输入" : "Inputs"}</td><td>${isZh ? "文本、图片、参考素材（最多 50 个）" : "Text, image, up to 50 references"}</td></tr>
<tr><td>${isZh ? "音画" : "Audio"}</td><td>${isZh ? "原生音画同步，支持对白" : "Native synchronized audio, dialogue supported"}</td></tr>
<tr><td>${isZh ? "价格" : "Price"}</td><td>${esc(priceLine)}</td></tr>
<tr><td>${isZh ? "可用入口" : "Where"}</td><td>${esc(whereLine)}</td></tr></table></div></section>
<section><h2>${isZh ? "API 接入入口" : "API access"}</h2><p>${esc(S.apiNote)}</p></section>
<section><h2>${isZh ? "同条件供应商对比（720p 文生视频 + 音频）" : "Same-condition supplier comparison (720p text-to-video with audio)"}</h2>
<div style="overflow-x:auto"><table><thead><tr>${S.tableHead.map((h, i) => `<th${i === 2 || i === 3 ? ' class="num"' : ""}>${esc(h)}</th>`).join("")}</tr></thead><tbody>
${S.tableRows.map(r => `<tr><td><b>${esc(r[0])}</b></td><td>${esc(r[1])}</td><td class="num">${esc(r[2])}</td><td class="num">${esc(r[3])}</td><td>${esc(r[4])}</td></tr>`).join("")}
</tbody></table></div>
<div class="note">${esc(S.tableNote)}</div></section>
<section><h2>${isZh ? "一集 3 分钟要多少钱" : "What a 3-minute episode costs"}</h2><p>${esc(ep)}</p></section>
<section><h2>${isZh ? "适合 / 不适合" : "Best for / not for"}</h2>
<p><b>${isZh ? "适合：" : "Best for:"}</b>${isZh ? "多镜头叙事、带对白剧情短片、先做分镜预演再生成。" : "multi-shot storytelling, short scenes with dialogue, previz before final renders."}<br><b>${isZh ? "不适合：" : "Not for:"}</b>${isZh ? "原生 4K 与视频编辑（改选 Seedance 2.6 旗舰版）；长单镜动作戏（改选 Kling 4.5 Preview）；预算极紧的批量铺量（HappyWan 480p 起 ¥0.3/秒、MAGI-2 1080p ¥0.5/秒更省）。" : "native 4K and video editing (use Seedance 2.6 flagship); long single-take action (use Kling 4.5 Preview); the tightest budgets (HappyWan from $0.05/s at 480p or MAGI-2 at ~$0.075/s at 1080p cost less)."}</p></section>
<section><h2>${isZh ? "与 2.0 的主要差别" : "Main differences vs 2.0"}</h2>
<div style="overflow-x:auto"><table><thead><tr><th></th><th>2.0</th><th>2.5</th><th>2.6</th></tr></thead><tbody>
<tr><td>${isZh ? "发布时间" : "Release"}</td><td>2026-02-12</td><td>2026-07</td><td>2026-12-16</td></tr>
<tr><td>${isZh ? "单次时长" : "Clip length"}</td><td>15 ${isZh ? "秒" : "s"}</td><td>30 ${isZh ? "秒" : "s"}</td><td>4–30 ${isZh ? "秒" : "s"}</td></tr>
<tr><td>${isZh ? "参考素材" : "References"}</td><td>${isZh ? "9 图 + 3 视频 + 3 音频" : "9 img + 3 vid + 3 aud"}</td><td>${isZh ? "最多 50 个" : "up to 50"}</td><td>${isZh ? "最多 50（Flash 20）" : "up to 50 (Flash 20)"}</td></tr>
<tr><td>480p</td><td>${isZh ? "支持" : "Yes"}</td><td>${isZh ? "支持" : "Yes"}</td><td>${isZh ? "取消" : "Removed"}</td></tr></tbody></table></div></section>
<section><h2>FAQ</h2><div class="faq">${T.faq.slice(0, 3).map(q => `<details><summary>${esc(q[0])}</summary><p>${esc(q[1])}</p></details>`).join("")}</div></section>
<section><div class="rel"><a href="${sLink(lang, pre, "index.html")}">← ${isZh ? "Seedance 总览" : "Seedance hub"}</a><a href="${sLink(lang, pre, "2-6.html")}">Seedance 2.6</a><a href="${sLink(lang, pre, "2-0.html")}">Seedance 2.0</a><a href="${pre}${isZh ? "pricing.html" : "en/pricing.html"}">${isZh ? "价格对照" : "Pricing"}</a></div></section>`;
  }
  // legacy 2-0
  return `
<nav class="crumb"><a href="${pre}${isZh ? "index.html" : "en/index.html"}">${isZh ? "首页" : "Home"}</a> / <a href="${sLink(lang, pre, "index.html")}">Seedance</a> / <span>2.0</span></nav>
<header class="hero"><div class="note" style="margin-top:0"><b>${isZh ? "注意：" : "Note:"}</b> ${isZh ? "2.6 已发布（12-16 发布、12-18 上线 API），当前最新版本。" : "2.6 is out (released Dec 16, API live Dec 18) and is the current version."} <a href="${sLink(lang, pre, "2-6.html")}"><b>${isZh ? "查看 Seedance 2.6 →" : "See Seedance 2.6 →"}</b></a></div>
<h1>Seedance 2.0${isZh ? "：已进入维护期的旧版本" : ": the previous version, kept for reference"}</h1>
<p class="lead">${isZh ? "2026 年 2 月 12 日发布，统一多模态音视频架构，单次生成 15 秒带原生音频的多镜头视频，最多 9 张图片、3 段视频和 3 段音频作为参考。" : "Released Feb 12, 2026 with a unified multimodal audio-video architecture: 15s multi-shot clips with native audio, up to 9 images, 3 videos and 3 audio references."}</p><div class="meta"><span class="tag">${isZh ? "旧版存档" : "Legacy archive"}</span><span class="tag">${isZh ? "核对 2026-12-19" : "Checked 2026-12-19"}</span></div></header>
<section><h2>${isZh ? "保留此页的原因" : "Why this page is retained"}</h2><p>${isZh ? "仍有用户查询 Seedance 2.0 的参数与历史价格。本页保留原始信息以便对照版本差异；新项目建议使用 2.6。" : "Users still look up Seedance 2.0 specifications and earlier pricing. Original information is kept here for version comparison; new projects should use 2.6."}</p></section>
<section><div class="rel"><a href="${sLink(lang, pre, "2-6.html")}">→ Seedance 2.6</a><a href="${sLink(lang, pre, "2-5.html")}">Seedance 2.5</a><a href="${sLink(lang, pre, "index.html")}">${isZh ? "Seedance 总览" : "Seedance hub"}</a></div></section>`;
}
[["zh", "seedance/index.html", 1], ["en", "en/seedance/index.html", 2]].forEach(([lang, pth, depth]) => {
  const pre = "../".repeat(depth);
  build({ lang, path: pth, og: "seedance", alt: { zh: "seedance/index.html", en: "en/seedance/index.html" },
    title: lang === "zh" ? "Seedance 是什么？2.6 / 3.0 版本、价格与入口（2026）｜aividcost" : "Seedance: 2.6, 3.0 and version pricing (2026) | aividcost",
    desc: lang === "zh" ? "Seedance 是字节跳动 Seed 的视频模型：1.0→2.0→2.5→2.6，3.0 预计 2027 年初。2.6 旗舰版 720p ¥1.5/秒、1080p ¥3.7/秒、4K ¥6.0/秒；Flash ¥0.6/¥1.2，含入口与替代。" : "Seedance by ByteDance Seed: 1.0 to 2.6, with 3.0 expected in early 2027. Seedance 2.6 Flash from about $0.102/s (720p) and flagship 720p ~$0.253/s, 1080p ~$0.622/s, 4K ~$1.011/s; access routes and alternatives.",
    jsonld: [
      { "@context": "https://schema.org", "@type": "WebPage", "name": "Seedance", "url": DOM + "/" + (lang === "zh" ? "seedance/" : "en/seedance/"), "inLanguage": lang === "zh" ? "zh-CN" : "en", "dateModified": "2026-12-19", "isPartOf": { "@id": DOM + (lang === "zh" ? "/#website" : "/en/#website") } },
      { "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": PAGES.seedance[lang].faq.map(f => ({ "@type": "Question", "name": f[0], "acceptedAnswer": { "@type": "Answer", "text": f[1] } })) }
    ],
    body: () => seedanceHub(lang, pre) });

  const vpre = "../".repeat(depth + 1);
  // Seedance 版本页为目录首页：/seedance/2-6/、/en/seedance/2-6/（唯一规范 URL 带尾斜杠）
  function verBuild(ver, title, desc, jsonld, fn) {
    const zhPath = `seedance/${ver}/index.html`, enPath = `en/seedance/${ver}/index.html`;
    const pageUrl = DOM + "/" + (lang === "zh" ? zhPath : enPath).replace(/index\.html$/, "");
    const withPage = [{ "@context": "https://schema.org", "@type": "WebPage", "name": title.replace(/\s*[｜|]\s*aividcost$/, ""), "url": pageUrl, "inLanguage": lang === "zh" ? "zh-CN" : "en", "dateModified": "2026-12-19", "isPartOf": { "@id": DOM + (lang === "zh" ? "/#website" : "/en/#website") } }].concat(jsonld);
    build({ lang, path: lang === "zh" ? zhPath : enPath, og: "seedance", alt: { zh: zhPath, en: enPath }, title, desc, jsonld: withPage, body: () => fn(lang, vpre) });
  }
  verBuild("2-6",
    lang === "zh" ? "Seedance 2.6 价格与参数：旗舰版 ¥1.5–6.0/秒，Flash ¥0.6/1.2｜aividcost" : "Seedance 2.6 Pricing: Flagship vs Flash $/sec | aividcost",
    lang === "zh" ? "Seedance 2.6 于 2026-12-16 发布、12-18 上线 API：旗舰版 720p ¥1.5/秒、1080p ¥3.7/秒、4K ¥6.0/秒；2.6 Flash 720p ¥0.6/秒、1080p ¥1.2/秒。4–30 秒带原生音频，取消 480p。" : "Seedance 2.6 (Dec 16, 2026; API Dec 18): flagship 720p ~$0.253/s, 1080p ~$0.622/s, 4K ~$1.011/s; Flash 720p ~$0.102/s, 1080p ~$0.204/s. 4–30s with native audio; 480p removed. Flash 1080p costs less than flagship 720p.",
    [
      { "@context": "https://schema.org", "@type": "SoftwareApplication", "name": "Seedance 2.6", "applicationCategory": "MultimediaApplication", "operatingSystem": "Web", "description": PAGES.seedance[lang].s26.lead },
      { "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": PAGES.seedance[lang].s26.faq.map(f => ({ "@type": "Question", "name": f[0], "acceptedAnswer": { "@type": "Answer", "text": f[1] } })) }
    ], seedance26);
  verBuild("3-0",
    lang === "zh" ? "Seedance 3.0 什么时候发布？已确认信息与传闻核对｜aividcost" : "Seedance 3.0 Release Date: Facts vs Rumours | aividcost",
    lang === "zh" ? "Seedance 3.0 尚未发布。2026-12-16 发布的是 Seedance 2.6 与 2.6 Flash；官方称 3.0 仍在开发中，或于 2027 年春节前后推出，规格与定价未公布。" : "Seedance 3.0 is not out yet. The Dec 16, 2026 launch was Seedance 2.6 and 2.6 Flash; the official line is 3.0 is still in development, expected around early 2027, with no specs or pricing.",
    [{ "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": PAGES.seedance[lang].s30.faq.map(f => ({ "@type": "Question", "name": f[0], "acceptedAnswer": { "@type": "Answer", "text": f[1] } })) }], seedance30);
  verBuild("2-5",
    lang === "zh" ? "Seedance 2.5 是什么？价格（¥3.74/秒）与 2.0、2.6 对比｜aividcost" : "Seedance 2.5 Price (~$0.56/s) & 2.6 Comparison | aividcost",
    lang === "zh" ? "Seedance 2.5：30 秒直出、多镜头、原生音画同步，按 token 计费约 ¥3.74/秒。3 分钟成本约 ¥673；附与 2.6、2.0 的差别与替代。" : "Seedance 2.5: 30s output, multi-shot, native audio, token-billed at about $0.56/s (legacy snapshot). Same-condition supplier comparison, API access and differences vs 2.6 and 2.0.",
    [{ "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": PAGES.seedance[lang].faq.slice(0, 3).map(f => ({ "@type": "Question", "name": f[0], "acceptedAnswer": { "@type": "Answer", "text": f[1] } })) }],
    (l, p) => seedanceVersion(l, p, "2-5"));
  verBuild("2-0",
    lang === "zh" ? "Seedance 2.0 参数与版本说明（旧版）｜aividcost" : "Seedance 2.0 specs and version note (previous) | aividcost",
    lang === "zh" ? "Seedance 2.0（2026-02-12）参数：15 秒、多镜头音画同步、最多 9 图 3 视频 3 音频参考。旧版本页面，最新版本见 2.6。" : "Seedance 2.0 (Feb 12, 2026): 15s, multi-shot with audio, up to 9 images / 3 videos / 3 audios. Previous-version page; see 2.6 for the latest.",
    [], (l, p) => seedanceVersion(l, p, "2-0"));
});

/* ---------------- workflows ---------------- */
const WF_TOOLS = {
  "free-stack": ["即梦", "智谱清影", "海螺 AI", "ElevenLabs", "CapCut"],
  "indie-budget": ["小云雀 AI", "白日梦", "可灵 AI", "海螺 AI"],
  "studio-pipeline": ["纳米漫剧流水线", "万兴剧厂", "WorkRally 我可接力", "橙星梦工厂", "AniShort"]
};
[["zh", "workflows/", 1, 0], ["en", "en/workflows/", 2, 1]].forEach(([lang, base, depth, idx]) => {
  const pre = "../".repeat(depth);
  PAGES.workflows[lang].forEach(w => {
    const tools = (WF_TOOLS[w.id] || []).map(n => byName[n]).filter(Boolean);
    const cards = tools.map(s => cardHTML(s, lang, pre)).join("");
    const body = `
<nav class="crumb"><a href="${pre}${lang === "zh" ? "index.html" : "en/index.html"}">${lang === "zh" ? "首页" : "Home"}</a> / <span>${esc(w.name)}</span></nav>
<header class="hero"><h1>${esc(w.name)}</h1><p class="lead">${esc(w.intro)}</p>
<div class="meta"><span class="tag ac">${esc(w.tag)}</span><span class="tag">${esc(w.total)}</span><span class="tag">${esc(w.time)}</span></div></header>
<section><h2>${lang === "zh" ? "流程" : "Pipeline"}</h2>
<table class="steps"><thead><tr><th>${lang === "zh" ? "环节" : "Step"}</th><th>${lang === "zh" ? "用什么" : "What to use"}</th><th>${lang === "zh" ? "成本" : "Cost"}</th></tr></thead><tbody>
${w.steps.map(st => `<tr><td>${esc(st[0])}</td><td>${esc(st[1])}</td><td class="num">${esc(st[2])}</td></tr>`).join("")}
</tbody></table>
<div class="note"><b>${lang === "zh" ? "注意" : "Heads up"}：</b>${esc(w.warn)}</div></section>
<section><h2>${lang === "zh" ? "用到的工具" : "Tools in this stack"}</h2><div class="grid">${cards}</div></section>
<section><div class="rel"><a href="${pre}${lang === "zh" ? "workflows/free-stack.html" : "en/workflows/free-stack.html"}">${lang === "zh" ? "零成本流" : "Zero-budget"}</a><a href="${pre}${lang === "zh" ? "workflows/indie-budget.html" : "en/workflows/indie-budget.html"}">${lang === "zh" ? "独立性价比流" : "Indie budget"}</a><a href="${pre}${lang === "zh" ? "workflows/studio-pipeline.html" : "en/workflows/studio-pipeline.html"}">${lang === "zh" ? "工作室批量流" : "Studio pipeline"}</a><a href="${pre}${lang === "zh" ? "pricing.html" : "en/pricing.html"}">${lang === "zh" ? "价格对照 →" : "Pricing →"}</a></div></section>`;
    build({ lang, path: base + w.id + ".html", og: "default", alt: { zh: "workflows/" + w.id + ".html", en: "en/workflows/" + w.id + ".html" },
      title: lang === "zh" ? `${w.name}：${w.tag}的 AI 视频制作流程｜aividcost` : `${w.name} (${w.tag}) | aividcost`,
      desc: lang === "zh" ? `${w.name}：${w.intro.slice(0, 60)} 总成本 ${w.total}，耗时 ${w.time}。` : `${w.name}: ${w.intro}`,
      body: () => body });
  });
});

/* ---------------- legal / submit ---------------- */
const LEGAL = [
  ["about.html", "about", "关于我们", "About", "我们收录什么、怎么核验", "What we list and how we verify",
    "关于 aividcost：收录范围、三态核验标准与编辑原则｜aividcost",
    `aividcost只收录 AI 视频与音频创作端工具（不含发行平台），共 ${SITES.length} 个站点、6 大分类；说明收录范围、三态链接核验标准与价格核对方式。`,
    "About aividcost: what we list and how we verify links | aividcost",
    `aividcost lists ${SITES.length} creation-side AI video and audio tools across six layers, with three link verification states and dated price checks.`],
  ["privacy.html", "privacy", "隐私政策", "Privacy Policy", "数据、Cookie、localStorage 与统计说明", "Data, cookies, localStorage and analytics",
    "隐私政策：数据收集、Cookie 与本地存储说明｜aividcost",
    "aividcost为静态信息站，不收集个人信息；仅用浏览器 localStorage 保存主题与语言偏好，并以 geo_hint Cookie 提供语言提示。",
    "Privacy policy: data, cookies and local storage | aividcost",
    "How aividcost handles data: no accounts, no personal-data collection, local preferences and a geo_hint cookie for language hints."],
  ["disclaimer.html", "disclaimer", "免责声明与推广披露", "Disclaimer & Affiliate Disclosure", "返佣披露、价格误差与版权说明", "Affiliate disclosure, pricing accuracy, content rights",
    "免责声明与联盟推广披露：价格误差与版权说明｜aividcost",
    "部分外链为联盟返佣链接并标注 sponsored；价格按公开信息与基准汇率 6.7 换算，仅供选型参考，商用授权以各平台官网条款为准。",
    "Disclaimer & Affiliate Disclosure | aividcost",
    "Some outbound links are affiliate links and labelled sponsored. Prices use a 6.7 CNY baseline for comparison only; verify rights on official sites."],
  ["contact.html", "contact", "联系我们", "Contact", "纠错、合作与隐私请求", "Corrections, partnerships, privacy requests",
    "联系我们：纠错、工具提交与商务合作｜aividcost",
    "发现死链、价格变动，或希望提交工具、洽谈合作，可发邮件至 hello@aividcost.com；请注明页面 URL 与具体问题，工作日回复。",
    "Contact: Corrections & Partnerships | aividcost",
    "Report a dead link or price change, submit a tool, or discuss partnership: email hello@aividcost.com with the page URL. We reply on business days."]
];
const ABOUT_TEAM = {
  zh: `<section id="team">
<h2>维护团队与纠错机制</h2>
<p>aividcost 由独立编辑团队维护，不隶属于任何被收录平台。团队按固定节奏逐项人工核对各平台官方定价页、免费额度、商用授权与 API 计费说明，并在卡片、详情页与专题页标注核对日期（最新一轮为 2026-12-19，音频专题为 2026-12-21）。</p>
<p>发现价格变化、失效链接、授权条款更新或内容错误，请发邮件至 <a href="mailto:hello@aividcost.com">hello@aividcost.com</a>，并附上页面 URL 与官方来源。我们承诺：工作日 24 小时内确认收到，3 个工作日内完成复核并更新页面；纠错与删除收录申请一律免费，付费不影响任何结论与排序口径。</p>
</section>`,
  en: `<section id="team">
<h2>Editorial team and corrections</h2>
<p>aividcost is maintained by an independent editorial team and is not owned by any listed platform. The team manually re-checks each vendor's official pricing page, free tier, commercial licence terms and API billing on a regular cadence, and stamps the check date on every card, detail page and guide (most recently 2026-12-19; 2026-12-21 for the audio guides).</p>
<p>Found a price change, dead link, updated licence term or factual error? Email <a href="mailto:hello@aividcost.com">hello@aividcost.com</a> with the page URL and the official source. We acknowledge within 24 hours on business days and complete the re-check and page update within 3 business days. Corrections and removal requests are always free, and payment never changes a listing assessment or ranking rule.</p>
</section>`
};
LEGAL.forEach(([file, key, zhT, enT, zhD, enD, zhTitle, zhDesc, enTitle, enDesc]) => {
  const zhBody = PAGES.legal[key].zh;
  const zh = `<nav class="crumb"><a href="index.html">首页</a> / <span>${esc(zhT)}</span></nav>
<header class="hero"><h1>${esc(zhT)}</h1><p class="lead">${esc(zhD)}</p></header>
<section>${zhBody.map(p => `<p>${p === "hello@aividcost.com" ? "<a href='mailto:hello@aividcost.com'>hello@aividcost.com</a>" : esc(p)}</p>`).join("")}</section>
${key === "about" ? ABOUT_TEAM.zh : ""}`;
  build({ lang: "zh", path: file, og: "default", pre: "", alt: { zh: file, en: "en/" + file },
    title: zhTitle, desc: zhDesc, body: () => zh });

  const enBody = PAGES.legal[key].en;
  build({ lang: "en", path: "en/" + file, og: "default", alt: { zh: file, en: "en/" + file },
    title: enTitle, desc: enDesc,
    body: () => `<nav class="crumb"><a href="../en/index.html">Home</a> / <span>${esc(enT)}</span></nav>
<header class="hero"><h1>${esc(enT)}</h1><p class="lead">${esc(enD)}</p></header>
<section>${enBody.map(p => `<p>${p}</p>`).join("")}</section>
${key === "about" ? ABOUT_TEAM.en : ""}` });
});

/* submit pages (list style with price tiers) */
[["zh", "submit.html", 0], ["en", "en/submit.html", 1]].forEach(([lang, pth, depth]) => {
  const pre = "../".repeat(depth);
  const T = PAGES.legal.submit[lang];
  const catSel = `<div class="note" style="margin:0 0 14px"><label><b>${lang === "zh" ? "所属分类" : "Category"}</b>${lang === "zh" ? "：" : ": "}<select aria-label="${lang === "zh" ? "所属分类" : "Category"}" style="height:32px;border:1px solid var(--border);border-radius:8px;padding:0 8px;margin-left:6px;background:#fff;font-family:inherit;font-size:12.5px;color:var(--text-primary)">${CATS.map(c => `<option value="${c.id}">${esc(lang === "zh" ? c.name : ((EN.cats[c.id] || {}).name || c.name))}</option>`).join("")}</select></label></div>`;
  const body = `<nav class="crumb"><a href="${pre}${lang === "zh" ? "index.html" : "en/index.html"}">${lang === "zh" ? "首页" : "Home"}</a> / <span>${lang === "zh" ? "提交工具" : "Submit"}</span></nav>
<header class="hero"><h1>${lang === "zh" ? "提交工具 / 认领收录" : "Submit a tool / claim a listing"}</h1></header>
<section class="sub-page-plans">
  ${wb.submitPlansHTML(lang, "pagePlan")}
  <div class="sub-page-cta"><button type="button" class="btn" data-open-submit>${lang === "zh" ? "填写申请表单 →" : "Open the submission form →"}</button><span class="dim" style="font-size:11.5px">${lang === "zh" ? "三档方案会带入弹窗表单与申请模板" : "Your selected plan carries into the form and template"}</span></div>
  <p class="sub-promise">${lang === "zh" ? "付费仅影响审核速度或广告位展示，不修改客观单价、避坑提示与客观价格排序；付费档提交后由 partners@aividcost.com 确认付款与排期。" : "Paid options only affect review speed or ad-slot placement. They never change published per-unit prices, watch-out notes or price-based sorting. After a paid submission, partners@aividcost.com confirms payment and scheduling."}</p>
</section>
<section>${catSel}${T.map(p => `<p>${esc(p)}</p>`).join("")}</section>
<section><div class="rel"><a href="mailto:hello@aividcost.com">hello@aividcost.com</a><a href="${pre}${lang === "zh" ? "media-kit.html" : "en/media-kit.html"}">${lang === "zh" ? "商务合作与赞助刊例 →" : "Sponsorship & media kit →"}</a></div></section>`;
  build({ lang, path: pth, og: "default", alt: { zh: "submit.html", en: "en/submit.html" },
    title: lang === "zh" ? "提交工具与认领收录：标准免费、24h 极速核验与首页赞助｜aividcost" : "Submit a Tool or Claim a Listing | aividcost",
    desc: lang === "zh" ? "标准免费收录 3–7 个工作日核验上线；24h 极速核验 $19（约 ¥139）；首页顶部赞助位 $49/月早鸟价（约 ¥349/月）。付费不修改客观单价、避坑提示与价格排序。" : "Standard free listing in 3–7 business days; 24h fast-track $19; homepage hero sponsor slot $49/mo early-bird. Payment never changes rates, watch-out notes or price sorting.",
    body: () => body });
});

/* media kit / 招商页（zh + en） */
[["zh", "media-kit.html", 0], ["en", "en/media-kit.html", 1]].forEach(([lang, pth, depth]) => {
  const pre = "../".repeat(depth);
  const isZh = lang === "zh";
  const cnN = SITES.filter(x => (x.rg || "cn") === "cn").length;
  const intlN = SITES.filter(x => x.rg === "intl").length;
  const okN = SITES.filter(x => x.u && x.v !== "unchecked").length;
  const mail = "mailto:partners@aividcost.com?subject=" + (isZh ? "%E5%95%86%E5%8A%A1%E5%90%88%E4%BD%9C" : "Sponsorship%20inquiry");
  const pk = isZh
    ? [
        ["24h 极速收录与深度价格核验", "24 小时内完成官网定价、免费额度与避坑卡核验并上线，价格录入对照表", "$19 <span class=\"num\">一次性</span>"],
        ["首页顶部双赞助位（Hero Featured Slot）", "首屏双广告位之一，标注 Sponsored，可选中文站、英文站或双语联投", "$49 <span class=\"num\">/ 月（早鸟价）</span>"],
        ["分类页 / 专题首位（按月）", "指定 1 个分类页或热门专题（如 Seedance、Runway 平替）首位卡片，标注 Sponsored", "$199 <span class=\"num\">/ 月</span>"],
        ["价格测算页推荐位（按月）", "单集成本测算表正下方的专属推荐卡，中英双语同步展示", "$299 <span class=\"num\">/ 月</span>"]
      ]
    : [
        ["24h fast-track + deep price check", "Official pricing, free tier and watch-out card checked and published within 24 hours; rates added to the comparison table", "$19 <span class=\"num\">one-time</span>"],
        ["Hero Featured Slot", "One of the two hero ad cards on the homepages, labelled Sponsored; run on the Chinese site, English site or both", "$49 <span class=\"num\">/ month (early bird)</span>"],
        ["Category / topic top slot (monthly)", "Pinned #1 card on one category page or one high-intent hub (e.g. Seedance, Runway alternatives), labelled Sponsored", "$199 <span class=\"num\">/ month</span>"],
        ["Pricing-page partner slot (monthly)", "Dedicated callout directly under the per-episode cost calculator, shown on both language versions", "$299 <span class=\"num\">/ month</span>"]
      ];
  const rules = isZh
    ? [
        "<b>所有付费位均标注 Sponsored</b>，外链统一加 rel=\"sponsored\"，不伪装为编辑内容。",
        "<b>不修改数据与结论。</b>合作工具可在「推荐」排序中优先展示，但不影响核验状态、单秒成本测算与「不适合谁」栏目内容；「最低价 / 最近更新」排序严格按数据排列。",
        "<b>只接同类产品。</b>借贷、博彩、刷量、与视频创作无关的投放一律不接。",
        "<b>信息纠错始终免费。</b>无论是否合作，平台方均可要求修正价格、额度、API 状态或删除收录。"
      ]
    : [
        "Every paid placement carries a visible Sponsored label and rel=\"sponsored\" on the outbound link. Nothing paid is dressed up as editorial.",
        "Figures and assessments are not for sale. Partner tools may appear first under the Recommended sort, but verification status, per-second cost calculations and limitations notes stay independent; the Lowest price / Recently updated sorts follow the data strictly.",
        "Relevant products only. No lending, gambling, engagement farming, or anything unrelated to video creation.",
        "Corrections are always free. Sponsors and non-sponsors alike can ask us to fix pricing, quotas or API status, or to remove a listing."
      ];

  const body = `<nav class="crumb"><a href="${pre}${isZh ? "index.html" : "en/index.html"}">${isZh ? "首页" : "Home"}</a> / <span>${isZh ? "商务合作" : "Partnership"}</span></nav>
<header class="hero">
  <h1>${isZh ? "商务合作与赞助刊例" : "Sponsorship &amp; media kit"}</h1>
  <p class="lead">${isZh
    ? "aividcost仅收录 AI 视频与漫剧的<strong>创作端</strong>工具，不含发行平台，也不提供链接列表式导航。访问者主要在此比较单秒成本、查询免费额度并寻找替代方案，通常处于订阅决策前阶段。"
    : "aividcost lists <strong>creation-side</strong> AI video and short-drama tools only — no distribution portals, no link listings. Visitors come here to compare per-second costs, check free quotas and find alternatives, typically immediately before subscribing."}</p>
</header>
<section>
  <div class="note"><b>${isZh ? "站点规模" : "Site scale"}：</b>${isZh
    ? `${SITES.length} 个创作端工具（国内 ${cnN} / 海外 ${intlN}），中英双语，${okN} 个链接已实测可访问。链接巡检 2026-12-19，报价核对 2026-12-19。站点上线时间较短，流量自零起步，因此刊例按冷启动价执行，同时接受按注册转化的 CPS 分成测试。`
    : `${SITES.length} creation tools (China ${cnN} / global ${intlN}), bilingual EN + ZH, ${okN} links verified reachable. Links checked 2026-12-19, pricing checked 2026-12-19. The site is newly launched with traffic starting from zero, so these are launch rates. CPS / revenue-share pilots are welcome.`}</div>
</section>
<section>
  <h2>${isZh ? "合作方案" : "Packages"}</h2>
  <div style="overflow-x:auto"><table>
    <thead><tr><th style="width:22%">${isZh ? "方案" : "Package"}</th><th style="width:44%">${isZh ? "包含什么" : "What you get"}</th><th style="width:15%">${isZh ? "刊例价" : "Rate"}</th><th style="width:19%">${isZh ? "预约" : "Book"}</th></tr></thead>
    <tbody>
${pk.map(r => `      <tr><td><b>${r[0]}</b></td><td>${r[1]}</td><td class="num"><b>${r[2]}</b></td><td><button type="button" class="btn ghost" style="height:30px;padding:0 11px;font-size:12.5px" data-open-sponsor>${isZh ? "邮件咨询 ↗" : "Email us ↗"}</button></td></tr>`).join("\n")}
    </tbody>
  </table></div>
  <div class="note">${isZh
    ? "美元刊例，按 1 USD = 6.7 CNY 折算约 ¥139 / ¥349 / ¥1,333 / ¥2,003。付款方式与发票另行确认；上线初期一次仅接受 1 家核心赞助，以保持首页信息密度。"
    : "All rates are quoted and billed in USD ($19 / $49 / $199 / $299). Local-currency equivalents are available on request; invoicing and payment are confirmed case by case. Only one hero sponsor is accepted at a time to keep the homepage free of ad clutter."}</div>
</section>
<section>
  <h2>${isZh ? "合作规则" : "Rules of engagement"}</h2>
  <ul>${rules.map(r => `<li>${r}</li>`).join("")}</ul>
</section>
<section>
  <h2>${isZh ? "联系" : "Contact"}</h2>
  <p>${isZh ? "合作、CPS 分成、联盟返佣或厂商认领，统一发邮件：" : "Sponsorship, CPS pilots, affiliate programmes or claiming a listing — one inbox:"} <button type="button" class="ft-link-inline" data-open-sponsor style="border:0;background:none;padding:0;font:inherit;color:var(--accent-ink);text-decoration:underline;cursor:pointer">partners@aividcost.com</button></p>
  <p class="note" style="margin-top:10px">${isZh
    ? "邮件请写明：产品名称、官网、意向方案（或 CPS 意向）与可接受的结算方式。48 小时内回复。"
    : "Please include the product name, official URL, the package (or CPS intent) and your preferred settlement. We reply within 48 hours."}</p>
  <div class="rel"><a href="${pre}${isZh ? "submit.html" : "en/submit.html"}">${isZh ? "提交工具收录 →" : "Submit a tool →"}</a><a href="${pre}${isZh ? "pricing.html" : "en/pricing.html"}">${isZh ? "看价格对照页 →" : "See the pricing page →"}</a></div>
</section>`;

  build({ lang, path: pth, og: "default", alt: { zh: "media-kit.html", en: "en/media-kit.html" },
    title: isZh ? "商务合作与赞助刊例：首页聚焦位与专题合作｜aividcost" : "Sponsorship and media kit: spotlight and topic slots | aividcost",
    desc: isZh
      ? "面向 AI 视频与漫剧创作端选型人群的赞助方案：24h 极速收录 $19、首页顶部双赞助位 $49/月早鸟价、分类页首位 $199/月、价格页推荐位 $299/月。所有付费位标注 Sponsored。"
      : "Sponsorship for a creation-side AI video directory: 24h fast-track $19, Hero Featured Slot $49/mo early bird, category top slot $199/mo, pricing-page slot $299/mo. Every paid slot is labelled Sponsored.",
    body: () => body });
});

/* ---------------- English home（横版工作台） ---------------- */
const FX_RATE = 6.7, LOW_480 = 0.3, LOW_1080 = 0.5, HERO_MULT = 2.5;
function enMoney(v) {
  const u = v / FX_RATE;
  return "$" + (u >= 100 ? Math.round(u).toLocaleString("en-US") : (Math.round(u * 10) / 10).toFixed(1));
}
function enRate(v) {
  return "$" + (Math.round((v / FX_RATE) * 100) / 100) + "/s";
}
function enCalcHTML() {
  const SC = window.SCENES || [];
  if (!SC.length) return "";
  const RATE = FX_RATE, sc = SC[0], mult = HERO_MULT;
  const money = v => { const u = v / RATE; return "$" + (u >= 100 ? Math.round(u).toLocaleString("en-US") : (Math.round(u * 10) / 10).toFixed(1)); };
  const rate = ps => { const n = v => String(Math.round(v * 100) / 100); const a = n(ps[0] / RATE), b = n(ps[1] / RATE); return ps[1] > ps[0] ? "$" + a + "–" + b + "/s" : "$" + a + "/s"; };
  const secTxt = String(Math.round(sc.sec * mult * 10) / 10);
  const tabs = SC.map((s, i) => `<button type="button" class="calc-tab${i === 0 ? " on" : ""}" role="tab" aria-selected="${i === 0}" data-scene-idx="${i}">${esc(s.tab ? s.tab.en : s.en)}</button>`).join("");
  const rows = sc.items.map(it => ({ it, min: it.ps[0] * sc.sec * mult, max: it.ps[1] * sc.sec * mult })).sort((a, b) => a.min - b.min).slice(0, 3);
  const base = rows.length ? rows[0].min : 0;
  const rowsHtml = rows.map((r, i) => {
    const nm = typeof r.it.n === "string" ? r.it.n : (r.it.n.en || r.it.n.zh);
    const total = r.max > r.min ? money(r.min) + "–" + money(r.max).replace("$", "") : money(r.min);
    const delta = i === 0 ? "Lowest" : "+" + money(r.min - base);
    return `<a class="cr${i === 0 ? " top" : ""}" href="${esc(r.it.href)}"><span class="cr-n">${esc(nm)}</span><span class="cr-d${i === 0 ? " low" : " up"}">${delta}</span><span class="cr-t">${total}</span><span class="cr-p">${esc(rate(r.it.ps))} × ${secTxt}s</span></a>`;
  }).join("");
  return `<div class="calc-inner"><div class="calc-top"><div class="calc-tabs" role="tablist" aria-label="Instant Scene Cost">${tabs}</div><div class="calc-ctrl"><label for="retryRange">Retry multiplier</label><input id="retryRange" type="range" min="1" max="5" step="0.5" value="2.5" style="--pct:37.5%" aria-label="Retry multiplier"><output>2.5×</output></div><span class="cur-seg" role="group" aria-label="Currency"><span class="on">USD $</span></span><a class="calc-more" href="pricing.html">Full calculator →</a></div><div class="calc-results" data-calc-results>${rowsHtml}</div></div>`;
}

function enHome() {
  const R = "../";
  const total = SITES.length;
  const allList = pinFirstEn(orderEn(SITES));
  const groups = `<section class="sec" data-sec="all" id="sec-all"><div class="sec-hd"><h2>All tools</h2><span class="nt">Six categories · Recommended sort (approved affiliate partners first)</span><span class="cnt" data-cnt="all">${allList.length} tools</span></div>
    <div class="grid">${allList.map(s => cardHTML(s, "en", R)).join("")}</div></section>
  <div class="rel" style="margin-top:14px">${CATS.map(c => `<a href="${R}en/category/${CAT_SLUG[c.id]}.html">Explore ${esc(EN.cats[c.id].name)} →</a>`).join("")}</div>`;
  const faq = [
    ["Which AI video generator should I start with?", "For a first free clip try Jimeng (sign-up credits), Hailuo AI or Zhipu Qingying. If you will pay, Kling AI Global starts at $10/mo and Runway at $15/mo."],
    ["How much does AI video cost per second?", "From about $0.07/sec (MAGI-2) and $0.09/sec (Kling API) to ~$0.96/sec (Veo 3.1 with audio); Seedance 2.6 flagship runs $0.22–$0.90/sec. See the pricing page for a full table."],
    ["Is Seedance better than Kling?", "Seedance 2.6 produces multi-shot scenes with dialogue in one pass; Kling 4.5 Preview is stronger on long continuous takes and costs far less per second via API."],
    ["What does the link status mean?", `Verified: the official URL was reachable from our test network; the check date is stamped in each row's hover panel. Unchecked: overseas sites our network could not reach; the URL comes from official sources. Pending is reserved for products whose official domain is not yet confirmed — as of 2026-12-19 all ${SITES.length} listed tools have a confirmed official domain.`]
  ];
  const recent = window.pickUpdates ? window.pickUpdates(3) : SITES.filter(s => s.lu).sort((a, b) => b.lu.date.localeCompare(a.lu.date)).slice(0, 3);
  const cap = t => String(t || "").replace(/^[a-z]/, c => c.toUpperCase());
  const sc0 = (window.SCENES || [])[0] || { sec: 180 };
  const hSec = sc0.sec || 180;
  const calcSummary = `Lowest per-second rate: HappyWan 480p from ${enRate(LOW_480)} (1080p floor: MAGI-2 ${enRate(LOW_1080)}). A 3-minute (${hSec}s) clip costs ${enMoney(LOW_480 * hSec)} on the cheapest route, or ${enMoney(LOW_1080 * hSec)} at MAGI-2 1080p — ${enMoney(LOW_480 * hSec * HERO_MULT)} and ${enMoney(LOW_1080 * hSec * HERO_MULT)} with ${HERO_MULT}× retries.`;
  const radarItems = recent.map(s => `<div class="rd-item" data-upd="${s.lu.date}"><span class="rd-dot"></span><time>${s.lu.date.slice(5)}</time><b class="rd-nm">${esc((EN.tools[s.n] || {}).n || s.n)}</b><span class="rd-tx">${esc(cap(s.lu.en))}</span></div>`).join("");
  return `<noscript><p class="note" style="margin:12px 0">JavaScript is off: every tool is listed below by category. Category filters, the calculator and hover details need JavaScript.</p></noscript>
<div class="work-bar">
  <p class="eyebrow">AI VIDEO &amp; AUDIO TOOL DIRECTORY</p>
  ${wb.langSwitchHTML("en", R)}
</div>
<header class="work-head">
  <div class="wh-main">
    <h1>AI Video &amp; Audio Tools, Better Choices.</h1>
  </div>
  ${wb.sponsorBarHTML("en")}
</header>

<div class="calc-hero" id="heroCalc" data-hero-calc aria-label="Instant scene cost">${enCalcHTML()}</div>
<p class="note" data-calc-summary>${calcSummary} Audio tools bill per minute, per track or per 1,000 characters. <a href="${R}en/pricing"><b>Full pricing table and calculator →</b></a></p>

<div class="radar-wrap" data-radar>
  <div class="radar radar-row" data-radar-list><span class="rl"><span class="rd-dot"></span>7-day updates</span>${radarItems}</div>
  <div class="radar" data-radar-fallback hidden><span class="rl">Verified per-second lows</span><span class="rd-item"><span class="rd-tx">MAGI-2 $0.07/s (1080p)</span></span><span class="rd-item"><span class="rd-tx">Seedance 2.6 Flash $0.09/s (720p)</span></span><span class="rd-item"><span class="rd-tx">Kling API $0.09–0.18/s</span></span></div>
</div>

${wb.mobileControlsHTML("en")}

${wb.toolbarHTML("en")}

<div id="sections">${groups}</div>
<div class="empty" id="empty">No tools match these filters. Clear a filter and try again.</div>

<section class="sec" id="deepdives">
  <div class="sec-hd"><span class="idx">06</span><h2>Featured deep dives</h2><span class="nt">${DETAILS.length} in-depth reviews: capability, pricing and who each is not for</span></div>
  <div class="deepnav">${DETAILS.map(n => `<a href="${R}en/tools/${DETAIL[n].slug}/">${esc((EN.tools[n] || {}).n || n)}</a>`).join("")}</div>
</section>
<section class="sec" id="guides">
  <div class="sec-hd"><span class="idx">07</span><h2>Pricing Guides &amp; Comparisons</h2><span class="nt">Video, voice, music and API cost breakdowns — checked Dec 21, 2026 – Jan 1, 2027</span></div>
  <div class="gcards">
    <a class="gcard" href="${R}en/guides/veo-3-1-pricing/"><b>Veo 3.1 pricing: Lite vs Fast cost guide</b><span>Gemini API Lite $0.05–$0.08/s, Fast $0.10–$0.30/s, Standard $0.40–$0.60/s with audio; 10s, 30s and 3-min bills at 1× and 2.5× retries.</span><em>Checked Dec 30, 2026</em></a>
    <a class="gcard" href="${R}en/guides/muse-video-2-pricing/"><b>Muse Video 2 pricing &amp; API routes</b><span>Meta's 720p audio-native 4–30s model at $0.08/s, fal launch $0.04/s, Treza and Nereo credit routes, with input-video billing explained.</span><em>Checked Dec 30, 2026</em></a>
    <a class="gcard" href="${R}en/alternatives/openai-sora/"><b>OpenAI Sora alternatives after shutdown</b><span>Seedance 2.6, Kling 4.5, Veo 3.1, Runway Gen-4.5, Hailuo and multi-model studios compared by $/sec, 2.5× retries and free tiers.</span><em>Checked Dec 30, 2026</em></a>
    <a class="gcard" href="${R}en/compare/best-ai-ugc-ad-tools/"><b>Best AI UGC ad tools: Creatify vs HeyGen &amp; Arcads</b><span>Cost per 15–30s ad, seats and batch variants for e-commerce/DTC: Creatify $15/mo, HeyGen $29/mo, Arcads $88–$110/mo.</span><em>Checked Dec 30, 2026</em></a>
    <a class="gcard" href="${R}en/alternatives/higgsfield/"><b>Higgsfield alternatives: credits vs OpenArt</b><span>Higgsfield credit plans and 3-hour promo anchor, OpenArt Starter $14 (no commercial rights) through Wonder $240, plus Pollo AI and WaveSpeedAI.</span><em>Checked Dec 30, 2026</em></a>
    <a class="gcard" href="${R}en/compare/fal-ai-vs-replicate/"><b>fal.ai vs Replicate: 5s API price tests</b><span>Identical 5s runs on Seedance 2.5, Wan 3.0, Kling 3 Pro and H100 compute — plus WaveSpeedAI and direct vendor APIs as a third route.</span><em>Checked Dec 30, 2026</em></a>
    <a class="gcard" href="${R}en/guides/happywan-pricing/"><b>HappyWan API pricing: Standard vs Prime</b><span>Alibaba Singapore Standard $0.05/$0.10/$0.20 per second, Prime $0.068/$0.14/$0.28, 5s–45s cost tables and the input-video crossover.</span><em>Checked Jan 1, 2027</em></a>
    <a class="gcard" href="${R}en/alternatives/canva-video/"><b>Canva alternatives for AI video: 7 tools</b><span>Canva vs CapCut pricing, Canva vs Creatify, plus OpusClip, Pollo AI, Higgsfield and AKOOL by templates, UGC ads, clipping and $/s cost.</span><em>Checked Jan 1, 2027</em></a>
    <a class="gcard" href="${R}en/pricing/elevenlabs/"><b>ElevenLabs pricing guide</b><span>Free 10k credits, Starter $6/mo, Creator $22/mo, Pro $99/mo; API $0.04–$0.08 per 1,000 characters and Music at $0.15/min.</span><em>Checked Dec 21, 2026</em></a>
    <a class="gcard" href="${R}en/pricing/tts-api/"><b>Cheapest TTS API comparison</b><span>Fish Audio, ElevenLabs, Cartesia, MiniMax Audio, Murf AI and Speechify Studio converted to per 1,000 characters and per minute for English and Chinese.</span><em>Checked Dec 21, 2026</em></a>
    <a class="gcard" href="${R}en/pricing/ai-music/"><b>AI music generator pricing</b><span>Suno, Mureka, Google Flow Music (Lyria), Soundraw, Stable Audio, Mubert, AIVA, Udio and Vocuno: plans, download caps and real cost per usable song.</span><em>Checked Dec 21, 2026</em></a>
    <a class="gcard" href="${R}en/alternatives/elevenlabs/"><b>ElevenLabs alternatives</b><span>ElevenLabs vs Fish Audio and vs Cartesia, plus MiniMax Audio, Speechify Studio and Murf AI by use case.</span><em>Checked Dec 21, 2026</em></a>
    <a class="gcard" href="${R}en/alternatives/suno/"><b>Suno alternatives</b><span>Suno download limits per month, Suno vs Mureka, and cheaper vocal, instrumental and API music options.</span><em>Checked Dec 21, 2026</em></a>
    <a class="gcard" href="${R}en/alternatives/udio/"><b>Udio alternatives</b><span>What changed after the UMG deal and which export-safe generators still deliver MP3/WAV, stems and commercial licences.</span><em>Checked Dec 21, 2026</em></a>
  </div>
</section>
<section class="sec" id="faq">
  <div class="sec-hd"><span class="idx">08</span><h2>FAQ</h2><span class="nt">Four things to ask before picking a tool</span></div>
  <div class="faq">${faq.map(f => `<details><summary>${esc(f[0])}</summary><p>${esc(f[1])}</p></details>`).join("")}</div>
</section>
<footer class="ft">
  <div class="ft-note">
    <div class="fn"><b>Independent checks</b><span>Pricing and free tiers are checked against official pages. Links carry three states: Verified / Unchecked / Pending. Ranking is not for sale.</span></div>
    <div class="fn"><b>Update cadence</b><span>Version and price changes such as Seedance 2.6 / 3.0 are updated within 24 hours; check dates are stamped on rows and pricing tables.</span></div>
    <div class="fn"><b>No fake codes</b><span>No invented discount codes or fake countdowns. Every signup perk points to the destination's own official page.</span></div>
  </div>
  <p class="ft-disc"><b>Affiliate disclosure (FTC):</b> Some outbound links on this site are affiliate links. If you sign up or purchase through them we may earn a commission, at no extra cost to you. The Recommended sort may place partner tools first; the Lowest price / Recently updated sorts, verification status, rates and Watch out notes stay independent.</p>
  <p>Prices checked 2026-12-19 · Links checked 2026-12-19 · FX baseline 1 USD = 6.7 CNY · Listing is not an endorsement. Industry data indicates that about 98.7% of AI micro-dramas in China do not break even within six months. Tools address throughput, not editorial or distribution judgement.</p>
  <p class="ft-mail"><span>Contact:</span> <a href="mailto:hello@aividcost.com">hello@aividcost.com</a><span>·</span><a href="mailto:partners@aividcost.com">partners@aividcost.com</a><span>·</span><a href="${R}en/pricing.html">Pricing</a><span>·</span><a href="${R}llms.txt">llms.txt</a></p>
  <div class="fl"><a href="${R}en/about.html">About</a><a href="${R}en/privacy.html">Privacy</a><a href="${R}en/disclaimer.html">Disclaimer</a><a href="${R}en/contact.html">Contact</a><a href="${R}en/submit.html">Submit</a><button type="button" data-open-sponsor>Partnership</button></div>
</footer>`;
}

build({ lang: "en", path: "en/index.html", og: "home", alt: { zh: "index.html", en: "en/index.html" }, appShell: true,
  title: `AI Video & Audio Tool Pricing: ${SITES.length} Tools Compared | aividcost`,
  desc: `A manually verified directory of ${SITES.length} AI video and audio creation tools: ${cnN} Chinese and ${intlN} global platforms. Per-second and per-track pricing, link verification status and explicit not-for notes.`,
  jsonld: [
    { "@context": "https://schema.org", "@type": "Organization", "@id": DOM + "/#organization", "name": "aividcost", "url": DOM + "/",
      "logo": { "@type": "ImageObject", "url": DOM + "/favicon.svg" },
      "email": "hello@aividcost.com",
      "description": "Bilingual (zh-CN / en) directory of AI video and audio creation tools with manually checked per-second, per-track and per-1,000-character pricing, free tiers, API rates and caveats." },
    { "@context": "https://schema.org", "@type": "WebSite", "name": "aividcost", "url": DOM + "/en/", "inLanguage": "en" },
    { "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
      { "@type": "Question", "name": "Which AI video generator should I start with?", "acceptedAnswer": { "@type": "Answer", "text": "For a first free clip try Jimeng (sign-up credits), Hailuo AI or Zhipu Qingying. If you will pay, Kling AI Global starts at $10/mo and Runway at $15/mo." } },
      { "@type": "Question", "name": "How much does AI video cost per second?", "acceptedAnswer": { "@type": "Answer", "text": "From about $0.07/sec (MAGI-2) and $0.09/sec (Kling API) to ~$0.96/sec (Veo 3.1 with audio); Seedance 2.6 flagship runs $0.22–$0.90/sec. See the pricing page for a full table." } },
      { "@type": "Question", "name": "Is Seedance better than Kling?", "acceptedAnswer": { "@type": "Answer", "text": "Seedance 2.6 produces multi-shot scenes with dialogue in one pass; Kling 4.5 Preview is stronger on long continuous takes and costs far less per second via API." } },
      { "@type": "Question", "name": "What does the link status mean?", "acceptedAnswer": { "@type": "Answer", "text": `Verified: the official URL was reachable from our test network; the check date is stamped in each row's hover panel. Unchecked: overseas sites our network could not reach; the URL comes from official sources. Pending is reserved for products whose official domain is not yet confirmed — as of 2026-12-19 all ${SITES.length} listed tools have a confirmed official domain.` } }
    ] }],
  body: () => enHome() });

/* ---------------- English pricing ---------------- *//* ---------------- English pricing ---------------- */
const EP_NUM = [
  ["0.6", "1.2"], ["0.66", null], ["0.644", null], ["1.9296", null], ["3.86", null], ["6.428", null],
  ["3.7", null], ["1.2", null], ["0.54", null]
];

function enPricing() {
  const T = PAGES.pricingEn;
  const R = "../";
  const tbl = (head, rows, firstNum) => `<div style="overflow-x:auto"><table><thead><tr>${head.map((h, i) => `<th${i > 0 && !firstNum ? ' class="num"' : ""}>${esc(h)}</th>`).join("")}</tr></thead><tbody>
${rows.map(r => `<tr>${r.map((c, i) => i === 0 ? `<td><b>${esc(c)}</b></td>` : `<td${!firstNum ? ' class="num"' : ""}>${esc(c)}</td>`).join("")}</tr>`).join("\n")}
</tbody></table></div>`;
  return `<nav class="crumb"><a href="${R}en/">Home</a> / <span>Pricing</span></nav>
<header class="hero"><h1>${esc(T.h1)}</h1>
<p class="lead">${esc(T.lead)}</p>
<div class="meta"><span class="tag ac">2026 pricing</span><span class="tag">USD · FX 1 USD = 6.7 CNY</span><span class="tag">Checked 2026-12-19</span></div></header>

<section id="direct-answer">
<h2>Direct answer: cost by clip length</h2>
${tbl(T.answerHead, T.answerRows, true)}
<div class="note"><b>1× ideal</b> = one successful generation of the full clip. <b>2.5× retries</b> = the realistic budget multiplier (180s ideal → 450s billed). Ranges combine the cheapest and most expensive routes in the tables below.</div>
<h3>The 4 variables that move the total</h3>
<ul style="margin:8px 0;padding-left:18px;color:var(--tx-2);line-height:1.85">${T.variables.map(v => `<li><b>${esc(v[0])}:</b> ${esc(v[1])}</li>`).join("")}</ul>
</section>

<section id="official-api">
<h2>1. Official direct API rates (per second, USD)</h2>
${tbl(T.officialHead, T.officialRows, true)}
<div class="note">Direct from the model owner's API: no router markup. Where a model supports edit or extend, input video is billed on top of output.</div>
<div class="note"><b>Seedance or Kling?</b> Both are in the table above; for output length, audio and per-clip cost side by side, <a href="${R}en/vs/seedance-vs-kling">See the full Seedance vs Kling price comparison →</a></div>
</section>

<section id="routers">
<h2>2. Third-party routers and aggregators</h2>
${tbl(T.routerHead, T.routerRows, true)}
<div class="note"><b>Markup vs discount:</b> credit routers such as Runway resell the same model at their own credit price and usually cost more than buying direct. API aggregators and subscription platforms only get cheaper when a promo or plan credit is used efficiently — always compare against the official per-second rate above.</div>
</section>

<section id="subscriptions">
<h2>3. Monthly subscription credits converted to cost per 10s</h2>
${tbl(T.subHead, T.subRows, true)}
<div class="note">${esc(T.subNote)}</div>
</section>

<section id="cheapest-ways">
<h2>The 3 cheapest ways to make AI video</h2>
<ol style="margin:8px 0;padding-left:18px;color:var(--tx-2);line-height:1.85">${T.ways.map(v => `<li><b>${esc(v[0])}:</b> ${esc(v[1])}</li>`).join("")}</ol>
</section>

<section id="faq"><h2>FAQ</h2><div class="faq">${T.faq.map(q => `<details><summary>${esc(q[0])}</summary><p>${esc(q[1])}</p></details>`).join("")}</div></section>
<section id="video-guides">
<h2>Video pricing, alternatives &amp; API comparisons</h2>
<p>Eight high-density English guides covering Veo 3.1, Muse Video 2, post-Sora migration, UGC ads, Higgsfield credits, fal.ai vs Replicate, HappyWan API pricing and Canva video alternatives. Six checked Dec 30, 2026; the two new guides checked Jan 1, 2027.</p>
<div class="gcards">
<a class="gcard" href="${R}en/guides/veo-3-1-pricing/"><b>Veo 3.1 pricing: Lite vs Fast cost guide</b><span>Gemini API Lite $0.05–$0.08/s, Fast $0.10–$0.30/s, Standard $0.40–$0.60/s, with 10s/30s/3-min bills at 1× and 2.5× retries.</span><em>Checked Dec 30, 2026</em></a>
<a class="gcard" href="${R}en/guides/muse-video-2-pricing/"><b>Muse Video 2 pricing &amp; API routes</b><span>Meta's $0.08/s 720p audio model, fal $0.04/s promo, Treza and Nereo, plus video-to-video input billing.</span><em>Checked Dec 30, 2026</em></a>
<a class="gcard" href="${R}en/alternatives/openai-sora/"><b>OpenAI Sora alternatives after shutdown</b><span>Seedance 2.6, Kling 4.5, Veo 3.1, Runway Gen-4.5 and Hailuo compared at 2.5× retries with free-tier labels.</span><em>Checked Dec 30, 2026</em></a>
<a class="gcard" href="${R}en/compare/best-ai-ugc-ad-tools/"><b>Best AI UGC ad tools: Creatify vs HeyGen &amp; Arcads</b><span>Cost per 15–30s ad, seat limits and batch variants for DTC teams, from 10 free credits to $220/mo.</span><em>Checked Dec 30, 2026</em></a>
<a class="gcard" href="${R}en/alternatives/higgsfield/"><b>Higgsfield alternatives: credits vs OpenArt</b><span>Credit burn on 1080p retries, OpenArt's non-commercial Starter, plus Pollo AI, getimg.ai and per-second APIs.</span><em>Checked Dec 30, 2026</em></a>
<a class="gcard" href="${R}en/compare/fal-ai-vs-replicate/"><b>fal.ai vs Replicate: 5s API price tests</b><span>Same-model 5s bills for Seedance 2.5, Wan 3.0 and Kling 3 Pro, H100 GPU hours and cheaper third routes.</span><em>Checked Dec 30, 2026</em></a>
<a class="gcard" href="${R}en/guides/happywan-pricing/"><b>HappyWan API pricing: Standard vs Prime</b><span>Singapore Standard $0.05/$0.10/$0.20 per second, Prime $0.068/$0.14/$0.28, 5s/10s/30s/45s cost tables and input-video billing.</span><em>Checked Jan 1, 2027</em></a>
<a class="gcard" href="${R}en/alternatives/canva-video/"><b>Canva alternatives for AI video: 7 tools</b><span>Canva vs CapCut pricing and Canva vs Creatify, plus OpusClip, Pollo AI, Higgsfield and AKOOL by templates, UGC ads, clipping and per-second cost.</span><em>Checked Jan 1, 2027</em></a>
</div>
</section>
<section id="audio-guides">
<h2>Voice, TTS and AI music pricing guides</h2>
<p>Same-condition comparisons for audio tools, with per-1,000-character and per-song costs converted to one unit. All checked Dec 21, 2026.</p>
<div class="gcards">
<a class="gcard" href="${R}en/pricing/elevenlabs/"><b>ElevenLabs pricing guide</b><span>Plans, credits, overage and API rates ($0.04–$0.08 per 1,000 characters).</span><em>Checked Dec 21, 2026</em></a>
<a class="gcard" href="${R}en/pricing/tts-api/"><b>Cheapest TTS API comparison</b><span>Per 1,000 characters and per minute for English vs Chinese across six TTS providers.</span><em>Checked Dec 21, 2026</em></a>
<a class="gcard" href="${R}en/pricing/ai-music/"><b>AI music generator pricing</b><span>Plans, download caps, Lyria API pricing and cost per usable song.</span><em>Checked Dec 21, 2026</em></a>
<a class="gcard" href="${R}en/alternatives/elevenlabs/"><b>ElevenLabs alternatives</b><span>ElevenLabs vs Fish Audio, vs Cartesia and cheaper voice-cloning routes.</span><em>Checked Dec 21, 2026</em></a>
<a class="gcard" href="${R}en/alternatives/suno/"><b>Suno alternatives</b><span>Suno download limits, Suno vs Mureka and cheaper music generators.</span><em>Checked Dec 21, 2026</em></a>
<a class="gcard" href="${R}en/alternatives/udio/"><b>Udio alternatives</b><span>Export-safe music generators after Udio closed downloads.</span><em>Checked Dec 21, 2026</em></a>
</div>
</section>
<section><div class="rel"><a href="${R}en/tools/kling-ai/">Kling 4.5 Preview pricing →</a><a href="${R}en/tools/tongyi-wanxiang/">Wan 3.0 &amp; HappyWan pricing →</a><a href="${R}en/guides/happywan-pricing/">HappyWan pricing guide →</a><a href="${R}en/tools/canva/">Canva pricing →</a><a href="${R}en/alternatives/canva-video/">Canva video alternatives →</a><a href="${R}en/seedance/2-6/">Seedance 2.6 pricing →</a><a href="${R}en/alternatives/runway-alternatives">Runway alternatives →</a></div></section>`;
}

build({ lang: "en", path: "en/pricing.html", og: "pricing", alt: { zh: "pricing.html", en: "en/pricing.html" },
  title: "AI Video Pricing 2026: 10s, 30s & 3-min Cost | aividcost",
  desc: "What AI video costs in 2026: 10-second, 30-second and 3-minute budgets at 1× and 2.5× retries, official API per-second rates, router markups and subscription credits, all in USD.",
  jsonld: [
    { "@context": "https://schema.org", "@type": "WebPage", "name": "AI Video Pricing 2026: Cost to Make an AI Video", "url": DOM + "/en/pricing", "inLanguage": "en", "dateModified": "2026-12-19", "isPartOf": { "@id": DOM + "/en/#website" } },
    { "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": PAGES.pricingEn.faq.map(f => ({ "@type": "Question", "name": f[0], "acceptedAnswer": { "@type": "Answer", "text": f[1] } })) }
  ],
  body: () => enPricing() });

/* ---------------- vs / alternatives (EN) ---------------- */
function vsPage(o) {
  const pre = o.pre;
  return `<nav class="crumb"><a href="${pre}en/index.html">Home</a> / <span>${esc(o.crumb)}</span></nav>
<header class="hero"><h1>${esc(o.h1)}</h1><p class="lead">${esc(o.intro)}</p>
<div class="meta"><span class="tag ac">Head-to-head</span><span class="tag">USD · FX 1 USD = 6.7 CNY</span><span class="tag">Checked ${esc(o.checked || "2026-12-19")}</span></div></header>
<section><div style="overflow-x:auto"><table><thead><tr><th></th>${o.head.map(h => `<th>${esc(h)}</th>`).join("")}</tr></thead><tbody>
${o.rows.map(r => `<tr><td><b>${esc(r[0])}</b></td>${r.slice(1).map(c => `<td>${c}</td>`).join("")}</tr>`).join("")}
</tbody></table></div>
<div class="note"><b>USD conversion baseline:</b> China-only CNY list prices are converted at 1 USD = 6.7 CNY for side-by-side orientation; buy global USD plans where USD billing is required. ${esc(o.note || "")}</div>
<div class="note"><b>Verdict:</b> ${esc(o.verdict)}</div></section>
${o.extra || ""}
<section><h2>Related</h2><div class="rel">${o.rel.map(([t, h]) => `<a href="${pre}en/${h}">${esc(t)}</a>`).join("")}</div></section>`;
}
const vs = PAGES.vs.seedanceVsKling.en;
build({ lang: "en", path: "en/vs/seedance-vs-kling.html", og: "seedance", alt: { en: "en/vs/seedance-vs-kling.html" },
  title: "Seedance 2.5 vs Kling 4.5: USD Cost & Length | aividcost",
  desc: "Compare Seedance 2.5 ($0.56/s), Kling 4.5 Preview (480p 0.42 Units/s, 1080p 1.57 Units/s; $10/mo) and Seedance 2.6 Flash/Flagship in USD, with 10s/30s/3-min costs.",
  jsonld: [{ "@context": "https://schema.org", "@type": "Article", "headline": vs.title, "inLanguage": "en", "url": DOM + "/en/vs/seedance-vs-kling", "dateModified": "2027-01-01" }],
  body: () => vsPage({ pre: "../../", crumb: "Seedance vs Kling", h1: vs.title, intro: vs.intro, checked: "2027-01-01",
    head: ["", "Seedance 2.5", "Kling 4.5 Preview", "Seedance 2.6 Flash / Flagship"],
    rows: vs.rows, verdict: vs.verdict,
    note: "At 2.5× retries, a 30s Seedance 2.5 take is ~$42; 2.6 Flash 1080p is ~$0.204/s and 2.6 flagship 1080p ~$0.622/s.",
    extra: `<section id="kling-api-rates">
<h2>Kling 4.5 Preview API rates: Units, resolutions and third-party routes</h2>
<div style="overflow-x:auto"><table><thead><tr><th>Route / tier</th><th>480p</th><th>720p</th><th>1080p</th><th>Billing basis</th></tr></thead><tbody>
<tr><td><b>Official Kling API (Units/s)</b></td><td>0.42 Units/s ≈ $0.065/s</td><td>Not offered</td><td>1.57 Units/s ≈ $0.242/s</td><td>Package 1: $500 / 3,250 Units ≈ $0.15386 per Unit</td></tr>
<tr><td><b>Global Pro subscription ($37/mo)</b></td><td>4 credits/s ≈ $0.049/s</td><td>—</td><td>15 credits/s ≈ $0.185/s</td><td>3,000 credits per month</td></tr>
<tr><td><b>Pika API / Runway-hosted 1080p spot check</b></td><td>—</td><td>—</td><td>$0.246/s</td><td>Metered third-party route</td></tr>
<tr><td><b>Runway credit ledger (Standard)</b></td><td>—</td><td>—</td><td>$0.590/s</td><td>123 credits per 5s at $0.024 per credit</td></tr>
</tbody></table></div>
<div class="note">Kling 4.5 Preview publishes <b>no 720p tier</b> and no 4K tier: only 480p and 1080p. <b>Draft to Video</b> (sample mode) renders a 480p draft before the 1080p final, so rejected concepts cost 0.42 Units/s instead of 1.57 Units/s. Checked 2027-01-01.</div>
</section>
<section id="kling-preview-vs-4-0">
<h2>Kling 4.5 Preview vs Kling 4.0: price and resolution</h2>
<div style="overflow-x:auto"><table><thead><tr><th></th><th>4.5 Preview</th><th>4.0</th></tr></thead><tbody>
<tr><td><b>API rate</b></td><td>0.42 Units/s (480p), 1.57 Units/s (1080p)</td><td>Resolution-dependent Units rates on the same API; confirm the live 4.0 rate card</td></tr>
<tr><td><b>Resolutions</b></td><td>480p / 1080p only</td><td>720p and 4K available</td></tr>
<tr><td><b>Single take</b></td><td>45s</td><td>30s native + extension</td></tr>
<tr><td><b>Reference-to-Video</b></td><td>Not included</td><td>Available</td></tr>
<tr><td><b>10s 1080p bill</b></td><td>$2.42 direct API; $0.65 at 480p</td><td>Varies by 4.0 tier</td></tr>
</tbody></table></div>
<div class="note">The 1080p rate is 3.7× the 480p rate, so resolution is the largest single cost lever. Use 4.5 Preview for long 45s takes and cheap drafts; fall back to 4.0 for 720p, 4K or Reference-to-Video.</div>
</section>`,
    rel: [["Seedance hub", "seedance/index.html"], ["Seedance 2.5", "seedance/2-5.html"], ["Seedance 2.6", "seedance/2-6.html"], ["Kling detail", "tools/kling-ai/"], ["Pricing", "pricing.html"]] }) });

function runwayAltPage() {
  const A = PAGES.vs.runwayAlternatives.en;
  const pre = "../../";
  const tblAll = (head, rows) => `<div style="overflow-x:auto"><table><thead><tr>${head.map(h => `<th>${esc(h)}</th>`).join("")}</tr></thead><tbody>
${rows.map(r => `<tr>${r.map((c, i) => i === 0 ? `<td><b>${esc(c)}</b></td>` : `<td>${esc(c)}</td>`).join("")}</tr>`).join("\n")}
</tbody></table></div>`;
  const tblNum = (head, rows) => `<div style="overflow-x:auto"><table><thead><tr>${head.map((h, i) => `<th${i ? ' class="num"' : ""}>${esc(h)}</th>`).join("")}</tr></thead><tbody>
${rows.map(r => `<tr>${r.map((c, i) => i === 0 ? `<td><b>${esc(c)}</b></td>` : `<td class="num">${esc(c)}</td>`).join("")}</tr>`).join("\n")}
</tbody></table></div>`;
  return `<nav class="crumb"><a href="${pre}en/">Home</a> / <span>Runway alternatives</span></nav>
<header class="hero"><h1>${esc(A.h1)}</h1>
<p class="lead">${esc(A.lead)}</p>
<div class="meta"><span class="tag ac">Cost comparison</span><span class="tag">10s · 30s · 180s</span><span class="tag">Checked 2026-12-19</span></div></header>

<section id="same-condition-cost">
<h2>(a) Same-condition cost: 10s, 30s and 180s</h2>
${tblNum(A.costHead, A.costRows)}
<div class="note">${esc(A.costNote)}</div>
</section>

<section id="quality-stability">
<h2>(b) Output quality and stability</h2>
${tblAll(A.qualityHead, A.qualityRows)}
<div class="note">${esc(A.qualityNote)}</div>
</section>

<section id="editing">
<h2>(c) Editing capabilities</h2>
${tblAll(A.editHead, A.editRows)}
<div class="note">${esc(A.editNote)}</div>
</section>

<section id="who-should-switch">
<h2>(d) Who should stay, and who should switch</h2>
${tblAll(A.scenarioHead, A.scenarioRows)}
<div class="note"><b>Verdict:</b> ${esc(A.verdict)}</div></section>

<section><h2>Related</h2><div class="rel"><a href="${pre}en/tools/runway/">Runway detail →</a><a href="${pre}en/tools/kling-ai/">Kling 4.5 Preview pricing →</a><a href="${pre}en/tools/tongyi-wanxiang/">Wan 3.0 &amp; HappyWan pricing →</a><a href="${pre}en/pricing">Full pricing table →</a><a href="${pre}en/seedance/2-6/">Seedance 2.6 pricing →</a></div></section>`;
}

const alt = PAGES.vs.runwayAlternatives.en;
build({ lang: "en", path: "en/alternatives/runway-alternatives.html", og: "pricing", alt: { en: "en/alternatives/runway-alternatives.html" },
  title: "Cheaper Runway Alternatives: 10s / 30s / 3-Min Cost | aividcost",
  desc: "Runway Gen-4.5 costs $0.288/s on Standard, $0.096/s on Max annual and $0.12/s on the Dev API. Compare 10s, 30s and 3-minute costs against Kling 4.5, Seedance 2.6, HappyWan and MAGI-2, plus editing and quality trade-offs.",
  jsonld: [{ "@context": "https://schema.org", "@type": "Article", "headline": alt.h1, "inLanguage": "en", "dateModified": "2026-12-19" }],
  body: () => runwayAltPage() });

/* ---------------- EN audio SEO guides (6 directory pages, checked 2026-12-21) ---------------- */
AUDIO_GUIDES.forEach(g => {
  const isPricing = g.key === "elevenlabs-pricing" || g.key === "tts-api" || g.key === "ai-music";
  const crumbUrl = isPricing ? DOM + "/en/pricing" : DOM + "/en/#guides";
  const crumbName = isPricing ? "Pricing" : "Guides";
  const pageUrl = DOM + "/" + g.path.replace(/index\.html$/, "");
  build({ lang: "en", path: g.path, og: "pricing", alt: { en: g.path },
    title: g.title, desc: g.desc,
    jsonld: [
      { "@context": "https://schema.org", "@type": "WebPage", "name": g.h1, "url": pageUrl, "inLanguage": "en", "dateModified": g.checkedIso || "2026-12-21", "isPartOf": { "@id": DOM + "/en/#website" } },
      { "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": g.faq.map(([q, ans]) => ({ "@type": "Question", "name": q, "acceptedAnswer": { "@type": "Answer", "text": g.checked ? ans.split("Dec 21, 2026").join(g.checked) : ans } })) },
      { "@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": DOM + "/en/" },
        { "@type": "ListItem", "position": 2, "name": crumbName, "item": crumbUrl },
        { "@type": "ListItem", "position": 3, "name": g.h1, "item": pageUrl }
      ] }
    ],
    body: () => renderAudioGuide(g) });
});

/* ---------------- EN video SEO guides (6 directory pages, checked 2026-12-30) ---------------- */
VIDEO_GUIDES.forEach(g => {
  const pageUrl = DOM + "/" + g.path.replace(/index\.html$/, "");
  build({ lang: "en", path: g.path, og: "pricing", alt: { en: g.path },
    title: g.title, desc: g.desc,
    jsonld: videoGuideJsonLd(g),
    body: () => renderVideoGuide(g) });
});

/* ---------------- sitemap ---------------- */
const allPages = out.slice();
const sm = [];
function addSm(zh, en, mod) {
  const urls = [];
  if (zh) urls.push(zh);
  if (en) urls.push(en);
  urls.forEach(u => {
    const alts = [];
    if (zh) alts.push(`    <xhtml:link rel="alternate" hreflang="zh-CN" href="${absUrl(zh)}"/>`);
    if (en) alts.push(`    <xhtml:link rel="alternate" hreflang="en" href="${absUrl(en)}"/>`);
    alts.push(`    <xhtml:link rel="alternate" hreflang="x-default" href="${absUrl(en || zh)}"/>`);
    sm.push(`  <url>\n    <loc>${absUrl(u)}</loc>\n    <lastmod>${mod}</lastmod>\n${alts.join("\n")}\n  </url>`);
  });
}
// existing + new pairs（本轮更新的页面统一 lastmod 2026-12-30；音频专题数据核对日 2026-12-21）
const LASTMOD = "2026-12-30";
addSm("index.html", "en/index.html", LASTMOD);
addSm("pricing.html", "en/pricing.html", LASTMOD);
DETAILS.forEach(n => addSm(`tools/${DETAIL[n].slug}/index.html`, `en/tools/${DETAIL[n].slug}/index.html`, LASTMOD));
CATS.forEach(c => addSm(`category/${CAT_SLUG[c.id]}.html`, `en/category/${CAT_SLUG[c.id]}.html`, LASTMOD));
["index.html", "2-6/index.html", "3-0/index.html", "2-5/index.html", "2-0/index.html"].forEach(f => addSm("seedance/" + f, "en/seedance/" + f, LASTMOD));
PAGES.workflows.zh.forEach(w => addSm("workflows/" + w.id + ".html", "en/workflows/" + w.id + ".html", "2026-12-19"));
["about.html"].forEach(f => addSm(f, "en/" + f, LASTMOD));
["privacy.html", "disclaimer.html", "contact.html", "submit.html", "media-kit.html"].forEach(f => addSm(f, "en/" + f, "2026-12-19"));
addSm(null, "en/vs/seedance-vs-kling.html", "2027-01-01");
addSm(null, "en/alternatives/runway-alternatives.html", LASTMOD);
AUDIO_GUIDES.forEach(g => addSm(null, g.path, g.checkedIso || "2026-12-21"));
VIDEO_GUIDES.forEach(g => addSm(null, g.path, g.iso || LASTMOD));

fs.writeFileSync(path.join(dir, "public", "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${sm.join("\n")}
</urlset>
`, "utf8");
console.log("generated pages:", out.length, "; sitemap urls:", sm.length);

/* ---------------- search index（⌘K 命令面板数据） ---------------- */
(function () {
  const sites = SITES.map(s => ({
    n: s.n, en: (EN.tools[s.n] || {}).n || s.n, o: s.o, oe: (EN.orgs || {})[s.o] || s.o,
    c: s.c, u: s.u || "", a: s.affUrl || s.a || "", slug: DETAIL[s.n] ? DETAIL[s.n].slug : "",
    of: (s.of && !(s.of.expiresAt && s.of.expiresAt < "2026-12-19")) ? 1 : 0, t: s.t || [], k: s.k || ""
  }));
  const dirJs = path.join(dir, "public", "assets", "js");
  fs.mkdirSync(dirJs, { recursive: true });
  fs.writeFileSync(path.join(dirJs, "search-index.js"), "window.AVC_SEARCH = " + JSON.stringify({ sites }) + ";\n", "utf8");
})();
