// Cloudflare Pages Functions middleware
// 作用：
// 1) 按访问者所在国家下发 geo_hint Cookie（ZH / EN），前端语言横幅读取它做“提示而非强跳”，
//    不做任何 301/302，保证 Google / 百度爬虫能正常抓到双语页面。
// 2) 给 *.pages.dev 预览域加 X-Robots-Tag: noindex，避免预览域被搜索引擎收录、与正式域抢权重。

export async function onRequest(context) {
  const response = await context.next();
  const newResponse = new Response(response.body, response);
  const url = new URL(context.request.url);

  // 安全响应头：HTML 走 Function 时不会套用 _headers 的规则，这里补上
  newResponse.headers.set("X-Content-Type-Options", "nosniff");
  newResponse.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  newResponse.headers.set("X-Frame-Options", "SAMEORIGIN");

  if (url.hostname.endsWith(".pages.dev")) {
    newResponse.headers.set("X-Robots-Tag", "noindex, nofollow");
  }

  const contentType = response.headers.get("content-type") || "";
  if (contentType.includes("text/html")) {
    const country = context.request.cf?.country || "";
    const hint = country === "CN" ? "ZH" : "EN";
    newResponse.headers.append(
      "Set-Cookie",
      `geo_hint=${hint}; Path=/; Max-Age=86400; SameSite=Lax; Secure`
    );
  }

  return newResponse;
}
