/**
 * 双语详情页：node build-detail.js
 * 输出 tools/<slug>/index.html（zh）与 en/tools/<slug>/index.html（en），共 24 页。
 * 数据：data.js + detail-data.js + content-en.js（EN.detail / EN.price / EN.tools）。
 */
const fs = require("fs");
const path = require("path");
const dir = __dirname;
global.window = {};
require(path.join(dir, "data.js"));
require(path.join(dir, "detail-data.js"));
require(path.join(dir, "content-en.js"));
const SITES = window.SITES, CATS = window.CATS, DETAIL = window.DETAIL, EN = window.EN;
const DOM = "https://aividcost.com";

const indexHtml = fs.readFileSync(path.join(dir, "public", "index.html"), "utf8");
const PRICE = eval("(" + indexHtml.match(/const PRICE = (\{[\s\S]*?\n\});/)[1] + ")");

const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const catName = Object.fromEntries(CATS.map(c => [c.id, c.name]));
const CAT_SLUG = { model: "models", onestop: "all-in-one", industrial: "pipeline", light: "lightweight", single: "specialized" };
const NAMES = Object.keys(DETAIL);
const byName = Object.fromEntries(SITES.map(s => [s.n, s]));

const CSS = `
:root{--bg:#faf9f7;--card:#fff;--card-2:#f4f2ee;--bd:#e6e3dd;--bd-2:#d8d4cc;--tx:#1a1917;--tx-2:#635f58;--tx-3:#918c83;--ac:#b8412c;--ac-soft:#fbeae6;--ok:#2a6b34;--ok-soft:#e9f4ea;--warn:#8a5b16;--warn-soft:#fbf1de;--r:12px;--f:-apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Hiragino Sans GB","Microsoft YaHei",sans-serif;--mono:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace}
html[data-theme="dark"]{--bg:#131312;--card:#1b1b19;--card-2:#222220;--bd:#2e2e2b;--bd-2:#3d3d39;--tx:#edebe6;--tx-2:#a5a098;--tx-3:#787369;--ac:#e8705a;--ac-soft:#33201c;--ok:#7fbf8a;--ok-soft:#1d2a1f;--warn:#d9a95c;--warn-soft:#2b2317}
@media(prefers-color-scheme:dark){:root{--bg:#131312;--card:#1b1b19;--card-2:#222220;--bd:#2e2e2b;--bd-2:#3d3d39;--tx:#edebe6;--tx-2:#a5a098;--tx-3:#787369;--ac:#e8705a;--ac-soft:#33201c;--ok:#7fbf8a;--ok-soft:#1d2a1f;--warn:#d9a95c;--warn-soft:#2b2317}}
*{box-sizing:border-box;margin:0;padding:0}
body{background:var(--bg);color:var(--tx);font-family:var(--f);font-size:15px;line-height:1.7;-webkit-font-smoothing:antialiased}
a{color:inherit;text-decoration:none}
.wrap{max-width:920px;margin:0 auto;padding:0 24px}
.hd{position:sticky;top:0;z-index:50;background:color-mix(in srgb,var(--bg) 90%,transparent);backdrop-filter:blur(14px);border-bottom:1px solid var(--bd)}
.hd-in{display:flex;align-items:center;gap:12px;height:58px}
.brand{display:flex;align-items:center;gap:8px;font-size:15.5px;font-weight:600;white-space:nowrap}
.brand i{display:flex;width:25px;height:25px;border-radius:7px;background:var(--ac);color:#fff;font-style:normal;font-size:12.5px;font-weight:600;align-items:center;justify-content:center}
.sp{flex:1}
.nav{display:flex;gap:2px;font-size:13px;color:var(--tx-2)}
.nav a{padding:5px 9px;border-radius:7px;white-space:nowrap}
.nav a:hover{background:var(--card-2);color:var(--tx)}
.lng{font-size:12.5px;padding:5px 9px;border-radius:8px;border:1px solid var(--bd);background:var(--card);color:var(--tx-2)}
.crumb{font-size:12.5px;color:var(--tx-3);padding:22px 0 0;display:flex;gap:6px;flex-wrap:wrap}
.crumb a{color:var(--tx-2)}
h1{font-size:30px;font-weight:600;letter-spacing:-.4px;line-height:1.32;margin:10px 0 6px}
.lead{color:var(--tx-2);font-size:15.5px;max-width:780px}
.meta{display:flex;gap:8px;flex-wrap:wrap;margin:14px 0 0}
.tag{display:inline-flex;align-items:center;font-size:12px;padding:3px 9px;border-radius:7px;background:var(--card);border:1px solid var(--bd);color:var(--tx-2)}
.tag.ok{background:var(--ok-soft);color:var(--ok);border-color:transparent}
.tag.warn{background:var(--warn-soft);color:var(--warn);border-color:transparent}
.tag.ac{background:var(--ac-soft);color:var(--ac);border-color:transparent}
.grid4{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:10px;margin:22px 0 6px}
.k{background:var(--card);border:1px solid var(--bd);border-radius:var(--r);padding:13px 14px}
.k b{display:block;font-size:11.5px;color:var(--tx-3);font-weight:400;margin-bottom:3px}
.k span{font-size:14px;font-weight:500;line-height:1.45}
section{padding:26px 0 0}
h2{font-size:19px;font-weight:600;letter-spacing:-.2px;margin:0 0 12px;padding-bottom:10px;border-bottom:1px solid var(--bd)}
p{color:var(--tx-2);margin:10px 0}
p b{color:var(--tx);font-weight:500}
table{width:100%;border-collapse:collapse;background:var(--card);border:1px solid var(--bd);border-radius:var(--r);overflow:hidden;font-size:13.5px}
td{padding:11px 14px;border-bottom:1px solid var(--bd);vertical-align:top;color:var(--tx-2);line-height:1.6}
tr:last-child td{border-bottom:0}
td:first-child{width:140px;color:var(--tx-3);font-size:12.5px;background:var(--card-2)}
td b{color:var(--tx);font-weight:500}
.cta{display:flex;gap:10px;flex-wrap:wrap;margin:16px 0 0}
.btn{display:inline-flex;align-items:center;gap:6px;height:42px;padding:0 18px;border-radius:10px;background:var(--tx);color:var(--bg);font-size:14px;font-weight:500}
.btn.ghost{background:var(--card);color:var(--tx);border:1px solid var(--bd)}
.rel{display:flex;gap:8px;flex-wrap:wrap;margin-top:6px}
.rel a{font-size:13px;padding:6px 12px;border-radius:8px;border:1px solid var(--bd);background:var(--card);color:var(--tx-2)}
.faq{border:1px solid var(--bd);border-radius:var(--r);background:var(--card);overflow:hidden}
.faq details{border-bottom:1px solid var(--bd)}
.faq details:last-child{border-bottom:0}
.faq summary{cursor:pointer;padding:13px 15px;font-size:14px;font-weight:500;list-style:none;display:flex;gap:10px;align-items:center}
.faq summary::-webkit-details-marker{display:none}
.faq summary::before{content:"+";color:var(--tx-3);font-size:16px;font-weight:400;line-height:1}
.faq details[open] summary::before{content:"−"}
.faq p{padding:0 15px 14px 39px;font-size:13px;margin:0;line-height:1.7}
.ft{margin-top:40px;border-top:1px solid var(--bd);padding:20px 0 46px;font-size:12.5px;color:var(--tx-3);line-height:1.8}
.ft a{color:var(--tx-2);text-decoration:underline;text-decoration-color:var(--bd-2)}
@media(max-width:640px){.wrap{padding:0 16px}h1{font-size:24px}td:first-child{width:104px}.nav a:nth-child(n+3){display:none}}
`;

function buildPage(s, d, lang) {
  const isZh = lang === "zh";
  const slug = d.slug;
  const cat = catName[s.c];
  const catEn = EN.cats[s.c].name;
  const en = EN.detail[s.n];
  const pr = isZh ? (PRICE[s.n] || { s: "未公开", p: "未公开报价", f: "" }) : (EN.price[s.n] || { s: "—", p: "—", f: "" });
  const freeTxt = isZh ? (pr.f || "").replace(/^免费[：:]\s*/, "") : (pr.f || "").replace(/^Free:\s*/i, "");
  const enTool = EN.tools[s.n] || {};
  const name = isZh ? s.n : (enTool.n || s.n);
  const tagline = isZh ? s.d : (enTool.t || s.d);
  const models = isZh ? d.models : en.models;
  const cap = isZh ? d.cap : en.cap;
  const cons = isZh ? d.cons : en.cons;
  const fit = isZh ? d.fit : en.fit;
  const notFor = isZh ? d.notFor : en.notFor;
  const note = isZh ? d.note : en.note;
  const ORG = isZh ? s.o : ((EN.orgs || {})[s.o] || s.o);

  const depth = isZh ? 2 : 3;
  const pre = "../".repeat(depth);
  const otherPre = isZh ? pre + "en/tools/" + slug + "/" : pre + "tools/" + slug + "/";
  const zhPath = `tools/${slug}/index.html`, enPath = `en/tools/${slug}/index.html`;
  const canonical = `${DOM}/${isZh ? zhPath : enPath}`;
  const ogImg = `${DOM}/assets/og/default-${lang}.png`;

  const statusBadge = isZh
    ? (s.v === "unchecked" ? `<span class="tag warn">未检测</span>` : (s.u ? `<span class="tag ok">已核验</span>` : `<span class="tag warn">待核验</span>`))
    : (s.v === "unchecked" ? `<span class="tag warn">Unchecked</span>` : (s.u ? `<span class="tag ok">Verified</span>` : `<span class="tag warn">Pending</span>`));

  const faqs = isZh ? [
    [`${name} 多少钱？`, `${pr.p}。${freeTxt ? "免费额度：" + freeTxt + "。" : ""}`],
    [`${name} 适合做什么，不适合什么？`, `适合：${fit}。不适合：${notFor}。`],
    [`${name} 官网是哪个？`, s.u ? `官网 ${s.u}。${s.v === "unchecked" ? "该站为海外站点，本机网络未能连通，域名按官方填写。" : "链接已实测可访问。"}` : `官方域名尚未确认，本站暂不做跳转。`]
  ] : [
    [`How much does ${name} cost?`, `${pr.p}.${freeTxt ? " Free tier: " + freeTxt + "." : ""}`],
    [`What is ${name} best for?`, `Best for: ${fit}. Not for: ${notFor}.`],
    [`What is the official site for ${name}?`, s.u ? `${s.u}. ${s.v === "unchecked" ? "Overseas site we could not reach from our test network; domain taken from official sources." : "Link tested reachable."}` : `Official domain unconfirmed — we do not link out.`]
  ];
  const faqHtml = faqs.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("\n    ");

  const rel = NAMES.filter(n => n !== s.n && byName[n].c === s.c).map(n => ({ slug: DETAIL[n].slug, name: isZh ? n : ((EN.tools[n] || {}).n || n) }));
  const relHtml = `<div class="rel">${rel.map(r => `<a href="../${r.slug}/">${esc(r.name)}</a>`).join("")}<a href="${pre}${isZh ? "category/" + CAT_SLUG[s.c] + ".html" : "en/category/" + CAT_SLUG[s.c] + ".html"}">${isZh ? "全部" + esc(cat) + " →" : "All " + esc(catEn) + " →"}</a></div>`;

  const title = isZh
    ? `${name} 是什么？价格、免费额度与适用场景 - 剧造导航`
    : `${name}: pricing, free tier and who it is (not) for - Juzhao Directory`;
  const desc = isZh
    ? `${name}（${ORG}）：${tagline} 查看定价、免费额度、适用场景与同类对比。`
    : `${name} (${ORG}): ${tagline} Pricing, free credits, best fit and alternatives.`;

  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      Object.assign({
        "@type": "SoftwareApplication", "name": name, "alternateName": ORG,
        "applicationCategory": "MultimediaApplication", "operatingSystem": "Web",
        "description": tagline,
        "isPartOf": { "@type": "WebSite", "name": isZh ? "剧造导航" : "Juzhao Directory", "url": DOM + (isZh ? "/" : "/en/") }
      }, s.u ? { url: "https://" + s.u } : {}),
      { "@type": "BreadcrumbList", "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": isZh ? "剧造导航" : "Juzhao Directory", "item": DOM + (isZh ? "/" : "/en/") },
        { "@type": "ListItem", "position": 2, "name": isZh ? cat : catEn, "item": `${DOM}/${isZh ? "category/" + CAT_SLUG[s.c] : "en/category/" + CAT_SLUG[s.c]}.html` },
        { "@type": "ListItem", "position": 3, "name": name }
      ] },
      { "@type": "FAQPage", "mainEntity": faqs.map(([q, a]) => ({ "@type": "Question", "name": q, "acceptedAnswer": { "@type": "Answer", "text": a } })) }
    ]
  };

  const L = isZh ? {
    brand: "剧造导航", nav: [["index.html", "站点收录"], ["pricing.html", "模型与价格"], ["seedance/index.html", "Seedance"], ["workflows/free-stack.html", "工作流"]],
    crumbHome: "首页", cat,
    h1: `${name} 是什么？`,
    priceLabel: `定价 ${pr.s}`, dateLabel: "最后核对 2026-12-18",
    k: [["定价", pr.s], ["免费额度", freeTxt || "—"], ["最适合", fit.split("、")[0]], ["不适合", notFor.split("；")[0]]],
    sec1: `${name} 详细介绍`, more: `${name} 属于「${cat}」一类，适合：${fit}。若需求为「${notFor.split("；")[0]}」，则不适合。`,
    sec2: "关键参数",
    rows: [["厂商", ORG, true], ["定位", cat], ["擅长", s.k || "—"], ["支持模型 / 能力", models], ["时长 / 上限", cap], ["一致性 / 控制", cons], ["定价", pr.p], ["免费额度", freeTxt || "未公开"], ["适合谁", fit], ["不适合谁", notFor]]
      .concat(s.u ? [["官网", s.u]] : []).concat([["最后核对", "2026-12-18"]]),
    cta: s.u ? ["访问官网 ↗", s.a || `https://${esc(s.u)}`, s.a ? "sponsored noopener" : "noopener"] : null, ghost: "看单价对照 →",
    sec3: "同类对比", sec4: "常见问题",
    foot: `数据整理自官方发布、公开报道与第三方评测，最后核对 2026-12-18。报价与权益随时会变，以官网为准。收录不等于推荐。`,
    priv: "隐私政策", disc: "免责声明"
  } : {
    brand: "Juzhao Directory", nav: [["en/index.html", "Tools"], ["en/pricing.html", "Pricing"], ["en/seedance/index.html", "Seedance"], ["en/workflows/free-stack.html", "Workflows"]],
    crumbHome: "Home", cat: catEn,
    h1: `What is ${name}?`,
    priceLabel: `Price ${pr.s}`, dateLabel: "Checked 2026-12-18",
    k: [["Pricing", pr.s], ["Free tier", freeTxt || "—"], ["Best for", fit.split(",")[0]], ["Not for", notFor.split(";")[0]]],
    sec1: `${name} in detail`, more: `${name} sits in the "${catEn}" layer: ${fit}. If your need is "${notFor.split(";")[0]}", it is not the right fit.`,
    sec2: "Key specs",
    rows: [["Vendor", ORG, true], ["Layer", catEn], ["Strength", (EN.skill || {})[s.n] || "—"], ["Models / capability", models], ["Length / cap", cap], ["Consistency / control", cons], ["Pricing", pr.p], ["Free tier", freeTxt || "—"], ["Best for", fit], ["Not for", notFor]]
      .concat(s.u ? [["Official site", s.u]] : []).concat([["Last checked", "2026-12-18"]]),
    cta: s.u ? ["Visit official site ↗", s.a || `https://${esc(s.u)}`, s.a ? "sponsored noopener" : "noopener"] : null, ghost: "Compare per-second cost →",
    sec3: "Same category", sec4: "FAQ",
    foot: `Compiled from official announcements, public reporting and third-party reviews; last checked 2026-12-18. Prices change — verify on the official site. Listing is not endorsement.`,
    priv: "Privacy", disc: "Disclaimer"
  };

  const tableRows = L.rows.map(r => `<tr><td>${r[0]}</td><td>${r[2] ? `<b>${esc(r[1])}</b>` : esc(r[1])}</td></tr>`).join("\n      ");

  return `<!DOCTYPE html>
<html lang="${isZh ? "zh-CN" : "en"}">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${canonical}">
<link rel="alternate" hreflang="zh-CN" href="${DOM}/${zhPath}">
<link rel="alternate" hreflang="en" href="${DOM}/${enPath}">
<link rel="alternate" hreflang="x-default" href="${DOM}/${enPath}">
<meta name="robots" content="index,follow,max-image-preview:large">
<meta name="theme-color" content="#faf9f7">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='8' fill='%23b8412c'/%3E%3Ctext x='16' y='23' font-size='19' font-weight='600' text-anchor='middle' fill='%23fff' font-family='sans-serif'%3E%E5%89%A7%3C/text%3E%3C/svg%3E">
<meta property="og:type" content="article">
<meta property="og:site_name" content="${isZh ? "剧造导航" : "Juzhao Directory"}">
<meta property="og:locale" content="${isZh ? "zh_CN" : "en_US"}">
<meta property="og:title" content="${esc(isZh ? name + " 是什么？价格、免费额度与适用场景" : name + ": pricing, free tier and who it is (not) for")}">
<meta property="og:description" content="${esc(isZh ? `${name}（${ORG}）：${tagline}` : `${name} (${ORG}): ${tagline}`)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${ogImg}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="${ogImg}">
<script type="application/ld+json">
${JSON.stringify(ld, null, 1)}
</script>
<style>${CSS}</style>
</head>
<body>
<header class="hd"><div class="wrap hd-in">
  <a class="brand" href="${pre}${isZh ? "index.html" : "en/index.html"}"><i>${isZh ? "剧" : "J"}</i>${L.brand}</a>
  <span class="sp"></span>
  <nav class="nav">${L.nav.map(([h, t]) => `<a href="${pre}${h}">${t}</a>`).join("")}</nav>
  <a class="lng" href="${otherPre}">${isZh ? "EN" : "中文"}</a>
</div></header>

<main class="wrap">
  <nav class="crumb" aria-label="Breadcrumb"><a href="${pre}${isZh ? "index.html" : "en/index.html"}">${L.crumbHome}</a><span>/</span><a href="${pre}${isZh ? "category/" + CAT_SLUG[s.c] + ".html" : "en/category/" + CAT_SLUG[s.c] + ".html"}">${esc(L.cat)}</a><span>/</span><span>${esc(name)}</span></nav>

  <h1>${esc(L.h1)}</h1>
  <p class="lead">${esc(tagline)}</p>

  <div class="meta">
    <span class="tag ac">${esc(L.cat)}</span>
    <span class="tag">${esc(ORG)}</span>
    <span class="tag ok">${esc(L.priceLabel)}</span>
    ${statusBadge}
    <span class="tag">${L.dateLabel}</span>
  </div>

  <div class="grid4">
    <div class="k"><b>${L.k[0][0]}</b><span>${esc(L.k[0][1])}</span></div>
    <div class="k"><b>${L.k[1][0]}</b><span>${esc(L.k[1][1])}</span></div>
    <div class="k"><b>${L.k[2][0]}</b><span>${esc(L.k[2][1])}</span></div>
    <div class="k"><b>${L.k[3][0]}</b><span>${esc(L.k[3][1])}</span></div>
  </div>

  <section>
    <h2>${esc(L.sec1)}</h2>
    <p>${esc(note)}</p>
    <p>${esc(L.more)}</p>
  </section>

  <section>
    <h2>${esc(L.sec2)}</h2>
    <table>
      ${tableRows}
    </table>
    <div class="cta">
      ${L.cta ? `<a class="btn" href="${L.cta[1]}" target="_blank" rel="${L.cta[2] || "noopener"}">${L.cta[0]}</a>` : ""}
      <a class="btn ghost" href="${pre}${isZh ? "pricing.html" : "en/pricing.html"}">${L.ghost}</a>
    </div>
  </section>

  <section>
    <h2>${esc(L.sec3)}</h2>
    ${relHtml}
  </section>

  <section>
    <h2>${esc(L.sec4)}</h2>
    <div class="faq">
    ${faqHtml}
    </div>
  </section>

  <footer class="ft">
    <p>${esc(L.foot)} <a href="${pre}${isZh ? "privacy.html" : "en/privacy.html"}">${L.priv}</a> · <a href="${pre}${isZh ? "disclaimer.html" : "en/disclaimer.html"}">${L.disc}</a></p>
  </footer>
</main>

<script>
(function(){try{var s=localStorage.getItem("jz-theme");if(s){document.documentElement.dataset.theme=s;}}catch(e){}})();
</script>
</body>
</html>`;
}

let n = 0;
for (const nm of NAMES) {
  const s = byName[nm];
  const d = DETAIL[nm];
  fs.mkdirSync(path.join(dir, "public", "tools", d.slug), { recursive: true });
  fs.writeFileSync(path.join(dir, "public", "tools", d.slug, "index.html"), buildPage(s, d, "zh"), "utf8");
  fs.mkdirSync(path.join(dir, "public", "en", "tools", d.slug), { recursive: true });
  fs.writeFileSync(path.join(dir, "public", "en", "tools", d.slug, "index.html"), buildPage(s, d, "en"), "utf8");
  n += 2;
}
console.log("detail pages:", n);
