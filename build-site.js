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

const SITES = window.SITES, CATS = window.CATS, DETAIL = window.DETAIL;
const EN = window.EN, PAGES = window.PAGES;
const DOM = "https://aividcost.com";
const indexHtml = fs.readFileSync(path.join(dir, "public", "index.html"), "utf8");
const PRICE = eval("(" + indexHtml.match(/const PRICE = (\{[\s\S]*?\n\});/)[1] + ")");

const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const S = SITES;
const byName = Object.fromEntries(SITES.map(s => [s.n, s]));
const CAT_SLUG = { model: "models", onestop: "all-in-one", industrial: "pipeline", light: "lightweight", single: "specialized" };
const DETAILS = Object.keys(DETAIL);
const hasDetail = n => !!DETAIL[n];
const cnN = SITES.filter(s => (s.rg || "cn") === "cn").length;
const intlN = SITES.filter(s => s.rg === "intl").length;

/* ---------------- shared styles ---------------- */
const CSS = `
:root{--bg:#faf9f7;--card:#fff;--card-2:#f4f2ee;--bd:#e6e3dd;--bd-2:#d8d4cc;--tx:#1a1917;--tx-2:#635f58;--tx-3:#918c83;--ac:#b8412c;--ac-soft:#fbeae6;--ok:#2a6b34;--ok-soft:#e9f4ea;--warn:#8a5b16;--warn-soft:#fbf1de;--r:12px;--f:-apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Hiragino Sans GB","Microsoft YaHei",sans-serif;--mono:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace}
@media(prefers-color-scheme:dark){:root{--bg:#131312;--card:#1b1b19;--card-2:#222220;--bd:#2e2e2b;--bd-2:#3d3d39;--tx:#edebe6;--tx-2:#a5a098;--tx-3:#787369;--ac:#e8705a;--ac-soft:#33201c;--ok:#7fbf8a;--ok-soft:#1d2a1f;--warn:#d9a95c;--warn-soft:#2b2317}}
html[data-theme="dark"]{--bg:#131312;--card:#1b1b19;--card-2:#222220;--bd:#2e2e2b;--bd-2:#3d3d39;--tx:#edebe6;--tx-2:#a5a098;--tx-3:#787369;--ac:#e8705a;--ac-soft:#33201c;--ok:#7fbf8a;--ok-soft:#1d2a1f;--warn:#d9a95c;--warn-soft:#2b2317}
html[data-theme="light"]{--bg:#faf9f7;--card:#fff;--card-2:#f4f2ee;--bd:#e6e3dd;--bd-2:#d8d4cc;--tx:#1a1917;--tx-2:#635f58;--tx-3:#918c83;--ac:#b8412c;--ac-soft:#fbeae6;--ok:#2a6b34;--ok-soft:#e9f4ea;--warn:#8a5b16;--warn-soft:#fbf1de}
*{box-sizing:border-box;margin:0;padding:0}
body{background:var(--bg);color:var(--tx);font-family:var(--f);font-size:15px;line-height:1.68;-webkit-font-smoothing:antialiased}
a{color:inherit;text-decoration:none}
.wrap{max-width:1060px;margin:0 auto;padding:0 24px}
.hd{position:sticky;top:0;z-index:50;background:color-mix(in srgb,var(--bg) 90%,transparent);backdrop-filter:blur(14px);border-bottom:1px solid var(--bd)}
.hd-in{display:flex;align-items:center;gap:14px;height:58px}
.brand{display:flex;align-items:center;gap:8px;font-size:15.5px;font-weight:600;white-space:nowrap}
.brand i{display:flex;width:25px;height:25px;border-radius:7px;background:var(--ac);color:#fff;font-style:normal;font-size:12.5px;font-weight:600;align-items:center;justify-content:center}
.sp{flex:1}
.nav{display:flex;gap:2px;font-size:13px;color:var(--tx-2);flex-wrap:wrap}
.nav a{padding:5px 8px;border-radius:7px;white-space:nowrap}
.nav a:hover{background:var(--card-2);color:var(--tx)}
.lng{font-size:12.5px;padding:5px 9px;border-radius:8px;border:1px solid var(--bd);background:var(--card);color:var(--tx-2);white-space:nowrap}
.lng:hover{border-color:var(--bd-2);color:var(--tx)}
.crumb{font-size:12.5px;color:var(--tx-3);padding:20px 0 0;display:flex;gap:6px;flex-wrap:wrap}
.crumb a{color:var(--tx-2)}.crumb a:hover{color:var(--ac)}
.hero{padding:22px 0 6px}
.hero h1{font-size:32px;line-height:1.3;letter-spacing:-.5px;font-weight:600}
.hero .lead{color:var(--tx-2);margin-top:12px;max-width:760px;font-size:15.5px}
.hero .meta{display:flex;gap:8px;flex-wrap:wrap;margin-top:14px}
.tag{display:inline-flex;align-items:center;font-size:12px;padding:3px 9px;border-radius:7px;background:var(--card);border:1px solid var(--bd);color:var(--tx-2)}
.tag.ok{background:var(--ok-soft);color:var(--ok);border-color:transparent}
.tag.warn{background:var(--warn-soft);color:var(--warn);border-color:transparent}
.tag.ac{background:var(--ac-soft);color:var(--ac);border-color:transparent}
section{padding:26px 0 0}
h2{font-size:20px;font-weight:600;letter-spacing:-.2px;padding-bottom:10px;border-bottom:1px solid var(--bd);margin-bottom:14px}
h3{font-size:15px;font-weight:600;margin:14px 0 6px}
p{color:var(--tx-2);margin:8px 0}
p b{color:var(--tx);font-weight:500}
ul,ol{margin:8px 0 8px 18px;color:var(--tx-2)}
table{width:100%;border-collapse:collapse;background:var(--card);border:1px solid var(--bd);border-radius:var(--r);overflow:hidden;font-size:13.5px;margin:10px 0}
td,th{padding:10px 13px;border-bottom:1px solid var(--bd);vertical-align:top;text-align:left;color:var(--tx-2);line-height:1.6}
th{background:var(--card-2);font-size:11.5px;color:var(--tx-3);font-weight:500;white-space:nowrap}
tr:last-child td{border-bottom:0}
td b{color:var(--tx);font-weight:500}
.num{font-family:var(--mono);font-size:12.5px;white-space:nowrap}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:10px}
.card{display:flex;flex-direction:column;gap:7px;background:var(--card);border:1px solid var(--bd);border-radius:var(--r);padding:13px 14px;transition:.15s}
.card:hover{border-color:var(--bd-2);transform:translateY(-1px)}
.card .tt{font-size:14.5px;font-weight:600;display:flex;gap:6px;align-items:center;flex-wrap:wrap}
.card .org{font-size:12px;color:var(--tx-3)}
.card .ds{font-size:12.8px;color:var(--tx-2);line-height:1.58}
.sk{display:flex;gap:6px;align-items:flex-start;font-size:12.3px;color:var(--tx);line-height:1.5}
.sk i{font-style:normal;flex-shrink:0;font-size:10.5px;padding:1px 5px;border-radius:4px;background:var(--ac-soft);color:var(--ac);margin-top:2px;font-weight:500;white-space:nowrap}
.badge{font-size:10.5px;padding:1px 6px;border-radius:4px;font-weight:500}
.badge.ok{background:var(--ok-soft);color:var(--ok)}
.badge.warn{background:var(--warn-soft);color:var(--warn)}
.badge.n{background:var(--card-2);color:var(--tx-3)}
.btn{display:inline-flex;align-items:center;gap:6px;height:40px;padding:0 16px;border-radius:10px;background:var(--tx);color:var(--bg);font-size:13.5px;font-weight:500}
.btn.ghost{background:var(--card);color:var(--tx);border:1px solid var(--bd)}
.cta{display:flex;gap:8px;flex-wrap:wrap;margin:14px 0 0}
.note{background:var(--card-2);border-radius:var(--r);padding:13px 15px;font-size:12.8px;color:var(--tx-2);margin:12px 0;line-height:1.7}
.note b{color:var(--tx)}
.calc{display:flex;flex-wrap:wrap;gap:14px 20px;align-items:flex-end;margin:14px 0 16px;padding:13px 16px;border:1px solid var(--bd);border-radius:var(--r);background:var(--card)}
.calc label{display:flex;flex-direction:column;gap:6px;font-size:12px;color:var(--tx-3)}
.calc select{height:34px;border:1px solid var(--bd);border-radius:8px;background:var(--card-2);color:var(--tx);font-size:13px;padding:0 8px;font-family:var(--f)}
.calc-hint{flex:1;min-width:220px;font-size:12px;color:var(--tx-3);line-height:1.6}
.faq{border:1px solid var(--bd);border-radius:var(--r);background:var(--card);overflow:hidden}
.faq details{border-bottom:1px solid var(--bd)}
.faq details:last-child{border-bottom:0}
.faq summary{cursor:pointer;padding:12px 15px;font-size:14px;font-weight:500;list-style:none;display:flex;gap:9px;align-items:center}
.faq summary::-webkit-details-marker{display:none}
.faq summary::before{content:"+";color:var(--tx-3);font-size:16px;line-height:1}
.faq details[open] summary::before{content:"−"}
.faq p{padding:0 15px 13px 38px;margin:0;font-size:13px}
.rel{display:flex;gap:7px;flex-wrap:wrap;margin:8px 0}
.rel a{font-size:13px;padding:6px 11px;border-radius:8px;border:1px solid var(--bd);background:var(--card);color:var(--tx-2)}
.rel a:hover{border-color:var(--bd-2);color:var(--tx)}
.ft{margin-top:44px;border-top:1px solid var(--bd);padding:20px 0 44px;font-size:12.5px;color:var(--tx-3);line-height:1.8}
.ft a{color:var(--tx-2);text-decoration:underline;text-decoration-color:var(--bd-2)}
.ft .fl{display:flex;gap:12px;flex-wrap:wrap;margin:6px 0}
.steps tr td:first-child{width:150px;color:var(--tx-3);font-size:12.5px}
@media(max-width:720px){.wrap{padding:0 16px}.hero h1{font-size:25px}.hd-in{height:52px;gap:8px}.nav{display:none}}
/* —— 场景算账 / 7 日雷达 / 4 层决策卡（与首页同一套视觉语言） —— */
.c-top{display:flex;gap:9px;align-items:center}
.pr-lg{margin-left:auto;font-family:var(--mono);font-size:12px;font-weight:600;color:var(--ac);white-space:nowrap;letter-spacing:-.2px}
.of{display:flex;align-items:center;gap:6px;padding:4px 8px;border-radius:7px;background:var(--ok-soft);font-size:11.5px;line-height:1.45;color:var(--tx-2)}
.of i{font-style:normal;flex-shrink:0;font-size:10px;font-weight:600;color:var(--ok)}
.of span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.bt{display:flex;gap:6px;align-items:flex-start;font-size:12px;line-height:1.5;color:var(--tx-2)}
.bt i{font-style:normal;flex-shrink:0;font-size:10px;padding:1px 5px;border-radius:4px;background:var(--warn-soft);color:var(--warn);font-weight:600;margin-top:2px}
.upd{display:flex;align-items:center;gap:6px;font-size:11.5px;color:var(--tx-3);line-height:1.4}
.upd .dot{width:6px;height:6px;border-radius:50%;background:var(--ok);flex-shrink:0;animation:bp 2.4s ease-in-out infinite}
.upd time{font-family:var(--mono);flex-shrink:0}
.upd span:last-child{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
@keyframes bp{0%,100%{opacity:.45}50%{opacity:1}}
.decide{margin:18px 0 0;border:1px solid var(--bd);border-radius:14px;background:var(--card);padding:13px 14px}
.dec-tabs{display:flex;gap:6px;flex-wrap:wrap;align-items:center}
.dec-tab{height:30px;padding:0 12px;border-radius:999px;border:1px solid var(--bd);background:var(--card);color:var(--tx-2);font-size:12.5px;cursor:pointer;font-family:var(--f);transition:.15s}
.dec-tab:hover{border-color:var(--bd-2);color:var(--tx)}
.dec-tab.on{background:var(--tx);color:var(--bg);border-color:var(--tx)}
.dec-sub{margin-left:auto;font-size:11.5px;color:var(--tx-3)}
.dec-body{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin-top:12px}
.dec-item{display:flex;flex-direction:column;gap:3px;border:1px solid var(--bd);border-radius:10px;padding:10px 12px;background:var(--card-2);text-decoration:none;color:var(--tx);transition:.15s}
.dec-item:hover{border-color:var(--bd-2);text-decoration:none}
.dec-item .dn{font-size:13px;font-weight:600}
.dec-item .dp{font-family:var(--mono);font-size:12.5px;font-weight:600;color:var(--ac)}
.dec-item .db{font-size:12px;color:var(--tx-2)}
.dec-item .dnote{font-size:11.5px;color:var(--tx-3);line-height:1.45}
.dec-foot{display:flex;justify-content:flex-end;margin-top:10px;font-size:12px}
.dec-foot a{color:var(--ac)}
.radar{display:flex;flex-wrap:wrap;gap:6px 16px;align-items:center;margin:12px 0 0;padding:9px 14px;border:1px solid var(--bd);border-radius:11px;background:var(--card);font-size:12.5px;color:var(--tx-2)}
.radar[hidden]{display:none}
.radar .rl{font-size:11px;letter-spacing:.08em;color:var(--tx-3);font-weight:600;flex-shrink:0}
.rd-item{display:inline-flex;gap:7px;align-items:center;white-space:nowrap}
.rd-item time{font-family:var(--mono);font-size:11.5px;color:var(--tx-3)}
.fbar{display:flex;gap:8px;flex-wrap:wrap;margin:4px 0 16px}
.fbar .chip{height:30px;padding:0 12px;border-radius:999px;border:1px solid var(--bd);background:var(--card);color:var(--tx-2);font-size:12.5px;cursor:pointer;font-family:var(--f);transition:.15s}
.fbar .chip:hover{border-color:var(--bd-2);color:var(--tx)}
.fbar .chip.on{background:var(--tx);color:var(--bg);border-color:var(--tx)}
@media(max-width:720px){.dec-body{grid-template-columns:1fr}.dec-sub{margin-left:0;width:100%}}

`;

/* ---------------- page shell ---------------- */
const UI = {
  zh: { brand: "剧造导航", home: "工具库", pricing: "价格对照", seedance: "Seedance", workflows: "工作流", submit: "提交工具", other: "EN",
    foot: "仅收录创作端工具，不含发行平台。链接状态：已核验 / 未检测 / 待核验。",
    footLinks: [["关于", "about.html"], ["隐私", "privacy.html"], ["免责声明", "disclaimer.html"], ["联系", "contact.html"], ["提交工具", "submit.html"], ["商务合作", "media-kit.html"]],
    banner: "检测到您的浏览器语言为英文，是否切换至英文版？", bannerBtn: "Switch to English", bannerNo: "无需切换" },
  en: { brand: "Juzhao Directory", home: "Tools", pricing: "Pricing", seedance: "Seedance", workflows: "Workflows", submit: "Submit", other: "中文",
    foot: "Creation tools only. No distribution platforms. Link status: Verified / Unchecked / Pending.",
    footLinks: [["About", "en/about.html"], ["Privacy", "en/privacy.html"], ["Disclaimer", "en/disclaimer.html"], ["Contact", "en/contact.html"], ["Submit", "en/submit.html"], ["Partnership", "en/media-kit.html"]],
    banner: "It looks like your browser is in Chinese. Switch to 中文?", bannerBtn: "切换到中文", bannerNo: "Dismiss" }
};

const pageUrlPath = (p) => (p === "index.html" ? "" : p.endsWith("/index.html") ? p.slice(0, -10) : p);
const absUrl = (p) => `${DOM}/${pageUrlPath(p)}`;

function headMeta(p) {
  const url = absUrl(p.path);
  let hreflang = "";
  if (p.alt) {
    if (p.alt.zh) hreflang += `<link rel="alternate" hreflang="zh-CN" href="${absUrl(p.alt.zh)}">\n`;
    if (p.alt.en) hreflang += `<link rel="alternate" hreflang="en" href="${absUrl(p.alt.en)}">\n`;
    hreflang += `<link rel="alternate" hreflang="x-default" href="${absUrl(p.alt.en || p.alt.zh)}">\n`;
  }
  return `<title>${esc(p.title)}</title>
<meta name="description" content="${esc(p.desc)}">
<link rel="canonical" href="${url}">
${hreflang}<meta name="robots" content="index,follow,max-image-preview:large">
<meta name="theme-color" content="#faf9f7">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='8' fill='%23b8412c'/%3E%3Ctext x='16' y='23' font-size='19' font-weight='600' text-anchor='middle' fill='%23fff' font-family='sans-serif'%3E%E5%89%A7%3C/text%3E%3C/svg%3E">
<meta property="og:type" content="${p.ogtype || "website"}">
<meta property="og:site_name" content="${p.lang === "zh" ? "剧造导航" : "Juzhao Directory"}">
<meta property="og:locale" content="${p.lang === "zh" ? "zh_CN" : "en_US"}">
<meta property="og:title" content="${esc(p.title)}">
<meta property="og:description" content="${esc(p.desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${DOM}/assets/og/${p.og || "default"}-${p.lang}.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(p.title)}">
<meta name="twitter:description" content="${esc(p.desc)}">
<meta name="twitter:image" content="${DOM}/assets/og/${p.og || "default"}-${p.lang}.png">
${(p.jsonld || []).map(j => `<script type="application/ld+json">\n${JSON.stringify(j, null, 1)}\n</script>`).join("\n")}`;
}

function shell(p, body, pre) {
  const ui = UI[p.lang];
  const navTargets = { zh: [["index.html", ui.home], ["pricing.html", ui.pricing], ["seedance/index.html", ui.seedance], ["workflows/free-stack.html", ui.workflows], ["submit.html", ui.submit]],
    en: [["en/index.html", ui.home], ["en/pricing.html", ui.pricing], ["en/seedance/index.html", ui.seedance], ["en/workflows/free-stack.html", ui.workflows], ["en/submit.html", ui.submit]] }[p.lang];
  const nav = navTargets.map(([h, t]) => `<a href="${pre}${h}">${t}</a>`).join("");
  const otherLang = p.lang === "zh" ? "en" : "zh";
  const otherHref = p.alt && p.alt[otherLang] ? pre + p.alt[otherLang] : (p.lang === "zh" ? pre + "en/index.html" : pre + "index.html");
  const fl = ui.footLinks.map(([t, h]) => `<a href="${pre}${h}">${t}</a>`).join("");
  return `<!DOCTYPE html>
<html lang="${p.lang === "zh" ? "zh-CN" : "en"}">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
${headMeta(p)}
<style>${CSS}</style>
</head>
<body>
<header class="hd"><div class="wrap hd-in">
  <a class="brand" href="${pre}${p.lang === "zh" ? "index.html" : "en/index.html"}"><i>${p.lang === "zh" ? "剧" : "J"}</i>${ui.brand}</a>
  <span class="sp"></span>
  <nav class="nav">${nav}</nav>
  <a class="lng" href="${otherHref}" data-lang-switch>${ui.other}</a>
</div></header>
<main class="wrap">
${body}
<footer class="ft">
  <p>${ui.foot}</p>
  <div class="fl">${fl}</div>
  <p>${p.lang === "zh" ? "价格核对 2026-12-19 · 链接巡检 2026-12-18 · 汇率基准 1 USD = 6.7 CNY · 收录不等于推荐。" : "Prices checked 2026-12-19 · Links checked 2026-12-18 · FX baseline 1 USD = 6.7 CNY · Listing is not an endorsement."}</p>
</footer>
</main>
<div id="geobanner" hidden></div>
<script src="${pre}assets/ui.js" defer></script>
<script>
(function(){
  try{
    var saved=localStorage.getItem("jz-theme");
    if(saved){document.documentElement.dataset.theme=saved;}
    var lang="${p.lang}";
    var seen=localStorage.getItem("jz-langhint");
    var bl=(navigator.language||"");
    var looksZh=/^zh/i.test(bl);
    var ck=document.cookie.match(/(?:^|;\\s*)geo_hint=(ZH|EN)/i);
    var hint=ck?ck[1].toLowerCase():(bl?(looksZh?"zh":"en"):"");
    var mismatch=(lang==="zh"&&hint==="en")||(lang==="en"&&hint==="zh");
    var box=document.getElementById("geobanner");
    if(mismatch&&!seen&&box){
      box.hidden=false;
      box.style.cssText="position:fixed;left:0;right:0;bottom:0;z-index:99;background:var(--tx);color:var(--bg);font-size:13px;padding:10px 16px;display:flex;gap:10px;align-items:center;justify-content:center;flex-wrap:wrap";
      var sp=document.createElement("span"); sp.textContent=${JSON.stringify(ui.banner)};
      var a=document.createElement("a"); a.href=document.querySelector("[data-lang-switch]").getAttribute("href"); a.textContent=${JSON.stringify(ui.bannerBtn)}; a.style.cssText="color:inherit;text-decoration:underline;font-weight:600";
      var bt=document.createElement("button"); bt.textContent=${JSON.stringify(ui.bannerNo)}; bt.style.cssText="background:none;border:0;color:inherit;cursor:pointer;font-size:14px;opacity:.7";
      bt.onclick=function(){box.hidden=true;localStorage.setItem("jz-langhint","1");};
      box.appendChild(sp); box.appendChild(a); box.appendChild(bt);
    }
  }catch(e){}
})();
</script>
</body>
</html>`;
}

function write(p, html) { fs.mkdirSync(path.dirname(path.join(dir, "public", p)), { recursive: true }); fs.writeFileSync(path.join(dir, "public", p), html, "utf8"); out.push(p); }
const out = [];
function build(p) { write(p.path, shell(p, p.body(p.pre || "../".repeat(p.path.split("/").length - 1)), p.pre || "../".repeat(p.path.split("/").length - 1))); }

/* ---------------- cards ---------------- */
function statusBadge(s, lang) {
  if (s.v === "unchecked") return `<span class="badge warn">${lang === "zh" ? "未检测" : "Unchecked"}</span>`;
  if (s.u) return `<span class="badge ok">${lang === "zh" ? "已核验" : "Verified"}</span>`;
  return `<span class="badge warn">${lang === "zh" ? "待核验" : "Pending"}</span>`;
}
function cardHTML(s, lang, pre) {
  const en = EN.tools[s.n] || {};
  const isZh = lang === "zh";
  const nm = isZh ? s.n : (en.n || s.n);
  const ds = isZh ? s.d : (en.t || s.d);
  let href, ext = false;
  if (hasDetail(s.n)) href = pre + (isZh ? "tools/" + DETAIL[s.n].slug + "/" : "en/tools/" + DETAIL[s.n].slug + "/");
  else if (s.u) { href = s.a || ("https://" + s.u); ext = true; }
  const tag = ext ? ` target="_blank" rel="${s.a ? "sponsored noopener" : "noopener"}"` : "";
  const sk = isZh ? (s.k || "") : ((EN.skill || {})[s.n] || "");
  const pr = PRICE[s.n];
  const prTxt = isZh ? (pr ? pr.s : "") : ((EN.price && EN.price[s.n] && EN.price[s.n].s) || "");
  const ofTxt = s.of ? (isZh ? s.of.zh : s.of.en) : "";
  const btTxt = s.bt ? (isZh ? s.bt.zh : s.bt.en) : "";
  const luTxt = s.lu ? (isZh ? s.lu.zh : s.lu.en) : "";
  const luDate = s.lu ? s.lu.date : "";
  const body = `<div class="c-top"><div><div class="tt">${esc(nm)} ${statusBadge(s, lang)}</div><div class="org">${esc(isZh ? s.o : ((EN.orgs || {})[s.o] || s.o))}</div></div>${prTxt ? `<div class="pr-lg">${esc(prTxt)}</div>` : ""}</div>
${ofTxt ? `<div class="of" data-exp="${s.of.expiresAt || ""}"><i>${isZh ? "官网新人" : "Site perk"}</i><span>${esc(ofTxt)}</span></div>` : ""}
<div class="sk"><i>${isZh ? "擅长" : "Strength"}</i><span>${esc(sk)}</span></div><div class="ds">${esc(ds)}</div>
${btTxt ? `<div class="bt"><i>${isZh ? "避坑" : "Watch out"}</i><span>${esc(btTxt)}</span></div>` : ""}
${luTxt ? `<div class="upd" data-update-date="${luDate}"><span class="dot"></span><time>${luDate.slice(5)}</time><span>${esc(luTxt)}</span></div>` : ""}`;
  const cls = "card" + (ofTxt ? " has-of" : "");
  const attr = ofTxt ? ' data-of="1"' : "";
  return href ? `<a class="${cls}"${attr} href="${href}"${tag}>${body}</a>` : `<div class="${cls}"${attr}>${body}</div>`;
}

/* ---------------- category pages ---------------- */
CATS.forEach(c => {
  const list = SITES.filter(s => s.c === c.id);
  const slug = CAT_SLUG[c.id];
  const zh = {
    lang: "zh", path: `category/${slug}.html`, og: "default", ogtype: "website",
    alt: { zh: `category/${slug}.html`, en: `en/category/${slug}.html` },
    title: `${c.name}：${list.length} 个平台收录与选型｜剧造导航`,
    desc: `${c.name}共 ${list.length} 个：${list.slice(0, 5).map(s => s.n).join("、")} 等。${c.note}。含定价、适用与不适用的客观说明。`,
    jsonld: [{ "@context": "https://schema.org", "@type": "CollectionPage", "name": c.name, "url": DOM + `/category/${slug}.html`, "inLanguage": "zh-CN", "isPartOf": { "@id": DOM + "/#website" }, "mainEntity": { "@type": "ItemList", "numberOfItems": list.length, "itemListElement": list.map((s, i) => ({ "@type": "ListItem", "position": i + 1, "name": s.n })) } }],
    body: pre => `
<nav class="crumb"><a href="${pre}index.html">首页</a> / <span>${esc(c.name)}</span></nav>
<header class="hero"><h1>${esc(c.name)}</h1><p class="lead">${esc(c.note)}。共 <b>${list.length}</b> 个平台，按收录顺序排列。</p></header>
<section><div class="grid">${list.map(s => cardHTML(s, "zh", pre)).join("")}</div></section>
<section><h2>相关阅读</h2><div class="rel"><a href="${pre}index.html">全部 ${SITES.length} 个平台 →</a><a href="${pre}pricing.html">价格对照 →</a><a href="${pre}seedance/index.html">Seedance 专题 →</a><a href="${pre}workflows/free-stack.html">三套工作流 →</a></div></section>`
  };
  build(zh);
  const en = {
    lang: "en", path: `en/category/${slug}.html`, og: "default", ogtype: "website",
    alt: { zh: `category/${slug}.html`, en: `en/category/${slug}.html` },
    title: `${EN.cats[c.id].name}: ${list.length} ${c.id === "model" ? "video generation models" : "AI video creation platforms"} compared`,
    desc: `${EN.cats[c.id].name} — ${list.length} tools including ${list.slice(0, 5).map(s => (EN.tools[s.n] || {}).n || s.n).join(", ")}. Pricing, strengths and who each is not for.`,
    jsonld: [{ "@context": "https://schema.org", "@type": "CollectionPage", "name": EN.cats[c.id].name, "url": DOM + `/en/category/${slug}.html`, "inLanguage": "en", "mainEntity": { "@type": "ItemList", "numberOfItems": list.length, "itemListElement": list.map((s, i) => ({ "@type": "ListItem", "position": i + 1, "name": (EN.tools[s.n] || {}).n || s.n })) } }],
    body: pre => `
<nav class="crumb"><a href="${pre}en/index.html">Home</a> / <span>${esc(EN.cats[c.id].name)}</span></nav>
<header class="hero"><h1>${esc(EN.cats[c.id].name)}</h1><p class="lead">${esc(EN.cats[c.id].note)}. <b>${list.length}</b> tools in this layer.</p></header>
<section><div class="grid">${list.map(s => cardHTML(s, "en", pre)).join("")}</div></section>
<section><h2>Keep reading</h2><div class="rel"><a href="${pre}en/index.html">All ${SITES.length} tools →</a><a href="${pre}en/pricing.html">Pricing comparison →</a><a href="${pre}en/seedance/index.html">Seedance hub →</a><a href="${pre}en/workflows/free-stack.html">Workflow stacks →</a></div></section>`
  };
  build(en);
});

/* ---------------- seedance cluster ---------------- */
function sLink(lang, pre, file) {
  return pre + (lang === "zh" ? "seedance/" + file : "en/seedance/" + file);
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
<div class="note"><b>${isZh ? "工作流建议：" : "Workflow tips:"}</b> ${T.tips.map(esc).join(isZh ? " " : " ")}</div>
<div class="cta"><a class="btn" href="${pre}${isZh ? "pricing.html" : "en/pricing.html"}">${isZh ? "完整价格对照与测算 →" : "Full pricing table and calculator →"}</a><a class="btn ghost" href="${sLink(lang, pre, "2-5.html")}">${isZh ? "对比 Seedance 2.5" : "Compare Seedance 2.5"}</a></div></section>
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
    const ep = isZh ? "按 ¥3.74/秒算，3 分钟（180 秒）约 ¥673；按 2.5 次重试约 ¥1,683。作为对比：Seedance 2.6 旗舰版 1080p ¥3.7/秒（3 分钟约 ¥666），2.6 Flash 1080p ¥1.2/秒（约 ¥216），HappyWan ¥216、MAGI-2 ¥90。" : "At ¥3.74/sec a 3-minute (180s) episode costs about ¥673; with 2.5x retries about ¥1,683. For comparison: Seedance 2.6 flagship 1080p is ¥3.7/sec (~¥666 per 3 minutes), 2.6 Flash 1080p is ¥1.2/sec (~¥216), HappyWan ¥216 and MAGI-2 ¥90.";
    return `
<nav class="crumb"><a href="${pre}${isZh ? "index.html" : "en/index.html"}">${isZh ? "首页" : "Home"}</a> / <a href="${sLink(lang, pre, "index.html")}">Seedance</a> / <span>2.5</span></nav>
<header class="hero"><div class="note" style="margin-top:0"><b>${isZh ? "2.6 已发布：" : "2.6 is out:"}</b> ${isZh ? "2026-12-16 发布旗舰版与 2.6 Flash，取消 480p，旗舰版支持原生 4K；国内刊例价与 2.5 持平。" : "Released Dec 16, 2026 with a flagship and 2.6 Flash; 480p is dropped and the flagship adds native 4K; China list prices match 2.5."} <a href="${sLink(lang, pre, "2-6.html")}"><b>${isZh ? "查看 Seedance 2.6 →" : "See Seedance 2.6 →"}</b></a></div>
<h1>${isZh ? "Seedance 2.5 是什么？价格、入口与 2.0 对比" : "Seedance 2.5: what it is, price, access and 2.0 comparison"}</h1>
<p class="lead">${isZh ? "Seedance 2.5 是字节跳动 Seed 的视频生成模型，2026 年 7 月上线，单次最长 30 秒，支持多镜头叙事与原生音画同步。2.6 发布前它是 Seedance 系列的主力版本。" : "Seedance 2.5 is ByteDance Seed's video-generation model, released in July 2026 with up to 30 seconds per generation, multi-shot storytelling and native synchronized audio. It was the mainstream Seedance version until 2.6 arrived."}</p>
<div class="meta"><span class="tag ok">${isZh ? "在运行" : "Available"}</span><span class="tag">${isZh ? "30 秒直出" : "30s output"}</span><span class="tag">${isZh ? "按 token 计费" : "Token-billed"}</span><span class="tag">${isZh ? "上一代版本" : "Previous version"}</span></div></header>
<section><h2>${isZh ? "关键参数" : "Key facts"}</h2>
<div style="overflow-x:auto"><table><tr><td>${isZh ? "厂商" : "Vendor"}</td><td><b>${isZh ? "字节跳动 Seed" : "ByteDance Seed"}</b></td></tr>
<tr><td>${isZh ? "单次时长" : "Clip length"}</td><td>30 ${isZh ? "秒" : "seconds"}</td></tr>
<tr><td>${isZh ? "输入" : "Inputs"}</td><td>${isZh ? "文本、图片、参考素材（最多 50 个）" : "Text, image, up to 50 references"}</td></tr>
<tr><td>${isZh ? "音画" : "Audio"}</td><td>${isZh ? "原生音画同步，支持对白" : "Native synchronized audio, dialogue supported"}</td></tr>
<tr><td>${isZh ? "价格" : "Price"}</td><td>${isZh ? "按 token 计费，约 ¥3.74/秒（30 秒约 ¥37.4）" : "Token-billed, ~¥3.74/sec (about ¥37 for 30s)"}</td></tr>
<tr><td>${isZh ? "可用入口" : "Where"}</td><td>${isZh ? "即梦、火山引擎方舟、LibTV" : "Jimeng, Volcengine Ark, LibTV"}</td></tr></table></div></section>
<section><h2>${isZh ? "一集 3 分钟要多少钱" : "What a 3-minute episode costs"}</h2><p>${esc(ep)}</p></section>
<section><h2>${isZh ? "适合 / 不适合" : "Best for / not for"}</h2>
<p><b>${isZh ? "适合：" : "Best for:"}</b>${isZh ? "多镜头叙事、带对白剧情短片、先做分镜预演再生成。" : "multi-shot storytelling, short scenes with dialogue, previz before final renders."}<br><b>${isZh ? "不适合：" : "Not for:"}</b>${isZh ? "原生 4K 与视频编辑（改选 Seedance 2.6 旗舰版）；长单镜动作戏（改选 Kling 4.5 Preview）；预算极紧的批量铺量（HappyWan ¥1.2/秒、MAGI-2 ¥0.5/秒更省）。" : "native 4K and video editing (use Seedance 2.6 flagship); long single-take action (use Kling 4.5 Preview); the tightest budgets (HappyWan ¥1.2/sec or MAGI-2 ¥0.5/sec cost less)."}</p></section>
<section><h2>${isZh ? "与 2.0 的主要差别" : "Main differences vs 2.0"}</h2>
<div style="overflow-x:auto"><table><thead><tr><th></th><th>2.0</th><th>2.5</th><th>2.6</th></tr></thead><tbody>
<tr><td>${isZh ? "发布时间" : "Release"}</td><td>2026-02-12</td><td>2026-07</td><td>2026-12-16</td></tr>
<tr><td>${isZh ? "单次时长" : "Clip length"}</td><td>15 ${isZh ? "秒" : "s"}</td><td>30 ${isZh ? "秒" : "s"}</td><td>4–30 ${isZh ? "秒" : "s"}</td></tr>
<tr><td>${isZh ? "参考素材" : "References"}</td><td>${isZh ? "9 图 + 3 视频 + 3 音频" : "9 img + 3 vid + 3 aud"}</td><td>${isZh ? "最多 50 个" : "up to 50"}</td><td>${isZh ? "最多 50（Flash 20）" : "up to 50 (Flash 20)"}</td></tr>
<tr><td>${isZh ? "480p" : "480p"}</td><td>${isZh ? "支持" : "Yes"}</td><td>${isZh ? "支持" : "Yes"}</td><td>${isZh ? "取消" : "Removed"}</td></tr></tbody></table></div></section>
<section><h2>FAQ</h2><div class="faq">${T.faq.slice(0, 3).map(q => `<details><summary>${esc(q[0])}</summary><p>${esc(q[1])}</p></details>`).join("")}</div></section>
<section><div class="rel"><a href="${sLink(lang, pre, "index.html")}">← ${isZh ? "Seedance 总览" : "Seedance hub"}</a><a href="${sLink(lang, pre, "2-6.html")}">Seedance 2.6</a><a href="${sLink(lang, pre, "2-0.html")}">Seedance 2.0</a><a href="${pre}${isZh ? "pricing.html" : "en/pricing.html"}">${isZh ? "价格对照" : "Pricing"}</a></div></section>`;
  }
  // legacy 2-0
  return `
<nav class="crumb"><a href="${pre}${isZh ? "index.html" : "en/index.html"}">${isZh ? "首页" : "Home"}</a> / <a href="${sLink(lang, pre, "index.html")}">Seedance</a> / <span>2.0</span></nav>
<header class="hero"><div class="note" style="margin-top:0"><b>${isZh ? "注意：" : "Note:"}</b> ${isZh ? "2.6 已发布（12-16 发布、12-18 上线 API），当前最新版本。" : "2.6 is out (released Dec 16, API live Dec 18) and is the current version."} <a href="${sLink(lang, pre, "2-6.html")}"><b>${isZh ? "查看 Seedance 2.6 →" : "See Seedance 2.6 →"}</b></a></div>
<h1>Seedance 2.0${isZh ? "：已进入维护期的旧版本" : ": the previous version, kept for reference"}</h1>
<p class="lead">${isZh ? "2026 年 2 月 12 日发布，统一多模态音视频架构，单次生成 15 秒带原生音频的多镜头视频，最多 9 张图片、3 段视频和 3 段音频作为参考。" : "Released Feb 12, 2026 with a unified multimodal audio-video architecture: 15s multi-shot clips with native audio, up to 9 images, 3 videos and 3 audio references."}</p></header>
<section><h2>${isZh ? "保留此页的原因" : "Why this page is retained"}</h2><p>${isZh ? "仍有用户查询 Seedance 2.0 的参数与历史价格。本页保留原始信息以便对照版本差异；新项目建议使用 2.6。" : "Users still look up Seedance 2.0 specifications and earlier pricing. Original information is kept here for version comparison; new projects should use 2.6."}</p></section>
<section><div class="rel"><a href="${sLink(lang, pre, "2-6.html")}">→ Seedance 2.6</a><a href="${sLink(lang, pre, "2-5.html")}">Seedance 2.5</a><a href="${sLink(lang, pre, "index.html")}">${isZh ? "Seedance 总览" : "Seedance hub"}</a></div></section>`;
}
[["zh", "seedance/index.html", 1], ["en", "en/seedance/index.html", 2]].forEach(([lang, pth, depth]) => {
  const pre = "../".repeat(depth);
  build({ lang, path: pth, og: "seedance", alt: { zh: "seedance/index.html", en: "en/seedance/index.html" },
    title: lang === "zh" ? "Seedance 是什么？2.6 / 3.0 版本、价格与入口（2026）｜剧造导航" : "Seedance: 2.6, 3.0 and version pricing (2026) | Juzhao Directory",
    desc: lang === "zh" ? "Seedance 是字节跳动 Seed 的视频模型：1.0→2.0→2.5→2.6，3.0 预计 2027 年初。2.6 旗舰版 720p ¥1.5/秒、1080p ¥3.7/秒、4K ¥6.0/秒；Flash ¥0.6/¥1.2，含入口与替代。" : "Seedance by ByteDance Seed: 1.0 to 2.6, with 3.0 expected in early 2027. 2.6 flagship ¥1.5–6.0/sec, Flash ¥0.6–1.2/sec; access routes and alternatives.",
    jsonld: [{ "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": PAGES.seedance[lang].faq.map(f => ({ "@type": "Question", "name": f[0], "acceptedAnswer": { "@type": "Answer", "text": f[1] } })) }],
    body: () => seedanceHub(lang, pre) });
  build({ lang, path: pth.replace("index.html", "2-6.html"), og: "seedance", alt: { zh: "seedance/2-6.html", en: "en/seedance/2-6.html" },
    title: lang === "zh" ? "Seedance 2.6 价格与参数：旗舰版 ¥1.5–6.0/秒，Flash ¥0.6/1.2｜剧造导航" : "Seedance 2.6 pricing and specs: ¥1.5–6.0/sec flagship, Flash ¥0.6–1.2 | Juzhao Directory",
    desc: lang === "zh" ? "Seedance 2.6 于 2026-12-16 发布、12-18 上线 API：旗舰版 720p ¥1.5/秒、1080p ¥3.7/秒、4K ¥6.0/秒；2.6 Flash 720p ¥0.6/秒、1080p ¥1.2/秒。4–30 秒带原生音频，取消 480p。" : "Seedance 2.6 (Dec 16, 2026; API Dec 18): flagship 720p ¥1.5/s, 1080p ¥3.7/s, 4K ¥6.0/s; 2.6 Flash ¥0.6/s, ¥1.2/s. 4–30s with native audio, 480p removed.",
    jsonld: [
      { "@context": "https://schema.org", "@type": "SoftwareApplication", "name": "Seedance 2.6", "applicationCategory": "MultimediaApplication", "operatingSystem": "Web", "description": PAGES.seedance[lang].s26.lead },
      { "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": PAGES.seedance[lang].s26.faq.map(f => ({ "@type": "Question", "name": f[0], "acceptedAnswer": { "@type": "Answer", "text": f[1] } })) }
    ],
    body: () => seedance26(lang, pre) });
  build({ lang, path: pth.replace("index.html", "3-0.html"), og: "seedance", alt: { zh: "seedance/3-0.html", en: "en/seedance/3-0.html" },
    title: lang === "zh" ? "Seedance 3.0 什么时候发布？已确认信息与传闻核对｜剧造导航" : "Seedance 3.0 release date: confirmed facts and rumours | Juzhao Directory",
    desc: lang === "zh" ? "Seedance 3.0 尚未发布。2026-12-16 发布的是 Seedance 2.6 与 2.6 Flash；官方称 3.0 仍在开发中，或于 2027 年春节前后推出，规格与定价未公布。" : "Seedance 3.0 is not out yet. The Dec 16, 2026 launch was Seedance 2.6 and 2.6 Flash; the official line is 3.0 is still in development, expected around early 2027, with no specs or pricing.",
    jsonld: [{ "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": PAGES.seedance[lang].s30.faq.map(f => ({ "@type": "Question", "name": f[0], "acceptedAnswer": { "@type": "Answer", "text": f[1] } })) }],
    body: () => seedance30(lang, pre) });
  build({ lang, path: pth.replace("index.html", "2-5.html"), og: "seedance", alt: { zh: "seedance/2-5.html", en: "en/seedance/2-5.html" },
    title: lang === "zh" ? "Seedance 2.5 是什么？价格（¥3.74/秒）与 2.0、2.6 对比｜剧造导航" : "Seedance 2.5: price (~¥3.74/sec), 2.0 and 2.6 comparison | Juzhao Directory",
    desc: lang === "zh" ? "Seedance 2.5：30 秒直出、多镜头、原生音画同步，按 token 计费约 ¥3.74/秒。3 分钟成本约 ¥673；附与 2.6、2.0 的差别与替代。" : "Seedance 2.5: 30s output, multi-shot, native audio, ~¥3.74/sec token-billed. A 3-min episode costs ~¥673; differences vs 2.6 and 2.0, plus alternatives.",
    jsonld: [{ "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": PAGES.seedance[lang].faq.slice(0, 3).map(f => ({ "@type": "Question", "name": f[0], "acceptedAnswer": { "@type": "Answer", "text": f[1] } })) }],
    body: () => seedanceVersion(lang, pre, "2-5") });
  build({ lang, path: pth.replace("index.html", "2-0.html"), og: "seedance", alt: { zh: "seedance/2-0.html", en: "en/seedance/2-0.html" },
    title: lang === "zh" ? "Seedance 2.0 参数与版本说明（旧版）｜剧造导航" : "Seedance 2.0 specs and version note (previous) | Juzhao Directory",
    desc: lang === "zh" ? "Seedance 2.0（2026-02-12）参数：15 秒、多镜头音画同步、最多 9 图 3 视频 3 音频参考。旧版本页面，最新版本见 2.6。" : "Seedance 2.0 (Feb 12, 2026): 15s, multi-shot with audio, up to 9 images / 3 videos / 3 audios. Previous-version page; see 2.6 for the latest.",
    body: () => seedanceVersion(lang, pre, "2-0") });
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
      title: lang === "zh" ? `${w.name}：${w.tag}的 AI 视频制作流程｜剧造导航` : `${w.name}: AI video production stack (${w.tag}) | Juzhao Directory`,
      desc: lang === "zh" ? `${w.name}：${w.intro.slice(0, 60)} 总成本 ${w.total}，耗时 ${w.time}。` : `${w.name}: ${w.intro}`,
      body: () => body });
  });
});

/* ---------------- legal / submit ---------------- */
const LEGAL = [
  ["about.html", "about", "关于我们", "About", "我们收录什么、怎么核验", "What we list and how we verify",
    "关于剧造导航：收录范围、三态核验标准与编辑原则｜剧造导航",
    `剧造导航只收录 AI 视频创作端工具（不含发行平台），共 ${SITES.length} 个站点、5 大分类；说明收录范围、三态链接核验标准与价格核对方式。`,
    "About Juzhao Directory: what we list and how we verify links | Juzhao Directory",
    `Juzhao Directory lists ${SITES.length} creation-side AI video tools across five layers, with three link verification states and dated price checks.`],
  ["privacy.html", "privacy", "隐私政策", "Privacy Policy", "数据、Cookie、localStorage 与统计说明", "Data, cookies, localStorage and analytics",
    "隐私政策：数据收集、Cookie 与本地存储说明｜剧造导航",
    "剧造导航为静态信息站，不收集个人信息；仅用浏览器 localStorage 保存主题与语言偏好，并以 geo_hint Cookie 提供语言提示。",
    "Privacy policy: data, cookies and local storage | Juzhao Directory",
    "How Juzhao Directory handles data: no accounts, no personal-data collection, local preferences and a geo_hint cookie for language hints."],
  ["disclaimer.html", "disclaimer", "免责声明与推广披露", "Disclaimer & Affiliate Disclosure", "返佣披露、价格误差与版权说明", "Affiliate disclosure, pricing accuracy, content rights",
    "免责声明与联盟推广披露：价格误差与版权说明｜剧造导航",
    "部分外链为联盟返佣链接并标注 sponsored；价格按公开信息与基准汇率 6.7 换算，仅供选型参考，商用授权以各平台官网条款为准。",
    "Disclaimer and affiliate disclosure: pricing accuracy and rights | Juzhao Directory",
    "Some outbound links are affiliate links and labelled sponsored. Prices use a 6.7 CNY baseline for comparison only; verify rights on official sites."],
  ["contact.html", "contact", "联系我们", "Contact", "纠错、合作与隐私请求", "Corrections, partnerships, privacy requests",
    "联系我们：纠错、工具提交与商务合作｜剧造导航",
    "发现死链、价格变动，或希望提交工具、洽谈合作，可发邮件至 hello@aividcost.com；请注明页面 URL 与具体问题，工作日回复。",
    "Contact: corrections, tool submissions and partnerships | Juzhao Directory",
    "Report a dead link or price change, submit a tool, or discuss partnership: email hello@aividcost.com with the page URL. We reply on business days."]
];
LEGAL.forEach(([file, key, zhT, enT, zhD, enD, zhTitle, zhDesc, enTitle, enDesc]) => {
  const zhBody = PAGES.legal[key].zh;
  const zh = `<nav class="crumb"><a href="index.html">首页</a> / <span>${esc(zhT)}</span></nav>
<header class="hero"><h1>${esc(zhT)}</h1><p class="lead">${esc(zhD)}</p></header>
<section>${zhBody.map(p => `<p>${p === "hello@aividcost.com" ? "<a href='mailto:hello@aividcost.com'>hello@aividcost.com</a>" : esc(p)}</p>`).join("")}</section>`;
  build({ lang: "zh", path: file, og: "default", pre: "", alt: { zh: file, en: "en/" + file },
    title: zhTitle, desc: zhDesc, body: () => zh });

  const enBody = PAGES.legal[key].en;
  build({ lang: "en", path: "en/" + file, og: "default", alt: { zh: file, en: "en/" + file },
    title: enTitle, desc: enDesc,
    body: () => `<nav class="crumb"><a href="../en/index.html">Home</a> / <span>${esc(enT)}</span></nav>
<header class="hero"><h1>${esc(enT)}</h1><p class="lead">${esc(enD)}</p></header>
<section>${enBody.map(p => `<p>${p}</p>`).join("")}</section>` });
});

/* submit pages (list style with price tiers) */
[["zh", "submit.html", 0], ["en", "en/submit.html", 1]].forEach(([lang, pth, depth]) => {
  const pre = "../".repeat(depth);
  const T = PAGES.legal.submit[lang];
  const body = `<nav class="crumb"><a href="${pre}${lang === "zh" ? "index.html" : "en/index.html"}">${lang === "zh" ? "首页" : "Home"}</a> / <span>${lang === "zh" ? "提交工具" : "Submit"}</span></nav>
<header class="hero"><h1>${lang === "zh" ? "提交工具 / 认领收录" : "Submit a tool / claim a listing"}</h1></header>
<section>${T.map(p => `<p>${esc(p)}</p>`).join("")}</section>
<section><div class="rel"><a href="mailto:hello@aividcost.com">hello@aividcost.com</a><a href="${pre}${lang === "zh" ? "media-kit.html" : "en/media-kit.html"}">${lang === "zh" ? "商务合作与赞助刊例 →" : "Sponsorship & media kit →"}</a></div></section>`;
  build({ lang, path: pth, og: "default", alt: { zh: "submit.html", en: "en/submit.html" },
    title: lang === "zh" ? "提交工具与认领收录：免费排队与加急核验｜剧造导航" : "Submit a tool or claim a listing: free queue and fast-track | Juzhao Directory",
    desc: lang === "zh" ? "免费收录排队审阅；加急核验 $29（约 ¥199，48 小时内上线）；已收录平台可免费认领纠错。" : "Free listing in queue; expedited review $29 within 48h; claim an existing listing for free.",
    body: () => body });
});

/* media kit / 招商页（zh + en） */
[["zh", "media-kit.html", 0], ["en", "en/media-kit.html", 1]].forEach(([lang, pth, depth]) => {
  const pre = "../".repeat(depth);
  const isZh = lang === "zh";
  const cnN = SITES.filter(x => (x.rg || "cn") === "cn").length;
  const intlN = SITES.filter(x => x.rg === "intl").length;
  const okN = SITES.filter(x => x.u && x.v !== "unchecked").length;
  const mail = "mailto:hello@aividcost.com?subject=" + (isZh ? "%E5%95%86%E5%8A%A1%E5%90%88%E4%BD%9C" : "Sponsorship%20inquiry");
  const pk = isZh
    ? [
        ["付费加急收录", "48 小时内完成人工核验并上线，单秒成本录入价格测算表，永久保留收录", "$29 <span class=\"num\">一次性</span>"],
        ["首页新品聚焦位（7 天）", "中英双语首页顶部聚焦卡片展示 7 天，含加急收录，标注 Sponsored", "$79 <span class=\"num\">/ 7 天</span>"],
        ["分类页 / 专题首位（按月）", "指定 1 个分类页或热门专题（如 Seedance、Runway 平替）首位卡片，标注 Sponsored", "$199 <span class=\"num\">/ 月</span>"],
        ["价格测算页推荐位（按月）", "单集成本测算表正下方的专属推荐卡，中英双语同步展示", "$299 <span class=\"num\">/ 月</span>"]
      ]
    : [
        ["Fast-track listing", "Manually checked and published within 48 hours, per-second cost added to the pricing table, kept permanently", "$29 <span class=\"num\">one-time</span>"],
        ["7-day homepage spotlight", "Spotlight card at the top of the EN + ZH homepages for 7 days, fast-track listing included, labelled Sponsored", "$79 <span class=\"num\">/ 7 days</span>"],
        ["Category / topic top slot (monthly)", "Pinned #1 card on one category page or one high-intent hub (e.g. Seedance, Runway alternatives), labelled Sponsored", "$199 <span class=\"num\">/ month</span>"],
        ["Pricing-page partner slot (monthly)", "Dedicated callout directly under the per-episode cost calculator, shown on both language versions", "$299 <span class=\"num\">/ month</span>"]
      ];
  const rules = isZh
    ? [
        "<b>所有付费位均标注 Sponsored</b>，外链统一加 rel=\"sponsored\"，不伪装为编辑内容。",
        "<b>不售卖排名，也不修改数据。</b>赞助不改变分类顺序，不影响单秒成本测算，也不影响「不适合谁」栏目的内容与呈现。",
        "<b>只接同类产品。</b>借贷、博彩、刷量、与视频创作无关的投放一律不接。",
        "<b>信息纠错始终免费。</b>无论是否合作，平台方均可要求修正价格、额度、API 状态或删除收录。"
      ]
    : [
        "Every paid placement carries a visible Sponsored label and rel=\"sponsored\" on the outbound link. Nothing paid is dressed up as editorial.",
        "Rankings and figures are not for sale. Sponsorship never changes category order, per-second cost calculation, or whether a limitations note is included.",
        "Relevant products only. No lending, gambling, engagement farming, or anything unrelated to video creation.",
        "Corrections are always free. Sponsors and non-sponsors alike can ask us to fix pricing, quotas or API status, or to remove a listing."
      ];

  const body = `<nav class="crumb"><a href="${pre}${isZh ? "index.html" : "en/index.html"}">${isZh ? "首页" : "Home"}</a> / <span>${isZh ? "商务合作" : "Partnership"}</span></nav>
<header class="hero">
  <h1>${isZh ? "商务合作与赞助刊例" : "Sponsorship &amp; media kit"}</h1>
  <p class="lead">${isZh
    ? "剧造导航仅收录 AI 视频与漫剧的<strong>创作端</strong>工具，不含发行平台，也不提供链接列表式导航。访问者主要在此比较单秒成本、查询免费额度并寻找替代方案，通常处于订阅决策前阶段。"
    : "Juzhao Directory lists <strong>creation-side</strong> AI video and short-drama tools only — no distribution portals, no link listings. Visitors come here to compare per-second costs, check free quotas and find alternatives, typically immediately before subscribing."}</p>
</header>
<section>
  <div class="note"><b>${isZh ? "站点规模" : "Site scale"}：</b>${isZh
    ? `${SITES.length} 个创作端工具（国内 ${cnN} / 海外 ${intlN}），中英双语，${okN} 个链接已实测可访问。链接巡检 2026-12-18，报价核对 2026-12-18。站点上线时间较短，流量自零起步，因此刊例按冷启动价执行，同时接受按注册转化的 CPS 分成测试。`
    : `${SITES.length} creation tools (China ${cnN} / global ${intlN}), bilingual EN + ZH, ${okN} links verified reachable. Links checked 2026-12-18, pricing checked 2026-12-18. The site is newly launched with traffic starting from zero, so these are launch rates. CPS / revenue-share pilots are welcome.`}</div>
</section>
<section>
  <h2>${isZh ? "合作方案" : "Packages"}</h2>
  <div style="overflow-x:auto"><table>
    <thead><tr><th style="width:22%">${isZh ? "方案" : "Package"}</th><th style="width:44%">${isZh ? "包含什么" : "What you get"}</th><th style="width:15%">${isZh ? "刊例价" : "Rate"}</th><th style="width:19%">${isZh ? "预约" : "Book"}</th></tr></thead>
    <tbody>
${pk.map(r => `      <tr><td><b>${r[0]}</b></td><td>${r[1]}</td><td class="num"><b>${r[2]}</b></td><td><a class="btn ghost" style="height:30px;padding:0 11px;font-size:12.5px" href="${mail}">${isZh ? "邮件咨询 ↗" : "Email us ↗"}</a></td></tr>`).join("\n")}
    </tbody>
  </table></div>
  <div class="note">${isZh
    ? "美元刊例，按 1 USD = 6.7 CNY 折算约 ¥199 / ¥529 / ¥1,333 / ¥2,003。付款方式与发票另行确认；上线初期一次仅接受 1 家聚焦位赞助，以保持首页信息密度。"
    : "Quoted in USD; at 1 USD = 6.7 CNY that is roughly ¥199 / ¥529 / ¥1,333 / ¥2,003. Invoicing and payment are confirmed case by case. Only one spotlight sponsor is accepted at a time to keep the homepage free of ad clutter."}</div>
</section>
<section>
  <h2>${isZh ? "合作规则" : "Rules of engagement"}</h2>
  <ul>${rules.map(r => `<li>${r}</li>`).join("")}</ul>
</section>
<section>
  <h2>${isZh ? "联系" : "Contact"}</h2>
  <p>${isZh ? "合作、CPS 分成、联盟返佣或厂商认领，统一发邮件：" : "Sponsorship, CPS pilots, affiliate programmes or claiming a listing — one inbox:"} <a href="${mail}" style="color:var(--ac)">hello@aividcost.com</a></p>
  <p class="note" style="margin-top:10px">${isZh
    ? "邮件请写明：产品名称、官网、意向方案（或 CPS 意向）与可接受的结算方式。48 小时内回复。"
    : "Please include the product name, official URL, the package (or CPS intent) and your preferred settlement. We reply within 48 hours."}</p>
  <div class="rel"><a href="${pre}${isZh ? "submit.html" : "en/submit.html"}">${isZh ? "提交工具收录 →" : "Submit a tool →"}</a><a href="${pre}${isZh ? "pricing.html" : "en/pricing.html"}">${isZh ? "看价格对照页 →" : "See the pricing page →"}</a></div>
</section>`;

  build({ lang, path: pth, og: "default", alt: { zh: "media-kit.html", en: "en/media-kit.html" },
    title: isZh ? "商务合作与赞助刊例：首页聚焦位与专题合作｜剧造导航" : "Sponsorship and media kit: spotlight and topic slots | Juzhao Directory",
    desc: isZh
      ? "面向 AI 视频与漫剧创作端选型人群的赞助方案：加急收录 $29、首页聚焦 $79、分类页首位 $199/月、价格页推荐位 $299/月。所有付费位标注 Sponsored。"
      : "Sponsorship for a creation-side AI video directory: fast-track listing $29, 7-day homepage spotlight $79, category top slot $199/mo, pricing-page slot $299/mo. Every paid slot is labelled Sponsored.",
    body: () => body });
});

/* ---------------- English home ---------------- */
function enHome() {
  const R = "../";
  const groups = CATS.map(c => {
    const list = SITES.filter(s => s.c === c.id);
    return `<section class="cgroup"><h2>${esc(EN.cats[c.id].name)} <span style="font-size:12px;color:var(--tx-3);font-weight:400">(${list.length})</span></h2>
    <p>${esc(EN.cats[c.id].note)}</p>
    <div class="grid">${list.map(s => cardHTML(s, "en", "../")).join("")}</div>
    <div class="rel"><a href="${R}en/category/${CAT_SLUG[c.id]}.html">Explore ${esc(EN.cats[c.id].name)} →</a></div></section>`;
  }).join("");
  const faq = [
    ["Which AI video generator should I start with?", "For a first free clip try Jimeng (sign-up credits), Hailuo AI or Zhipu Qingying. If you will pay, Kling AI starts at ¥58/mo, Runway at $15/mo."],
    ["How much does AI video cost per second?", "From about ¥0.5/sec (MAGI-2) and ¥1.2/sec (HappyWan) to ~¥6.43/sec (Veo 3.1 with audio). See the pricing page for a full table."],
    ["Is Seedance better than Kling?", "Seedance 2.5 produces multi-shot scenes with dialogue in one pass; Kling 4.5 Preview is stronger on long continuous takes and costs far less per second via API."],
    ["What do the link badges mean?", "Verified: tested and reachable. Unchecked: overseas sites our test network could not reach; URL from official sources. Pending: the product exists but its domain is unconfirmed, so no link is provided."]
  ];
  const ld = { "@context": "https://schema.org", "@graph": [
    { "@type": "WebSite", "name": "Juzhao Directory", "url": DOM + "/en/", "inLanguage": "en", "potentialAction": { "@type": "SearchAction", "target": { "@type": "EntryPoint", "urlTemplate": DOM + "/en/?q={search_term_string}" }, "query-input": "required name=search_term_string" } },
    { "@type": "FAQPage", "mainEntity": faq.map(f => ({ "@type": "Question", "name": f[0], "acceptedAnswer": { "@type": "Answer", "text": f[1] } })) }
  ] };
  return `<header class="hero">
<h1>AI Video Creation Tools Directory<br>${cnN} Chinese and ${intlN} Global Platforms</h1>
<p class="lead">A manually checked directory of AI video creation tools: ${cnN} Chinese and ${intlN} global platforms across five layers, with per-second pricing, link verification status and explicit <b>not for</b> notes. Distribution platforms are excluded.</p>
<div class="meta"><span class="tag ac">${SITES.length} tools</span><span class="tag ok">${SITES.filter(s => s.u && s.v !== "unchecked").length} links verified</span><span class="tag">FX baseline 1 USD = 6.7 CNY</span><span class="tag">Checked 2026-12-18</span></div>
<div class="cta"><a class="btn" href="${R}en/pricing.html">Compare pricing →</a><a class="btn ghost" href="${R}en/seedance/index.html">Seedance hub</a><a class="btn ghost" href="${R}en/workflows/free-stack.html">3 workflow stacks</a></div>
</header>
${(() => {
  const SC = window.SCENES || [];
  const recent = SITES.filter(s => s.lu).sort((a, b) => b.lu.date.localeCompare(a.lu.date)).slice(0, 3);
  const up = recent.map(s => `<span class="rd-item" data-update-date="${s.lu.date}"><time>${s.lu.date.slice(5)}</time><span>${esc((EN.tools[s.n] || {}).n || s.n)}: ${esc(s.lu.en)}</span></span>`).join("");
  const decide = SC.length ? `<section class="decide" id="decide" aria-label="Pick by production scenario">
  <div class="dec-tabs">${SC.map((sc, i) => `<button type="button" class="dec-tab${i === 0 ? " on" : ""}" data-scene="${sc.id}">${esc(sc.en)}</button>`).join("")}</div>
  ${SC.map((sc, i) => `<div class="dec-panel" data-scene="${sc.id}"${i ? " hidden" : ""}><div class="dec-body">${sc.items.map(it => {
    const nm = typeof it.n === "string" ? it.n : it.n.en;
    return `<a class="dec-item" href="${R}en/${it.href}"><span class="dn">${esc(nm)}</span><span class="dp">${esc(it.price.en)}</span><span class="db">${esc(it.bill.en)}</span><span class="dnote">${esc(it.note.en)}</span></a>`;
  }).join("")}</div></div>`).join("")}
  <div class="dec-foot"><a href="${R}en/pricing.html">Open the 3-minute cost calculator →</a></div>
</section>` : "";
  return `${decide}
<div class="radar" id="radar" aria-label="7-day update radar"><span class="rl">7-DAY UPDATES</span>${up || '<span class="rd-item">See the pricing page for the latest rates</span>'}</div>
<div class="radar" id="radarFallback" hidden><span class="rl">VERIFIED PER-SECOND LOW</span><span class="rd-item">MAGI-2 ¥0.5/s (1080p)</span><span class="rd-item">Seedance 2.6 Flash ¥0.6/s (720p)</span><span class="rd-item">Kling API ¥0.6–1.2/s</span></div>
<div class="fbar"><button type="button" class="chip" id="offerBtn" aria-pressed="false">Free signup credits only</button></div>`;
})()}
<section><h2>Featured deep dives</h2><div class="rel">${DETAILS.map(n => `<a href="${R}en/tools/${DETAIL[n].slug}/">${esc((EN.tools[n] || {}).n || n)}</a>`).join("")}</div></section>
${groups}
<section><h2>FAQ</h2><div class="faq">${faq.map(f => `<details><summary>${esc(f[0])}</summary><p>${esc(f[1])}</p></details>`).join("")}</div></section>
<div class="note"><b>Not an endorsement.</b> Listing is not a recommendation. Pricing, caps and policies change frequently; verify on official sites. Industry data indicates that about 98.7% of AI micro-dramas in China do not break even within six months. Tools address throughput, not editorial or distribution judgement.</div>`;
}
build({ lang: "en", path: "en/index.html", og: "home", alt: { zh: "index.html", en: "en/index.html" },
  title: `${SITES.length} AI Video Creation Tools (Global and China): Pricing and Verification | Juzhao Directory`,
  desc: `A manually verified directory of ${SITES.length} AI video creation tools: ${cnN} Chinese and ${intlN} global platforms. Per-second pricing, link verification status and explicit not-for notes.`,
  jsonld: [{ "@context": "https://schema.org", "@type": "WebSite", "name": "Juzhao Directory", "url": DOM + "/en/", "inLanguage": "en" },
    { "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
      { "@type": "Question", "name": "Which AI video generator should I start with?", "acceptedAnswer": { "@type": "Answer", "text": "For a first free clip try Jimeng (sign-up credits), Hailuo AI or Zhipu Qingying. If you will pay, Kling AI starts at ¥58/mo, Runway at $15/mo." } },
      { "@type": "Question", "name": "How much does AI video cost per second?", "acceptedAnswer": { "@type": "Answer", "text": "From about ¥0.5/sec (MAGI-2) and ¥1.2/sec (HappyWan) to ~¥6.43/sec (Veo 3.1 with audio). See the pricing page for a full table." } },
      { "@type": "Question", "name": "Is Seedance better than Kling?", "acceptedAnswer": { "@type": "Answer", "text": "Seedance 2.5 produces multi-shot scenes with dialogue in one pass; Kling 4.5 Preview is stronger on long continuous takes and costs far less per second via API." } },
      { "@type": "Question", "name": "What do the link badges mean?", "acceptedAnswer": { "@type": "Answer", "text": "Verified: tested and reachable. Unchecked: overseas sites our test network could not reach; URL from official sources. Pending: the product exists but its domain is unconfirmed, so no link is provided." } }
    ] }],
  body: () => enHome() });

/* ---------------- English pricing ---------------- */
const EP_NUM = [
  ["0.6", "1.2"], ["0.66", null], ["0.644", null], ["1.9296", null], ["3.86", null], ["6.428", null],
  ["3.7", null], ["1.2", null], ["0.54", null]
];

function enPricing() {
  const T = PAGES.pricingEn;
  const R = "../";
  return `<nav class="crumb"><a href="${R}en/index.html">Home</a> / <span>Pricing</span></nav>
<header class="hero"><h1>AI video pricing, per second</h1>
<p class="lead">Same clip, different channel: buying Kling direct costs about $0.098/sec, the same model through Runway costs $0.136–$0.17/sec. Tables below convert everything to cost per second and per 3-minute episode. FX baseline 1 USD = 6.7 CNY, checked 2026-12-18.</p></header>
<section><h2>Model cost per second</h2>
<div style="overflow-x:auto"><table><thead><tr><th>Model</th><th>Direct / official</th><th>Via Runway</th><th>≈ CNY/sec</th></tr></thead><tbody>
${T.perSec.map(r => `<tr><td><b>${esc(r[0])}</b></td><td class="num">${esc(r[1])}</td><td class="num">${esc(r[2])}</td><td class="num">${esc(r[3])}</td></tr>`).join("")}
</tbody></table></div>
<div class="note"><b>How to read it:</b> the direct column is the model maker's own price; the Runway column is the same model billed through Runway credits. If you use one model, direct is always cheaper. Aggregators pay off only when you need 5+ models on one bill.</div></section>
<section>
<h2>Episode cost</h2>
<div class="calc" data-calc data-ep-tpl="Episode, {s}s" data-ret-tpl="With {r}x retries">
  <label>Episode length
    <select id="calcSec">
      <option value="60">60s (1 min)</option>
      <option value="120">120s (2 min)</option>
      <option value="180" selected>180s (3 min)</option>
      <option value="300">300s (5 min)</option>
    </select>
  </label>
  <label>Retry multiplier
    <select id="calcRet">
      <option value="1">1x ideal</option>
      <option value="2">2x typical</option>
      <option value="2.5" selected>2.5x drama benchmark</option>
      <option value="3">3x safe estimate</option>
      <option value="5">5x polished</option>
    </select>
  </label>
  <span class="calc-hint">Change either control and the two cost columns below recalculate. Amounts are in CNY because the Chinese API routes are quoted only in CNY.</span>
</div>
<div style="overflow-x:auto"><table><thead><tr><th>Route</th><th>Per second</th><th class="num calc-ep">Episode, 180s</th><th class="num calc-ret">With 2.5x retries</th></tr></thead><tbody>
${T.episode.map((r, i) => {
  const n = EP_NUM[i] || [null, null];
  const attr = n[0] === null ? "" : ` data-smin="${n[0]}"` + (n[1] ? ` data-smax="${n[1]}"` : "");
  return `<tr><td>${esc(r[0])}</td><td class="num">${esc(r[1])}</td><td class="num calc-ep"${attr}>${esc(r[2])}</td><td class="num calc-ret"${attr}>${esc(r[3])}</td></tr>`;
}).join("")}
</tbody></table></div>
<script src="${R}assets/calc.js" defer></script>
</section>
<section><h2>Subscription entry points</h2>
<table><thead><tr><th>Tool</th><th>Entry price</th><th>Free tier</th></tr></thead><tbody>
<tr><td>Runway</td><td class="num">$15/mo (625 credits)</td><td>125 credits once, never expire</td></tr>
<tr><td>LTX Studio</td><td class="num">$35/mo (28k credits)</td><td>800 credits once, personal use</td></tr>
<tr><td>Higgsfield</td><td class="num">$9–45/mo (yearly)</td><td>120 / 1,000 / 3,000 credits</td></tr>
<tr><td>ElevenLabs</td><td class="num">$22/mo (121k credits)</td><td>10,000 credits/mo</td></tr>
<tr><td>HeyGen</td><td class="num">$29/mo</td><td>3 watermarked videos/mo</td></tr>
<tr><td>CapCut</td><td class="num">$19.99/mo</td><td>1,200 AI credits; Ultra $79/mo (8,645)</td></tr>
<tr><td>Kling AI</td><td class="num">¥58/mo (660 credits)</td><td>daily credits</td></tr>
<tr><td>Synthesia</td><td class="num">$29/mo (yearly $18)</td><td>Basic: 500 credits/mo, watermarked</td></tr>
<tr><td>Descript</td><td class="num">$16/mo</td><td>10 media hours; Creator $24 (30 h)</td></tr>
<tr><td>Jimeng</td><td class="num">¥69/mo (725 credits)</td><td>Standard ¥199 (2,210) · Advanced ¥998 (12,320)</td></tr>
<tr><td>Muse (Meta)</td><td class="num">$0 / 20 / 100</td><td>Free tier, limits unpublished; API $0.08/sec</td></tr>
</tbody></table></section>
<section><div class="rel"><a href="${R}en/tools/kling-ai/">Kling AI detail →</a><a href="${R}en/tools/runway/">Runway detail →</a><a href="${R}en/seedance/index.html">Seedance hub →</a></div></section>`;
}
build({ lang: "en", path: "en/pricing.html", og: "pricing", alt: { zh: "pricing.html", en: "en/pricing.html" },
  title: "AI Video Pricing 2026: Per-Second Cost of Kling, Runway, Veo, Seedance | Juzhao Directory",
  desc: "Per-second pricing for 20+ AI video models: Seedance 2.6 (¥1.5–6.0/s; Flash ¥0.6–1.2), Kling, Runway, Veo 3.1, HappyWan, MAGI-2, plus 3-minute episode budgets.",
  body: () => enPricing() });

/* ---------------- vs / alternatives (EN) ---------------- */
function vsPage(o) {
  const pre = o.pre;
  return `<nav class="crumb"><a href="${pre}en/index.html">Home</a> / <span>${esc(o.crumb)}</span></nav>
<header class="hero"><h1>${esc(o.title)}</h1><p class="lead">${esc(o.intro)}</p></header>
<section><div style="overflow-x:auto"><table><thead><tr><th></th>${o.head.map(h => `<th>${esc(h)}</th>`).join("")}</tr></thead><tbody>
${o.rows.map(r => `<tr><td><b>${esc(r[0])}</b></td>${r.slice(1).map(c => `<td>${c}</td>`).join("")}</tr>`).join("")}
</tbody></table></div>
<div class="note"><b>Verdict:</b> ${esc(o.verdict)}</div></section>
<section><h2>Related</h2><div class="rel">${o.rel.map(([t, h]) => `<a href="${pre}en/${h}">${esc(t)}</a>`).join("")}</div></section>`;
}
const vs = PAGES.vs.seedanceVsKling.en;
build({ lang: "en", path: "en/vs/seedance-vs-kling.html", og: "seedance", alt: { en: "en/vs/seedance-vs-kling.html" },
  title: vs.title + " | Juzhao Directory", desc: vs.intro,
  jsonld: [{ "@context": "https://schema.org", "@type": "Article", "headline": vs.title, "inLanguage": "en", "dateModified": "2026-12-18" }],
  body: () => vsPage({ pre: "../../", crumb: "Seedance vs Kling", title: vs.title, intro: vs.intro, head: ["", "Seedance 2.5", "Kling 4.5 Preview"], rows: vs.rows, verdict: vs.verdict,
    rel: [["Seedance hub", "seedance/index.html"], ["Seedance 2.5", "seedance/2-5.html"], ["Kling detail", "tools/kling-ai/"], ["Pricing", "pricing.html"]] }) });

const alt = PAGES.vs.runwayAlternatives.en;
build({ lang: "en", path: "en/alternatives/runway-alternatives.html", og: "pricing", alt: { en: "en/alternatives/runway-alternatives.html" },
  title: alt.title + " | Juzhao Directory", desc: alt.intro,
  jsonld: [{ "@context": "https://schema.org", "@type": "Article", "headline": alt.title, "inLanguage": "en", "dateModified": "2026-12-18" }],
  body: () => vsPage({ pre: "../../", crumb: "Runway alternatives", title: alt.title, intro: alt.intro, head: ["", "USD/sec", "CNY/sec", "Notes"], rows: alt.rows, verdict: alt.verdict,
    rel: [["Runway detail", "tools/runway/"], ["Kling detail", "tools/kling-ai/"], ["Pricing", "pricing.html"], ["Seedance hub", "seedance/index.html"]] }) });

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
// existing + new pairs
addSm("index.html", "en/index.html", "2026-12-19");
addSm("pricing.html", "en/pricing.html", "2026-12-19");
DETAILS.forEach(n => addSm(`tools/${DETAIL[n].slug}/index.html`, `en/tools/${DETAIL[n].slug}/index.html`, "2026-12-18"));
CATS.forEach(c => addSm(`category/${CAT_SLUG[c.id]}.html`, `en/category/${CAT_SLUG[c.id]}.html`, "2026-12-18"));
["index.html", "2-6.html", "3-0.html", "2-5.html", "2-0.html"].forEach(f => addSm("seedance/" + f, "en/seedance/" + f, "2026-12-19"));
PAGES.workflows.zh.forEach(w => addSm("workflows/" + w.id + ".html", "en/workflows/" + w.id + ".html", "2026-12-18"));
["about.html", "privacy.html", "disclaimer.html", "contact.html", "submit.html", "media-kit.html"].forEach(f => addSm(f, "en/" + f, "2026-12-18"));
addSm(null, "en/vs/seedance-vs-kling.html", "2026-12-18");
addSm(null, "en/alternatives/runway-alternatives.html", "2026-12-18");

fs.writeFileSync(path.join(dir, "public", "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${sm.join("\n")}
</urlset>
`, "utf8");
console.log("generated pages:", out.length, "; sitemap urls:", sm.length);
