/* 价格页单集成本实时测算：读 [data-calc] 控件，重算同 section 内带 data-smin 的单元格。
   中文 / 英文共用，文案由元素上的 data-ep-tpl / data-ret-tpl 提供。 */
(function () {
  var box = document.querySelector("[data-calc]");
  if (!box) return;
  var secSel = document.getElementById("calcSec");
  var retSel = document.getElementById("calcRet");
  var sec = box.closest("section");
  var tbl = sec && sec.querySelector("table");
  if (!secSel || !retSel || !tbl) return;

  var epTpl = box.dataset.epTpl || "{s}";
  var retTpl = box.dataset.retTpl || "{r}";
  var epHead = tbl.querySelector("th.calc-ep");
  var retHead = tbl.querySelector("th.calc-ret");
  var note = document.getElementById("epNote");
  var isZh = (document.documentElement.lang || "").toLowerCase().indexOf("zh") === 0;

  function money(v) {
    return "¥" + Math.round(v).toLocaleString("en-US");
  }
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
      var min = parseFloat(ep.dataset.smin);
      var max = ep.dataset.smax ? parseFloat(ep.dataset.smax) : null;
      if (isNaN(min)) continue;
      ep.textContent = range(min, max, s);
      if (rt) rt.textContent = range(min, max, s * r);
    }
  }

  secSel.addEventListener("change", run);
  retSel.addEventListener("change", run);
  run();
})();
