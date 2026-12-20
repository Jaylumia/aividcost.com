/**
 * 首页原生赞助位与置顶推荐位配置（中英文独立，一键切换直客广告 / 高佣金 Affiliate）。
 * - top：首页 H1 右侧赞助条（label 微标 / text 单行文案 / cta 按钮 / href 目标 / external 是否外链赞助）
 * - pinned：可选置顶推荐工具名数组（空数组 = 全部关闭；填工具名后该工具在当前分类排第 1 格并加浅蓝底与「推荐/Featured」微标）
 * 修改本文件后重新运行 node prerender.js && node build-site.js && node scripts/build-md.mjs。
 */
window.SPONSORS = {
  checked: "2026-12-19",
  zh: {
    top: {
      label: "赞助推荐",
      text: "Seedance 2.6 已上架，Flash ¥0.6/秒起",
      cta: "了解详情",
      href: "/seedance/2-6.html",
      external: false,
      sponsorLabel: "合作"
    },
    pinned: []
  },
  en: {
    top: {
      label: "Featured",
      text: "Pollo AI: multi-model studio, from $15/mo",
      cta: "Explore",
      href: "https://pollo.ai",
      external: true,
      sponsorLabel: "Sponsor"
    },
    pinned: []
  }
};
