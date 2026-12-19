/**
 * 预渲染：把全部卡片（当前 71 张）、统计数字、分类 chip 写进 index.html 静态源码，
 * 让不执行 JS 的爬虫也能读到完整内容（搜索引擎收录的关键）。
 * 用法：node prerender.js
 * 改完 data.js 或价格后重跑一次即可。
 */
const fs = require("fs");
const path = require("path");

const dir = __dirname;
global.window = {};
require(path.join(dir, "data.js"));
const SITES = window.SITES;
const CATS = window.CATS;

let html = fs.readFileSync(path.join(dir, "public", "index.html"), "utf8");

// 从 index.html 里取出 PRICE 字典
const m = html.match(/const PRICE = (\{[\s\S]*?\n\});/);
if (!m) throw new Error("PRICE not found");
const PRICE = eval("(" + m[1] + ")");

const isOk = s => !!s.u && s.v !== "unchecked";
const count = id => SITES.filter(s => s.c === id).length;

const cnN = SITES.filter(s => (s.rg || "cn") === "cn").length;
const intlN = SITES.filter(s => s.rg === "intl").length;
const okN = SITES.filter(isOk).length;
const unkN = SITES.filter(s => s.v === "unchecked").length;
const noN = SITES.filter(s => !s.u).length;

const sub =
  `收录国内 <b>${cnN}</b> 个、海外 <b>${intlN}</b> 个创作端平台，不含发行与分账平台。` +
  `链接状态分三类：<b>${okN}</b> 个已实测可访问，${unkN} 个海外站点因本机网络不可达标注为「未检测」，` +
  `${noN} 个官方域名尚未确认、不提供跳转。将鼠标置于卡片上可查看定价。`;

const stats =
  `<div class="st"><b>${SITES.length}</b><span>收录站点</span></div>` +
  `<div class="st"><b>${cnN}</b><span>国内</span></div>` +
  `<div class="st"><b>${intlN}</b><span>海外</span></div>` +
  `<div class="st"><b>${okN}</b><span>链接已核验</span></div>`;

const offerOk = s => !!s.of && (!s.of.expiresAt || new Date(s.of.expiresAt + "T23:59:59") >= new Date());
const chips =
  `<button class="chip on" data-c="all">全部类型<span>${SITES.length}</span></button>` +
  CATS.map(c => `<button class="chip" data-c="${c.id}">${c.name}<span>${count(c.id)}</span></button>`).join("") +
  `<button class="chip" id="vonly" data-v="1">只看已核验链接</button>` +
  `<button class="chip" id="oonly" data-of="1">含官网新人福利<span>${SITES.filter(offerOk).length}</span></button>`;

function card(s) {
  const initial = s.n.replace(/[A-Za-z\s].*$/, "").slice(0, 1) || s.n.slice(0, 1);
  const pr = PRICE[s.n];
  const PRICEY = /\d\s*(元|美元)\s*[\/／]\s*(月|年|秒)|^[¥$]/;
  const tags = s.t.filter(t => !(pr && t === pr.s) && !PRICEY.test(t)).map(t => `<i>${t}</i>`).join("");
  const badge = s.v === "unchecked"
    ? '<span class="cu">未检测</span>'
    : (s.u ? '<span class="cb">已核验</span>' : "");
  const hasOf = offerOk(s);
  const ofHtml = hasOf ? `<div class="of" data-exp="${s.of.expiresAt || ""}"><i>官网新人</i><span>${s.of.zh}</span></div>` : "";
  const btHtml = s.bt ? `<div class="bt"><i>避坑</i><span>${s.bt.zh}</span></div>` : "";
  const luHtml = s.lu ? `<div class="upd" data-update-date="${s.lu.date}"><span class="dot"></span><time>${s.lu.date.slice(5)}</time><span>${s.lu.zh}</span></div>` : "";
  const attr = ` data-n="${s.n}" data-o="${s.o}" data-k="${s.k||""}"` + (s.bt ? ` data-bt="${s.bt.zh}"` : "") + (hasOf ? ' data-of="1"' : "");
  const inner = `
    <div class="c-top">
      <div class="ico">${initial}</div>
      <div class="c-ttl">
        <div class="nm">${s.n}${badge}</div>
        <div class="og">${s.o}</div>
      </div>
      <div class="pr-lg">${pr ? pr.s : "未公开"}</div>
    </div>
    ${ofHtml}
    <div class="sk"><i>擅长</i><span>${s.k||""}</span></div>
    <p class="ds">${s.d}</p>
    ${btHtml}
    <div class="tg">${tags}</div>
    ${luHtml}`;
  if (s.u) {
    const out = s.a || ("https://" + s.u);
    const rel = s.a ? "sponsored noopener" : "noopener";
    return `<a class="card${hasOf ? " has-of" : ""} mt-${s.c}"${attr} href="${out}" target="_blank" rel="${rel}">${inner}
      <div class="c-bt">${s.u}<span class="go">↗</span></div></a>`;
  }
  return `<div class="card off mt-${s.c}"${attr}>${inner}
    <div class="c-bt"><span class="w">待核验</span>官方域名未确认，暂不做跳转</div></div>`;
}

const sections = CATS.map((c, i) => {
  const list = SITES.filter(s => s.c === c.id);
  const cards = list.map(card).join("");
  return `
  <section class="sec" id="sec-${c.id}">
    <div class="sec-hd">
      <span class="idx">${String(i + 1).padStart(2, "0")}</span>
      <h2>${c.name}</h2>
      <span class="nt">${c.note}</span>
      <span class="cnt" data-cnt="${c.id}">${list.length} 个站点</span>
    </div>
    <div class="grid" data-grid="${c.id}">${cards}
    </div>
  </section>`;
}).join("");

function wrap(tag, content) {
  const re = new RegExp(`<!--PRERENDER_${tag}-->[\\s\\S]*?<!--/PRERENDER_${tag}-->`);
  if (!re.test(html)) throw new Error("marker missing: " + tag);
  return html.replace(re, `<!--PRERENDER_${tag}-->${content}<!--/PRERENDER_${tag}-->`);
}

html = wrap("SUB", `<p id="sub">${sub}</p>`);
html = wrap("STATS", `<div class="stats" id="stats">${stats}</div>`);
html = wrap("CHIPS", `<div class="chips" id="chips">${chips}</div>`);
html = wrap("SECTIONS", `<div id="sections">${sections}</div>`);

// 标题与描述里的数量跟着数据走，避免下次加站点忘改
html = html.replace(/<title>[^<]*<\/title>/, `<title>AI 视频创作平台导航｜${SITES.length} 个 AI 短剧 / 漫剧制作工具（国内 + 海外）- 剧造导航</title>`);
html = html.replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="收录 ${SITES.length} 个 AI 视频创作平台：即梦、可灵、海螺、Seko、纳米漫剧流水线、Runway、LTX Studio 等，国内 ${cnN} 家 + 海外 ${intlN} 家，分模型层、一站式短剧平台、工业流水线、轻量成片、单点工具五类，标注真实报价与免费额度。">`);
html = html.replace(/<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="AI 视频创作平台导航｜${SITES.length} 个 AI 短剧 / 漫剧制作工具">`);
html = html.replace(/<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="国内 ${cnN} 家 + 海外 ${intlN} 家，按模型层、一站式平台、工业流水线、轻量成片、单点工具五类收录，标注真实报价与免费额度。">`);
html = html.replace(/<meta name="twitter:description" content="[^"]*">/, `<meta name="twitter:description" content="${SITES.length} 个 AI 视频创作平台，国内 + 海外，带报价与核验状态。">`);
html = html.replace(/"description": "收录 \d+ 个国内外 AI 视频创作平台[^"]*"/, `"description": "收录 ${SITES.length} 个国内外 AI 视频创作平台，含真实报价与链接核验状态。"`);

// JSON-LD 的 ItemList 从 data.js 重建，避免新增站点后结构化数据与页面卡片脱节
html = html.replace(/(<script type="application\/ld\+json">)([\s\S]*?)(<\/script>)/g, (all, open, body, close) => {
  if (!body.includes('"ItemList"')) return all;
  const graph = JSON.parse(body);
  const nodes = graph["@graph"] || [graph];
  const il = nodes.find(o => o["@type"] === "ItemList");
  if (!il) return all;
  const list = SITES.filter(s => s.u);
  il.numberOfItems = list.length;
  il.itemListElement = list.map((s, i) => ({
    "@type": "ListItem",
    position: i + 1,
    item: { "@type": "SoftwareApplication", name: s.n, applicationCategory: "MultimediaApplication", operatingSystem: "Web", url: "https://" + s.u }
  }));
  return open + "\n" + JSON.stringify(graph, null, 1) + "\n" + close;
});

fs.writeFileSync(path.join(dir, "public", "index.html"), html, "utf8");
// 同步一份 data.js 到站点根，供首页脚本读取（源文件在仓库根，public/ 才是部署目录）
fs.copyFileSync(path.join(dir, "data.js"), path.join(dir, "public", "data.js"));
console.log("prerendered:", SITES.length, "sites;", html.length, "bytes");
