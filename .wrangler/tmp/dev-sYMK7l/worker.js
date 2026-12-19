var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });

// src/worker.js
var DOM = "https://aividcost.com";
var LINKS = [
  `<${DOM}/sitemap.xml>; rel="sitemap"; type="application/xml"`,
  `<${DOM}/llms.txt>; rel="describedby"; type="text/markdown"`,
  `<${DOM}/.well-known/ai-catalog.json>; rel="service-desc"; type="application/json"`
].join(", ");
var CONTENT_SIGNAL = "search=yes, ai-input=yes, ai-train=yes";
var MARKDOWN_TYPE = "text/markdown; charset=utf-8";
var PASSTHROUGH_EXT = /\.(css|js|mjs|png|jpe?g|gif|webp|avif|svg|ico|xml|json|txt|woff2?|ttf|otf|map|mp4|webm|pdf)$/i;
function parseQ(accept, target) {
  let q = 0;
  for (const part of String(accept).split(",")) {
    const segs = part.trim().toLowerCase().split(";");
    if ((segs[0] || "").trim() !== target) continue;
    let val = 1;
    for (const p of segs.slice(1)) {
      const m = p.trim().match(/^q=([0-9.]+)$/);
      if (m) val = parseFloat(m[1]);
    }
    if (!Number.isNaN(val)) q = Math.max(q, val);
  }
  return q;
}
__name(parseQ, "parseQ");
function wantsMarkdown(accept) {
  if (!accept || !/text\/markdown/i.test(accept)) return false;
  const mdQ = parseQ(accept, "text/markdown");
  if (mdQ <= 0) return false;
  const htmlQ = Math.max(parseQ(accept, "text/html"), parseQ(accept, "text/*"), parseQ(accept, "*/*"));
  return mdQ >= htmlQ;
}
__name(wantsMarkdown, "wantsMarkdown");
function mdCandidates(pathname) {
  let p = pathname;
  try {
    p = decodeURIComponent(pathname);
  } catch {
  }
  const clean = p.replace(/\/+$/, "");
  if (clean === "") return ["/index.md"];
  const out = [];
  if (/\.html?$/i.test(clean)) out.push(clean.replace(/\.html?$/i, "") + ".md");
  if (/\/$/.test(p)) {
    out.push(clean + "/index.md", clean + ".md");
  } else {
    out.push(clean + ".md", clean + "/index.md");
  }
  return Array.from(new Set(out));
}
__name(mdCandidates, "mdCandidates");
function mdHrefFor(pathname) {
  let p = pathname;
  try {
    p = decodeURIComponent(pathname);
  } catch {
  }
  if (/\.html?$/i.test(p)) p = p.replace(/\.html?$/i, "");
  if (p.endsWith("/")) return p + "index.md";
  return p + ".md";
}
__name(mdHrefFor, "mdHrefFor");
function applySecurity(headers, url) {
  headers.set("X-Content-Type-Options", "nosniff");
  headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  headers.set("X-Frame-Options", "SAMEORIGIN");
  headers.set("Strict-Transport-Security", "max-age=31536000; includeSubDomains");
  if (url.hostname.endsWith(".workers.dev")) headers.set("X-Robots-Tag", "noindex, nofollow");
}
__name(applySecurity, "applySecurity");
async function serveMarkdown(request, env, url, mdPath) {
  const assetUrl = new URL(mdPath, url.origin);
  const assetRes = await env.ASSETS.fetch(new Request(assetUrl.toString(), { method: "GET", headers: { Accept: "*/*" } }));
  if (assetRes.status !== 200) return null;
  const text = await assetRes.text();
  const headers = new Headers();
  headers.set("Content-Type", MARKDOWN_TYPE);
  headers.set("Vary", "Accept");
  headers.set("Content-Signal", CONTENT_SIGNAL);
  headers.set("Link", LINKS);
  headers.set("x-markdown-tokens", String(Math.ceil(text.length / 4)));
  headers.set("Cache-Control", "public, max-age=0, must-revalidate");
  applySecurity(headers, url);
  return new Response(request.method.toUpperCase() === "HEAD" ? null : text, { status: 200, headers });
}
__name(serveMarkdown, "serveMarkdown");
async function htmlResponse(request, env, url, extra) {
  const res = await env.ASSETS.fetch(request);
  const headers = new Headers(res.headers);
  applySecurity(headers, url);
  const ct = headers.get("content-type") || "";
  if (ct.includes("text/html")) {
    headers.set("Vary", "Accept");
    headers.set("Content-Signal", CONTENT_SIGNAL);
    const link = res.status === 200 && !/\.md$/i.test(url.pathname) ? `${LINKS}, <${DOM}${mdHrefFor(url.pathname)}>; rel="alternate"; type="text/markdown"` : LINKS;
    headers.set("Link", link);
    if (extra && extra.geo) {
      const country = request.cf && request.cf.country || "";
      const hint = country === "CN" ? "ZH" : "EN";
      headers.append("Set-Cookie", `geo_hint=${hint}; Path=/; Max-Age=86400; SameSite=Lax; Secure`);
    }
  }
  return new Response(res.body, { status: res.status, statusText: res.statusText, headers });
}
__name(htmlResponse, "htmlResponse");
var worker_default = {
  async fetch(request, env) {
    const url = new URL(request.url);
    const method = request.method.toUpperCase();
    if (method !== "GET" && method !== "HEAD") {
      const res = await env.ASSETS.fetch(request);
      const headers = new Headers(res.headers);
      applySecurity(headers, url);
      return new Response(res.body, { status: res.status, statusText: res.statusText, headers });
    }
    const pathname = url.pathname;
    if (/\.md$/i.test(pathname)) {
      const md = await serveMarkdown(request, env, url, pathname);
      if (md) return md;
      return htmlResponse(request, env, url, { geo: false });
    }
    if (PASSTHROUGH_EXT.test(pathname)) {
      const res = await env.ASSETS.fetch(request);
      const headers = new Headers(res.headers);
      applySecurity(headers, url);
      return new Response(res.body, { status: res.status, statusText: res.statusText, headers });
    }
    if (wantsMarkdown(request.headers.get("Accept") || "")) {
      for (const cand of mdCandidates(pathname)) {
        const md = await serveMarkdown(request, env, url, cand);
        if (md) return md;
      }
    }
    return htmlResponse(request, env, url, { geo: true });
  }
};

// ../../../AppData/Local/npm-cache/_npx/32026684e21afda6/node_modules/wrangler/templates/middleware/middleware-ensure-req-body-drained.ts
var drainBody = /* @__PURE__ */ __name(async (request, env, _ctx, middlewareCtx) => {
  try {
    return await middlewareCtx.next(request, env);
  } finally {
    try {
      if (request.body !== null && !request.bodyUsed) {
        const reader = request.body.getReader();
        while (!(await reader.read()).done) {
        }
      }
    } catch (e) {
      console.error("Failed to drain the unused request body.", e);
    }
  }
}, "drainBody");
var middleware_ensure_req_body_drained_default = drainBody;

// ../../../AppData/Local/npm-cache/_npx/32026684e21afda6/node_modules/wrangler/templates/middleware/middleware-miniflare3-json-error.ts
function reduceError(e) {
  return {
    name: e?.name,
    message: e?.message ?? String(e),
    stack: e?.stack,
    cause: e?.cause === void 0 ? void 0 : reduceError(e.cause)
  };
}
__name(reduceError, "reduceError");
var jsonError = /* @__PURE__ */ __name(async (request, env, _ctx, middlewareCtx) => {
  try {
    return await middlewareCtx.next(request, env);
  } catch (e) {
    const error = reduceError(e);
    const body = JSON.stringify(error);
    const headers = {
      "Content-Type": "application/json",
      "MF-Experimental-Error-Stack": "true"
    };
    const encoded = encodeURIComponent(body);
    if (encoded.length <= 8192) {
      headers["MF-Experimental-Error-Stack-Payload"] = encoded;
    }
    return new Response(body, { status: 500, headers });
  }
}, "jsonError");
var middleware_miniflare3_json_error_default = jsonError;

// .wrangler/tmp/bundle-FfcXIV/middleware-insertion-facade.js
var __INTERNAL_WRANGLER_MIDDLEWARE__ = [
  middleware_ensure_req_body_drained_default,
  middleware_miniflare3_json_error_default
];
var middleware_insertion_facade_default = worker_default;

// ../../../AppData/Local/npm-cache/_npx/32026684e21afda6/node_modules/wrangler/templates/middleware/common.ts
var __facade_middleware__ = [];
function __facade_register__(...args) {
  __facade_middleware__.push(...args.flat());
}
__name(__facade_register__, "__facade_register__");
function __facade_invokeChain__(request, env, ctx, dispatch, middlewareChain) {
  const [head, ...tail] = middlewareChain;
  const middlewareCtx = {
    dispatch,
    next(newRequest, newEnv) {
      return __facade_invokeChain__(newRequest, newEnv, ctx, dispatch, tail);
    }
  };
  return head(request, env, ctx, middlewareCtx);
}
__name(__facade_invokeChain__, "__facade_invokeChain__");
function __facade_invoke__(request, env, ctx, dispatch, finalMiddleware) {
  return __facade_invokeChain__(request, env, ctx, dispatch, [
    ...__facade_middleware__,
    finalMiddleware
  ]);
}
__name(__facade_invoke__, "__facade_invoke__");

// .wrangler/tmp/bundle-FfcXIV/middleware-loader.entry.ts
var __Facade_ScheduledController__ = class ___Facade_ScheduledController__ {
  constructor(scheduledTime, cron, noRetry) {
    this.scheduledTime = scheduledTime;
    this.cron = cron;
    this.#noRetry = noRetry;
  }
  scheduledTime;
  cron;
  static {
    __name(this, "__Facade_ScheduledController__");
  }
  #noRetry;
  noRetry() {
    if (!(this instanceof ___Facade_ScheduledController__)) {
      throw new TypeError("Illegal invocation");
    }
    this.#noRetry();
  }
};
function wrapExportedHandler(worker) {
  if (__INTERNAL_WRANGLER_MIDDLEWARE__ === void 0 || __INTERNAL_WRANGLER_MIDDLEWARE__.length === 0) {
    return worker;
  }
  for (const middleware of __INTERNAL_WRANGLER_MIDDLEWARE__) {
    __facade_register__(middleware);
  }
  const fetchDispatcher = /* @__PURE__ */ __name(function(request, env, ctx) {
    if (worker.fetch === void 0) {
      throw new Error("Handler does not export a fetch() function.");
    }
    return worker.fetch(request, env, ctx);
  }, "fetchDispatcher");
  return {
    ...worker,
    fetch(request, env, ctx) {
      const dispatcher = /* @__PURE__ */ __name(function(type, init) {
        if (type === "scheduled" && worker.scheduled !== void 0) {
          const controller = new __Facade_ScheduledController__(
            Date.now(),
            init.cron ?? "",
            () => {
            }
          );
          return worker.scheduled(controller, env, ctx);
        }
      }, "dispatcher");
      return __facade_invoke__(request, env, ctx, dispatcher, fetchDispatcher);
    }
  };
}
__name(wrapExportedHandler, "wrapExportedHandler");
function wrapWorkerEntrypoint(klass) {
  if (__INTERNAL_WRANGLER_MIDDLEWARE__ === void 0 || __INTERNAL_WRANGLER_MIDDLEWARE__.length === 0) {
    return klass;
  }
  for (const middleware of __INTERNAL_WRANGLER_MIDDLEWARE__) {
    __facade_register__(middleware);
  }
  return class extends klass {
    #fetchDispatcher = /* @__PURE__ */ __name((request, env, ctx) => {
      this.env = env;
      this.ctx = ctx;
      if (super.fetch === void 0) {
        throw new Error("Entrypoint class does not define a fetch() function.");
      }
      return super.fetch(request);
    }, "#fetchDispatcher");
    #dispatcher = /* @__PURE__ */ __name((type, init) => {
      if (type === "scheduled" && super.scheduled !== void 0) {
        const controller = new __Facade_ScheduledController__(
          Date.now(),
          init.cron ?? "",
          () => {
          }
        );
        return super.scheduled(controller);
      }
    }, "#dispatcher");
    fetch(request) {
      return __facade_invoke__(
        request,
        this.env,
        this.ctx,
        this.#dispatcher,
        this.#fetchDispatcher
      );
    }
  };
}
__name(wrapWorkerEntrypoint, "wrapWorkerEntrypoint");
var WRAPPED_ENTRY;
if (typeof middleware_insertion_facade_default === "object") {
  WRAPPED_ENTRY = wrapExportedHandler(middleware_insertion_facade_default);
} else if (typeof middleware_insertion_facade_default === "function") {
  WRAPPED_ENTRY = wrapWorkerEntrypoint(middleware_insertion_facade_default);
}
var middleware_loader_entry_default = WRAPPED_ENTRY;
export {
  __INTERNAL_WRANGLER_MIDDLEWARE__,
  middleware_loader_entry_default as default
};
//# sourceMappingURL=worker.js.map
