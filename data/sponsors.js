/**
 * 首页双槽位赞助卡（SPONSOR_SLOTS，中英文独立，数据驱动）与置顶推荐位配置。
 * - SPONSOR_SLOTS[lang]：右侧并排两格数组，每项 kind = "sponsor"（实占）| "reserved"（虚线预留）
 *   字段：badge / title / sub / cta / href / external / icon("spark"|"plus")
 * - SPONSORS[lang].pinned：可选置顶推荐工具名数组（空数组 = 全部关闭；填工具名后该工具在当前分类排第 1 格并加浅蓝底与「推荐/Featured」微标）
 * 修改本文件后重新运行 node prerender.js && node build-detail.js && node build-site.js && node scripts/build-md.mjs。
 */
window.SPONSOR_SLOTS = {
  checked: "2026-12-19",
  zh: [
    {
      kind: "sponsor",
      badge: "赞助",
      icon: "spark",
      title: "Seedance 2.6 已上架",
      sub: "Flash ¥0.6/秒起",
      cta: "了解详情",
      href: "/seedance/2-6/",
      external: false
    },
    {
      kind: "reserved",
      badge: "预留",
      icon: "plus",
      title: "预留广告位",
      sub: "置顶曝光 · 按月合作",
      cta: "联系投放",
      href: "mailto:partners@aividcost.com?subject=aividcost%20%E9%A6%96%E9%A1%B5%E8%B5%9E%E5%8A%A9%E4%BD%8D%E5%90%88%E4%BD%9C",
      external: false
    }
  ],
  en: [
    {
      kind: "sponsor",
      badge: "Sponsored",
      icon: "spark",
      title: "Pollo AI",
      sub: "Multi-model · from $15/mo",
      cta: "Explore",
      href: "https://pollo.ai",
      external: true
    },
    {
      kind: "reserved",
      badge: "Partner",
      icon: "plus",
      title: "Sponsor Slot",
      sub: "Top hero placement",
      cta: "Advertise",
      href: "mailto:partners@aividcost.com?subject=aividcost%20homepage%20sponsor%20slot",
      external: false
    }
  ]
};

window.SPONSORS = {
  checked: "2026-12-19",
  zh: { pinned: [] },
  en: { pinned: [] }
};
