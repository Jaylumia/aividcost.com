/**
 * 双语详情页：node build-detail.js
 * 输出 tools/<slug>/index.html（zh）与 en/tools/<slug>/index.html（en），共 32 页。
 * 数据：data.js + detail-data.js + content-en.js（EN.detail / EN.price / EN.tools）。
 */
const fs = require("fs");
const path = require("path");
const dir = __dirname;
global.window = {};
require(path.join(dir, "data.js"));
require(path.join(dir, "detail-data.js"));
require(path.join(dir, "content-en.js"));
require(path.join(dir, "detail-overrides.js"));
const OV = window.DETAIL_PRICING || {};
const SITES = window.SITES, CATS = window.CATS, DETAIL = window.DETAIL, EN = window.EN;
const DOM = "https://aividcost.com";

const PRICE = require(path.join(dir, "price-data.js"));
const { cleanHtml } = require(path.join(dir, "clean-urls.js"));
const wb = require(path.join(dir, "workbench-lib.js"));

const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const catName = Object.fromEntries(CATS.map(c => [c.id, c.name]));
const CAT_SLUG = { model: "models", onestop: "all-in-one", industrial: "pipeline", light: "lightweight", single: "specialized", audio: "audio-music" };
const NAMES = Object.keys(DETAIL);
const byName = Object.fromEntries(SITES.map(s => [s.n, s]));

const LOGO_SVG = `<svg class="brand-icon" width="28" height="28" viewBox="0 0 32 32" fill="none" aria-hidden="true"><rect x="1" y="1" width="30" height="30" rx="8" fill="#111113" stroke="rgba(255,255,255,0.14)" stroke-width="1"/><path d="M11.2 8.4C11.2 7.3 12.4 6.6 13.3 7.2L23.2 13.4C24.1 14 24.1 15.2 23.2 15.8L13.3 22C12.4 22.6 11.2 21.9 11.2 20.8V8.4Z" fill="#FAFAFA"/><rect x="6.5" y="17" width="19" height="5" rx="1" fill="#111113"/><rect x="7.5" y="18" width="17" height="3.2" rx="0.8" fill="#10B981"/><path d="M10 18V19.5M12.5 18V19M15 18V19.7M17.5 18V19M20 18V19.5M22.5 18V19" stroke="#111113" stroke-width="1.1" stroke-linecap="square"/></svg>`;
const MAG_SVG = `<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="7" cy="7" r="4.6"/><path d="M10.4 10.4L14 14"/></svg>`;

const AUDIO_GUIDE_DEF = {
  "elevenlabs-pricing": ["en/pricing/elevenlabs/", "ElevenLabs pricing guide"],
  "tts-api": ["en/pricing/tts-api/", "cheapest TTS API comparison"],
  "ai-music": ["en/pricing/ai-music/", "AI music generator pricing"],
  "elevenlabs-alternatives": ["en/alternatives/elevenlabs/", "ElevenLabs alternatives"],
  "suno-alternatives": ["en/alternatives/suno/", "Suno alternatives"],
  "udio-alternatives": ["en/alternatives/udio/", "Udio alternatives"]
};
const AUDIO_GUIDE_MAP = {
  "ElevenLabs": ["elevenlabs-pricing", "elevenlabs-alternatives", "tts-api"],
  "Fish Audio": ["tts-api", "elevenlabs-alternatives"],
  "Cartesia": ["tts-api", "elevenlabs-alternatives"],
  "MiniMax Audio": ["tts-api", "elevenlabs-alternatives", "ai-music"],
  "Murf AI": ["tts-api", "elevenlabs-alternatives"],
  "Speechify Studio": ["tts-api", "elevenlabs-alternatives"],
  "Suno": ["suno-alternatives", "ai-music"],
  "Mureka": ["ai-music", "suno-alternatives", "udio-alternatives"],
  "Google Flow Music": ["ai-music", "suno-alternatives", "udio-alternatives"],
  "Soundraw": ["ai-music", "suno-alternatives", "udio-alternatives"],
  "Stable Audio": ["ai-music", "udio-alternatives"],
  "Mubert": ["ai-music"],
  "AIVA": ["ai-music"],
  "Udio": ["udio-alternatives", "ai-music"],
  "MiniMax Music 2.5 / 2.6": ["ai-music", "suno-alternatives", "tts-api"],
  "Vocuno": ["ai-music", "suno-alternatives", "udio-alternatives"],
  "Sonilo": ["ai-music", "tts-api"],
  "海绵音乐": ["ai-music"],
  "天工 AI 音乐": ["ai-music"],
  "魔音工坊": ["ai-music"]
};

function buildPage(s, d, lang) {
  const isZh = lang === "zh";
  const slug = d.slug;
  const CHK = s.vd || "2026-12-19";
  const cat = catName[s.c];
  const catEn = EN.cats[s.c].name;
  const en = EN.detail[s.n];
  const pr = isZh ? (PRICE[s.n] || { s: "未公开", p: "未公开报价", f: "" }) : (EN.price[s.n] || { s: "—", p: "—", f: "" });
  const freeTxt = isZh ? (pr.f || "").replace(/^免费[：:]\s*/, "") : (pr.f || "").replace(/^Free:\s*/i, "");
  const enTool = EN.tools[s.n] || {};
  const ov = (OV[s.n] && OV[s.n][lang]) || null;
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
  const zhPath = `tools/${slug}/`, enPath = `en/tools/${slug}/`;
  const canonical = `${DOM}/${isZh ? zhPath : enPath}`;
  const ogImg = `${DOM}/assets/og/default-${lang}.png`;

  const statusBadge = isZh
    ? (s.v === "unchecked" ? `<span class="tag warn">未检测</span>` : (s.u ? `<span class="tag ok">已核验</span>` : `<span class="tag warn">待核验</span>`))
    : (s.v === "unchecked" ? `<span class="tag warn">Unchecked</span>` : (s.u ? `<span class="tag ok">Verified</span>` : `<span class="tag warn">Pending</span>`));

  const baseFaqs = isZh ? [
    [`${name} 多少钱？`, `${pr.p}。${freeTxt ? "免费额度：" + freeTxt + "。" : ""}`],
    [`${name} 适合做什么，不适合什么？`, `适合：${fit}。不适合：${notFor}。`],
    [`${name} 官网是哪个？`, s.u ? `官网 ${s.u}。${s.v === "unchecked" ? "该站为海外站点，本机网络未能连通，域名按官方填写。" : "链接已实测可访问。"}` : `官方域名尚未确认，本站暂不做跳转。`]
  ] : [
    [`How much does ${name} cost?`, `${pr.p}.${freeTxt ? " Free tier: " + freeTxt + "." : ""}`],
    [`What is ${name} best for?`, `Best for: ${fit}. Not for: ${notFor}.`],
    [`What is the official site for ${name}?`, s.u ? `${s.u}. ${s.v === "unchecked" ? "Overseas site we could not reach from our test network; domain taken from official sources." : "Link tested reachable."}` : `Official domain unconfirmed — we do not link out.`]
  ];
  const faqs = ov && ov.faq ? [...ov.faq, ...baseFaqs.slice(1)] : baseFaqs;
  const plainBr = t => String(t).replace(/<br\s*\/?>/gi, " ");
  const htmlBr = t => esc(t).replace(/&lt;br\s*\/?&gt;/gi, "<br>");
  const faqHtml = faqs.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${htmlBr(a)}</p></details>`).join("\n    ");

  const rel = NAMES.filter(n => n !== s.n && byName[n].c === s.c).map(n => ({ slug: DETAIL[n].slug, name: isZh ? n : ((EN.tools[n] || {}).n || n) }));
  const relHtml = `<div class="rel">${rel.map(r => `<a href="../${r.slug}/">${esc(r.name)}</a>`).join("")}<a href="${pre}${isZh ? "category/" + CAT_SLUG[s.c] + ".html" : "en/category/" + CAT_SLUG[s.c] + ".html"}">${isZh ? "全部" + esc(cat) + " →" : "All " + esc(catEn) + " →"}</a></div>`;
  const guideKeys = AUDIO_GUIDE_MAP[s.n] || [];
  const guideHtml = guideKeys.length ? `<div class="rel">${guideKeys.map(k => { const g = AUDIO_GUIDE_DEF[k]; return `<a href="${pre}${g[0]}">${esc(g[1])}</a>`; }).join("")}</div>` : "";

  const title = (ov && ov.title) || (isZh
    ? `${name} 是什么？价格、免费额度与适用场景 - aividcost`
    : `${name}: pricing, free tier and who it is (not) for - aividcost`);
  const desc = (ov && ov.desc) || (isZh
    ? `${name}（${ORG}）：${tagline} 查看定价、免费额度、适用场景与同类对比。`
    : `${name} (${ORG}): ${tagline} Compare per-second pricing, free credits, best fit and alternatives.`);

  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      Object.assign({
        "@type": "SoftwareApplication", "name": name, "alternateName": ORG,
        "applicationCategory": "MultimediaApplication", "operatingSystem": "Web",
        "description": (ov && ov.lead) || tagline,
        "isPartOf": { "@type": "WebSite", "name": isZh ? "aividcost" : "aividcost", "url": DOM + (isZh ? "/" : "/en/") }
      }, s.u ? { url: "https://" + s.u } : {}),
      { "@type": "BreadcrumbList", "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": isZh ? "aividcost" : "aividcost", "item": DOM + (isZh ? "/" : "/en/") },
        { "@type": "ListItem", "position": 2, "name": isZh ? cat : catEn, "item": `${DOM}/${isZh ? "category/" + CAT_SLUG[s.c] : "en/category/" + CAT_SLUG[s.c]}.html` },
        { "@type": "ListItem", "position": 3, "name": name }
      ] },
      { "@type": "FAQPage", "mainEntity": faqs.map(([q, a]) => ({ "@type": "Question", "name": plainBr(q), "acceptedAnswer": { "@type": "Answer", "text": plainBr(a) } })) }
    ]
  };

  const L = isZh ? {
    brand: "aividcost", nav: [["index.html", "站点收录"], ["pricing.html", "模型与价格"], ["seedance/index.html", "Seedance"], ["workflows/free-stack.html", "工作流"]],
    crumbHome: "首页", cat,
    h1: `${name} 是什么？`,
    priceLabel: `定价 ${pr.s}`, dateLabel: "最后核对 ${CHK}",
    k: [["定价", pr.s], ["免费额度", freeTxt || "—"], ["最适合", fit.split("、")[0]], ["不适合", notFor.split("；")[0]]],
    sec1: `${name} 详细介绍`, more: `${name} 属于「${cat}」一类，适合：${fit}。若需求为「${notFor.split("；")[0]}」，则不适合。`,
    sec2: "关键参数",
    rows: [["厂商", ORG, true], ["定位", cat], ["擅长", s.k || "—"], ["支持模型 / 能力", models], ["时长 / 上限", cap], ["一致性 / 控制", cons], ["定价", pr.p], ["免费额度", freeTxt || "未公开"], ["适合谁", fit], ["不适合谁", notFor]]
      .concat(s.u ? [["官网", s.u]] : []).concat([["最后核对", "${CHK}"]]),
    cta: s.u ? ["访问官网 ↗", (s.affUrl || s.a) || (/^https?:\/\//i.test(s.u) ? s.u : `https://${esc(s.u)}`), (s.affUrl || s.a) ? "sponsored noopener" : "noopener"] : null, ghost: "看单价对照 →",
    sec3: "同类对比", sec4: "常见问题",
    foot: `数据整理自官方发布、公开报道与第三方评测，最后核对 ${CHK}。报价与权益随时会变，以官网为准。收录不等于推荐。`,
    priv: "隐私政策", disc: "免责声明"
  } : {
    brand: "aividcost", nav: [["en/index.html", "Tools"], ["en/pricing.html", "Pricing"], ["en/seedance/index.html", "Seedance"], ["en/workflows/free-stack.html", "Workflows"]],
    crumbHome: "Home", cat: catEn,
    h1: `What is ${name}?`,
    priceLabel: `Price ${pr.s}`, dateLabel: "Checked ${CHK}",
    k: [["Pricing", pr.s], ["Free tier", freeTxt || "—"], ["Best for", fit.split(",")[0]], ["Not for", notFor.split(";")[0]]],
    sec1: `${name} in detail`, more: `${name} sits in the "${catEn}" layer: ${fit}. If your need is "${notFor.split(";")[0]}", it is not the right fit.`,
    sec2: "Key specs",
    rows: [["Vendor", ORG, true], ["Layer", catEn], ["Strength", (EN.skill || {})[s.n] || "—"], ["Models / capability", models], ["Length / cap", cap], ["Consistency / control", cons], ["Pricing", pr.p], ["Free tier", freeTxt || "—"], ["Best for", fit], ["Not for", notFor]]
      .concat(s.u ? [["Official site", s.u]] : []).concat([["Last checked", "${CHK}"]]),
    cta: s.u ? ["Visit official site ↗", (s.affUrl || s.a) || (/^https?:\/\//i.test(s.u) ? s.u : `https://${esc(s.u)}`), (s.affUrl || s.a) ? "sponsored noopener" : "noopener"] : null, ghost: "Compare per-second cost →",
    sec3: "Same category", sec4: "FAQ",
    foot: `Compiled from official announcements, public reporting and third-party reviews; last checked ${CHK}. Prices change — verify on the official site. Listing is not endorsement.`,
    priv: "Privacy", disc: "Disclaimer"
  };

  const br = v => esc(v).replace(/&lt;br\s*\/?&gt;/gi, "<br>");
  const tableRows = L.rows.map(r => `<tr><td>${r[0]}</td><td>${r[2] ? `<b>${br(r[1])}</b>` : br(r[1])}</td></tr>`).join("\n      ");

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
<meta name="theme-color" content="#F3F3F5">
<link rel="icon" type="image/svg+xml" href="/favicon.svg">
<meta property="og:type" content="article">
<meta property="og:site_name" content="aividcost">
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
<link rel="stylesheet" href="/assets/css/ds.css?v=12">
</head>
<body>
<header class="hd"><div class="wrap hd-in">
  <a class="brand-logo" href="${pre}${isZh ? "index.html" : "en/index.html"}" aria-label="aividcost home">${LOGO_SVG}<span class="brand-wordmark">aivid<span class="brand-accent">cost</span></span></a>
  <nav class="nav" aria-label="${isZh ? "主导航" : "Primary"}">
    <a href="${pre}${isZh ? "pricing.html" : "en/pricing.html"}">${isZh ? "比价" : "Pricing"}</a>
    <a href="${pre}${isZh ? "seedance/index.html" : "en/seedance/index.html"}">Seedance</a>
  </nav>
  <span class="sp"></span>
  <button type="button" class="cmdk-btn" data-cmdk aria-label="${isZh ? "打开搜索面板" : "Open command palette"}">${MAG_SVG}<span class="ct">${isZh ? "搜索 " + SITES.length + " 个平台…" : "Search " + SITES.length + " tools…"}</span><kbd data-cmdk-kbd>Ctrl K</kbd></button>
  <a class="lng" href="${otherPre}" data-lang-switch>${isZh ? "EN" : "中文"}</a>
</div></header></header>

<main class="wrap narrow">
  <nav class="crumb" aria-label="Breadcrumb"><a href="${pre}${isZh ? "index.html" : "en/index.html"}">${L.crumbHome}</a><span>/</span><a href="${pre}${isZh ? "category/" + CAT_SLUG[s.c] + ".html" : "en/category/" + CAT_SLUG[s.c] + ".html"}">${esc(L.cat)}</a><span>/</span><span>${esc(name)}</span></nav>

  <h1>${esc((ov && ov.h1) || L.h1)}</h1>
  <p class="lead">${esc((ov && ov.lead) || tagline)}</p>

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

  ${(ov && ov.extraHtml) || ""}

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
      ${L.cta ? `<a class="btn" href="${L.cta[1]}" target="_blank" rel="noopener nofollow sponsored" data-track-out>${L.cta[0]}</a>` : ""}
      <a class="btn ghost" href="${pre}${isZh ? "pricing.html" : "en/pricing.html"}">${L.ghost}</a>
    </div>
  </section>

  <section>
    <h2>${esc(L.sec3)}</h2>
    ${relHtml}
  </section>

  ${guideHtml ? `<section>
    <h2>${isZh ? "音频定价专题（英文）" : "Audio pricing guides"}</h2>
    ${guideHtml}
  </section>` : ""}

  <section>
    <h2>${esc(L.sec4)}</h2>
    <div class="faq">
    ${faqHtml}
    </div>
  </section>

  <footer class="ft">
    <div class="ft-note">
      <div class="fn"><b>${isZh ? "独立人工核验" : "Independent checks"}</b><span>${isZh ? "价格与免费额度按官网公开页逐项核对，链接分「已核验 / 未检测 / 待核验」三态，不售卖排名。" : "Pricing and free tiers are checked against official pages. Links carry three states: Verified / Unchecked / Pending. Ranking is not for sale."}</span></div>
      <div class="fn"><b>${isZh ? "更新节奏" : "Update cadence"}</b><span>${isZh ? "Seedance 2.6 / 3.0 等版本变动 24 小时内更新；价格核对日期标注在每张卡片与价格页。" : "Version and price changes such as Seedance 2.6 / 3.0 are updated within 24 hours; check dates are stamped on every card and pricing table."}</span></div>
      <div class="fn"><b>${isZh ? "零折扣码" : "No fake codes"}</b><span>${isZh ? "本站不放任何伪造折扣码或倒计时，所有新人福利均指向目标官网官方活动页。" : "No invented discount codes or fake countdowns. Every signup perk points to the destination's own official page."}</span></div>
    </div>
    <p class="ft-disc">${isZh ? "<b>联盟披露（FTC）：</b>本站部分外链为联盟推广链接。您通过链接注册或购买，我们可能获得佣金，不影响您的支付价格；「推荐」排序会优先展示已合作工具，「最低价 / 最近更新」排序、核验状态、单价与「避坑」说明保持独立。" : "<b>Affiliate disclosure (FTC):</b> Some outbound links on this site are affiliate links. If you sign up or purchase through them we may earn a commission, at no extra cost to you. The Recommended sort may place partner tools first; the Lowest price / Recently updated sorts, verification status, rates and Watch out notes stay independent."}</p>
    <p>${esc(L.foot)} <a href="${pre}${isZh ? "privacy.html" : "en/privacy.html"}">${L.priv}</a> · <a href="${pre}${isZh ? "disclaimer.html" : "en/disclaimer.html"}">${L.disc}</a></p>
    <p class="ft-mail"><span>${isZh ? "联络" : "Contact"}：</span><a href="mailto:hello@aividcost.com">hello@aividcost.com</a><span>·</span><a href="mailto:partners@aividcost.com">partners@aividcost.com</a><span>·</span><a href="${pre}${isZh ? "pricing.html" : "en/pricing.html"}">${isZh ? "模型与价格" : "Pricing"}</a></p>
  </footer>
</main>

${wb.sponsorDialogHTML(lang)}
<div id="geobanner" class="geo-banner" hidden data-lang="${isZh ? "zh" : "en"}" data-msg="${isZh ? "检测到您的浏览器语言为英文，是否切换至英文版？" : "It looks like your browser is in Chinese. Switch to 中文?"}" data-btn="${isZh ? "Switch to English" : "切换到中文"}" data-no="×"></div>
<script src="${pre}data.js" defer></script>
<script src="${pre}assets/js/search-index.js" defer></script>
<script src="${pre}assets/js/app.js" defer></script>
</body>
</html>`;
}

let n = 0;
for (const nm of NAMES) {
  const s = byName[nm];
  const d = DETAIL[nm];
  fs.mkdirSync(path.join(dir, "public", "tools", d.slug), { recursive: true });
  fs.writeFileSync(path.join(dir, "public", "tools", d.slug, "index.html"), cleanHtml(buildPage(s, d, "zh")), "utf8");
  fs.mkdirSync(path.join(dir, "public", "en", "tools", d.slug), { recursive: true });
  fs.writeFileSync(path.join(dir, "public", "en", "tools", d.slug, "index.html"), cleanHtml(buildPage(s, d, "en")), "utf8");
  n += 2;
}
console.log("detail pages:", n);
