/* 全站通用交互（由 build-site.js 生成的页面加载；中文首页使用自己的内联脚本完成同等逻辑）：
   1) 7 日更新条按访问当天动态隐藏（data-update-date）
   2) 已过期的官网新人福利按访问当天隐藏（.of[data-exp]）
   3) 场景切换（英文首页 .dec-tab / .dec-panel）
   4) 「只看官网新人福利」筛选（英文首页 #offerBtn，静态卡片页）
   5) 雷达：7 日内无条目时隐藏并显示 fallback
*/
(function () {
  var DAY = 86400000;
  function startOfToday() { var d = new Date(); d.setHours(0, 0, 0, 0); return d; }
  function parseDate(s) { if (!s) return NaN; return new Date(s + "T00:00:00").getTime(); }
  function diffDays(dateStr) {
    var t = parseDate(dateStr);
    if (isNaN(t)) return NaN;
    return Math.round((startOfToday().getTime() - t) / DAY);
  }

  // 1) 更新条 7 天过期 + 福利过期
  document.querySelectorAll("[data-update-date]").forEach(function (el) {
    var d = diffDays(el.getAttribute("data-update-date"));
    if (!(d >= 0 && d <= 7)) el.style.display = "none";
  });
  document.querySelectorAll(".of[data-exp]").forEach(function (el) {
    var e = el.getAttribute("data-exp");
    if (!e) return;
    if (parseDate(e) < startOfToday().getTime()) {
      el.style.display = "none";
      var c = el.closest(".card");
      if (c) { c.classList.remove("has-of"); c.removeAttribute("data-of"); }
    }
  });

  // 2) 场景切换（英文首页为预渲染的 .dec-panel）
  var tabs = [].slice.call(document.querySelectorAll(".dec-tab"));
  if (tabs.length) {
    tabs.forEach(function (b) {
      b.addEventListener("click", function () {
        tabs.forEach(function (x) { x.classList.toggle("on", x === b); });
        document.querySelectorAll(".dec-panel").forEach(function (pn) {
          pn.hidden = pn.getAttribute("data-scene") !== b.getAttribute("data-scene");
        });
      });
    });
  }

  // 3) 雷达：条目全部过期时隐藏并显示 fallback
  var radar = document.getElementById("radar");
  if (radar) {
    var items = [].slice.call(radar.querySelectorAll(".rd-item[data-update-date]"));
    if (items.length) {
      var anyVisible = items.some(function (it) { return it.style.display !== "none"; });
      var fb = document.getElementById("radarFallback");
      if (!anyVisible) {
        radar.style.display = "none";
        if (fb) fb.style.display = "flex";
      } else if (fb) {
        fb.style.display = "none";
      }
    }
  }

  // 4) 「只看官网新人福利」筛选（静态卡片页，如 /en/）
  var btn = document.getElementById("offerBtn");
  if (btn) {
    btn.addEventListener("click", function () {
      var on = btn.classList.toggle("on");
      btn.setAttribute("aria-pressed", on ? "true" : "false");
      btn.textContent = on ? "Show all tools" : "Free signup credits only";
      document.querySelectorAll(".cgroup").forEach(function (sec) {
        if (!on) { sec.style.display = ""; return; }
        var vis = [].slice.call(sec.querySelectorAll(".card")).some(function (c) { return c.classList.contains("has-of"); });
        sec.style.display = vis ? "" : "none";
      });
      document.querySelectorAll(".grid .card").forEach(function (c) {
        c.style.display = (!on || c.classList.contains("has-of")) ? "" : "none";
      });
    });
  }
})();
