/**
 * 统一 4 层决策卡渲染：prerender.js（中文首页）与 build-site.js（分类页 / 英文首页 / 英文分类页）共用。
 * 结构：L1 身份+价格 / L2 官网福利胶囊+能力微标 / L3 一句话避坑（缺省回退"擅长"）/ L4 7日动态+双按钮。
 * 规范：docs/notboring-ui-spec.md
 */
function esc(s) {
  return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
var PRICEY = /\d\s*(元|美元)\s*[\/／]\s*(月|年|秒)|^[¥$]/;
var CJK = /[\u3400-\u9fff]/;

module.exports = function makeCard(cfg) {
  var PRICE = cfg.PRICE || {};
  var EN = cfg.EN || {};
  var DETAIL = cfg.DETAIL || {};

  function cardHTML(s, lang, pre) {
    var isZh = lang === "zh";
    var en = (EN.tools && EN.tools[s.n]) || {};
    var nm = isZh ? s.n : (en.n || s.n);
    var org = isZh ? s.o : ((EN.orgs || {})[s.o] || s.o);
    var strength = isZh ? (s.k || "") : ((EN.skill || {})[s.n] || "");
    var bt = s.bt ? (isZh ? s.bt.zh : s.bt.en) : "";
    var ofTxt = s.of ? (isZh ? s.of.zh : s.of.en) : "";
    var luTxt = s.lu ? (isZh ? s.lu.zh : s.lu.en) : "";
    var luDate = s.lu ? s.lu.date : "";
    var pr = isZh ? PRICE[s.n] : (EN.price && EN.price[s.n]);
    var prTxt = pr && pr.s ? pr.s : (isZh ? "未公开" : "—");
    var initial = nm.replace(/[A-Za-z0-9\s].*$/, "").slice(0, 1) || nm.slice(0, 1).toUpperCase();
    var hasOf = !!s.of;
    var ok = !!s.u && s.v !== "unchecked";
    var badge = s.v === "unchecked"
      ? '<span class="cu">' + (isZh ? "未检测" : "Unchecked") + "</span>"
      : (s.u ? '<span class="cb">' + (isZh ? "已核验" : "Verified") + "</span>" : '<span class="cu">' + (isZh ? "待核验" : "Pending") + "</span>");

    var micros = (s.t || []).filter(function (t) {
      if (pr && t === pr.s) return false;
      if (PRICEY.test(t) || /^[¥$€]/.test(t)) return false;
      if (!isZh && CJK.test(t)) return false;
      return true;
    }).slice(0, 2).map(function (t) { return '<span class="micro">' + esc(t) + "</span>"; }).join("");

    var ofHtml = hasOf ? '<span class="of" data-exp="' + esc(s.of.expiresAt || "") + '"><i>' + (isZh ? "官网新人" : "Site Perk") + "</i><span>" + esc(ofTxt) + "</span></span>" : "";
    var l3 = bt
      ? '<p class="bt"><i>' + (isZh ? "避坑" : "Watch out") + "</i><span>" + esc(bt) + "</span></p>"
      : '<p class="bt sk"><i>' + (isZh ? "擅长" : "Strength") + "</i><span>" + esc(strength) + "</span></p>";
    var luHtml = s.lu ? '<div class="upd" data-update-date="' + esc(luDate) + '"><span class="dot"></span><time>' + esc(luDate.slice(5)) + "</time><span>" + esc(luTxt) + "</span></div>" : "";

    var slug = DETAIL[s.n] && DETAIL[s.n].slug;
    var detailHref = slug
      ? pre + (isZh ? "tools/" : "en/tools/") + slug + "/"
      : pre + (isZh ? "pricing.html" : "en/pricing.html");
    var defLabel = isZh ? "访问官网 ↗" : "Visit site ↗";
    var offLabel = isZh ? "领官网额度 ↗" : "Free Credits ↗";
    var cta;
    if (s.u) {
      var out = s.a || ("https://" + s.u);
      cta = '<a class="btn btn-cta" data-cta href="' + esc(out) + '" target="_blank" rel="noopener nofollow sponsored" data-track-out data-default-label="' + esc(defLabel) + '" data-offer-label="' + esc(offLabel) + '">' + (hasOf ? offLabel : defLabel) + "</a>";
    } else {
      cta = '<span class="btn btn-cta is-off" aria-disabled="true">' + (isZh ? "待核验" : "Pending") + "</span>";
    }

    var q = (isZh
      ? [s.n, s.o, s.d || "", s.k || "", bt, ofTxt, luTxt, (s.t || []).join(" ")].join(" ")
      : [en.n || s.n, s.n, org, en.t || "", strength, bt, ofTxt, luTxt, (s.t || []).join(" ")].join(" ")).toLowerCase();

    var attrs = [
      'class="card mt-' + s.c + (hasOf ? " has-of" : "") + '"',
      'data-n="' + esc(s.n) + '"', 'data-o="' + esc(org) + '"',
      'data-k="' + esc(strength) + '"', bt ? 'data-bt="' + esc(bt) + '"' : "",
      'data-p="' + esc(pr && pr.p ? pr.p : "") + '"', 'data-f="' + esc(pr && pr.f ? pr.f : "") + '"',
      'data-c="' + s.c + '"', 'data-rg="' + (s.rg || "cn") + '"', 'data-ok="' + (ok ? 1 : 0) + '"',
      'data-of="' + (hasOf ? 1 : 0) + '"', 'data-exp="' + esc(s.of && s.of.expiresAt ? s.of.expiresAt : "") + '"',
      'data-q="' + esc(q) + '"'
    ].filter(Boolean).join(" ");

    return '<article ' + attrs + ">" +
      '<div class="c-top"><div class="ico">' + esc(initial) + '</div><div class="c-ttl"><div class="nm"><span class="nmt">' + esc(nm) + "</span>" + badge + '</div><div class="og">' + esc(org) + '</div></div><div class="pr-lg">' + esc(prTxt) + "</div></div>" +
      '<div class="c-l2">' + ofHtml + micros + "</div>" +
      l3 + luHtml +
      '<div class="c-act"><a class="btn ghost" href="' + esc(detailHref) + '">' + (isZh ? "算细账" : "Details") + "</a>" + cta + "</div>" +
      "</article>";
  }
  return cardHTML;
};
