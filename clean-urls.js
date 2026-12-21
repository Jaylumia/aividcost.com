/**
 * Clean URL 归一（零依赖）：把站点内 *.html 链接统一成服务端 200 直出的唯一规范 URL。
 * 规则（与 Cloudflare Static Assets html_handling = auto-trailing-slash 一致）：
 *   /index.html                -> /
 *   /en/index.html             -> /en/
 *   ../index.html              -> ../
 *   /seedance/2-6.html         -> /seedance/2-6/   （Seedance 版本页为目录首页，带尾斜杠）
 *   任意其它 foo/bar.html       -> foo/bar（无尾斜杠）
 * 只改写相对路径与 https://aividcost.com 自身链接，外链 / mailto / hash 原样保留。
 */
const ORIGIN = "https://aividcost.com";
const SEEDANCE_DIR = /^(?:\/|(?:\.\.\/)*)?(?:en\/)?seedance\/(?:2-0|2-5|2-6|3-0)$/;

function withSeedanceSlash(p) {
  return SEEDANCE_DIR.test(p) ? p + "/" : p;
}

function cleanAbsPath(pathname) {
  if (!/\.html$/i.test(pathname)) return pathname;
  if (pathname === "/index.html") return "/";
  if (/\/index\.html$/i.test(pathname)) return pathname.slice(0, -10);
  return withSeedanceSlash(pathname.slice(0, -5));
}

function cleanHref(raw) {
  if (!raw) return raw;
  const lead = /^(\s*)/.exec(raw)[1];
  const trail = /(\s*)$/.exec(raw)[1];
  const v = raw.trim();
  if (!v || v.startsWith("#") || /^(mailto:|tel:|javascript:|data:)/i.test(v)) return raw;
  if (/^\/\//.test(v)) return raw;

  let origin = "", rest = v;
  const m = /^(https?:\/\/[^\/?#]+)([\s\S]*)$/i.exec(v);
  if (m) {
    if (m[1].toLowerCase() !== ORIGIN) return raw; // 外链不动
    origin = m[1];
    rest = m[2] || "/";
    if (!rest.startsWith("/")) rest = "/" + rest;
  }

  const mm = /^([^?#]*)([?#][\s\S]*)?$/.exec(rest);
  const pathPart = mm[1] || "", suffix = mm[2] || "";
  if (!/\.html$/i.test(pathPart)) return raw;

  let np;
  if (pathPart === "/index.html" || pathPart === "index.html") np = origin ? "/" : "./";
  else if (/\/index\.html$/i.test(pathPart)) np = pathPart.slice(0, -10);
  else np = withSeedanceSlash(pathPart.slice(0, -5));
  if (!np) return raw;
  return lead + (origin ? origin + np : np) + suffix + trail;
}

function cleanHtml(html) {
  let s = String(html || "");
  // 1) href / data-link 属性（双引号与单引号）
  s = s.replace(/(\s(?:href|data-link)\s*=\s*)(["'])([\s\S]*?)\2/gi, (all, pre, q, val) => {
    const next = cleanHref(val);
    return next === val ? all : pre + q + next + q;
  });
  // 2) 正文 / JSON-LD / meta 中的本站绝对 URL
  s = s.replace(/https:\/\/aividcost\.com\/[^\s"'<>)]*?\.html(?=[?#\s"'<>),]|$)/g, (m) => cleanHref(m));
  return s;
}

/** 纯文本（llms.txt / JSON 值等）里的本站绝对 URL 清理 */
function cleanText(text) {
  return String(text || "").replace(/https:\/\/aividcost\.com\/[^\s"'<>)]*?\.html(?=[?#\s"'<>),]|$)/g, (m) => cleanHref(m));
}

module.exports = { cleanHref, cleanHtml, cleanText, cleanAbsPath, withSeedanceSlash, SEEDANCE_DIR, ORIGIN };
