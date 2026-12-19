/*!
 * aividcost · app.js（零依赖原生 JS）
 * 组件：日期过期（UTC 安全）/ 7 日雷达 / 多维筛选 / 首屏场景算账滑块 / 价格页计算器 /
 *       ⌘K 命令面板 / 桌面端 Hover Card / 语言提示条
 * 规范：docs/notboring-ui-spec.md
 */
(function () {
  "use strict";
  var d = document;
  var root = d.documentElement;
  try { root.classList.add("js-on"); } catch (e) {}
  var lang = (root.getAttribute("lang") || "zh").toLowerCase().indexOf("zh") === 0 ? "zh" : "en";
  var $ = function (s, c) { return (c || d).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || d).querySelectorAll(s)); };
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }

  /* ---------- 1. 日期：UTC 安全（禁用 new Date("YYYY-MM-DD")） ---------- */
  function utcDaysAgo(s) {
    if (!s) return NaN;
    var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(s));
    if (!m) return NaN;
    var then = Date.UTC(+m[1], +m[2] - 1, +m[3]);
    var n = new Date();
    var today = Date.UTC(n.getFullYear(), n.getMonth(), n.getDate());
    return Math.round((today - then) / 86400000);
  }
  function isRecent(s) { var v = utcDaysAgo(s); return v >= 0 && v <= 7; }
  function isExpired(s) { var v = utcDaysAgo(s); return !isNaN(v) && v > 0; }

  /* ---------- 2.5 弹性滑动指示器（场景 Tabs / 移动端分类条 横向；侧边栏分类 垂直） ---------- */
  function movePill(track, btn) {
    if (!track) return;
    var pill = track.querySelector(".pill");
    var first = !track.classList.contains("js-pill");
    if (!pill) {
      pill = d.createElement("span");
      pill.className = "pill";
      pill.setAttribute("aria-hidden", "true");
      track.insertBefore(pill, track.firstChild);
    }
    var target = btn || track.querySelector(".on");
    if (!target) return;
    if (first) pill.style.transition = "none";
    pill.style.left = target.offsetLeft + "px";
    pill.style.width = target.offsetWidth + "px";
    if (first) {
      void pill.offsetWidth;
      pill.style.transition = "";
      track.classList.add("js-pill");
    }
  }
  function moveSbPill() {
    var nav = $("[data-sb-nav]");
    if (!nav) return;
    var pill = nav.querySelector(".sb-pill");
    var on = nav.querySelector(".sb-item.on");
    if (!pill || !on) return;
    var first = !nav.classList.contains("has-pill");
    if (first) pill.style.transition = "none";
    pill.style.height = on.offsetHeight + "px";
    pill.style.width = on.offsetWidth + "px";
    pill.style.left = on.offsetLeft + "px";
    pill.style.transform = "translateY(" + on.offsetTop + "px)";
    if (first) {
      void pill.offsetWidth;
      pill.style.transition = "";
      nav.classList.add("has-pill");
    }
  }
  function refreshPills() {
    var ct = $("#heroCalc .calc-tabs");
    if (ct) movePill(ct);
    var mc = $(".m-cats");
    if (mc) movePill(mc);
    moveSbPill();
  }
  addEventListener("resize", refreshPills, { passive: true });
  addEventListener("load", refreshPills);

  /* ---------- 2. 过期控制：7 日更新条、限时福利 ---------- */
  function applyExpiry() {
    $$("[data-update-date]").forEach(function (el) {
      if (!isRecent(el.getAttribute("data-update-date"))) el.hidden = true;
    });
    $$(".of[data-exp]").forEach(function (el) {
      var exp = el.getAttribute("data-exp");
      if (!exp || !isExpired(exp)) return;
      el.hidden = true;
      var card = el.closest ? el.closest(".card") : null;
      if (!card) return;
      card.classList.remove("has-of");
      card.setAttribute("data-of", "0");
    });
  }

  /* ---------- 3. 雷达：7 日内无条目时切到 fallback ---------- */
  function applyRadar() {
    $$("[data-radar]").forEach(function (box) {
      var items = $$("[data-upd]", box);
      var any = false;
      items.forEach(function (it) {
        if (isRecent(it.getAttribute("data-upd"))) any = true;
        else it.hidden = true;
      });
      var fb = box.querySelector("[data-radar-fallback]");
      var list = box.querySelector("[data-radar-list]");
      var hd = box.querySelector("[data-radar-hd]");
      if (any) { if (fb) fb.hidden = true; }
      else {
        if (list) list.hidden = true;
        if (hd) hd.hidden = true;
        if (fb) fb.hidden = false;
      }
    });
  }

  /* ---------- 4. 首页筛选（纯 DOM 显隐，不重绘列表行；侧边栏 + 移动端控件共享同一状态） ---------- */
  var state = { cat: "model", rg: "all", gift: false, ok: false, q: "", view: "list" };
  function rowShown(el) {
    if (state.cat !== "all" && el.getAttribute("data-c") !== state.cat) return false;
    if (state.rg !== "all" && el.getAttribute("data-rg") !== state.rg) return false;
    if (state.gift && el.getAttribute("data-of") !== "1") return false;
    if (state.ok && el.getAttribute("data-ok") !== "1") return false;
    if (state.q && (el.getAttribute("data-q") || "").indexOf(state.q) === -1) return false;
    return true;
  }
  function hostOf(u) {
    try { return new URL(u, location.href).hostname.replace(/^www\./i, ""); } catch (e) { return String(u || "").replace(/^https?:\/\//, "").replace(/^www\./, "").replace(/\/.*$/, ""); }
  }
  var ARROW_SM = '<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8"/></svg>';
  /* 表格比价视图：由已渲染列表行惰性生成，零重复数据源 */
  function ensureTableView() {
    var box = d.getElementById("tableView");
    if (box && box.getAttribute("data-ready") === "1") return;
    var sec = $("#sections");
    if (!sec) return;
    if (!box) {
      box = d.createElement("div");
      box.id = "tableView";
      box.className = "tblview";
      box.hidden = true;
      box.innerHTML = '<div class="tbl-wrap"><table class="cmp"><thead><tr>' +
        '<th>' + (lang === "zh" ? "工具" : "Tool") + '</th>' +
        '<th>' + (lang === "zh" ? "核心规格 / 标签" : "Specs / tags") + '</th>' +
        '<th class="num">' + (lang === "zh" ? "单秒 / 月费" : "Rate / month") + '</th>' +
        '<th>' + (lang === "zh" ? "官网新人额度" : "Signup perk") + '</th>' +
        '<th>' + (lang === "zh" ? "避坑要点" : "Watch out") + '</th>' +
        '<th></th></tr></thead><tbody></tbody></table></div>';
      sec.parentNode.insertBefore(box, sec.nextSibling);
    }
    box.setAttribute("data-ready", "1");
    var tb = box.querySelector("tbody");
    if (!tb) return;
    tb.innerHTML = "";
    $$("#sections .card").forEach(function (c) {
      var ico = c.querySelector(".ico");
      var nm = c.querySelector(".nmt");
      var og = c.querySelector(".og");
      var pr = c.querySelector(".pr-lg");
      var of = c.querySelector(".of span:last-child");
      var bt = c.getAttribute("data-bt") || "";
      var note = bt || c.getAttribute("data-k") || "";
      var spec = c.getAttribute("data-spec") || "";
      var cta = c.querySelector(".btn-cta");
      var ext = cta && cta.tagName === "A" ? cta.getAttribute("href") : "";
      var domEl = cta ? cta.querySelector(".dom") : null;
      var dom = domEl ? domEl.textContent : hostOf(ext);
      var tr = d.createElement("tr");
      ["data-c", "data-rg", "data-ok", "data-of", "data-q"].forEach(function (k) { tr.setAttribute(k, c.getAttribute(k) || ""); });
      tr.innerHTML =
        '<td class="cmp-tool"><div class="cmp-toolin"><span class="cmp-ico">' + (ico ? ico.outerHTML : "") + '</span><span class="cmp-id"><b>' + esc(nm ? nm.textContent : "") + '</b><span>' + esc(og ? og.textContent : "") + '</span></span></div></td>' +
        '<td class="cmp-spec">' + esc(spec) + '</td>' +
        '<td class="num cmp-price">' + esc(pr ? pr.textContent : "") + '</td>' +
        '<td class="cmp-perk">' + (of ? esc(of.textContent) : '<span class="dim">' + (lang === "zh" ? "无公开福利" : "No public perk") + '</span>') + '</td>' +
        '<td class="cmp-bt' + (bt ? "" : " dim") + '">' + esc(note) + '</td>' +
        '<td class="cmp-act">' + (ext ? '<a class="cmp-go" href="' + esc(ext) + '" target="_blank" rel="noopener nofollow sponsored" data-track-out title="' + esc(ext) + '"><span class="dom">' + esc(dom) + '</span>' + ARROW_SM + '</a>' : "") + '</td>';
      tb.appendChild(tr);
    });
  }
  function setView(v) {
    state.view = v === "table" ? "table" : "list";
    $$("[data-view]").forEach(function (x) {
      var on = x.getAttribute("data-view") === state.view;
      x.classList.toggle("on", on);
      x.setAttribute("aria-pressed", on ? "true" : "false");
    });
    if (state.view === "table") ensureTableView();
    var sec = $("#sections"), tbl = $("#tableView"), lh = $("#listHead");
    if (sec) sec.hidden = state.view === "table";
    if (tbl) tbl.hidden = state.view !== "table";
    if (lh) lh.hidden = state.view !== "list";
    applyFilters();
  }
  function applyFilters() {
    var cards = $$("#sections .card");
    cards.forEach(function (c) { c.classList.toggle("is-hidden", !rowShown(c)); });
    var total = 0;
    $$("#sections [data-sec]").forEach(function (sec) {
      var vis = $$(".card:not(.is-hidden)", sec).length;
      total += vis;
      sec.classList.toggle("is-hidden", vis === 0);
      var cnt = sec.querySelector("[data-cnt]");
      if (cnt) cnt.textContent = vis ? (lang === "zh" ? vis + " 个站点" : vis + (vis === 1 ? " tool" : " tools")) : "";
    });
    if (state.view === "table") {
      ensureTableView();
      var tbl = d.getElementById("tableView");
      var visRows = 0;
      if (tbl) $$("tbody tr", tbl).forEach(function (r) { var on = rowShown(r); r.hidden = !on; if (on) visRows++; });
      total = visRows;
    }
    var empty = $("#empty");
    if (empty) empty.style.display = total ? "none" : "block";
  }
  function syncFilterUI() {
    $$('[data-f="cat"]').forEach(function (b) {
      var on = b.getAttribute("data-v") === state.cat;
      b.classList.toggle("on", on);
      b.setAttribute("aria-pressed", on ? "true" : "false");
    });
    $$('[data-f="rg"]').forEach(function (b) { b.classList.toggle("on", b.getAttribute("data-v") === state.rg); });
    $$('input[data-f="gift"]').forEach(function (i) { i.checked = !!state.gift; });
    $$('[data-f="ok"]').forEach(function (b) { b.classList.toggle("on", !!state.ok); });
    moveSbPill();
    var mc = $(".m-cats");
    if (mc) { var on = mc.querySelector('.m-chip[data-v="' + state.cat + '"]'); if (on) movePill(mc, on); }
  }
  function setSwitch(on) { state.gift = !!on; syncFilterUI(); }
  function bindFilters() {
    d.addEventListener("click", function (e) {
      var vb = e.target.closest ? e.target.closest("[data-view]") : null;
      if (vb) { setView(vb.getAttribute("data-view")); return; }
      var t = e.target.closest ? e.target.closest("[data-f]") : null;
      if (!t || t.tagName === "INPUT" || t.tagName === "LABEL") return;
      var kind = t.getAttribute("data-f");
      if (kind === "cat") {
        var v = t.getAttribute("data-v");
        if (state.cat === v) { moveSbPill(); return; }
        state.cat = v;
        syncFilterUI();
        applyFilters();
        if (window.scrollY > 80) {
          var reduce = false;
          try { reduce = matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (err) {}
          window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
        }
      } else if (kind === "rg") {
        state.rg = t.getAttribute("data-v");
        syncFilterUI();
        applyFilters();
      } else if (kind === "ok") {
        state.ok = !state.ok;
        syncFilterUI();
        applyFilters();
      }
    });
    d.addEventListener("change", function (e) {
      var t = e.target;
      if (t && t.matches && t.matches('input[data-f="gift"]')) {
        state.gift = !!t.checked;
        syncFilterUI();
        applyFilters();
      }
    });
    var nav = $("[data-sb-nav]");
    if (nav && window.ResizeObserver) {
      try { new ResizeObserver(function () { moveSbPill(); }).observe(nav); } catch (err) {}
    }
    // URL 参数：?q= 与 ?gift=1 时切到"全部工具"；否则默认激活第一项"视频生成模型"
    try {
      var sp = new URLSearchParams(location.search);
      var q = sp.get("q");
      if (q) { state.q = q.trim().toLowerCase(); state.cat = "all"; }
      if (sp.get("gift") === "1") { state.gift = true; state.cat = "all"; }
    } catch (e) { /* noop */ }
  }

  /* ---------- 5. 首屏「3 秒场景活算账」：默认 2.5×，USD / CNY 切换（EN 默认 USD，ZH 默认 CNY） ---------- */
  var RATE = 6.7;
  var heroCalc = { idx: 0, mult: 2.5, cur: lang === "zh" ? "CNY" : "USD" };
  function fmtMoney(v) {
    if (heroCalc.cur === "USD") {
      var u = v / RATE;
      return "$" + (u >= 100 ? Math.round(u).toLocaleString("en-US") : (Math.round(u * 10) / 10).toFixed(1));
    }
    return "¥" + Math.round(v).toLocaleString("en-US");
  }
  function fmtRate(ps) {
    var a = ps[0], b = ps[1];
    if (heroCalc.cur === "USD") {
      var n = function (x) { return String(Math.round((x / RATE) * 100) / 100); };
      return b > a ? "$" + n(a) + "–" + n(b) + "/s" : "$" + n(a) + "/s";
    }
    return b > a ? "¥" + a + "–" + b + "/秒" : "¥" + a + "/秒";
  }
  function sceneItems(sc) {
    var rows = (sc.items || []).map(function (it) {
      var ps = it.ps || [0, 0];
      return { it: it, min: ps[0] * sc.sec * heroCalc.mult, max: ps[1] * sc.sec * heroCalc.mult };
    });
    rows.sort(function (a, b) { return a.min - b.min; });
    return rows;
  }
  function heroText() {
    if (lang === "zh") {
      return {
        title: "3 秒场景算账", retry: "抽卡倍率", more: "完整测算器 →", pricing: "pricing.html",
        low: "最低", su: " 秒"
      };
    }
    return {
      title: "Instant Scene Cost", retry: "Retry multiplier", more: "Full calculator →", pricing: "pricing.html",
      low: "Lowest", su: "s"
    };
  }
  function curSeg() {
    return '<span class="cur-seg" role="group" aria-label="Currency">' +
      '<button type="button" data-cur="CNY"' + (heroCalc.cur === "CNY" ? ' class="on"' : "") + '>CNY ¥</button>' +
      '<button type="button" data-cur="USD"' + (heroCalc.cur === "USD" ? ' class="on"' : "") + '>USD $</button></span>';
  }
  function buildHeroSkeleton(box) {
    var T = heroText();
    var SC = window.SCENES || [];
    if (!SC.length) { box.innerHTML = ""; return false; }
    box.innerHTML =
      '<div class="calc-inner">' +
      '<div class="calc-top">' +
      '<div class="calc-tabs" role="tablist" aria-label="' + esc(T.title) + '">' +
      SC.map(function (s, i) {
        return '<button type="button" class="calc-tab' + (i === heroCalc.idx ? " on" : "") + '" role="tab" aria-selected="' + (i === heroCalc.idx) + '" data-scene-idx="' + i + '">' + esc(s.tab ? s.tab[lang] : s[lang]) + "</button>";
      }).join("") +
      "</div>" +
      '<div class="calc-ctrl"><label for="retryRange">' + esc(T.retry) + '</label>' +
      '<input id="retryRange" type="range" min="1" max="5" step="0.5" value="' + heroCalc.mult + '" aria-label="' + esc(T.retry) + '">' +
      "<output>" + heroCalc.mult.toFixed(1) + "×</output></div>" +
      curSeg() +
      '<a class="calc-more" href="' + T.pricing + '">' + esc(T.more) + "</a>" +
      "</div>" +
      '<div class="calc-results" data-calc-results></div>' +
      "</div>";
    return true;
  }
  function updateHeroCalc(box) {
    var SC = window.SCENES || [];
    var sc = SC[heroCalc.idx];
    if (!sc) return;
    var T = heroText();
    var rows = sceneItems(sc);
    var base = rows.length ? rows[0].min : 0;
    var top = rows.slice(0, 3);
    var res = box.querySelector("[data-calc-results]");
    var secEff = Math.round(sc.sec * heroCalc.mult * 10) / 10;
    if (res) {
      res.innerHTML = top.map(function (r, i) {
        var nm = typeof r.it.n === "string" ? r.it.n : (r.it.n[lang] || r.it.n.zh);
        var total = r.max > r.min ? fmtMoney(r.min) + "–" + fmtMoney(r.max).replace(/^[¥$]/, "") : fmtMoney(r.min);
        var delta = i === 0 ? T.low : "+" + fmtMoney(r.min - base);
        return '<a class="cr' + (i === 0 ? " top" : "") + '" href="' + esc(r.it.href) + '">' +
          '<span class="cr-n">' + esc(nm) + "</span>" +
          '<span class="cr-d ' + (i === 0 ? "low" : "up") + '">' + esc(delta) + "</span>" +
          '<span class="cr-t">' + total + "</span>" +
          '<span class="cr-p">' + esc(fmtRate(r.it.ps || [0, 0])) + " × " + secEff + T.su + "</span>" +
          "</a>";
      }).join("");
    }
    var out = box.querySelector("output");
    if (out) out.textContent = heroCalc.mult.toFixed(1) + "×";
    var range = box.querySelector('input[type="range"]');
    if (range) {
      range.value = heroCalc.mult;
      range.style.setProperty("--pct", ((heroCalc.mult - 1) / 4) * 100 + "%");
    }
    $$("[data-cur]", box).forEach(function (b) { b.classList.toggle("on", b.getAttribute("data-cur") === heroCalc.cur); });
  }
  function mountHeroCalc() {
    var box = $("[data-hero-calc]");
    if (!box) return;
    if (!window.SCENES || !window.SCENES.length) { box.hidden = true; return; }
    if (!buildHeroSkeleton(box)) return;
    updateHeroCalc(box);
    box.addEventListener("click", function (e) {
      var cur = e.target.closest ? e.target.closest("[data-cur]") : null;
      if (cur) {
        heroCalc.cur = cur.getAttribute("data-cur") === "USD" ? "USD" : "CNY";
        updateHeroCalc(box);
        return;
      }
      var b = e.target.closest ? e.target.closest("[data-scene-idx]") : null;
      if (!b) return;
      heroCalc.idx = +b.getAttribute("data-scene-idx");
      $$(".calc-tab", box).forEach(function (t) {
        var on = t === b;
        t.classList.toggle("on", on);
        t.setAttribute("aria-selected", on ? "true" : "false");
      });
      movePill(box.querySelector(".calc-tabs"), b);
      updateHeroCalc(box);
    });
    box.addEventListener("input", function (e) {
      if (!e.target || e.target.id !== "retryRange") return;
      heroCalc.mult = Math.min(5, Math.max(1, parseFloat(e.target.value) || 1));
      updateHeroCalc(box);
    });
  }

  /* ---------- 6. 价格页单集成本实时测算（原 calc.js） ---------- */
  function mountPricingCalc() {
    var box = $("[data-calc]");
    if (!box) return;
    var secSel = d.getElementById("calcSec");
    var retSel = d.getElementById("calcRet");
    var sec = box.closest ? box.closest("section") : null;
    var tbl = sec && sec.querySelector("table");
    if (!secSel || !retSel || !tbl) return;
    var epTpl = box.getAttribute("data-ep-tpl") || "{s}";
    var retTpl = box.getAttribute("data-ret-tpl") || "{r}";
    var epHead = tbl.querySelector("th.calc-ep");
    var retHead = tbl.querySelector("th.calc-ret");
    var note = d.getElementById("epNote");
    var isZh = lang === "zh";
    function money(v) { return "¥" + Math.round(v).toLocaleString("en-US"); }
    function range(min, max, mul) {
      if (max !== null) return money(min * mul) + " – " + money(max * mul);
      return money(min * mul);
    }
    function run() {
      var s = parseInt(secSel.value, 10) || 180;
      var r = parseFloat(retSel.value) || 1;
      var rTxt = String(r);
      if (epHead) epHead.textContent = epTpl.replace("{s}", s);
      if (retHead) retHead.textContent = retTpl.replace("{r}", rTxt);
      if (note) {
        note.textContent = isZh
          ? (s % 60 === 0 ? s / 60 + " 分钟（" + s + " 秒）" : s + " 秒") + "，按 " + rTxt + " 次重试"
          : s + "s, " + rTxt + "x retries";
      }
      var rows = tbl.querySelectorAll("tbody tr");
      for (var i = 0; i < rows.length; i++) {
        var ep = rows[i].querySelector("td.calc-ep");
        var rt = rows[i].querySelector("td.calc-ret");
        if (!ep) continue;
        var min = parseFloat(ep.getAttribute("data-smin"));
        var max = ep.getAttribute("data-smax") ? parseFloat(ep.getAttribute("data-smax")) : null;
        if (isNaN(min)) continue;
        ep.textContent = range(min, max, s);
        if (rt) rt.textContent = range(min, max, s * r);
      }
    }
    secSel.addEventListener("change", run);
    retSel.addEventListener("change", run);
    run();
  }

  /* ---------- 7. ⌘K / Ctrl K 命令面板 ---------- */
  var cmdk = { open: false, active: 0, items: [], lastFocus: null, el: null };
  function detectMac() {
    var p = (navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || "";
    return /mac|iphone|ipad|ipod/i.test(p);
  }
  function isMac() { return detectMac(); }
  function setKbdLabels() {
    var label = isMac() ? "⌘K" : "Ctrl K";
    $$("[data-cmdk-kbd]").forEach(function (k) { k.textContent = label; });
  }
  function getSearchData() {
    if (window.AVC_SEARCH) return window.AVC_SEARCH;
    var S = window.SITES || [];
    return {
      sites: S.map(function (s) { return { n: s.n, en: s.n, o: s.o, c: s.c, u: s.u, a: s.a || "", slug: "", of: s.of ? 1 : 0, t: s.t || [] }; }),
      pages: []
    };
  }
  function pageLinks() {
    var zh = [
      ["价格对照", "pricing.html", "模型单秒成本与订阅档位"], ["Seedance 专题", "seedance/", "Seedance 2.6 / 3.0 版本与价格"],
      ["Seedance 2.6", "seedance/2-6.html", "参数、价格与入口"], ["Seedance 3.0", "seedance/3-0.html", "已确认与未公布"],
      ["三套工作流", "workflows/free-stack.html", "零成本 / 独立 / 工作室"], ["商务合作", "media-kit.html", "赞助与联盟"],
      ["提交工具", "submit.html", "免费收录与加急"], ["关于", "about.html", "收录范围与核验标准"]
    ];
    var en = [
      ["Pricing", "en/pricing.html", "Per-second model costs and plans"], ["Seedance hub", "en/seedance/", "Seedance 2.6 / 3.0 versions and pricing"],
      ["Seedance 2.6", "en/seedance/2-6.html", "Specs, pricing and access"], ["Seedance 3.0", "en/seedance/3-0.html", "Confirmed and unannounced"],
      ["Workflow stacks", "en/workflows/free-stack.html", "Zero-budget / indie / studio"], ["Sponsorship", "en/media-kit.html", "Media kit and sponsored slots"],
      ["Submit a tool", "en/submit.html", "Free listing and fast-track"], ["About", "en/about.html", "What we list and how we verify"]
    ];
    return (lang === "zh" ? zh : en).map(function (p) { return { label: p[0], path: "/" + p[1], desc: p[2] }; });
  }
  function buildCmdkResults(q) {
    var data = getSearchData();
    var query = (q || "").trim().toLowerCase();
    var tokens = query ? query.split(/\s+/) : [];
    var out = [];
    var giftLabel = lang === "zh" ? "筛选：含官网新人免费额度" : "Filter: free signup credits only";
    if (!query) {
      out.push({ group: lang === "zh" ? "页面" : "Pages", items: pageLinks().map(function (p) { return { kind: "page", label: p.label, sub: p.desc, href: p.path }; }) });
      out.push({ group: lang === "zh" ? "操作" : "Actions", items: [{ kind: "action", act: "gift", label: giftLabel, sub: lang === "zh" ? "只看有官网新人福利的站点" : "Only sites with an official signup perk" }] });
      return out;
    }
    var sites = (data.sites || []).map(function (s) {
      var hay = [s.n, s.en || "", s.o, (s.t || []).join(" ")].join(" ").toLowerCase();
      var ok = tokens.every(function (t) { return hay.indexOf(t) !== -1; });
      if (!ok) return null;
      var nm = lang === "zh" ? s.n : (s.en || s.n);
      var prio = tokens.every(function (t) { return (String(nm) + " " + s.n).toLowerCase().indexOf(t) === 0 ? 0 : 1; });
      var detail = s.slug ? (lang === "zh" ? "/tools/" + s.slug + "/" : "/en/tools/" + s.slug + "/") : "";
      var ext = s.a || (s.u ? "https://" + s.u : "");
      return { kind: "site", prio: prio, label: nm, sub: s.o + (s.of ? (lang === "zh" ? " · 官网新人福利" : " · Signup perk") : ""), href: detail || ext, external: !detail && !!ext, rel: "noopener nofollow sponsored", letter: String(nm).slice(0, 1) };
    }).filter(Boolean).sort(function (a, b) { return a.prio - b.prio; }).slice(0, 8);
    if (sites.length) out.push({ group: lang === "zh" ? "工具" : "Tools", items: sites });
    var pages = pageLinks().filter(function (p) {
      var hay = (p.label + " " + p.desc + " " + p.path).toLowerCase();
      return tokens.some(function (t) { return hay.indexOf(t) !== -1; });
    }).slice(0, 4).map(function (p) { return { kind: "page", label: p.label, sub: p.desc, href: p.path }; });
    if (pages.length) out.push({ group: lang === "zh" ? "页面" : "Pages", items: pages });
    var actItems = [];
    if (tokens.some(function (t) { return giftLabel.toLowerCase().indexOf(t) !== -1 || ("free credits gift 免费 福利 额度").indexOf(t) !== -1; })) {
      actItems.push({ kind: "action", act: "gift", label: giftLabel, sub: lang === "zh" ? "只看有官网新人福利的站点" : "Only sites with an official signup perk" });
    }
    if (actItems.length) out.push({ group: lang === "zh" ? "操作" : "Actions", items: actItems });
    return out;
  }
  function runGiftAction() {
    if (!$("[data-f]")) { location.href = lang === "zh" ? "/?gift=1" : "/en/?gift=1"; return; }
    state.gift = true;
    state.cat = "all";
    syncFilterUI();
    applyFilters();
    closeCmdk();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  function renderCmdk(q) {
    if (!cmdk.el) return;
    var list = cmdk.el.querySelector(".cmdk-list");
    var groups = buildCmdkResults(q);
    var flat = [];
    var html = "";
    groups.forEach(function (g) {
      html += '<div class="cmdk-group">' + esc(g.group) + "</div>";
      g.items.forEach(function (it) {
        var idx = flat.length;
        flat.push(it);
        html += '<div class="cmdk-item" role="option" data-ci="' + idx + '">' +
          '<span class="cmdk-ico">' + esc(it.letter || (it.kind === "page" ? "↗" : "+")) + "</span>" +
          '<span class="cmdk-main">' + esc(it.label) + (it.sub ? "<small>" + esc(it.sub) + "</small>" : "") + "</span>" +
          '<span class="cmdk-side">' + (it.kind === "site" ? (it.external ? "↗" : "→") : "") + "</span></div>";
      });
    });
    if (!flat.length) html = '<div class="cmdk-empty">' + (lang === "zh" ? "没有匹配的站点或页面，换个关键词试试。" : "No matching tools or pages. Try another keyword.") + "</div>";
    list.innerHTML = html;
    cmdk.items = flat;
    cmdk.active = 0;
    highlightCmdk();
  }
  function highlightCmdk() {
    if (!cmdk.el) return;
    var nodes = $$(".cmdk-item", cmdk.el);
    nodes.forEach(function (n, i) {
      var on = i === cmdk.active;
      n.classList.toggle("on", on);
      n.setAttribute("aria-selected", on ? "true" : "false");
      if (on && n.scrollIntoView) n.scrollIntoView({ block: "nearest" });
    });
  }
  function runCmdkItem(it) {
    if (!it) return;
    if (it.kind === "action") { if (it.act === "gift") runGiftAction(); return; }
    if (it.kind === "site" && it.external) { closeCmdk(); window.open(it.href, "_blank", "noopener"); return; }
    closeCmdk(); location.href = it.href;
  }
  function ensureCmdk() {
    if (cmdk.el) return;
    var nSites = ((getSearchData().sites || []).length) || 72;
    var el = d.createElement("div");
    el.className = "cmdk-backdrop";
    el.hidden = true;
    el.innerHTML =
      '<div class="cmdk-box" role="dialog" aria-modal="true" aria-label="' + (lang === "zh" ? "命令面板" : "Command palette") + '">' +
      '<div class="cmdk-head"><svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="7" cy="7" r="4.6"/><path d="M10.4 10.4L14 14"/></svg>' +
      '<input class="cmdk-input" type="text" autocomplete="off" spellcheck="false" aria-controls="cmdkList" placeholder="' + (lang === "zh" ? "搜索 " + nSites + " 个平台、页面或操作…" : "Search " + nSites + " tools, pages or actions…") + '">' +
      '<span class="cmdk-kbd">' + (isMac() ? "⌘K" : "Ctrl K") + "</span></div>" +
      '<div class="cmdk-list" id="cmdkList" role="listbox"></div>' +
      '<div class="cmdk-foot"><span><kbd>↑↓</kbd>' + (lang === "zh" ? "选择" : "Navigate") + '</span><span><kbd>↵</kbd>' + (lang === "zh" ? "打开" : "Open") + '</span><span><kbd>Esc</kbd>' + (lang === "zh" ? "关闭" : "Close") + "</span></div></div>";
    d.body.appendChild(el);
    cmdk.el = el;
    el.addEventListener("mousedown", function (e) { if (e.target === el) closeCmdk(); });
    el.addEventListener("click", function (e) {
      var it = e.target.closest ? e.target.closest("[data-ci]") : null;
      if (it) runCmdkItem(cmdk.items[+it.getAttribute("data-ci")]);
    });
    var input = el.querySelector(".cmdk-input");
    input.addEventListener("input", function () { renderCmdk(input.value); });
    input.addEventListener("keydown", function (e) {
      if (e.key === "ArrowDown") { e.preventDefault(); if (cmdk.items.length) { cmdk.active = (cmdk.active + 1) % cmdk.items.length; highlightCmdk(); } }
      else if (e.key === "ArrowUp") { e.preventDefault(); if (cmdk.items.length) { cmdk.active = (cmdk.active - 1 + cmdk.items.length) % cmdk.items.length; highlightCmdk(); } }
      else if (e.key === "Enter") { e.preventDefault(); runCmdkItem(cmdk.items[cmdk.active]); }
      else if (e.key === "Escape") { e.preventDefault(); closeCmdk(); }
      else if (e.key === "Tab") { e.preventDefault(); }
    });
  }
  function openCmdk() {
    ensureCmdk();
    if (cmdk.open) return;
    cmdk.open = true;
    cmdk.lastFocus = d.activeElement;
    cmdk.el.hidden = false;
    d.body.style.overflow = "hidden";
    var input = cmdk.el.querySelector(".cmdk-input");
    input.value = "";
    renderCmdk("");
    setTimeout(function () { try { input.focus(); } catch (e) {} }, 0);
  }
  function closeCmdk() {
    if (!cmdk.open || !cmdk.el) return;
    cmdk.open = false;
    cmdk.el.hidden = true;
    d.body.style.overflow = "";
    if (cmdk.lastFocus && cmdk.lastFocus.focus) { try { cmdk.lastFocus.focus(); } catch (e) {} }
  }
  function bindCmdk() {
    setKbdLabels();
    $$("[data-cmdk]").forEach(function (b) { b.addEventListener("click", openCmdk); });
    d.addEventListener("keydown", function (e) {
      var k = (e.key || "").toLowerCase();
      if ((e.metaKey || e.ctrlKey) && !e.altKey && k === "k") { e.preventDefault(); if (cmdk.open) closeCmdk(); else openCmdk(); return; }
      if (e.key === "Escape" && cmdk.open) { e.preventDefault(); closeCmdk(); }
    });
  }

  /* ---------- 8. 桌面端深色 Hover Card：悬停卡片头部（图标 / 名称 / 价格），240ms 延迟 / 120ms 缓冲 / 可滑入停留；无箭头、无预览按钮 ---------- */
  function bindHoverCard() {
    var fine = false;
    try { fine = window.matchMedia && window.matchMedia("(hover:hover) and (pointer:fine)").matches; } catch (e) {}
    if (!fine) return;
    var tip = $("#tip");
    if (!tip) return;
    var openT = null, closeT = null, cur = null;
    var zh = lang === "zh";
    var L = zh
      ? { est: "3 分钟成片 · 2.5×", bill: "计费与免费口径", spec: "核心规格", chk: "核验", warn: "避坑要点", str: "擅长", price: "完整定价", v: "已核验", vf: "待核验：官方域名未确认", un: "未检测：海外站点", nofree: "未公开免费额度", link: "查看完整评测与算账 →" }
      : { est: "3-min clip · 2.5× retries", bill: "Billing & free tier", spec: "Specs / tags", chk: "Verification", warn: "Watch out", str: "Strength", price: "Full pricing", v: "Verified", vf: "Pending: domain unconfirmed", un: "Unchecked: overseas", nofree: "Free tier not published", link: "Full pricing & breakdown →" };
    function fill(c) {
      var ds = c.dataset;
      var vs = ds.vs || "";
      var chk = vs === "verified" ? L.v + (ds.vd ? " · " + ds.vd : "") : (vs === "unchecked" ? L.un : L.vf);
      var est = ds.est || "";
      var est2 = ds.est2 || "";
      var html = '<div class="tip-hd"><b class="tn">' + esc(ds.nl || ds.n) + '</b><span class="to">' + esc(ds.o || "") + '</span></div>' +
        '<div class="tip-grid">' +
        '<div class="tg tg-wide"><span>' + esc(L.est) + '</span><b>' + esc(est) + (est2 ? '<i>' + esc(est2) + '</i>' : '') + '</b></div>' +
        '<div class="tg"><span>' + esc(L.bill) + '</span><b>' + esc(ds.f || L.nofree) + '</b></div>' +
        '<div class="tg"><span>' + esc(L.spec) + '</span><b>' + esc(ds.spec || "—") + '</b></div>' +
        '<div class="tg tg-wide"><span>' + esc(L.chk) + '</span><b class="' + (vs === "verified" ? "ok" : "") + '"><span class="vs-dot"></span>' + esc(chk) + '</b></div>' +
        '</div>' +
        (ds.bt ? '<div class="tip-bt"><b>' + esc(L.warn) + '</b><p>' + esc(ds.bt) + '</p></div>' : (ds.k ? '<div class="tip-bt"><b>' + esc(L.str) + '</b><p>' + esc(ds.k) + '</p></div>' : '')) +
        (ds.p ? '<div class="tip-pr"><b>' + esc(L.price) + '</b><p>' + ds.p + '</p></div>' : '') +
        (ds.link ? '<a class="tip-link" href="' + esc(ds.link) + '">' + esc(L.link) + '</a>' : '');
      tip.innerHTML = html;
    }
    function place(anchor) {
      var r = anchor.getBoundingClientRect();
      var w = tip.offsetWidth || 404, h = tip.offsetHeight;
      var vw = innerWidth, vh = innerHeight;
      var ax = Math.round(r.left + Math.min(r.width, 200) / 2);
      var x = Math.max(16, Math.min(vw - 16 - w, Math.round(ax - w / 2)));
      if (w >= vw - 32) x = 16;
      var below = r.bottom + 10, above = r.top - h - 10;
      var flipUp = below + h > vh - 12 && above >= 8;
      var y = flipUp ? above : Math.max(8, Math.min(vh - 12 - h, below));
      tip.classList.toggle("above", flipUp);
      tip.classList.toggle("below", !flipUp);
      tip.style.left = x + "px";
      tip.style.top = Math.max(8, y) + "px";
    }
    function hideNow() {
      clearTimeout(openT); clearTimeout(closeT);
      tip.classList.remove("on");
      cur = null;
    }
    function hideSoon() {
      clearTimeout(openT); clearTimeout(closeT);
      closeT = setTimeout(function () { tip.classList.remove("on"); cur = null; }, 120);
    }
    function show(c, anchor) {
      cur = c;
      fill(c);
      tip.classList.add("below");
      place(anchor);
      requestAnimationFrame(function () { tip.classList.add("on"); });
    }
    d.addEventListener("pointerover", function (e) {
      if (e.pointerType && e.pointerType !== "mouse") return;
      var t = e.target;
      if (tip.contains(t)) { clearTimeout(closeT); clearTimeout(openT); return; }
      var c = t.closest ? t.closest(".card") : null;
      if (!c) return;
      var head = t.closest ? t.closest(".c-id") : null;
      if (!head) return;
      clearTimeout(closeT);
      if (cur === c && tip.classList.contains("on")) return;
      if (cur && cur !== c) { tip.classList.remove("on"); cur = null; }
      clearTimeout(openT);
      openT = setTimeout(function () { show(c, head); }, 220);
    });
    d.addEventListener("pointerout", function (e) {
      var t = e.target;
      var head = t.closest ? t.closest(".c-id") : null;
      if (!head) return;
      var to = e.relatedTarget;
      if (!to) { clearTimeout(openT); hideSoon(); return; }
      if (tip.contains(to) || head.contains(to)) return;
      clearTimeout(openT);
      hideSoon();
    });
    tip.addEventListener("pointerenter", function () { clearTimeout(closeT); clearTimeout(openT); });
    tip.addEventListener("pointerleave", function () { hideSoon(); });
    d.addEventListener("keydown", function (e) { if (e.key === "Escape" && tip.classList.contains("on")) hideNow(); });
    addEventListener("scroll", function () { hideNow(); }, { passive: true });
    addEventListener("resize", function () { hideNow(); });
  }

  /* ---------- 9. 语言提示条（提示而非强跳） ---------- */
  function bindGeoBanner() {
    var box = $("#geobanner");
    if (!box) return;
    try {
      if (localStorage.getItem("avc-langhint")) return;
      var bl = navigator.language || "";
      var ck = d.cookie.match(/(?:^|;\s*)geo_hint=(ZH|EN)/i);
      var hint = ck ? ck[1].toLowerCase() : (bl ? (/^zh/i.test(bl) ? "zh" : "en") : "");
      var pageLang = box.getAttribute("data-lang") || lang;
      var mismatch = (pageLang === "zh" && hint === "en") || (pageLang === "en" && hint === "zh");
      if (!mismatch) return;
      var sw = d.querySelector("[data-lang-switch]");
      if (!sw) return;
      box.hidden = false;
      box.innerHTML = "<span>" + esc(box.getAttribute("data-msg") || "") + '</span><a href="' + esc(sw.getAttribute("href")) + '">' + esc(box.getAttribute("data-btn") || "") + '</a><button type="button" aria-label="Close">' + esc(box.getAttribute("data-no") || "×") + "</button>";
      box.querySelector("a").addEventListener("click", function () { localStorage.setItem("avc-langhint", "1"); });
      box.querySelector("button").addEventListener("click", function () { box.hidden = true; localStorage.setItem("avc-langhint", "1"); });
    } catch (e) { /* noop */ }
  }

  /* ---------- 8.5 侧边栏折叠（图标窄栏，248px <-> 64px）+ 折叠态深色微提示 ---------- */
  function bindSidebar() {
    var shell = $("#shell");
    if (!shell) return;
    var tip = $("#sbTip");
    var KEY = "avc-sb-collapsed";
    var openT = null, closeT = null;
    function apply(on, persist) {
      shell.classList.toggle("collapsed", !!on);
      var btn = $("[data-sb-toggle]");
      if (btn) {
        btn.setAttribute("aria-expanded", on ? "false" : "true");
        btn.setAttribute("data-tip", on ? (lang === "zh" ? "展开侧边栏 [" : "Expand sidebar [") : (lang === "zh" ? "折叠侧边栏 [" : "Collapse sidebar ["));
      }
      if (persist) { try { localStorage.setItem(KEY, on ? "1" : "0"); } catch (e) {} }
      if (tip) tip.classList.remove("on");
      setTimeout(moveSbPill, 260);
    }
    try { if (localStorage.getItem(KEY) === "1") apply(true, false); } catch (e) {}
    d.addEventListener("click", function (e) {
      var t = e.target.closest ? e.target.closest("[data-sb-toggle]") : null;
      if (t) { apply(!shell.classList.contains("collapsed"), true); return; }
    });
    d.addEventListener("keydown", function (e) {
      if (e.key !== "[" || e.metaKey || e.ctrlKey || e.altKey) return;
      var el = e.target;
      if (el && (/^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName) || el.isContentEditable)) return;
      e.preventDefault();
      apply(!shell.classList.contains("collapsed"), true);
    });
    if (tip) {
      d.addEventListener("pointerover", function (e) {
        if (e.pointerType && e.pointerType !== "mouse") return;
        if (!shell.classList.contains("collapsed")) return;
        var t = e.target.closest ? e.target.closest("[data-tip]") : null;
        if (!t || !t.closest(".sb")) return;
        clearTimeout(openT); clearTimeout(closeT);
        openT = setTimeout(function () {
          var r = t.getBoundingClientRect();
          tip.textContent = t.getAttribute("data-tip") || "";
          tip.classList.add("on");
          var w = tip.offsetWidth, h = tip.offsetHeight;
          var x = Math.min(innerWidth - w - 8, r.right + 10);
          var y = Math.max(8, Math.min(innerHeight - h - 8, r.top + (r.height - h) / 2));
          tip.style.left = Math.max(8, x) + "px";
          tip.style.top = y + "px";
        }, 70);
      });
      d.addEventListener("pointerout", function (e) {
        var t = e.target.closest ? e.target.closest("[data-tip]") : null;
        if (!t) return;
        clearTimeout(openT);
        closeT = setTimeout(function () { tip.classList.remove("on"); }, 60);
      });
      addEventListener("scroll", function () { tip.classList.remove("on"); }, { passive: true });
    }
  }

  /* ---------- boot ---------- */
  function boot() {
    applyExpiry();
    applyRadar();
    bindFilters();
    mountHeroCalc();
    mountPricingCalc();
    bindCmdk();
    bindHoverCard();
    bindGeoBanner();
    bindSidebar();
    syncFilterUI();
    applyFilters();
    refreshPills();
  }
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
