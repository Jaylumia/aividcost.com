/**
 * Markdown for Agents（$0 方案）构建脚本：node scripts/build-md.mjs
 * 为 public/ 下每个 HTML 页面输出同名 .md 镜像（去掉导航/脚本/样式噪音，保留价格、避坑、福利与表格），
 * 并生成 llms.txt 与 .well-known/ai-catalog.json（供 Worker 的 Link 头引用）。
 * 不写入 sitemap.xml（.md 不参与 SEO 收录，仅用于 Accept: text/markdown 内容协商）。
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";

const requireCjs = createRequire(import.meta.url);
const { assertClean, assertCleanOutputs } = requireCjs("../guard.js");

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const PUB = path.join(ROOT, "public");
const DOM = "https://aividcost.com";
const CHECKED = "2026-12-19";

const VOID = new Set(["area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "param", "source", "track", "wbr"]);
const INLINE = new Set(["a", "span", "b", "strong", "em", "i", "small", "time", "code", "kbd", "br", "sup", "sub", "abbr", "label"]);

function decode(s) {
  return String(s)
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(parseInt(d, 10)))
    .replace(/&nbsp;/g, " ").replace(/&emsp;/g, "\u2003")
    .replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"').replace(/&#x27;|&#39;|&apos;/g, "'")
    .replace(/&hellip;/g, "…").replace(/&mdash;/g, "—").replace(/&ndash;/g, "–")
    .replace(/&rarr;/g, "→").replace(/&larr;/g, "←").replace(/&times;/g, "×").replace(/&middot;/g, "·");
}

function parseAttrs(raw) {
  const attrs = {};
  String(raw || "").replace(/([a-zA-Z0-9_:-]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g, (_, k, dq, sq, bare) => {
    attrs[k.toLowerCase()] = dq !== undefined ? decode(dq) : sq !== undefined ? decode(sq) : bare !== undefined ? decode(bare) : "";
  });
  return attrs;
}

function parseHTML(html) {
  const root = { tag: "root", attrs: {}, children: [] };
  const stack = [root];
  const re = /<!--[\s\S]*?-->|<\/([a-zA-Z0-9:-]+)\s*>|<([a-zA-Z0-9:-]+)((?:"[^"]*"|'[^']*'|[^'">])*)>|([^<]+)/g;
  let m;
  while ((m = re.exec(html))) {
    if (m[4] !== undefined) {
      stack[stack.length - 1].children.push({ tag: "#text", text: decode(m[4]) });
    } else if (m[2]) {
      const tag = m[2].toLowerCase();
      const raw = m[3] || "";
      const node = { tag, attrs: parseAttrs(raw), children: [] };
      stack[stack.length - 1].children.push(node);
      if (!VOID.has(tag) && !/\/\s*$/.test(raw)) stack.push(node);
    } else if (m[1]) {
      const tag = m[1].toLowerCase();
      for (let i = stack.length - 1; i > 0; i--) {
        if (stack[i].tag === tag) { stack.length = i; break; }
      }
    }
  }
  return root;
}

function cls(n) { return (n && n.attrs && n.attrs.class || "").split(/\s+/).filter(Boolean); }
function hasCls(n, c) { return cls(n).includes(c); }
function find(n, pred) {
  for (const c of n.children || []) {
    if (c.tag === "#text") continue;
    if (pred(c)) return c;
    const r = find(c, pred);
    if (r) return r;
  }
  return null;
}
function findAll(n, pred, out = []) {
  for (const c of n.children || []) {
    if (c.tag === "#text") continue;
    if (pred(c)) out.push(c);
    findAll(c, pred, out);
  }
  return out;
}
function findAllCls(n, c) { return findAll(n, x => hasCls(x, c)); }

const SKIP_TAGS = new Set(["script", "style", "svg", "noscript", "template", "input", "select", "button", "option", "textarea", "iframe", "head", "meta", "link", "canvas", "video", "source"]);
const SKIP_CLS = new Set(["filterbar", "deepnav", "calc-ctrl", "calc-tabs", "calc-head", "calc-foot", "calc-top", "calc-more", "tip", "geo-banner", "crumb", "cmdk-backdrop", "tooltip", "sb", "m-top", "m-ctrl", "m-cats", "m-filters", "list-head", "sb-tip", "wh-tools", "work-bar", "lang-switch", "sponsor-bar", "sponsor-slots", "sub-dlg", "side-submit", "list-tools", "sort-seg", "sheet-backdrop"]);
function skipNode(n) {
  if (!n || n.tag === "#text") return false;
  if (SKIP_TAGS.has(n.tag)) return true;
  const c = cls(n);
  if (c.some(x => SKIP_CLS.has(x))) return true;
  if (n.tag === "header" && c.includes("hd")) return true;
  if (n.attrs.id === "geobanner" || n.attrs.id === "tip") return true;
  if (n.attrs.hidden !== undefined) return true;
  if (n.attrs["aria-hidden"] === "true") return true;
  return false;
}

function norm(s) { return String(s).replace(/\s+/g, " "); }

let LANGS = "zh";
function isZh() { return LANGS === "zh"; }

function inline(nodes) {
  let out = "";
  for (const n of nodes || []) {
    if (n.tag === "#text") { out += norm(n.text); continue; }
    if (skipNode(n)) continue;
    switch (n.tag) {
      case "br": out += " "; break;
      case "a": {
        const t = inline(n.children).trim();
        const href = absUrl(n.attrs.href);
        if (!href) { out += t; break; }
        if (/·$/.test(out)) out += " ";
        out += `[${t || href}](${href}) `;
        break;
      }
      case "strong": case "b": {
        const t = inline(n.children).trim();
        if (t) out += `**${t}**`;
        break;
      }
      case "code": case "kbd": {
        const t = inline(n.children).trim();
        if (t) out += "`" + t + "`";
        break;
      }
      case "img": break;
      default: out += inline(n.children);
    }
  }
  return out.replace(/[ \t]+/g, " ");
}

let CANON = "";
function absUrl(href) {
  if (!href) return "";
  const h = decode(String(href)).trim();
  if (!h || h.startsWith("javascript:")) return "";
  if (/^(https?:|mailto:|tel:)/i.test(h)) return h;
  if (h.startsWith("#")) return h;
  try { return new URL(h, CANON.endsWith("/") ? CANON : CANON.replace(/[^/]*$/, "")).href; } catch { return h; }
}

function cellText(n) {
  const parts = [];
  for (const c of n.children || []) {
    if (c.tag === "#text") { const t = norm(c.text).trim(); if (t) parts.push(t); continue; }
    if (c.tag === "br") { parts.push("/"); continue; }
    if (skipNode(c)) continue;
    const t = inline([c]).trim();
    if (t) parts.push(t);
  }
  return parts.join(" ").replace(/\s+/g, " ").trim().replace(/\|/g, "\\|");
}

function renderTable(n) {
  const rows = findAll(n, x => x.tag === "tr");
  if (!rows.length) return "";
  const parsed = rows.map(r => {
    const cells = (r.children || []).filter(c => c.tag === "td" || c.tag === "th");
    return cells.map(c => ({ tag: c.tag, text: cellText(c), colspan: parseInt(c.attrs.colspan || "1", 10) || 1 }));
  });
  const notes = [];
  const normal = [];
  for (const r of parsed) {
    if (r.some(c => c.colspan > 1)) { notes.push(r.map(c => c.text).filter(Boolean).join(" ")); continue; }
    if (!r.length) continue;
    normal.push(r);
  }
  let out = "";
  if (normal.length) {
    const hasTh = normal.some(r => r.some(c => c.tag === "th"));
    const widths = new Set(normal.map(r => r.length));
    if (hasTh && widths.size === 1 && normal[0].length >= 2) {
      const cols = normal[0].length;
      const head = normal[0].map(c => c.text || " ");
      out += "| " + head.join(" | ") + " |\n";
      out += "| " + Array(cols).fill("---").join(" | ") + " |\n";
      for (const r of normal.slice(1)) out += "| " + r.map(c => c.text || " ").join(" | ") + " |\n";
    } else if (widths.size === 1 && normal[0].length === 2) {
      out += normal.map(r => `- **${r[0].text || "—"}**: ${r[1].text || "—"}`).join("\n") + "\n";
    } else {
      out += normal.map(r => "- " + r.map(c => c.text).filter(Boolean).join(" | ")).join("\n") + "\n";
    }
  }
  if (notes.length) out += (out ? "\n" : "") + notes.map(t => t).join("\n") + "\n";
  return out.trim();
}

function textOf(n) { return n ? inline(n.children).replace(/\s+/g, " ").trim() : ""; }

function renderCard(n) {
  const d = n.attrs;
  const zh = isZh();
  const name = d["data-n"] || textOf(find(n, x => hasCls(x, "nmt"))) || "";
  const org = d["data-o"] || "";
  const price = textOf(find(n, x => hasCls(x, "pr-lg")));
  const lines = [];
  lines.push(`### ${name}${org ? " — " + org : ""}${price ? " · " + price : ""}`);
  const of = (d["data-offer"] || "").trim() || textOf(find(n, x => hasCls(x, "of")));
  if (of) {
    const ofTxt = of.replace(/^✦\s*/, "").replace(/^\*\*(官网新人|Free Credits|Site Perk)\s*[:：]?\s*\*\*\s*/, "").replace(/^(官网新人|Free Credits|Site Perk)\s*[:：]?\s*/, "");
    lines.push(`- ${zh ? "官网新人" : "Site Perk"}: ${ofTxt}`);
  }
  const micros = findAllCls(n, "micro").map(x => textOf(x)).filter(Boolean);
  if (micros.length) lines.push(`- ${zh ? "能力标签" : "Tags"}: ${micros.join(" / ")}`);
  const k = d["data-k"] || "";
  if (k) lines.push(`- ${zh ? "擅长" : "Strength"}: ${k}`);
  const bt = d["data-bt"] || "";
  if (bt) lines.push(`- ${zh ? "避坑" : "Watch out"}: ${bt}`);
  const p = (d["data-p"] || "").replace(/<br\s*\/?>/gi, " / ");
  if (p) lines.push(`- ${zh ? "定价" : "Pricing"}: ${p}`);
  const f = d["data-f"] || "";
  if (f) lines.push(`- ${zh ? "免费额度" : "Free tier"}: ${f}`);
  const upd = textOf(find(n, x => hasCls(x, "upd")));
  if (upd) lines.push(`- ${zh ? "近期更新" : "Recent update"}: ${upd.replace(/^(\d\d-\d\d)\s*/, "$1 ")}`);
  const links = findAllCls(n, "c-act").flatMap(a => findAll(a, x => x.tag === "a")).map(a => {
    const href = absUrl(a.attrs.href);
    return href ? `[${textOf(a)}](${href})` : "";
  }).filter(Boolean);
  const dlink = d["data-link"] ? absUrl(d["data-link"]) : "";
  if (dlink) links.unshift(`[${zh ? "完整评测与算账" : "Full pricing & breakdown"}](${dlink})`);
  if (links.length) lines.push(`- ${zh ? "链接" : "Links"}: ${links.join(" · ")}`);
  return lines.join("\n") + "\n";
}

function renderSpecial(n) {
  const zh = isZh();
  // sec-hd
  if (hasCls(n, "sec-hd")) {
    const h2 = find(n, x => x.tag === "h2");
    const nt = textOf(find(n, x => hasCls(x, "nt")));
    const cnt = textOf(find(n, x => hasCls(x, "cnt")));
    const idx = textOf(find(n, x => hasCls(x, "idx")));
    let out = `## ${textOf(h2)}${cnt ? "（" + cnt + "）" : ""}\n`;
    if (nt) out += `\n_${nt}_\n`;
    return out;
  }
  // k / kp / fn 卡片
  if (hasCls(n, "k") || hasCls(n, "fn")) {
    const b = find(n, x => x.tag === "b");
    const rest = (n.children || []).filter(x => x !== b);
    return `- **${textOf(b)}**: ${inline(rest).replace(/\s+/g, " ").trim()}`;
  }
  if (hasCls(n, "kp")) {
    const b = find(n, x => x.tag === "b");
    const rest = (n.children || []).filter(x => x !== b);
    return `### ${textOf(b)}\n\n${inline(rest).replace(/\s+/g, " ").trim()}`;
  }
  // hero 统计
  if (hasCls(n, "st")) {
    const b = find(n, x => x.tag === "b");
    const span = find(n, x => x.tag === "span");
    return `- **${textOf(b)}** ${textOf(span)}`;
  }
  // hero meta 行
  if (hasCls(n, "meta")) {
    return (n.children || []).filter(c => c.tag !== "#text" || c.text.trim()).map(c => c.tag === "#text" ? norm(c.text).trim() : inline([c]).trim()).filter(Boolean).join(" · ");
  }
  // 首屏算账结果行
  if (hasCls(n, "cr")) {
    const nm = textOf(find(n, x => hasCls(x, "cr-n")));
    const t = textOf(find(n, x => hasCls(x, "cr-t")));
    const p = textOf(find(n, x => hasCls(x, "cr-p")));
    const d = textOf(find(n, x => hasCls(x, "cr-d")));
    const href = absUrl(n.attrs.href);
    return `- **${nm}** ${p} → ${t}${d ? "（" + d + "）" : ""}${href ? " " + href : ""}`;
  }
  // 雷达微卡
  if (hasCls(n, "rd-card")) {
    const time = textOf(find(n, x => x.tag === "time"));
    const nm = textOf(find(n, x => hasCls(x, "rc-name")));
    const tx = textOf(find(n, x => hasCls(x, "rc-tx")));
    return `- ${time} · **${nm}**: ${tx}`;
  }
  if (hasCls(n, "rd-item")) {
    const time = textOf(find(n, x => x.tag === "time"));
    const nm = textOf(find(n, x => hasCls(x, "rd-nm")));
    const tx = textOf(find(n, x => hasCls(x, "rd-tx")));
    if (nm || time) return `- ${time ? time + " · " : ""}${nm ? "**" + nm + "** " : ""}${tx}`.trim();
    return `- ${textOf(n)}`;
  }
  return null;
}

function hasSpecial(n) {
  return ["meta", "cr", "rd-card", "rd-item", "st", "k", "fn", "kp", "sec-hd"].some(c => hasCls(n, c));
}
function blocks(nodes, ctx = {}) {
  let out = "";
  let buf = [];
  const flush = () => {
    const t = inline(buf).replace(/\s+/g, " ").trim();
    if (t) out += (out ? "\n\n" : "") + t;
    buf = [];
  };
  for (const n of nodes || []) {
    if (n.tag === "#text") { buf.push(n); continue; }
    if (skipNode(n)) continue;
    if (n.tag === "summary") continue;
    const specialInline = hasSpecial(n);
    if (INLINE.has(n.tag) && !specialInline) { buf.push(n); continue; }
    if (!INLINE.has(n.tag) || specialInline) {
      flush();
      const block = renderBlock(n, ctx);
      if (block) {
        const listy = /^- /.test(block);
        const prevList = /(^|\n)- [^\n]*$/.test(out.replace(/\n\n$/, ""));
        const sep = !out ? "" : (listy && prevList ? "\n" : "\n\n");
        out += sep + block;
      }
      continue;
    }
    buf.push(n);
  }
  flush();
  return out;
}

function headingText(n) {
  return inline(n.children).replace(/\s+/g, " ").trim();
}

function renderBlock(n, ctx = {}) {
  const special = renderSpecial(n);
  if (special !== null) return special;
  if (n.tag === "article" && hasCls(n, "card")) return renderCard(n);
  if (hasCls(n, "card")) return renderCard(n);
  if (/^h[1-6]$/.test(n.tag)) {
    const lvl = +n.tag[1];
    const t = headingText(n);
    return t ? "#".repeat(lvl) + " " + t : "";
  }
  if (n.tag === "p") {
    const t = inline(n.children).replace(/\s+/g, " ").trim();
    return t;
  }
  if (n.tag === "hr") return "---";
  if (n.tag === "pre") {
    const txt = findAll(n, x => x.tag === "code");
    return "```\n" + (txt.length ? txt[0].children.map(c => c.text || "").join("") : "") + "\n```";
  }
  if (n.tag === "table") return renderTable(n);
  if (n.tag === "details") {
    const sum = find(n, x => x.tag === "summary");
    const rest = (n.children || []).filter(x => x !== sum);
    const body = blocks(rest, ctx);
    return `#### ${textOf(sum)}\n\n${body}`;
  }
  if (n.tag === "ul" || n.tag === "ol") {
    const items = (n.children || []).filter(x => x.tag === "li");
    const lines = [];
    items.forEach((li, i) => {
      if (skipNode(li)) return;
      const prefix = n.tag === "ol" ? `${i + 1}. ` : "- ";
      const t = inline(li.children).replace(/\s+/g, " ").trim();
      if (t) lines.push(prefix + t);
    });
    return lines.join("\n");
  }
  if (n.tag === "blockquote") {
    const inner = blocks(n.children, ctx);
    return inner.split("\n").map(l => "> " + l).join("\n");
  }
  if (n.tag === "a" || n.tag === "span" || n.tag === "b" || n.tag === "strong") {
    return inline([n]).trim();
  }
  // 通用容器
  const hasBlockChild = (n.children || []).some(c => c.tag !== "#text" && !skipNode(c) && (!INLINE.has(c.tag) || hasSpecial(c)));
  if (hasBlockChild) return blocks(n.children, ctx);
  // 仅内联：meta 等特殊容器已经处理；其他容器输出为一段
  if (hasCls(n, "rel")) {
    return blocks(n.children, ctx);
  }
  const t = inline(n.children).replace(/\s+/g, " ").trim();
  return t;
}

function convert(html, relPath) {
  const title = decode((html.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || [])[1] || "").trim();
  const canon = decode((html.match(/<link[^>]*rel=["']canonical["'][^>]*href=["']([^"']+)["']/i) || [])[1] || "");
  const lang = (html.match(/<html[^>]*\blang=["']([^"']+)["']/i) || [])[1] || "zh-CN";
  LANGS = /^zh/i.test(lang) ? "zh" : "en";
  CANON = canon || DOM + "/";
  let body = html.replace(/<script[\s\S]*?<\/script>/gi, " ").replace(/<style[\s\S]*?<\/style>/gi, " ").replace(/<svg[\s\S]*?<\/svg>/gi, " ");
  const bm = body.match(/<body[^>]*>([\s\S]*)<\/body>/i);
  body = bm ? bm[1] : body;
  const tree = parseHTML(body);
  let md = blocks(tree.children);
  md = md.replace(/[ \t]+\n/g, "\n").replace(/\n{3,}/g, "\n\n").trim() + "\n";
  const checked = (html.match(/"dateModified"\s*:\s*"(20\d{2}-\d{2}-\d{2})"/) || [])[1]
    || (md.match(/20\d{2}-\d{2}-\d{2}/) || [])[0]
    || CHECKED;
  const fm = [
    "---",
    `title: ${JSON.stringify(title)}`,
    `canonical: ${CANON}`,
    `lang: ${lang}`,
    `checked: ${checked}`,
    "---",
    ""
  ].join("\n");
  return fm + "\n" + md;
}

function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.name === "assets" || e.name.startsWith("_")) continue;
    const f = path.join(dir, e.name);
    if (e.isDirectory()) walk(f, out);
    else if (e.name.endsWith(".html") && e.name !== "404.html") out.push(f);
  }
  return out;
}

const files = walk(PUB).sort();
let written = 0, totalBytes = 0;
const fullParts = [];
for (const f of files) {
  const html = fs.readFileSync(f, "utf8");
  const rel = path.relative(PUB, f).replace(/\\/g, "/");
  const md = convert(html, rel);
  const out = f.replace(/\.html$/, ".md");
  fs.writeFileSync(out, md, "utf8");
  // Seedance 版本页改为目录首页后，保留旧 /seedance/2-6.md 镜像为同步别名（旧链接不 404）
  const sm = /^((?:en\/)?seedance\/(?:2-0|2-5|2-6|3-0))\/index\.html$/.exec(rel);
  if (sm) fs.writeFileSync(path.join(PUB, sm[1] + ".md"), md, "utf8");
  written++; totalBytes += Buffer.byteLength(md);
  const cleanRel = rel === "index.html" ? "" : rel.endsWith("/index.html") ? rel.slice(0, -10) : rel.replace(/\.html$/, "");
  fullParts.push("<!-- page: /" + cleanRel + " -->\n\n" + md);
}
fs.writeFileSync(path.join(PUB, "llms-full.txt"), "# aividcost — full Markdown bundle\n\nAll " + files.length + " pages. Canonical HTML stays at the same paths without the .md suffix; send Accept: text/markdown to any page URL for its mirror.\n\n" + fullParts.join("\n\n---\n\n"), "utf8");

// llms.txt 与 .well-known/ai-catalog.json
const sites = fs.existsSync(path.join(PUB, "data.js")) ? (() => {
  const code = fs.readFileSync(path.join(PUB, "data.js"), "utf8");
  const w = {};
  try { new Function("window", code)(w); } catch { /* ignore */ }
  return w.SITES || [];
})() : [];
const cn = sites.filter(s => !s.rg || s.rg === "cn").length, intl = sites.filter(s => s.rg === "intl").length;

const llms = `# aividcost

> AI 视频与音频创作平台导航（中文 + English）：收录 ${sites.length} 个创作端工具（国内 ${cn} / 海外 ${intl}），覆盖视频模型、一站式剧集、工业流水线、轻量成片、单点工具与 AI 音频音乐六类；逐项标注单秒 / 按首成本、官网新人免费额度、擅长与避坑短板。只收创作端，不含发行与分账平台；不售卖排名。

## Markdown for agents

- Every HTML page has a Markdown twin at the same path with \`.md\` (e.g. \`/pricing.md\`, \`/en/seedance/2-6/index.md\`).
- Or send \`Accept: text/markdown\` to any page URL and this site returns the Markdown mirror.
- Machine-readable index: ${DOM}/.well-known/ai-catalog.json · Sitemap: ${DOM}/sitemap.xml
- API catalog (RFC 9727): ${DOM}/.well-known/api-catalog · Pricing data (JSON): ${DOM}/api/pricing.json\n- Full Markdown bundle: ${DOM}/llms-full.txt

## Key pages

- [价格对照 / Pricing](${DOM}/pricing): 21+ AI video models per-second cost, subscription tiers, episode calculator. Markdown: ${DOM}/pricing.md
- [English pricing](${DOM}/en/pricing): same tables in English. Markdown: ${DOM}/en/pricing.md
- [Seedance 专题](${DOM}/seedance/): Seedance 2.6 / 3.0 / 2.5 versions, specs and prices. Markdown: ${DOM}/seedance/index.md
- [Seedance 2.6](${DOM}/seedance/2-6/): flagship ~$0.253–1.011/sec, Flash ~$0.102–0.204/sec, native audio. Markdown: ${DOM}/seedance/2-6/index.md
- [Seedance 3.0](${DOM}/seedance/3-0/): not released; confirmed vs unannounced. Markdown: ${DOM}/seedance/3-0/index.md
- [AI 短剧工作流](${DOM}/workflows/free-stack): zero-budget / indie / studio stacks. Markdown: ${DOM}/workflows/free-stack.md
- [关于 / About](${DOM}/about): scope, three-state link verification, pricing check dates. Markdown: ${DOM}/about.md
- [English home](${DOM}/en/): all ${sites.length} tools in English. Markdown: ${DOM}/en/index.md
- [AI 音频与音乐 / Audio & Music](${DOM}/category/audio-music): 20 AI music, voiceover and TTS tools (Suno, ElevenLabs, Mureka and more). Markdown: ${DOM}/category/audio-music.md
- [ElevenLabs pricing guide](${DOM}/en/pricing/elevenlabs/): plans, credits, per-1,000-character API rates and Music API pricing (checked 2026-12-21). Markdown: ${DOM}/en/pricing/elevenlabs/index.md
- [Cheapest TTS API comparison](${DOM}/en/pricing/tts-api/): per 1,000 characters and per minute for English vs Chinese, free-tier labels (checked 2026-12-31). Markdown: ${DOM}/en/pricing/tts-api/index.md
- [AI music generator pricing](${DOM}/en/pricing/ai-music/): Suno, Mureka, Google Flow Music/Lyria, Soundraw, Stable Audio and more; cost per usable song (checked 2026-12-21). Markdown: ${DOM}/en/pricing/ai-music/index.md
- [ElevenLabs alternatives](${DOM}/en/alternatives/elevenlabs/): ElevenLabs vs Fish Audio and vs Cartesia, plus MiniMax Audio, Speechify Studio and Murf AI (checked 2026-12-31). Markdown: ${DOM}/en/alternatives/elevenlabs/index.md
- [Suno alternatives](${DOM}/en/alternatives/suno/): Suno download limits per month, Suno vs Mureka and cheaper generators (checked 2026-12-21). Markdown: ${DOM}/en/alternatives/suno/index.md
- [Udio alternatives](${DOM}/en/alternatives/udio/): export-safe generators after Udio closed downloads (checked 2026-12-21). Markdown: ${DOM}/en/alternatives/udio/index.md
- [Veo 3.1 pricing](${DOM}/en/guides/veo-3-1-pricing/): Lite $0.05–$0.08/s, Fast $0.10–$0.30/s, Standard $0.40–$0.60/s, 10s/30s/3-min bills at 1×/2.5× retries (checked 2026-12-30). Markdown: ${DOM}/en/guides/veo-3-1-pricing/index.md
- [Muse Video 2 pricing](${DOM}/en/guides/muse-video-2-pricing/): Meta $0.08/s 720p audio API, fal $0.04/s promo, Treza and Nereo routes, input-video billing (checked 2026-12-30). Markdown: ${DOM}/en/guides/muse-video-2-pricing/index.md
- [OpenAI Sora alternatives](${DOM}/en/alternatives/openai-sora/): post-shutdown migration to Seedance 2.6, Kling 4.5, Veo 3.1, Runway Gen-4.5, Hailuo and aggregators (checked 2026-12-30). Markdown: ${DOM}/en/alternatives/openai-sora/index.md
- [Best AI UGC ad tools](${DOM}/en/compare/best-ai-ugc-ad-tools/): Creatify vs HeyGen vs Arcads cost per 15–30s ad, seats and batch variants (checked 2026-12-30). Markdown: ${DOM}/en/compare/best-ai-ugc-ad-tools/index.md
- [Higgsfield alternatives](${DOM}/en/alternatives/higgsfield/): credit burn, Higgsfield vs OpenArt, Pollo AI, getimg.ai and WaveSpeedAI (checked 2026-12-30). Markdown: ${DOM}/en/alternatives/higgsfield/index.md
- [fal.ai vs Replicate](${DOM}/en/compare/fal-ai-vs-replicate/): identical 5s model runs, H100 GPU hours and WaveSpeedAI/direct API routes (checked 2026-12-30). Markdown: ${DOM}/en/compare/fal-ai-vs-replicate/index.md
- [HappyWan pricing](${DOM}/en/guides/happywan-pricing/): Alibaba Singapore Standard $0.05/$0.10/$0.20 per second, Prime $0.068/$0.14/$0.28, 5s/10s/30s/45s cost table and input-video billing (checked 2027-01-01). Markdown: ${DOM}/en/guides/happywan-pricing/index.md
- [Canva alternatives for AI video](${DOM}/en/alternatives/canva-video/): Canva vs CapCut, Creatify, OpusClip, Pollo AI, Higgsfield and AKOOL by templates, AI generation, UGC ads, long-to-short and per-second cost (checked 2027-01-01). Markdown: ${DOM}/en/alternatives/canva-video/index.md
- [Canva pricing](${DOM}/en/tools/canva/): Free, Pro and Business tiers, Magic Studio AI limits, commercial use and the absence of a public AI video API (checked 2027-01-01). Markdown: ${DOM}/en/tools/canva/index.md

## Notes

- Prices checked ${CHECKED}; FX baseline 1 USD = 6.7 CNY. Links carry three states: verified / unchecked / pending.
- Outbound links may be affiliate links (rel="sponsored"): the Recommended sort can place partner tools first; Lowest price / Recently updated sorts, verification, rates and caveats stay independent.
`;
fs.writeFileSync(path.join(PUB, "llms.txt"), llms, "utf8");

fs.mkdirSync(path.join(PUB, ".well-known"), { recursive: true });
const catalog = {
  name: "aividcost",
  url: DOM + "/",
  description: `AI video & audio creation tools directory: ${sites.length} creation-side platforms (China ${cn} / global ${intl}) with per-second and per-track pricing, official signup perks and blunt caveats. Bilingual zh-CN / en.`,
  inLanguage: ["zh-CN", "en"],
  updated: CHECKED,
  markdown_negotiation: { accept: "text/markdown", suffix: ".md", example: DOM + "/en/pricing.md" },
  resources: [
    { type: "website", url: DOM + "/", markdown: DOM + "/index.md", languages: ["zh-CN"] },
    { type: "website", url: DOM + "/en/", markdown: DOM + "/en/index.md", languages: ["en"] },
    { type: "pricing", url: DOM + "/pricing", markdown: DOM + "/pricing.md" },
    { type: "sitemap", url: DOM + "/sitemap.xml", mediaType: "application/xml" },
    { type: "llms-txt", url: DOM + "/llms.txt", mediaType: "text/plain" },
    { type: "llms-full-txt", url: DOM + "/llms-full.txt", mediaType: "text/plain" },
    { type: "markdown", url: DOM + "/en/seedance/2-6/index.md", mediaType: "text/markdown" },
    { type: "api-catalog", url: DOM + "/.well-known/api-catalog", mediaType: "application/linkset+json" },
    { type: "pricing-json", url: DOM + "/api/pricing.json", mediaType: "application/json" }
  ]
};
fs.writeFileSync(path.join(PUB, ".well-known", "ai-catalog.json"), JSON.stringify(catalog, null, 2) + "\n", "utf8");

// ---------------------------------------------------------------------------
// Agent-facing machine-readable outputs（与 ai-catalog 同一轮构建生成，避免手写漂移）：
//   1) /api/pricing.json          — 全部工具的机器可读价格 / 官网福利 / 避坑 / 链接核验索引
//   2) /.well-known/api-catalog   — RFC 9727 / RFC 9264 linkset（无扩展名，不能叫 api-catalog.json）
// ---------------------------------------------------------------------------
function loadWindowScript(rel) {
  const w = {};
  const file = path.join(ROOT, rel);
  if (!fs.existsSync(file)) return w;
  try { new Function("window", fs.readFileSync(file, "utf8"))(w); } catch (e) { console.warn(`[agent] skip ${rel}: ${e.message}`); }
  return w;
}

function cleanText(v) {
  return String(v == null ? "" : v).replace(/<br\s*\/?>/gi, " · ").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim() || null;
}

(function buildAgentFiles() {
  const price = (() => {
    const file = path.join(ROOT, "price-data.js");
    if (!fs.existsSync(file)) return {};
    try {
      const m = { exports: {} };
      new Function("module", "exports", fs.readFileSync(file, "utf8"))(m, m.exports);
      return m.exports || {};
    } catch (e) { console.warn("[agent] price-data.js:", e.message); return {}; }
  })();
  const data = loadWindowScript("data.js");
  const SITES = data.SITES || [];
  const CATS = data.CATS || [];
  const DETAIL = loadWindowScript("detail-data.js").DETAIL || {};
  const EN = loadWindowScript("content-en.js").EN || {};
  const EN_TOOLS = EN.tools || {}, EN_PRICE = EN.price || {}, EN_SKILL = EN.skill || {}, EN_ORGS = EN.orgs || {}, EN_CATS = EN.cats || {};
  const catZh = Object.fromEntries(CATS.map(c => [c.id, c.name]));
  const linkStatus = s => (!s.u ? "pending" : s.v === "unchecked" ? "unchecked" : "verified");
  const urlOf = s => (s.u ? (/^https?:\/\//.test(s.u) ? s.u : "https://" + s.u) : null);

  const tools = SITES.map(s => {
    const en = EN_TOOLS[s.n] || {};
    const d = DETAIL[s.n];
    const zhPrice = price[s.n] || null;
    const enPrice = EN_PRICE[s.n] || null;
    return {
      name: s.n,
      nameEn: en.n || s.n,
      org: s.o || null,
      orgEn: EN_ORGS[s.o] || null,
      region: s.rg === "intl" ? "intl" : "cn",
      category: s.c || null,
      categoryZh: catZh[s.c] || null,
      categoryEn: (EN_CATS[s.c] || {}).name || null,
      url: urlOf(s),
      linkStatus: linkStatus(s),
      tags: s.t || [],
      tagsEn: s.te || [],
      strength: { zh: s.k || null, en: EN_SKILL[s.n] || null },
      caveat: s.bt ? { zh: s.bt.zh || null, en: s.bt.en || null } : null,
      officialOffer: s.of ? { tier: s.of.tier || "official-free", zh: s.of.zh || null, en: s.of.en || null, verifiedAt: s.of.verifiedAt || null, expiresAt: s.of.expiresAt || null } : null,
      pricing: {
        zh: zhPrice ? { from: cleanText(zhPrice.s), plans: cleanText(zhPrice.p), free: cleanText(zhPrice.f) } : null,
        en: enPrice ? { from: cleanText(enPrice.s), plans: cleanText(enPrice.p), free: cleanText(enPrice.f) } : null
      },
      latestUpdate: s.lu ? { date: s.lu.date || null, zh: s.lu.zh || null, en: s.lu.en || null } : null,
      detailPage: d ? `${DOM}/tools/${d.slug}/` : null,
      detailPageEn: d ? `${DOM}/en/tools/${d.slug}/` : null
    };
  });

  const cnN = tools.filter(t => t.region === "cn").length, intlN = tools.length - cnN;
  const index = {
    name: "aividcost pricing index",
    description: `Machine-readable index of ${tools.length} AI video & audio creation tools (China ${cnN} / global ${intlN}): pricing, official signup offers, strengths, caveats and link verification status.`,
    url: `${DOM}/api/pricing.json`,
    site: `${DOM}/`,
    license: `Free to use with attribution to ${DOM}`,
    inLanguage: ["zh-CN", "en"],
    checkedAt: CHECKED,
    fx: { from: "USD", to: "CNY", rate: 6.7 },
    count: tools.length,
    counts: {
      cn: cnN,
      intl: intlN,
      verifiedLinks: tools.filter(t => t.linkStatus === "verified").length,
      officialOffers: tools.filter(t => t.officialOffer).length
    },
    notes: [
      "Prices are checked against each vendor's public pages; checkedAt is the check date. FX baseline 1 USD = 6.7 CNY.",
      "linkStatus: verified = reachable from our test network; unchecked = site not reachable from our network, URL taken from official sources; pending = product exists but official domain is unconfirmed (url is null).",
      "officialOffer is the vendor's own public signup credit or free tier. This site issues no coupon codes; confirm terms on the vendor site.",
      "pricing.en is null where no verified English price record exists; pricing.zh is the source of record.",
      "Outbound tool URLs may be affiliate links. The Recommended sort can place partner tools first; the Lowest price / Recently updated sorts, verification status, rates and caveats stay independent.",
      "strength, caveat and latestUpdate are editorial notes, not vendor claims."
    ],
    tools
  };
  fs.mkdirSync(path.join(PUB, "api"), { recursive: true });
  const pricingPath = path.join(PUB, "api", "pricing.json");
  fs.writeFileSync(pricingPath, JSON.stringify(index, null, 1) + "\n", "utf8");

  // RFC 9727: 顶层唯一键 linkset；RFC 9264: anchor + service-desc / service-doc 数组
  const linkset = {
    linkset: [
      {
        anchor: `${DOM}/api/pricing.json`,
        "service-desc": [
          { href: `${DOM}/api/pricing.json`, type: "application/json" }
        ],
        "service-doc": [
          { href: `${DOM}/llms.txt`, type: "text/plain" },
          { href: `${DOM}/pricing.md`, type: "text/markdown" }
        ]
      }
    ]
  };
  fs.writeFileSync(path.join(PUB, ".well-known", "api-catalog"), JSON.stringify(linkset, null, 2) + "\n", "utf8");

  console.log(`md mirrors: ${written} files, ${(totalBytes / 1024).toFixed(0)} KB total; llms.txt + .well-known/ai-catalog.json + .well-known/api-catalog + api/pricing.json (${tools.length} tools, ${(fs.statSync(pricingPath).size / 1024).toFixed(1)} KB) written`);
})();

// 构建收尾硬性熔断：全量产物不得出现未解析 ${ 或内部联盟备注
{
  const checked = assertCleanOutputs(PUB);
  assertClean("llms.txt", fs.readFileSync(path.join(PUB, "llms.txt"), "utf8"));
  assertClean("llms-full.txt", fs.readFileSync(path.join(PUB, "llms-full.txt"), "utf8"));
  console.log(`leak fuse: ${checked} public files clean (0 unresolved placeholders, 0 internal affiliate notes)`);
}
