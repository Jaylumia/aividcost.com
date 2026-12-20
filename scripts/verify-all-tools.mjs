/**
 * 全站工具巡检 + Logo 自动采集 + 定价页文本快照（零外部依赖，Node 18+ 原生 fetch）。
 * 用法：node scripts/verify-all-tools.mjs
 * 输出：
 *   audit/pricing-verify-2026-12-19.md   人工复核报告（结构化 Markdown）
 *   audit/verify-summary-2026-12-19.json 程序可读明细
 * 行为：
 *   1) 并发 5、单请求 10s 超时、真实浏览器 UA，遍历 data.js 全部站点；
 *   2) 记录首页 / /pricing / /plans / /price 的状态码、最终 URL、是否跨域跳转；
 *   3) 本地缺失 Logo 时抓取 favicon / apple-touch-icon / og:image，校验尺寸≥32px 或合法 SVG，
 *      坏文件（HTML 错误页、<32px、超大）直接丢弃；文件写入 public/assets/icons/；
 *   4) 抓取 /pricing 页去标签纯文本前 1500 字 + 命中 $ ¥ € mo month credit second 月 积分 秒 的片段。
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const ICON_DIR = path.join(ROOT, "public", "assets", "icons");
const AUDIT_DIR = path.join(ROOT, "audit");
const DATE = "2026-12-19";
const MD_PATH = path.join(AUDIT_DIR, `pricing-verify-${DATE}.md`);
const JSON_PATH = path.join(AUDIT_DIR, `verify-summary-${DATE}.json`);

fs.mkdirSync(ICON_DIR, { recursive: true });
fs.mkdirSync(AUDIT_DIR, { recursive: true });

/* ---------- 读取数据 ---------- */
const w = {};
new Function("window", fs.readFileSync(path.join(ROOT, "data.js"), "utf8"))(w);
const SITES = w.SITES || [];
const CAT_NAME = Object.fromEntries((w.CATS || []).map(c => [c.id, c.name]));

/* ---------- 工具 ---------- */
const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36";
const TIMEOUT = 10000;
const CONC = 5;
const baseOf = u => String(u || "").toLowerCase().replace(/^https?:\/\//, "").replace(/^www\./, "").replace(/\/.*$/, "").replace(/[^a-z0-9]+/g, "_");
const hostOf = u => String(u || "").toLowerCase().replace(/^https?:\/\//, "").replace(/\/.*$/, "").replace(/^www\./, "");
const siteOrigin = u => { const s = String(u || "").trim(); const m = /^(https?):\/\/([^/?#]+)/i.exec(s); if (m) return m[1].toLowerCase() + "://" + m[2].toLowerCase(); return "https://" + s.replace(/\/.*$/, ""); };
const existsIcon = base => {
  if (!fs.existsSync(ICON_DIR)) return null;
  return fs.readdirSync(ICON_DIR).find(f => f.startsWith(base + ".") && /\.(ico|png|svg|gif|webp)$/i.test(f)) || null;
};

async function fetchPage(url, accept = "text/html,application/xhtml+xml;q=0.9,*/*;q=0.8") {
  const t0 = Date.now();
  try {
    const res = await fetch(url, {
      redirect: "follow",
      signal: AbortSignal.timeout(TIMEOUT),
      headers: { "User-Agent": UA, "Accept": accept, "Accept-Language": "en-US,en;q=0.9,zh-CN;q=0.8" }
    });
    const ct = res.headers.get("content-type") || "";
    let body = "";
    if (/text|html|json|xml/i.test(ct)) {
      const txt = await res.text();
      body = txt.length > 600000 ? txt.slice(0, 600000) : txt;
    } else {
      try { await res.body?.cancel(); } catch {}
    }
    return { ok: true, status: res.status, finalUrl: res.url, redirected: res.redirected, ct, body, ms: Date.now() - t0 };
  } catch (e) {
    const msg = e && (e.name === "TimeoutError" || e.name === "AbortError") ? "timeout" : String(e && e.cause && e.cause.code || e && e.message || e);
    return { ok: false, status: 0, finalUrl: url, redirected: false, ct: "", body: "", error: msg, ms: Date.now() - t0 };
  }
}

function htmlToText(html) {
  return String(html || "")
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<noscript[\s\S]*?<\/noscript>/gi, " ")
    .replace(/<svg[\s\S]*?<\/svg>/gi, " ")
    .replace(/<!--[\s\S]*?-->/g, " ")
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/(p|div|li|h[1-6]|tr|section|article|table)>/gi, "\n")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/gi, " ").replace(/&amp;/gi, "&").replace(/&lt;/gi, "<").replace(/&gt;/gi, ">")
    .replace(/&quot;/gi, '"').replace(/&#39;|&apos;/gi, "'")
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => { try { return String.fromCodePoint(parseInt(h, 16)); } catch { return " "; } })
    .replace(/&#(\d+);/g, (_, d) => { try { return String.fromCodePoint(parseInt(d, 10)); } catch { return " "; } })
    .replace(/[ \t\f\v]+/g, " ")
    .replace(/\s*\n\s*/g, "\n").replace(/\n{2,}/g, "\n")
    .trim();
}

const PRICE_KW = /(?:\$|¥|€|£|\b(?:USD|CNY|EUR)\b|per\s+(?:month|second|credit|video|clip)|\/\s*(?:mo|month|sec|s\b)|\b(?:monthly|yearly|annual|credits?|pricing|plans?)\b|(?:每月|月付|年付|元\s*\/|积分|包月|定价|价格|秒))[^\n]{0,90}/gi;
function priceHits(text, max = 14) {
  const out = [], seen = new Set();
  let m;
  while ((m = PRICE_KW.exec(text)) && out.length < max) {
    const s = m[0].replace(/\s+/g, " ").trim();
    if (s.length < 4 || seen.has(s)) continue;
    seen.add(s);
    out.push(s.slice(0, 140));
  }
  return out;
}

/* ---------- 图片校验/嗅探 ---------- */
function sniffImage(buf) {
  if (!buf || buf.length < 80 || buf.length > 400 * 1024) return null;
  const ascii = buf.slice(0, 500).toString("utf8").trim();
  const low = ascii.toLowerCase();
  if (low.startsWith("<!doctype") || low.startsWith("<html") || low.includes("<head")) return null;
  if (buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47) {
    if (buf.length < 24) return null;
    const ww = buf.readUInt32BE(16), hh = buf.readUInt32BE(20);
    return (ww >= 32 && hh >= 32) ? { ext: "png", w: ww, h: hh } : null;
  }
  if (buf[0] === 0 && buf[1] === 0 && (buf[2] === 1 || buf[2] === 2) && buf[3] === 0) {
    const n = buf.readUInt16LE(4);
    let best = 0;
    for (let i = 0; i < Math.min(n, 24) && 6 + i * 16 + 1 < buf.length; i++) {
      const wd = buf[6 + i * 16] || 256;
      if (wd > best) best = wd;
    }
    return best >= 32 ? { ext: "ico", w: best, h: best } : null;
  }
  if (buf[0] === 0x47 && buf[1] === 0x49 && buf[2] === 0x46 && buf.length >= 10) {
    const ww = buf.readUInt16LE(6), hh = buf.readUInt16LE(8);
    return (ww >= 32 && hh >= 32) ? { ext: "gif", w: ww, h: hh } : null;
  }
  if (buf.slice(0, 4).toString() === "RIFF" && buf.slice(8, 12).toString() === "WEBP") {
    return { ext: "webp", w: 0, h: 0 };
  }
  if ((low.startsWith("<svg") || (low.startsWith("<?xml") && low.includes("<svg"))) && low.includes("</svg")) {
    return { ext: "svg", w: 0, h: 0 };
  }
  return null;
}

function iconCandidates(html, baseUrl) {
  const out = [];
  const push = raw => {
    if (!raw) return;
    const href = raw.replace(/&amp;/g, "&").trim();
    if (!href || /^data:/i.test(href)) return;
    try {
      const abs = new URL(href, baseUrl).href;
      if (!out.some(x => x[0] === abs)) out.push([abs, rawRank(raw, abs)]);
    } catch {}
  };
  let m;
  const linkRe = /<link\b[^>]*>/gi;
  while ((m = linkRe.exec(html))) {
    const tag = m[0];
    if (!/\brel\s*=\s*["'][^"']*\b(?:icon|apple-touch-icon(?:-precomposed)?)\b/i.test(tag)) continue;
    const hm = /\bhref\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/i.exec(tag);
    if (hm) push(hm[1] || hm[2] || hm[3]);
  }
  const metaRe = /<meta\b[^>]*>/gi;
  while ((m = metaRe.exec(html))) {
    const tag = m[0];
    if (!/(?:property|name)\s*=\s*["'](?:og:image|twitter:image)["']/i.test(tag)) continue;
    const cm = /\bcontent\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/i.exec(tag);
    if (cm) push(cm[1] || cm[2] || cm[3]);
  }
  // 兜底：常见根路径
  for (const p of ["/apple-touch-icon.png", "/favicon.ico", "/favicon.png", "/favicon.svg"]) {
    try { out.push([new URL(p, baseUrl).href, 50]); } catch {}
  }
  out.sort((a, b) => a[1] - b[1]);
  return out.slice(0, 10).map(x => x[0]);
}
function rawRank(raw, abs) {
  if (/\.svg(\?|$)/i.test(abs)) return 40;
  if (/apple-touch-icon/i.test(abs)) return 10;
  if (/(?:rel=["']?[^"'>]*icon)/i.test(raw) && /32|48|64|128|192/.test(abs)) return 5;
  if (/favicon\.ico/i.test(abs)) return 60;
  if (/og:image|twitter:image/.test(abs)) return 90;
  return 30;
}

async function grabIcon(host, html, finalUrl) {
  const base = baseOf(host);
  const cands = iconCandidates(html || "", finalUrl || ("https://" + host + "/"));
  for (const url of cands) {
    try {
      const res = await fetch(url, {
        redirect: "follow", signal: AbortSignal.timeout(TIMEOUT),
        headers: { "User-Agent": UA, "Accept": "image/svg+xml,image/png,image/*,*/*;q=0.6" }
      });
      if (!res.ok) { try { await res.body?.cancel(); } catch {} continue; }
      const len = parseInt(res.headers.get("content-length") || "0", 10);
      if (len > 400 * 1024) { try { await res.body?.cancel(); } catch {} continue; }
      const buf = Buffer.from(await res.arrayBuffer());
      const kind = sniffImage(buf);
      if (!kind) continue;
      const file = `${base}.${kind.ext}`;
      fs.writeFileSync(path.join(ICON_DIR, file), buf);
      return { ok: true, file, bytes: buf.length, from: url, w: kind.w, h: kind.h };
    } catch { /* next candidate */ }
  }
  return { ok: false };
}

/* ---------- 单站巡检 ---------- */
async function checkSite(s) {
  const host = hostOf(s.u);
  const origin = siteOrigin(s.u);
  const base = baseOf(s.u);
  const before = existsIcon(base);
  const r = {
    name: s.n, cat: s.c, catName: CAT_NAME[s.c] || s.c, rg: s.rg || "cn",
    domain: s.u, host, origin, dataV: s.v || "",
    home: null, pricing: { tried: [], picked: null }, logo: { before, after: before, got: null },
    priceText: "", priceHits: []
  };
  if (!host) return r;

  const home = await fetchPage(origin + "/");
  r.home = {
    ok: home.ok, status: home.status, error: home.error || "",
    finalUrl: home.finalUrl, redirected: !!home.redirected,
    finalHost: home.finalUrl ? (() => { try { return new URL(home.finalUrl).host; } catch { return ""; } })() : "",
    ms: home.ms
  };
  const html = home.ok ? home.body : "";

  // 常见价格页
  const paths = ["/pricing", "/plans", "/price"];
  const found = await Promise.all(paths.map(async p => {
    const x = await fetchPage(origin + p + "/");
    return { path: p, ok: x.ok, status: x.status, error: x.error || "", finalUrl: x.finalUrl, redirected: !!x.redirected, ct: x.ct, html: x.status === 200 ? x.body : "", ms: x.ms };
  }));
  r.pricing.tried = found.map(x => ({ path: x.path, ok: x.ok, status: x.status, error: x.error, finalUrl: x.finalUrl, redirected: x.redirected }));
  let picked = found.find(x => x.status === 200 && /html/i.test(x.ct) && x.html && x.html.length > 200);
  let pickedPath = picked ? picked.path : null;
  let pickHtml = picked ? picked.html : "";
  let baseForText = picked ? picked.finalUrl : "";
  if (!picked && home.status === 200 && /html/i.test(home.ct) && html) {
    const txt0 = htmlToText(html);
    if (/(?:pricing|plans|\$|¥|€|per\s+month|\/\s*mo\b|积分|价格|定价)/i.test(txt0)) {
      pickHtml = html; baseForText = home.finalUrl || (origin + "/");
      picked = { status: home.status, ct: home.ct };
      pickedPath = "(homepage)";
    }
  }
  r.pricing.picked = pickedPath;
  if (pickHtml) {
    const text = htmlToText(pickHtml);
    r.priceText = text.slice(0, 1500);
    r.priceHits = priceHits(text);
    r.priceChars = text.length;
  }

  // Logo
  if (!before) {
    const got = await grabIcon(host, html || (pickHtml || ""), home.finalUrl || (origin + "/"));
    if (got.ok) { r.logo.got = got; r.logo.after = got.file; }
  }
  return r;
}

/* ---------- 主流程 ---------- */
const targets = SITES.filter(s => s.u);
const pending = SITES.filter(s => !s.u);
const results = new Array(targets.length);
let cursor = 0, done = 0;
const t0 = Date.now();
async function worker() {
  while (cursor < targets.length) {
    const i = cursor++;
    try { results[i] = await checkSite(targets[i]); }
    catch (e) { results[i] = { name: targets[i].n, cat: targets[i].c, catName: CAT_NAME[targets[i].c] || "", domain: targets[i].u, home: { ok: false, status: 0, error: "worker:" + e.message }, pricing: { tried: [], picked: null }, logo: {}, priceText: "", priceHits: [] }; }
    done++;
    if (done % 10 === 0 || done === targets.length) process.stderr.write(`  progress ${done}/${targets.length} (${((Date.now() - t0) / 1000).toFixed(0)}s)\n`);
  }
}
await Promise.all(Array.from({ length: CONC }, worker));

const okHome = results.filter(r => r.home && r.home.ok && r.home.status >= 200 && r.home.status < 400);
const homeRedirect = okHome.filter(r => r.home.redirected);
const crossHost = homeRedirect.filter(r => hostOf(r.home.finalHost) !== r.host);
const badHome = results.filter(r => !(r.home && r.home.ok && r.home.status >= 200 && r.home.status < 400));
const pricingOk = results.filter(r => r.pricing && r.pricing.picked);
const gotLogo = results.filter(r => r.logo && r.logo.got);
const stillMissing = results.filter(r => !(r.logo && r.logo.after));
const beforeHave = results.filter(r => r.logo && r.logo.before).length;

const summary = {
  date: DATE, generatedAt: new Date().toISOString(),
  totalSites: SITES.length, withDomain: targets.length, pendingCount: pending.length,
  homeReachable: okHome.length, badHome: badHome.length, redirected: homeRedirect.length, crossHostRedirect: crossHost.length,
  pricingCaptured: pricingOk.length,
  logoLocalBefore: beforeHave, logoNew: gotLogo.length, logoStillMissing: stillMissing.length,
  pending: pending.map(s => ({ name: s.n, cat: s.c })),
  badHome: badHome.map(r => ({ name: r.name, domain: r.domain, status: r.home && r.home.status, error: r.home && r.home.error })),
  crossHost: crossHost.map(r => ({ name: r.name, domain: r.domain, finalUrl: r.home.finalUrl })),
  logosNew: gotLogo.map(r => ({ name: r.name, file: r.logo.got.file, bytes: r.logo.got.bytes, from: r.logo.got.from })),
  stillMissingLogos: stillMissing.map(r => ({ name: r.name, domain: r.domain })),
  sites: results
};

fs.writeFileSync(JSON_PATH, JSON.stringify(summary, null, 1), "utf8");

/* ---------- Markdown 报告 ---------- */
const escMd = s => String(s == null ? "" : s).replace(/\|/g, "\\|").replace(/\n+/g, " ");
const md = [];
md.push(`# 全站核验快照 · ${DATE}`);
md.push("");
md.push(`> 由 \`scripts/verify-all-tools.mjs\` 自动生成于 ${summary.generatedAt}。仅作价格复核底稿，不直接对外发布。`);
md.push("");
md.push("## 汇总");
md.push("");
md.push(`- 站点总数：**${SITES.length}**（有官网域名 ${targets.length} / 待核验无域名 ${pending.length}）`);
md.push(`- 首页可达（2xx/3xx 跟随跳转后）：**${okHome.length}**；异常/不可达：**${badHome.length}**`);
md.push(`- 首页发生跳转：**${homeRedirect.length}**（其中跳转到不同域名 ${crossHost.length}）`);
md.push(`- 抓取到价格页文本（/pricing 或 /plans 或 /price，或首页含价目）：**${pricingOk.length}**`);
md.push(`- 本地 Logo：跑前已有 ${beforeHave} → 本轮新抓到 ${gotLogo.length} → 仍缺 ${stillMissing.length}`);
md.push("");
md.push("### 仍缺本地 Logo 的站点");
md.push("");
md.push(stillMissing.length ? stillMissing.map(r => `- ${r.name}（${r.domain}）`).join("\n") : "（无）");
md.push("");
md.push("### 无官网域名的 Pending 站点");
md.push("");
md.push(pending.length ? pending.map(s => `- ${s.n}（${(CAT_NAME[s.c] || s.c)}）`).join("\n") : "（无）");
md.push("");
md.push("### 首页异常/不可达");
md.push("");
md.push(badHome.length ? badHome.map(r => `- ${r.name}（${r.domain}）：${r.home && r.home.status || "ERR"} ${r.home && (r.home.error || "")}`).join("\n") : "（无）");
md.push("");
md.push("### 跨域名跳转");
md.push("");
md.push(crossHost.length ? crossHost.map(r => `- ${r.name}（${r.domain}）→ ${r.home.finalUrl}`).join("\n") : "（无）");
md.push("");
md.push("## 全站明细表");
md.push("");
md.push("| # | 工具 | 分类 | 域名 | 首页 | 价格页命中 | Logo | 价目文本字数 |");
md.push("|---|---|---|---|---|---|---|---|");
results.forEach((r, i) => {
  const h = r.home ? (r.home.ok ? String(r.home.status) + (r.home.redirected ? " ↗" : "") : "ERR " + (r.home.error || "")) : "—";
  const p = r.pricing && r.pricing.picked ? r.pricing.picked : (r.pricing && r.pricing.tried || []).map(x => x.status || "E").join("/");
  const lg = r.logo && r.logo.got ? `新抓 ${r.logo.got.file}` : (r.logo && r.logo.after ? r.logo.after : "缺");
  md.push(`| ${i + 1} | ${escMd(r.name)} | ${escMd(r.catName)} | ${escMd(r.domain)} | ${escMd(h)} | ${escMd(p)} | ${escMd(lg)} | ${r.priceChars || 0} |`);
});
md.push("");
md.push("## 逐站快照（供第二批人工核对价格）");
md.push("");
results.forEach((r, i) => {
  md.push(`### ${String(i + 1).padStart(2, "0")}. ${r.name} · ${r.catName} · ${r.domain}`);
  md.push("");
  if (r.home) {
    md.push(`- 首页：${r.home.ok ? r.home.status : "ERR"}${r.home.error ? "（" + r.home.error + "）" : ""} → ${r.home.finalUrl || ""}${r.home.redirected ? "（发生跳转）" : ""}`);
  }
  if (r.pricing) {
    md.push(`- 价格页尝试：${r.pricing.tried.map(x => `${x.path} ${x.ok ? x.status : "ERR"}${x.error ? "(" + x.error + ")" : ""}${x.finalUrl && x.finalUrl !== "https://" + r.host + x.path + "/" ? " → " + x.finalUrl : ""}`).join(" · ") || "—"}`);
    md.push(`- 采用快照页：${r.pricing.picked || "无（未能抓到含价目文本的页面）"}`);
  }
  if (r.logo) md.push(`- Logo：${r.logo.got ? "新抓 " + r.logo.got.file + " (" + r.logo.got.bytes + "B)" : (r.logo.after ? "已有 " + r.logo.after : "缺")}`);
  if (r.priceHits && r.priceHits.length) {
    md.push("- 价目命中：");
    r.priceHits.forEach(h => md.push(`  - ${escMd(h)}`));
  }
  if (r.priceText) {
    md.push("");
    md.push("```text");
    md.push(r.priceText.replace(/```/g, "'''"));
    md.push("```");
  } else {
    md.push("- 价格文本：未抓到（页面为客户端渲染 / 需登录 / 站点不可达）");
  }
  md.push("");
});

fs.writeFileSync(MD_PATH, md.join("\n"), "utf8");

console.log(`\n=== verify-all-tools done in ${((Date.now() - t0) / 1000).toFixed(0)}s ===`);
console.log(`sites ${SITES.length} | with domain ${targets.length} | pending(no domain) ${pending.length}`);
console.log(`home reachable ${okHome.length}/${targets.length} | unreachable ${badHome.length} | redirected ${homeRedirect.length} (cross-host ${crossHost.length})`);
console.log(`pricing text captured ${pricingOk.length}/${targets.length}`);
console.log(`logo: had ${beforeHave} | newly fetched ${gotLogo.length} | still missing ${stillMissing.length}`);
if (gotLogo.length) console.log("new logos: " + gotLogo.map(r => `${r.name}->${r.logo.got.file}`).join(", "));
if (stillMissing.length) console.log("still missing: " + stillMissing.map(r => r.name).join(", "));
console.log(`report: ${path.relative(ROOT, MD_PATH)} (${(fs.statSync(MD_PATH).size / 1024).toFixed(1)} KB)`);
