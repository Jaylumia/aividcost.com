/**
 * 一次性抓取各工具官网 favicon 并落到 public/assets/icons/（自托管，运行时零外部请求）。
 * 用法：node scripts/fetch-icons.mjs
 * 名字：域名去 www 后非字母数字转下划线 + 实际扩展名（ico / png / svg / gif / webp）。
 * 失败或文件过小/非图片的不写入，卡片自动回退到首字母渐变徽章。
 */
import fs from "node:fs";
import path from "node:path";
import { execFile } from "node:child_process";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const OUT = path.join(ROOT, "public", "assets", "icons");
fs.mkdirSync(OUT, { recursive: true });

const w = {};
new Function("window", fs.readFileSync(path.join(ROOT, "data.js"), "utf8"))(w);
const SITES = (w.SITES || []).filter(s => s.u);

const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36";
const baseOf = u => String(u).toLowerCase().replace(/^https?:\/\//, "").replace(/^www\./, "").replace(/\/.*$/, "").replace(/[^a-z0-9]+/g, "_");

function run(args, timeout = 12000) {
  return new Promise(resolve => {
    execFile("curl", args, { timeout, maxBuffer: 4 * 1024 * 1024, encoding: "buffer" }, (err, stdout) => resolve({ err, buf: stdout }));
  });
}

function sniff(buf) {
  if (!buf || buf.length < 60) return null;
  if (buf[0] === 0x00 && buf[1] === 0x00 && (buf[2] === 0x01 || buf[2] === 0x02) && buf[3] === 0x00) return "ico";
  if (buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47) return "png";
  if (buf[0] === 0x47 && buf[1] === 0x49 && buf[2] === 0x46) return "gif";
  if (buf.slice(0, 4).toString() === "RIFF" && buf.slice(8, 12).toString() === "WEBP") return "webp";
  const head = buf.slice(0, 300).toString().trim().toLowerCase();
  if (head.startsWith("<svg") || (head.startsWith("<?xml") && head.includes("<svg"))) return "svg";
  return null;
}

async function tryOne(s, tries) {
  const base = baseOf(s.u);
  // 已有图标就跳过（保留人工挑选的结果）
  if (fs.existsSync(OUT) && fs.readdirSync(OUT).some(f => f.startsWith(base + "."))) return { name: s.n, status: "have" };
  for (const [url, accept] of tries) {
    const r = await run(["-sL", "--max-time", "8", "-A", UA, "-H", "Accept: " + accept, url]);
    if (r.err || !r.buf) continue;
    const kind = sniff(r.buf);
    if (!kind) continue;
    if (r.buf.length > 300 * 1024) continue;
    const file = path.join(OUT, base + "." + kind);
    fs.writeFileSync(file, r.buf);
    return { name: s.n, status: "ok " + kind + " " + r.buf.length };
  }
  return { name: s.n, status: "miss" };
}

const CONC = 8;
let i = 0;
const results = [];
async function worker() {
  while (i < SITES.length) {
    const s = SITES[i++];
    const host = "https://" + s.u.replace(/^https?:\/\//, "").replace(/\/.*$/, "");
    const tries = [
      [host + "/favicon.ico", "image/*,*/*;q=0.8"],
      [host + "/favicon.png", "image/*,*/*;q=0.8"],
      [host + "/apple-touch-icon.png", "image/*,*/*;q=0.8"]
    ];
    let res;
    try { res = await tryOne(s, tries); } catch (e) { res = { name: s.n, status: "err " + e.message }; }
    results.push(res);
    console.log(res.status.padEnd(16), s.n, s.u);
  }
}
await Promise.all(Array.from({ length: CONC }, worker));
const ok = results.filter(r => r.status.startsWith("ok")).length, have = results.filter(r => r.status === "have").length, miss = results.filter(r => r.status === "miss").length;
console.log(`\nfetched ${ok}, kept ${have}, missing ${miss}, total ${results.length}`);
