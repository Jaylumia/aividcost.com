/**
 * 统一决策卡渲染：prerender.js（中文首页）与 build-site.js（分类页 / 英文首页 / 英文分类页）共用。
 * 结构：L1 图标 + 名称 + 价格 / L2 官网福利行 + 能力微标 / L3 避坑（缺省回退"擅长"）/ 底部自适应区（7 日动态 + 双按钮）。
 * 视觉规范：docs/notboring-ui-spec.md（2026-12-19 降噪版：无 Verified 徽章、无框福利行、暗色玻璃主按钮）
 */
const fs = require("fs");
const path = require("path");

function esc(s) {
  return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
var PRICEY = /\d\s*(元|美元)\s*[\/／]\s*(月|年|秒)|^[¥$]/;
/* 已获批联盟工具的统一置顶顺序（中英文首页与分类页共用）：推荐排序严格按此 1–11 位 */
var AFF_ORDER = ["WaveSpeedAI", "Pollo AI", "getimg.ai", "Creatify", "Higgsfield", "OpusClip", "Vocuno", "Fish Audio", "AKOOL", "OpenArt", "Mureka"];
var CJK = /[\u3400-\u9fff]/;
var RATE = 6.7;

/* 自托管 favicon 索引：public/assets/icons/<域名归一>.(ico|png|svg|gif|webp)，运行时零外部请求 */
var ICON_DIR = path.join(__dirname, "public", "assets", "icons");
var ICON_MAP = {};
try {
  if (fs.existsSync(ICON_DIR)) {
    fs.readdirSync(ICON_DIR).forEach(function (f) {
      var m = /^(.+)\.(ico|png|svg|gif|webp)$/i.exec(f);
      if (m && !ICON_MAP[m[1]]) ICON_MAP[m[1]] = f;
    });
  }
} catch (e) { /* ignore */ }
function iconBase(u) {
  return String(u || "").toLowerCase().replace(/^https?:\/\//, "").replace(/^www\./, "").replace(/\/.*$/, "").replace(/[^a-z0-9]+/g, "_");
}

/* 内联线性图标（14px / stroke 1.65，颜色走 CSS currentColor，零 emoji） */
var IC_GIFT = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/><path d="M7.5 8a2.5 2.5 0 0 1 0-5C11 3 12 8 12 8s1-5 4.5-5a2.5 2.5 0 0 1 0 5"/></svg>';
var IC_STAR = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3c.6 4.2 2.8 6.4 7 7-4.2.6-6.4 2.8-7 7-.6-4.2-2.8-6.4-7-7 4.2-.6 6.4-2.8 7-7z"/></svg>';
var IC_WARN = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3.8 20.9 19a1.1 1.1 0 0 1-1 1.7H4.1a1.1 1.1 0 0 1-1-1.7L12 3.8z"/><path d="M12 9.6v4.5"/><circle cx="12" cy="17.1" r=".7" fill="currentColor" stroke="none"/></svg>';

/* 英文句首大写（修复 open weights 这类小写开头） */
function sent(t) {
  t = String(t == null ? "" : t);
  return /^[a-z]/.test(t) ? t.charAt(0).toUpperCase() + t.slice(1) : t;
}

/* 人民币主价 → 英文折算标价（1 USD = 6.7 CNY）；已是 $ / € 的保留 */
var EN_DESC = {
  "免费": "Free", "免费起": "Free tier", "免费+内购": "Free + IAP", "免费+会员": "Free + Pro", "开源免费": "Open weights",
  "按积分": "Credit-based", "按量": "Usage-based", "按次计费": "Pay per run", "按算力": "Compute-based", "按套餐": "Plan-based",
  "按会员": "Membership", "按项目": "Per project", "订阅制": "Subscription", "未公开": "Check site", "企业订阅": "Enterprise",
  "企业定制": "Enterprise custom", "商务定制": "Custom quote", "公测中": "Open beta", "封闭测试": "Closed beta"
};
function yenToUsd(src) {
  return src.replace(/¥\s*([\d.]+)/g, function (_, num) {
    var v = parseFloat(num) / RATE;
    if (!isFinite(v)) return "~$" + num;
    var out = v >= 1 ? String(Math.round(v * 10) / 10) : v >= 0.1 ? String(Math.round(v * 100) / 100) : String(Math.round(v * 1000) / 1000);
    out = out.replace(/\.0$/, "");
    return "~$" + out;
  });
}
function enPrice(src) {
  src = String(src == null ? "" : src).trim();
  if (!src || src === "—" || src === "-") return "Check site";
  if (EN_DESC[src]) return EN_DESC[src];
  if (!/[¥$€£]/.test(src)) return (!CJK.test(src) && /^[A-Za-z]/.test(src)) ? src : "Check site";
  var out = /¥/.test(src) ? yenToUsd(src) : src;
  out = out.replace(/\s*首月\s*$/, " first mo");
  var suffixFrom = /起\s*$/.test(out);
  if (suffixFrom) out = out.replace(/\s*起\s*$/, "");
  out = out.replace(/\/\s*月/g, "/mo").replace(/\/\s*年/g, "/yr").replace(/\/\s*秒/g, "/s").replace(/\/sec\b/g, "/s");
  if (suffixFrom) out = "from " + out;
  return out.replace(/^api\s+from\s+/i, "API from ").replace(/^from\s+/i, "From ");
}

/* 3 分钟成片预估（180 秒 × 2.5 次抽卡 = 450 秒）：仅用站内已核验的单秒价（CNY），无单秒价时如实展示计费方式 */
var API_RATE = {
  "即梦": [0.6, 1.2], "可灵 AI": [0.6, 1.2], "Runway": [0.64, 1.93], "Google Veo 3.1 / Flow": [1.01, 6.43],
  "Muse": [0.536, 0.536], "HappyWan": [1.2, 1.2], "MAGI-2": [0.5, 0.5], "通义万相": [0.3, 0.3], "LibTV": [0.2, 0.2]
};
function parseRate(txt) {
  var m = /(?:¥|\$)\s*([\d.]+)(?:\s*[–\-~]\s*([\d.]+))?\s*\/\s*(?:秒|s\b|sec)/i.exec(txt || "");
  if (!m) return null;
  var a = parseFloat(m[1]), b = m[2] ? parseFloat(m[2]) : a;
  if (/^\$/.test(m[0])) { a *= RATE; b *= RATE; }
  return [a, b];
}
function fmt3(v) { return v >= 100 ? Math.round(v).toLocaleString("en-US") : String(Math.round(v * 10) / 10); }
function buildEst(s, zpr, isZh) {
  var mult = 450;
  var r = API_RATE[s.n] || parseRate([zpr && zpr.s, zpr && zpr.p, zpr && zpr.f].filter(Boolean).join(" "));
  if (r) {
    if (isZh) {
      var a = r[0] * mult, b = r[1] * mult;
      var total = b > a + 0.01 ? "¥" + fmt3(a) + "–" + fmt3(b) : "¥" + fmt3(a);
      var rate = r[1] > r[0] + 0.001 ? "¥" + r[0] + "–" + r[1] + "/秒" : "¥" + r[0] + "/秒";
      return { v: total, s: rate + " × 450 秒" };
    }
    var num = function (v) { return v >= 100 ? String(Math.round(v)) : v >= 10 ? String(Math.round(v * 10) / 10) : String(Math.round(v * 100) / 100); };
    var ua = r[0] / RATE * mult, ub = r[1] / RATE * mult;
    var ut = ub > ua + 0.01 ? "$" + num(ua) + "–" + num(ub) : "$" + num(ua);
    var ra = String(Math.round(r[0] / RATE * 100) / 100), rb = String(Math.round(r[1] / RATE * 100) / 100);
    var ur = r[1] > r[0] + 0.001 ? "$" + ra + "–" + rb + "/s" : "$" + ra + "/s";
    return { v: ut, s: ur + " × 450s" };
  }
  var lab = isZh ? (zpr && zpr.s && zpr.s !== "—" ? zpr.s : "见官网") : enPrice((zpr && zpr.s) || "");
  if (s.c === "audio") return { v: isZh ? "按音频单位计费" : "Audio billing unit", s: (isZh ? "当前公开价：" : "Listed price: ") + lab };
  return { v: isZh ? "无公开单秒价" : "No public per-second rate", s: (isZh ? "按套餐 / 积分：" : "Plans / credits: ") + lab };
}

/* 官网域名清洗：去协议、www.、路径与尾斜杠（CTA 直接展示干净域名） */
function cleanDomain(u) {
  var host = String(u || "").toLowerCase().replace(/^https?:\/\//, "").replace(/^www\./, "").replace(/[/?#].*$/, "").replace(/\/+$/, "");
  return host || "official site";
}
var ARROW_SVG = '<svg class="cta-arr" viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8"/></svg>';

/* 排序用「单价」估算：按计费单位分桶（可折算项在前，避免 $/首、$/M bytes 与视频 $/s 硬排）；
   桶号：0 免费/开源 · 1xx 每秒 · 2xx 每分钟 · 3xx 每首 · 4xx 每月 · 5xx 每年 · 6xx 每千字符 · 7xx 每 M bytes · 9999 未知 */
function priceKey(zpr) {
  var s1 = (zpr && zpr.s) || "";
  var txt = [s1, (zpr && zpr.p) || ""].join(" ");
  function conv(num, sym) {
    var v = parseFloat(num);
    if (isNaN(v)) return NaN;
    if (sym === "$") v *= 6.7;
    else if (sym === "€") v *= 7.3;
    return v;
  }
  var re = /(¥|\$|€)\s*(?:~\s*)?(\d+(?:\.\d+)?)(?:\s*[–\-~]\s*(\d+(?:\.\d+)?))?\s*\/\s*([^\s<,，。]+)/g;
  var m, best = null;
  while ((m = re.exec(txt))) {
    var unit = m[4].toLowerCase();
    var val = conv(m[2], m[1]);
    if (isNaN(val)) continue;
    var bucket = 9999;
    if (/^(秒|s|sec)/.test(unit)) bucket = 100;
    else if (/^(分钟|min)/.test(unit)) bucket = 200;
    else if (/^(首|track)/.test(unit)) bucket = 300;
    else if (/^(月|mo)/.test(unit)) bucket = 400 + val / 450;
    else if (/^(年|yr)/.test(unit)) bucket = 500 + val / 12 / 450;
    else if (/^(千字符|1k)/.test(unit)) bucket = 600 + val;
    else if (/^(m|mb|bytes?|utf)/.test(unit)) bucket = 700 + val;
    if (bucket !== 9999 && (best === null || bucket < best)) best = bucket;
  }
  if (best !== null) return Math.round(best * 1000) / 1000;
  if (/免费|free/i.test(s1)) return 0.001;
  if (/开源/i.test(s1)) return 0.002;
  if (/按积分|按量|按次|按算力|按套餐|credits|usage|pay per|compute|plan|verify|check/i.test(s1)) return 8000;
  return 9999;
}

module.exports = function makeCard(cfg) {
  var PRICE = cfg.PRICE || {};
  var EN = cfg.EN || {};
  var DETAIL = cfg.DETAIL || {};
  var PINNED = cfg.pinned || {};
  var CHECKED = cfg.checked || "2026-12-19";

  function cardHTML(s, lang, pre) {
    var isZh = lang === "zh";
    var en = (EN.tools && EN.tools[s.n]) || {};
    var nm = isZh ? s.n : (en.n || s.n);
    var org = isZh ? s.o : ((EN.orgs || {})[s.o] || s.o);
    var strength = isZh ? (s.k || "") : sent((EN.skill || {})[s.n] || "");
    var bt = s.bt ? (isZh ? s.bt.zh : sent(s.bt.en)) : "";
    var ofTxt = s.of ? (isZh ? s.of.zh : sent(s.of.en)) : "";
    var luTxt = s.lu ? (isZh ? s.lu.zh : sent(s.lu.en)) : "";
    var luDate = s.lu ? s.lu.date : "";

    var zpr = PRICE[s.n] || null;
    var epr = (EN.price && EN.price[s.n]) || null;
    var zhLabel = zpr && zpr.s && zpr.s !== "—" ? zpr.s : "查看官网";
    var enLabel = enPrice((epr && epr.s) || (zpr && zpr.s));
    var label = isZh ? zhLabel : enLabel;
    var numeric = /[0-9]/.test(label);
    var freeish = /free|开源|免费/i.test(label);
    var priceMute = !numeric && !freeish;

    var initial = CJK.test(nm) ? (nm.replace(/[^\u3400-\u9fff]/g, "").slice(0, 1) || nm.slice(0, 1)) : nm.trim().slice(0, 1).toUpperCase();
    var iconFile = ICON_MAP[iconBase(s.u)];
    var ico = iconFile
      ? '<span class="ico"><img src="/assets/icons/' + iconFile + '" alt="" width="20" height="20" loading="lazy" decoding="async" onerror="this.remove();this.parentNode.classList.add(\'ico-fb\')"><b class="ico-b">' + esc(initial) + "</b></span>"
      : '<span class="ico ico-fb"><b class="ico-b">' + esc(initial) + "</b></span>";

    var hasOf = !!s.of;
    var affActive = !!(s.affApproved || (s.affUrl && String(s.affUrl).trim()) || (s.a && String(s.a).trim()));
    var affIdx = AFF_ORDER.indexOf(s.n);
    var affRankVal = affActive ? (affIdx >= 0 ? affIdx + 1 : 99) : 0;
    var ok = !!s.u && s.v !== "unchecked";
    var vState = s.v === "unchecked" ? "unchecked" : (s.u ? "verified" : "pending");
    var pinList = isZh ? (PINNED.zh || []) : (PINNED.en || []);
    var isPinned = !!(s.sponsored || pinList.indexOf(s.n) !== -1);

    var rawTags = isZh ? (s.t || []) : ((s.te && s.te.length) ? s.te : (s.t || []));
    var tagList = rawTags.filter(function (t) {
      if (zpr && t === zpr.s) return false;
      if (PRICEY.test(t) || /^[¥$€]/.test(t)) return false;
      if (hasOf && /^(免费额度|免费档|免费|free|free tier|free credits)$/i.test(t)) return false;
      if (!isZh && CJK.test(t)) return false;
      return true;
    }).map(function (t) { return isZh ? t : sent(t); });
    var micros = tagList.slice(0, 2).map(function (t) { return '<span class="micro">' + esc(t) + "</span>"; }).join("");
    if (hasOf) micros += '<span class="micro micro-of">' + (isZh ? "免费额度" : "Free tier") + "</span>";
    var spec = tagList.join(" · ") || strength;
    var est = buildEst(s, zpr, isZh);
    var microsHtml = micros ? '<div class="micros">' + micros + "</div>" : "";

    var luHtml = s.lu
      ? '<span class="upd" data-update-date="' + esc(luDate) + '" title="' + esc(luDate.slice(5) + " " + luTxt) + '"><span class="dot" aria-hidden="true"></span><span class="sr">' + esc(luDate.slice(5)) + " " + esc(luTxt) + "</span></span>"
      : "";

    var slug = DETAIL[s.n] && DETAIL[s.n].slug;
    var detailHref = slug
      ? pre + (isZh ? "tools/" : "en/tools/") + slug + "/"
      : pre + (isZh ? "pricing.html" : "en/pricing.html");
    var cta;
    if (s.u) {
      var aff = s.affUrl || s.a;
      var out = aff || (/^https?:\/\//i.test(s.u) ? s.u : "https://" + s.u);
      cta = '<a class="btn btn-cta" data-cta href="' + esc(out) + '" target="_blank" rel="noopener nofollow sponsored" data-track-out title="' + esc(out) + '"><span class="dom">' + esc(cleanDomain(s.u)) + "</span>" + ARROW_SVG + "</a>";
    } else {
      cta = '<span class="btn btn-cta is-off" aria-disabled="true">' + (isZh ? "待核验" : "Pending") + "</span>";
    }

    var tipP = isZh
      ? (zpr && zpr.p ? zpr.p : "")
      : (epr && epr.p ? epr.p : label + ". Full plan list on the vendor site.");
    var tipF = isZh ? (zpr && zpr.f ? zpr.f : "") : (epr && epr.f ? sent(epr.f) : (zpr && zpr.f ? sent(zpr.f) : ""));

    var q = (isZh
      ? [s.n, s.o, s.d || "", s.k || "", bt, ofTxt, luTxt, (s.t || []).filter(function (t) { return !/[¥$€]/.test(t); }).join(" ")].join(" ")
      : [en.n || s.n, s.n, org, en.t || "", strength, bt, ofTxt, luTxt, ((s.te && s.te.length) ? s.te : (s.t || [])).filter(function (t) { return !/[¥$€]/.test(t); }).join(" ")].join(" ")).toLowerCase();

    var attrs = [
      'class="card mt-' + s.c + (hasOf ? " has-of" : "") + (isPinned ? " is-pinned" : "") + '"',
      'data-n="' + esc(s.n) + '"', 'data-nl="' + esc(nm) + '"', 'data-o="' + esc(org) + '"',
      'data-k="' + esc(strength) + '"', bt ? 'data-bt="' + esc(bt) + '"' : "",
      'data-p="' + esc(tipP) + '"', 'data-f="' + esc(tipF) + '"',
      'data-est="' + esc(est.v) + '"', 'data-est2="' + esc(est.s) + '"', 'data-spec="' + esc(spec) + '"', 'data-link="' + esc(detailHref) + '"',
      'data-vs="' + vState + '"', 'data-vd="' + esc(s.vd || (s.of && s.of.verifiedAt) || CHECKED) + '"',
      'data-c="' + s.c + '"', 'data-rg="' + (s.rg || "cn") + '"', 'data-ok="' + (ok ? 1 : 0) + '"',
      'data-of="' + (hasOf ? 1 : 0) + '"', hasOf ? 'data-offer="' + esc(ofTxt) + '"' : "",
      'data-exp="' + esc(s.of && s.of.expiresAt ? s.of.expiresAt : "") + '"',
      'data-sp="' + priceKey(zpr) + '"', 'data-lu="' + esc(luDate) + '"',
      isPinned ? 'data-sponsored="1"' : "",
      affActive ? 'data-aff="1"' : "", 'data-affr="' + affRankVal + '"',
      s.n === "AKOOL" ? 'data-catlead="single"' : "",
      'data-q="' + esc(q) + '"'
    ].filter(Boolean).join(" ");

    return '<article ' + attrs + ">" +
      '<div class="c-top">' +
      '<div class="c-left"><a class="ico-link" href="' + esc(detailHref) + '" tabindex="-1" aria-hidden="true">' + ico + '</a><div class="c-ttl">' +
      '<div class="nm"><a class="nmlink" href="' + esc(detailHref) + '"><span class="nmt">' + esc(nm) + "</span></a>" +
      (isPinned ? '<span class="pin-tag">' + (isZh ? "推荐" : "Featured") + "</span>" : "") + luHtml + "</div>" +
      '<div class="og">' + esc(org) + "</div>" + microsHtml + "</div></div>" +
      '<div class="c-right"><div class="pr-lg' + (priceMute ? " mute" : "") + '">' + esc(label) + "</div>" +
      '<div class="c-act">' + cta + "</div></div>" +
      "</div></article>";
  }
  return cardHTML;
};
