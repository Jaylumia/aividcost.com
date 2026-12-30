/**
 * 构建期泄露熔断（零依赖，CommonJS）：防止未解析模板占位与内部联盟备注进入任何公开产物。
 * - 每个构建脚本在写入前调用 assertClean(label, text)，命中即抛错终止构建；
 * - scripts/build-md.mjs 在最后一步对 public/ 全量产物执行 assertCleanOutputs()；
 * - scripts/seo-audit.mjs 独立执行同等规则，命中即报 [FIX]。
 */
const fs = require("fs");
const path = require("path");

const LEAK_PATTERNS = [
  { re: /\$\{/, label: "未解析模板占位 ${" },
  { re: /affUrl/i, label: "affUrl" },
  { re: /\bPartnerStack\b/i, label: "PartnerStack" },
  { re: /待获批/, label: "待获批" },
  { re: /slot reserved/i, label: "slot reserved" },
  { re: /\bplaceholder\b(?!\s*=)/i, label: "placeholder" },
  { re: /占位/, label: "占位" },
  { re: /\b\d{1,2}%\s*(?:recurring|复购)/i, label: "联盟佣金比例" },
  { re: /recurring affiliate/i, label: "recurring affiliate" },
  { re: /affiliate (?:slot|pending|programme runs)/i, label: "affiliate 内部备注" },
  { re: /pending approval/i, label: "pending approval" }
];

function scanText(text) {
  const out = [];
  const s = String(text == null ? "" : text);
  for (const { re, label } of LEAK_PATTERNS) {
    const m = s.match(re);
    if (m) {
      const i = s.search(re);
      const ctx = s.slice(Math.max(0, i - 40), i + m[0].length + 40).replace(/\s+/g, " ");
      out.push(`${label} → …${ctx}…`);
    }
  }
  return out;
}

function assertClean(label, text) {
  const hits = scanText(text);
  if (hits.length) {
    throw new Error(`[LEAK-FUSE] ${label} 命中敏感内容，已终止构建：\n  - ${hits.join("\n  - ")}`);
  }
}

const SWEEP_EXT = /\.(html|md|txt|json|xml|js)$/i;
function assertCleanOutputs(rootDir) {
  const files = [];
  (function walk(d) {
    for (const e of fs.readdirSync(d, { withFileTypes: true })) {
      const p = path.join(d, e.name);
      if (e.isDirectory()) walk(p);
      else if (SWEEP_EXT.test(e.name)) files.push(p);
    }
  })(rootDir);
  const bad = [];
  for (const f of files) {
    const hits = scanText(fs.readFileSync(f, "utf8"));
    if (hits.length) bad.push(`${path.relative(rootDir, f).replace(/\\/g, "/")}: ${hits.join(" | ")}`);
  }
  if (bad.length) {
    throw new Error(`[LEAK-FUSE] 全量产物扫描失败（${bad.length} 个文件），已终止发布：\n  - ${bad.slice(0, 20).join("\n  - ")}`);
  }
  return files.length;
}

module.exports = { LEAK_PATTERNS, scanText, assertClean, assertCleanOutputs };
