/**
 * 死链巡检：按 data.js 里的 70 个站点逐个发起 GET，报告状态码。
 * 用法：node check-links.js
 *
 * 判定口径（与页面三态一致）：
 *   可用   2xx/3xx，或 403/405/406/429/451（服务器有响应，只是拒绝脚本）
 *   失效   404/410/5xx，或网络层失败（DNS/超时/TLS）
 *
 * 退出码：仅当「原本标为已核验（v === "ok"）」的站点失效时返回 1；
 * 海外站（v === "unchecked"）在这台机器上连不通属于预期，只记录不报错。
 */
const fs = require("fs");
const path = require("path");

global.window = {};
require(path.join(__dirname, "data.js"));
const SITES = window.SITES || [];

const TIMEOUT_MS = 12000;
const CONCURRENCY = 6;
const UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36";

const BLOCKED_OK = new Set([403, 405, 406, 429, 451]);

function classify(status) {
  if (status >= 200 && status < 400) return "reachable";
  if (BLOCKED_OK.has(status)) return "blocked";
  return "broken";
}

const { execFileSync } = require("child_process");
const os = require("os");

function probeUrl(host) {
  return /^https?:\/\//i.test(host) ? host : "https://" + host;
}

function curlProbe(host) {
  try {
    const out = execFileSync(
      "curl",
      ["-sS", "-o", os.devNull, "-w", "%{http_code} %{url_effective}", "-L", "--max-time", "14", "-A", UA, probeUrl(host)],
      { encoding: "utf8", timeout: 18000, stdio: ["ignore", "pipe", "ignore"] }
    ).trim();
    const [codeStr, ...rest] = out.split(" ");
    const status = parseInt(codeStr, 10);
    if (!status) return null;
    return { host, status, kind: classify(status), url: rest.join(" "), via: "curl" };
  } catch (e) {
    return null;
  }
}

async function probe(host) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(probeUrl(host), {
      method: "GET",
      redirect: "follow",
      signal: ctrl.signal,
      headers: { "User-Agent": UA, Accept: "text/html,*/*;q=0.8" },
    });
    return { host, status: res.status, kind: classify(res.status), url: res.url };
  } catch (err) {
    // Node fetch 对超大响应头（如 ltx.studio）会抛 UND_ERR_HEADERS_OVERFLOW，改用 curl 复核
    const viaCurl = curlProbe(host);
    if (viaCurl) return viaCurl;
    const reason = err.name === "AbortError" ? "timeout" : err.code || err.name || "error";
    return { host, status: 0, kind: "unreachable", reason };
  } finally {
    clearTimeout(timer);
  }
}

(async () => {
  const only = process.argv.slice(2).filter((a) => !a.startsWith("-"));
  const targets = SITES.filter((s) => s.u).filter((s) => !only.length || only.includes(s.u));
  const skipped = SITES.filter((s) => !s.u);

  const results = [];
  let cursor = 0;
  async function worker() {
    while (cursor < targets.length) {
      const s = targets[cursor++];
      const r = await probe(s.u);
      r.name = s.n;
      r.prev = s.v || (s.u ? "ok" : "none");
      results.push(r);
      const tag = r.status ? String(r.status).padEnd(4) : "ERR ";
      console.log(`${tag} ${r.kind.padEnd(10)} ${s.u.padEnd(28)} ${s.n}  [记录:${r.prev}]`);
    }
  }
  await Promise.all(Array.from({ length: CONCURRENCY }, worker));

  results.sort((a, b) => a.host.localeCompare(b.host));
  const by = (k) => results.filter((r) => r.kind === k);

  const regressions = results.filter(
    (r) => r.prev === "ok" && (r.kind === "broken" || r.kind === "unreachable")
  );

  const report = {
    checkedAt: new Date().toISOString(),
    total: SITES.length,
    probed: results.length,
    skippedNoDomain: skipped.length,
    reachable: by("reachable").length,
    blocked: by("blocked").length,
    broken: by("broken").length,
    unreachable: by("unreachable").length,
    regressions: regressions.map((r) => ({ name: r.name, host: r.host, status: r.status, reason: r.reason })),
    results: results.map((r) => ({
      name: r.name,
      host: r.host,
      status: r.status,
      kind: r.kind,
      prev: r.prev,
      reason: r.reason || null,
    })),
  };
  fs.writeFileSync(path.join(__dirname, "links-report.json"), JSON.stringify(report, null, 2), "utf8");

  console.log("\n—— 汇总 ——");
  console.log(`巡检 ${results.length} 个域名（跳过 ${skipped.length} 个无域名条目）`);
  console.log(
    `可访问 ${report.reachable} · 拒绝脚本 ${report.blocked} · 失效 ${report.broken} · 连不通 ${report.unreachable}`
  );
  if (regressions.length) {
    console.log(`\n⚠ 记录为「已核验」但现在失败的站点（${regressions.length}）：`);
    regressions.forEach((r) => console.log(`  ${r.name}  https://${r.host}  → ${r.status || r.reason}`));
    process.exitCode = 1;
  } else {
    console.log("无回归：所有原「已核验」站点仍然可达。");
  }
})();
