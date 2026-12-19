// Cloudflare Workers Static Assets 入口
// 作用与原 functions/_middleware.js 一致：
// 1) 按访问者所在国家下发 geo_hint Cookie（ZH / EN），前端语言横幅读取它做“提示而非强跳”，
//    不做任何 301/302，保证 Google / 百度爬虫能正常抓到双语页面。
// 2) 给 *.workers.dev 预览域加 X-Robots-Tag: noindex, nofollow，避免预览域被收录、与正式域抢权重。

export default {
  async fetch(request, env) {
    const response = await env.ASSETS.fetch(request);
    const newResponse = new Response(response.body, response);
    const url = new URL(request.url);

    // 安全响应头：HTML 走 Worker 时不会套用 _headers 的规则，这里补上
    newResponse.headers.set("X-Content-Type-Options", "nosniff");
    newResponse.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
    newResponse.headers.set("X-Frame-Options", "SAMEORIGIN");
    newResponse.headers.set("Strict-Transport-Security", "max-age=31536000; includeSubDomains");

    if (url.hostname.endsWith(".workers.dev")) {
      newResponse.headers.set("X-Robots-Tag", "noindex, nofollow");
    }

    const contentType = response.headers.get("content-type") || "";
    if (contentType.includes("text/html")) {
      const country = request.cf?.country || "";
      const hint = country === "CN" ? "ZH" : "EN";
      newResponse.headers.append(
        "Set-Cookie",
        `geo_hint=${hint}; Path=/; Max-Age=86400; SameSite=Lax; Secure`
      );
    }

    return newResponse;
  }
};
