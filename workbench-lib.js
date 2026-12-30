/**
 * 横版工作台（App-Shell）共享外壳：左侧悬浮侧边栏 + 右上语言切换 + 顶部原生赞助位 + 排序工具条 + 移动端控件 + 线性动效图标。
 * 中文首页（prerender.js 注入模板）与英文首页（build-site.js appShell）共用，零外部依赖。
 * 依赖：调用前 window.SITES / window.CATS / window.EN / window.SPONSORS 已加载。
 */
const esc = s => String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const LOGO_SVG = '<svg class="brand-icon" width="28" height="28" viewBox="0 0 32 32" fill="none" aria-hidden="true"><rect x="1" y="1" width="30" height="30" rx="8" fill="#111113" stroke="rgba(255,255,255,0.14)" stroke-width="1"/><path d="M11.2 8.4C11.2 7.3 12.4 6.6 13.3 7.2L23.2 13.4C24.1 14 24.1 15.2 23.2 15.8L13.3 22C12.4 22.6 11.2 21.9 11.2 20.8V8.4Z" fill="#FAFAFA"/><rect x="6.5" y="17" width="19" height="5" rx="1" fill="#111113"/><rect x="7.5" y="18" width="17" height="3.2" rx="0.8" fill="#10B981"/><path d="M10 18V19.5M12.5 18V19M15 18V19.7M17.5 18V19M20 18V19.5M22.5 18V19" stroke="#111113" stroke-width="1.1" stroke-linecap="square"/></svg>';

const ICON_SEARCH = '<svg class="ric-s" viewBox="0 0 16 16" aria-hidden="true"><circle cx="7" cy="7" r="4.6"/><path d="M10.4 10.4 14 14"/></svg>';
const ICON_COLLAPSE = '<svg class="sb-col-ic" viewBox="0 0 20 20" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2.6" y="3.4" width="14.8" height="13.2" rx="2.4"/><path d="M8 3.8v12.4"/><path d="M12.9 7.8 10.9 10l2 2.2"/></svg>';
const ICON_GIFT = '<svg class="gift-ic" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/><path d="M7.5 8a2.5 2.5 0 0 1 0-5C11 3 12 8 12 8s1-5 4.5-5a2.5 2.5 0 0 1 0 5"/></svg>';
const SP_IC = '<svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 1.9l1.65 4.15L13.8 7.7l-4.15 1.65L8 13.5 6.35 9.35 2.2 7.7l4.15-1.65z"/></svg>';
const SP_ARROW = '<svg viewBox="0 0 16 16" width="11" height="11" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 11.5 11.5 4.5M5.8 4.5h5.7v5.7"/></svg>';
const ICON_PLUS = '<svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><path d="M8 3v10M3 8h10"/></svg>';

/* 侧边栏线性图标（16×16，stroke 1.65，子路径悬停微动效由 ds.css 驱动） */
const ICONS = {
  model: '<svg class="ric ric-model" viewBox="0 0 16 16" aria-hidden="true"><rect x="1.9" y="3" width="12.2" height="10" rx="2.2"/><path class="ra" d="M6.5 5.7 10 8l-3.5 2.3z"/></svg>',
  onestop: '<svg class="ric ric-onestop" viewBox="0 0 16 16" aria-hidden="true"><path class="ra" d="M8 2.2 13.5 4.9 8 7.6 2.5 4.9z"/><path class="rb" d="M2.7 8.1 8 10.7l5.3-2.6"/><path class="rc" d="M2.7 10.9 8 13.5l5.3-2.6"/></svg>',
  industrial: '<svg class="ric ric-industrial" viewBox="0 0 16 16" aria-hidden="true"><path d="M2.6 4.4h10.8M2.6 8h10.8M2.6 11.6h10.8"/><circle class="ra" cx="5.6" cy="4.4" r="1.6"/><circle class="rb" cx="10.4" cy="8" r="1.6"/><circle class="rc" cx="7" cy="11.6" r="1.6"/></svg>',
  light: '<svg class="ric ric-light" viewBox="0 0 16 16" aria-hidden="true"><path d="M2.6 13.4 9.2 6.8"/><g class="ra"><path d="M11 2.2l.6 1.7 1.7.6-1.7.6-.6 1.7-.7-1.7-1.7-.6 1.7-.6z"/><path d="M13.4 9.2l.4 1.1 1.1.4-1.1.4-.4 1.1-.4-1.1-1.1-.4 1.1-.4z"/></g></svg>',
  single: '<svg class="ric ric-single" viewBox="0 0 16 16" aria-hidden="true"><g class="ra"><path d="M3 3h3.9v1.5a1.3 1.3 0 1 0 2.6 0V3H13v3.9h-1.5a1.3 1.3 0 1 0 0 2.6H13V13H9.5v-1.5a1.3 1.3 0 1 0-2.6 0V13H3V9.1h1.5a1.3 1.3 0 1 0 0-2.6H3z"/></g></svg>',
  all: '<svg class="ric ric-all" viewBox="0 0 16 16" aria-hidden="true"><rect class="ra" x="2.4" y="2.4" width="4.6" height="4.6" rx="1.1"/><rect class="rb" x="9" y="2.4" width="4.6" height="4.6" rx="1.1"/><rect class="rc" x="2.4" y="9" width="4.6" height="4.6" rx="1.1"/><rect class="rd" x="9" y="9" width="4.6" height="4.6" rx="1.1"/></svg>',
  calc: '<svg class="ric ric-calc" viewBox="0 0 16 16" aria-hidden="true"><rect x="2.6" y="2.2" width="10.8" height="11.6" rx="2"/><path d="M5.2 5.3h5.6"/><path class="ra" d="M5.2 8.2h.01M8 8.2h.01M10.8 8.2h.01M5.2 10.8h.01M8 10.8h.01M10.8 10.8h.01"/></svg>',
  bolt: '<svg class="ric ric-bolt" viewBox="0 0 16 16" aria-hidden="true"><g class="ra"><path d="M8.9 1.7 3.2 8.9h4.1l-.5 5.4 6.2-7.5H8.4z"/></g></svg>',
  audio: '<svg class="ric ric-audio" viewBox="0 0 16 16" aria-hidden="true"><path d="M6.3 11.9V4.4l6.2-1.5v7.5"/><circle class="ra" cx="4.6" cy="12" r="1.8"/><circle class="rb" cx="10.8" cy="10.5" r="1.8"/></svg>'
};

/* 分类顺序：全部工具第 1 位（默认激活），其后为 6 个分类（每项带真实分类页 href，无 JS 也可直达） */
const CAT_SLUG_MAP = { model: "models", onestop: "all-in-one", industrial: "pipeline", light: "lightweight", single: "specialized", audio: "audio-music" };
function catItems(lang) {
  const zh = lang === "zh";
  const sites = (window.SITES || []);
  const cats = (window.CATS || []);
  const EN = window.EN || {};
  const shorts = { model: "Video Models", onestop: "All-in-one Drama", industrial: "Industrial Pipelines", light: "Lightweight", single: "Single-step Tools", audio: "Audio & Music" };
  const items = cats.map(c => ({
    v: c.id,
    icon: c.id,
    href: (zh ? "/category/" : "/en/category/") + (CAT_SLUG_MAP[c.id] || c.id),
    label: zh ? c.name : (shorts[c.id] || (EN.cats && EN.cats[c.id] && EN.cats[c.id].name) || c.name),
    full: zh ? c.name : ((EN.cats && EN.cats[c.id] && EN.cats[c.id].name) || c.name),
    count: sites.filter(s => s.c === c.id).length
  }));
  items.unshift({
    v: "all", icon: "all",
    href: zh ? "/" : "/en/",
    label: zh ? "全部工具" : "All tools",
    full: zh ? "全部工具" : "All tools",
    count: sites.length
  });
  return items;
}

function sidebarHTML(lang, pre) {
  const zh = lang === "zh";
  const sites = window.SITES || [];
  const offerN = sites.filter(s => s.of).length;
  const home = pre + (zh ? "index.html" : "en/index.html");
  const pricingHref = pre + (zh ? "pricing.html" : "en/pricing.html");
  const seedanceHref = pre + (zh ? "seedance/2-6.html" : "en/seedance/2-6.html");
  const I = {
    nav: zh ? "侧边栏导航" : "Sidebar navigation",
    cats: zh ? "分类" : "Categories", catsE: zh ? "CATEGORIES" : "",
    filters: zh ? "筛选" : "Filters", filtersE: zh ? "FILTERS" : "",
    guides: zh ? "专题" : "Guides", guidesE: zh ? "GUIDES" : "",
    all: zh ? "全部" : "All", cn: zh ? "国内" : "China", intl: zh ? "海外" : "Global",
    allM: zh ? "全" : "A", cnM: zh ? "内" : "C", intlM: zh ? "外" : "G",
    gift: zh ? "官网新人免费额度" : "Free signup credits",
    giftShort: zh ? "官网新人额度" : "Signup credits",
    pricing: zh ? "3 分钟完整测算器" : "3-minute calculator",
    seedance: "Seedance 2.6 / 3.0",
    verify: zh ? "2026-12 已核验" : "Verified Dec 2026",
    search: zh ? `搜索 ${sites.length} 个平台…` : `Search ${sites.length} tools…`,
    collapse: zh ? "折叠侧边栏 [" : "Collapse sidebar [",
    searchAria: zh ? "打开搜索面板" : "Open command palette"
  };
  const cats = catItems(lang);
  const catBtns = cats.map((c, i) =>
    `<a class="sb-item${i === 0 ? " on" : ""}" href="${esc(c.href)}" data-f="cat" data-v="${c.v}" data-tip="${esc(c.full)}" aria-label="${esc(c.full)}"${i === 0 ? ' aria-current="page"' : ""}>` +
    `<span class="sb-ic">${ICONS[c.icon] || ICONS.all}</span><span class="sb-label">${esc(c.label)}</span><span class="sb-count">${c.count}</span></a>`
  ).join("");
  return `<aside class="sb" id="sb" aria-label="${I.nav}">
  <div class="sb-head">
    <a class="brand-logo" href="${home}" aria-label="aividcost home">${LOGO_SVG}<span class="brand-wordmark">aivid<span class="brand-accent">cost</span></span></a>
    <button type="button" class="sb-collapse" data-sb-toggle aria-label="${esc(I.collapse)}" aria-expanded="true" data-tip="${esc(I.collapse)}">${ICON_COLLAPSE}</button>
  </div>
  <div class="sb-search">
    <button type="button" class="cmdk-btn sb-cmdk" data-cmdk aria-label="${esc(I.searchAria)}" data-tip="${esc(I.search)}">${ICON_SEARCH}<span class="ct">${esc(I.search)}</span><kbd data-cmdk-kbd>Ctrl K</kbd></button>
  </div>
  <div class="sb-submit-wrap">
    <button type="button" class="sb-submit" data-open-submit aria-label="${zh ? "申请收录工具" : "Submit a Tool"}" data-tip="${zh ? "申请收录" : "Submit a Tool"}">${ICON_PLUS}<span>${zh ? "申请收录" : "Submit a Tool"}</span></button>
  </div>
  <div class="sb-scroll">
    <div class="sb-group">
      <div class="sb-hd"><span>${I.cats}</span>${I.catsE ? `<i>${I.catsE}</i>` : ""}</div>
      <div class="sb-nav" data-sb-nav>
        <span class="sb-pill" aria-hidden="true"></span>
        ${catBtns}
      </div>
    </div>
    <div class="sb-group sb-filters">
      <div class="sb-hd"><span>${I.filters}</span>${I.filtersE ? `<i>${I.filtersE}</i>` : ""}</div>
      <div class="seg sb-seg" role="group" aria-label="${zh ? "地区" : "Region"}">
        <button type="button" data-f="rg" data-v="all" class="on" aria-label="${I.all}"><span class="lbl-full">${I.all}</span><span class="lbl-mini">${I.allM}</span></button>
        <button type="button" data-f="rg" data-v="cn" aria-label="${I.cn}"><span class="lbl-full">${I.cn}</span><span class="lbl-mini">${I.cnM}</span></button>
        <button type="button" data-f="rg" data-v="intl" aria-label="${I.intl}"><span class="lbl-full">${I.intl}</span><span class="lbl-mini">${I.intlM}</span></button>
      </div>
      <label class="switch sb-switch" data-tip="${esc(I.gift)}">
        <input type="checkbox" data-f="gift" aria-label="${esc(I.gift)}"><span class="sw"></span>
        <span class="sl">${ICON_GIFT}<span class="sb-sw-tx">${esc(I.giftShort)}</span><span class="dim" id="giftN"> (${offerN})</span></span>
      </label>
    </div>
    <div class="sb-group sb-guides">
      <div class="sb-hd"><span>${I.guides}</span>${I.guidesE ? `<i>${I.guidesE}</i>` : ""}</div>
      <a class="sb-item sb-link" href="${pricingHref}" data-tip="${esc(I.pricing)}" aria-label="${esc(I.pricing)}">
        <span class="sb-ic">${ICONS.calc}</span><span class="sb-label">${esc(I.pricing)}</span><span class="sb-arr" aria-hidden="true">→</span>
      </a>
      <a class="sb-item sb-link" href="${seedanceHref}" data-tip="${I.seedance}" aria-label="${I.seedance}">
        <span class="sb-ic">${ICONS.bolt}</span><span class="sb-label">${I.seedance}</span><span class="sb-arr" aria-hidden="true">→</span>
      </a>
    </div>
  </div>
  <a class="sb-promo" href="https://ccgptai.com" target="_blank" rel="noopener" aria-label="ccgptai.com · ${zh ? "自营 API 中转站" : "Our API Gateway"}">
    <span class="sb-promo-d">ccgptai.com</span>
    <span class="sb-promo-t"><span>${zh ? "自营 API 中转站" : "Our API Gateway"}</span><span class="sb-promo-a" aria-hidden="true">↗</span></span>
    <span class="sb-promo-s" aria-hidden="true">API↗</span>
  </a>
  <div class="sb-dock">
    <span class="sb-verify" data-tip="${esc(I.verify)}" aria-label="${esc(I.verify)}"><i aria-hidden="true"></i><span>${I.verify}</span></span>
  </div>
</aside>`;
}

/* 右上角语言切换胶囊（主工作区顶行） */
function langSwitchHTML(lang, pre) {
  const zh = lang === "zh";
  const href = zh ? pre + "en/index.html" : pre + "index.html";
  return `<div class="seg lang-switch" role="group" aria-label="${zh ? "语言" : "Language"}">` +
    (zh
      ? `<span class="on" aria-current="true">中文</span><a href="${href}" data-lang-switch hreflang="en" lang="en">EN</a>`
      : `<a href="${href}" data-lang-switch hreflang="zh-CN" lang="zh-CN">中文</a><span class="on" aria-current="true">EN</span>`) +
    `</div>`;
}

/* 顶部赞助位：数据驱动的双槽位并排卡片（配置见 data/sponsors.js 的 SPONSOR_SLOTS） */
const SP_PLUS = '<svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2.2" y="2.2" width="11.6" height="11.6" rx="2.4"/><path d="M8 5.2v5.6M5.2 8h5.6"/></svg>';
function sponsorBarHTML(lang) {
  const zh = lang === "zh";
  const cfg = window.SPONSOR_SLOTS || {};
  const slots = (cfg[zh ? "zh" : "en"] || []).filter(Boolean);
  if (!slots.length) return "";
  const cards = slots.map((s, i) => {
    const kind = s.kind === "reserved" ? "reserved" : "sponsor";
    const isDialog = kind === "reserved" || /^mailto:/i.test(s.href || "");
    const ext = s.external !== false && /^https?:/i.test(s.href || "");
    const rel = ext ? ' target="_blank" rel="noopener nofollow sponsored" data-track-out' : "";
    const icon = s.icon === "plus" ? SP_PLUS
      : (s.icon && /\.(ico|png|svg|gif|webp)$/i.test(s.icon)
        ? '<img src="/assets/icons/' + esc(s.icon) + '" alt="" width="16" height="16" loading="lazy" decoding="async">'
        : SP_IC);
    const ctaLabel = esc(s.cta || (zh ? "了解详情" : "Explore")) + (/↗/.test(s.cta || "") ? "" : SP_ARROW);
    const cta = isDialog
      ? `<button type="button" class="sp-cta" data-open-sponsor>${ctaLabel}</button>`
      : `<a class="sp-cta" href="${esc(s.href || "#")}"${rel}>${ctaLabel}</a>`;
    return `<article class="sp-card is-${kind}" data-slot="${i + 1}">
    <div class="sp-top"><span class="sp-ic" aria-hidden="true">${icon}</span><b class="sp-title">${esc(s.title || "")}</b><span class="sp-badge">${esc(s.badge || (kind === "reserved" ? (zh ? "预留" : "Partner") : (zh ? "赞助" : "Sponsored")))}</span></div>
    <div class="sp-bot"><span class="sp-sub">${esc(s.sub || "")}</span>${cta}</div>
  </article>`;
  }).join("");
  const allFilled = slots.length > 1 && slots.every(s => (s.kind || "sponsor") === "sponsor" && s.href && !/^mailto:/i.test(s.href));
  const foot = allFilled ? `<button type="button" class="sp-foot" data-open-sponsor>${zh ? "Sponsor / 广告合作" : "Sponsor / Advertise"}</button>` : "";
  return `<aside class="sponsor-slots" aria-label="${zh ? "赞助与广告位" : "Sponsorship slots"}">
  ${cards}
  ${foot}
</aside>`;
}

/* 列表区工具条：左侧当前分类名与数量，右侧极简排序分段 */
function toolbarHTML(lang) {
  const zh = lang === "zh";
  const sites = window.SITES || [];
  return `<div class="list-tools">
  <span class="lt-name" id="ltName">${zh ? "全部工具" : "All tools"} <span class="lt-n">· ${sites.length}</span></span>
  <div class="seg sort-seg" role="group" aria-label="${zh ? "排序" : "Sort"}">
    <button type="button" data-sort="rec" class="on" aria-pressed="true">${zh ? "默认推荐" : "Recommended"}</button>
    <button type="button" data-sort="price" aria-pressed="false">${zh ? "单价最低" : "Lowest"}</button>
    <button type="button" data-sort="recent" aria-pressed="false">${zh ? "最近更新" : "Updated"}</button>
  </div>
</div>`;
}

function mobileTopHTML(lang, pre) {
  const zh = lang === "zh";
  const home = pre + (zh ? "index.html" : "en/index.html");
  const otherHref = zh ? pre + "en/index.html" : pre + "index.html";
  return `<div class="m-top">
  <a class="brand-logo" href="${home}" aria-label="aividcost home">${LOGO_SVG}<span class="brand-wordmark">aivid<span class="brand-accent">cost</span></span></a>
  <span class="sp"></span>
  <button type="button" class="m-icbtn" data-cmdk aria-label="${zh ? "打开搜索面板" : "Open command palette"}">${ICON_SEARCH}</button>
  <a class="m-lang" href="${otherHref}" data-lang-switch>${zh ? "EN" : "中文"}</a>
</div>`;
}

function mobileControlsHTML(lang) {
  const zh = lang === "zh";
  const sites = window.SITES || [];
  const offerN = sites.filter(s => s.of).length;
  const cats = catItems(lang);
  const chips = cats.map((c, i) =>
    `<button type="button" class="m-chip${i === 0 ? " on" : ""}" data-f="cat" data-v="${c.v}" aria-pressed="${i === 0}">${esc(c.label)}<span>${c.count}</span></button>`
  ).join("");
  return `<div class="m-ctrl">
  <div class="m-cats chips" role="tablist" aria-label="${zh ? "分类" : "Categories"}"><span class="pill" aria-hidden="true"></span>${chips}</div>
  <div class="m-filters">
    <div class="seg m-seg" role="group" aria-label="${zh ? "地区" : "Region"}">
      <button type="button" data-f="rg" data-v="all" class="on">${zh ? "全部" : "All"}</button>
      <button type="button" data-f="rg" data-v="cn">${zh ? "国内" : "China"}</button>
      <button type="button" data-f="rg" data-v="intl">${zh ? "海外" : "Global"}</button>
    </div>
    <label class="switch m-switch"><input type="checkbox" data-f="gift"><span class="sw"></span><span class="sl">${ICON_GIFT}${zh ? "官网新人额度" : "Signup credits"}<span class="dim"> (${offerN})</span></span></label>
    <button type="button" class="m-submit" data-open-submit>+ ${zh ? "申请收录" : "Submit"}</button>
  </div>
</div>`;
}

/* 申请收录三档方案（单选卡片：标准免费 / 24h 极速 / 首页赞助，自动写入申请模板） */
function submitPlansHTML(lang, name) {
  const zh = lang === "zh";
  const P = name || "plan";
  const card = (v, title, price, desc, checked) => {
    const text = zh ? `${title}（${price}）` : `${title} (${price})`;
    return `<label class="sub-plan"><input type="radio" name="${P}" value="${v}" data-plan-text="${esc(text)}"${checked ? " checked" : ""}><span class="sub-plan-card"><span class="sub-plan-top"><b>${esc(title)}</b><em>${esc(price)}</em></span><small>${esc(desc)}</small></span></label>`;
  };
  return `<fieldset class="sub-plans"><legend>${zh ? "收录方案（单选，自动写入申请模板）" : "Submission plan (pick one — added to your template)"}</legend>
    ${card("free", zh ? "标准免费收录" : "Standard free listing", zh ? "Free / 免费" : "Free / $0", zh ? "3–7 个工作日核验上线（欢迎互挂 aividcost 核验徽章享优先审核）" : "3–7 business days to verify and publish (link our aividcost verification badge for priority review)", true)}
    ${card("fast", zh ? "24h 极速核验" : "24h fast-track verification", zh ? "$19 一次性 / ¥139" : "$19 one-time", zh ? "24 小时内完成官方定价与避坑卡核验上线，免挂徽章" : "Official pricing and watch-out card verified and live within 24 hours; no badge needed", false)}
    ${card("sponsor", zh ? "首页顶部赞助位" : "Homepage hero sponsor slot", zh ? "$49/月 / ¥349/月 · 早鸟价" : "$49/mo · early-bird", zh ? "首屏双广告位独立曝光（标注 Sponsored）" : "Hero dual ad slot with independent exposure (labelled Sponsored)", false)}
  </fieldset>`;
}

/* 申请收录弹窗（原生 <dialog>，无外部依赖；表单字段随语言切换） */
function submitDialogHTML(lang) {
  const zh = lang === "zh";
  const opt = (v, t) => `<option value="${v}">${esc(t)}</option>`;
  const catList = window.CATS || [];
  const ENO = window.EN || {};
  const catOpts = catList.map(c => opt(c.id, zh ? c.name : (((ENO.cats || {})[c.id] || {}).name || c.name))).join("\n              ");
  return `<dialog class="sub-dlg" id="submitDlg" aria-labelledby="subDlgTitle" data-lang="${zh ? "zh" : "en"}"
  data-title="${zh ? "工具收录申请" : "Tool submission"}"
  data-sep="${zh ? "：" : ": "}"
  data-subject="${zh ? "工具收录申请" : "Tool submission"}"
  data-copied="${zh ? "已复制申请模板，可直接粘贴到邮件发送。" : "Submission template copied — paste it into your email."}"
  data-copy-failed="${zh ? "自动复制失败，已选中摘要文本，请按 Ctrl/⌘+C 复制。" : "Copy failed — the summary is selected, press Ctrl/⌘+C to copy."}"
  data-https-err="${zh ? "请输入以 https:// 开头的官网地址" : "Enter an official URL starting with https://"}"
  data-date-label="${zh ? "提交日期" : "Submitted"}"
  data-plan-field="${zh ? "收录方案" : "Submission plan"}">
  <div class="sub-box">
    <div class="sub-head">
      <div>
        <p class="sub-eyebrow">SUBMIT A TOOL</p>
        <h2 id="subDlgTitle">${zh ? "申请收录工具" : "Submit a tool"}</h2>
      </div>
      <button type="button" class="sub-x" data-close-submit aria-label="${zh ? "关闭" : "Close"}">×</button>
    </div>
    <div class="sub-body">
      <form class="sub-form" id="submitForm" novalidate>
        ${submitPlansHTML(lang, "plan")}
        <div class="sub-grid">
          <label class="sub-f"><span>${zh ? "工具名称" : "Tool name"} <b>*</b></span>
            <input name="name" type="text" required maxlength="80" autocomplete="organization" data-label="${zh ? "工具名称" : "Tool name"}" placeholder="${zh ? "如：Seedance Studio" : "e.g. Seedance Studio"}">
          </label>
          <label class="sub-f"><span>${zh ? "官网地址" : "Official website"} <b>*</b></span>
            <input name="website" type="url" required inputmode="url" data-label="${zh ? "官网地址" : "Official website"}" placeholder="https://acme-video.ai">
          </label>
          <label class="sub-f"><span>${zh ? "所属分类" : "Category"} <b>*</b></span>
            <select name="category" required data-label="${zh ? "所属分类" : "Category"}">
              <option value="">${zh ? "请选择" : "Select one"}</option>
              ${catOpts}
            </select>
          </label>
          <label class="sub-f"><span>${zh ? "面向地区" : "Region"} <b>*</b></span>
            <select name="region" required data-label="${zh ? "面向地区" : "Region"}">
              <option value="">${zh ? "请选择" : "Select one"}</option>
              ${opt("global", zh ? "全球海外" : "Global / overseas")}
              ${opt("cn", zh ? "中国大陆" : "Chinese mainland")}
              ${opt("bilingual", zh ? "中英双语" : "Bilingual (ZH + EN)")}
            </select>
          </label>
          <label class="sub-f sub-wide"><span>${zh ? "计费模式与最低公开价" : "Pricing model and lowest public price"} <b>*</b></span>
            <input name="pricing" type="text" required maxlength="120" data-label="${zh ? "计费模式与最低公开价" : "Pricing model and lowest public price"}" placeholder="${zh ? "如：订阅 $15/月（720p），或按秒 ¥0.3/秒（480p）" : "e.g. $15/mo subscription (720p) or pay-as-you-go $0.3/s (480p)"}">
          </label>
          <label class="sub-f"><span>${zh ? "官方新人免费额度" : "Official signup free tier"}</span>
            <input name="offer" type="text" maxlength="100" data-label="${zh ? "官方新人免费额度" : "Official signup free tier"}" placeholder="${zh ? "选填，如：注册送 200 积分" : "Optional, e.g. 200 signup credits"}">
          </label>
          <label class="sub-f"><span>${zh ? "是否提供公开 API" : "Public API"}</span>
            <select name="api" data-label="${zh ? "是否提供公开 API" : "Public API"}">
              <option value="">${zh ? "选填" : "Optional"}</option>
              ${opt("yes", zh ? "是" : "Yes")}
              ${opt("no", zh ? "否" : "No")}
              ${opt("enterprise", zh ? "仅企业定制" : "Enterprise only")}
            </select>
          </label>
          <label class="sub-f sub-wide" data-api-doc hidden><span>${zh ? "API 文档链接" : "API documentation URL"} <b>*</b></span>
            <input name="apiDoc" type="url" inputmode="url" data-label="${zh ? "API 文档链接" : "API documentation URL"}" placeholder="https://docs.acme-video.ai/api">
          </label>
          <label class="sub-f sub-wide"><span>${zh ? "核心模型与已知限制" : "Core models and known limitations"} <b>*</b> <i class="sub-cnt" data-cnt-for="models">0/200</i></span>
            <textarea name="models" required maxlength="200" rows="3" data-label="${zh ? "核心模型与已知限制" : "Core models and known limitations"}" placeholder="${zh ? "写清支持的模型、时长/分辨率上限、商用授权、水印等限制" : "Models supported, max length/resolution, commercial rights, watermark and other limits"}"></textarea>
          </label>
          <label class="sub-f"><span>${zh ? "联系邮箱" : "Contact email"} <b>*</b></span>
            <input name="email" type="email" required autocomplete="email" data-label="${zh ? "联系邮箱" : "Contact email"}" placeholder="name@company.com">
          </label>
          <label class="sub-f"><span>${zh ? "联盟计划或首页赞助意向" : "Affiliate or homepage sponsorship interest"}</span>
            <input name="intent" type="text" maxlength="100" data-label="${zh ? "联盟计划或首页赞助意向" : "Affiliate or homepage sponsorship interest"}" placeholder="${zh ? "选填，如：可提供联盟佣金 / 咨询首页赞助" : "Optional, e.g. affiliate program / homepage sponsorship"}">
          </label>
        </div>
        <label class="sub-hp" aria-hidden="true">Company website<input type="text" name="hp_company" tabindex="-1" autocomplete="off"></label>
        <div class="sub-actions">
          <button type="button" class="btn ghost" data-close-submit>${zh ? "取消" : "Cancel"}</button>
          <button type="submit" class="btn">${zh ? "生成申请摘要" : "Generate summary"}</button>
        </div>
        <p class="sub-note">${zh ? "标准免费收录 3–7 个工作日内核验上线；加急与广告位由 partners@aividcost.com 跟进确认。" : "Standard listings are verified within 3–7 business days; fast-track and ad slots are confirmed by partners@aividcost.com."}</p>
        <p class="sub-promise">${zh ? "付费仅影响审核速度或广告位展示，不修改客观单价、避坑提示与客观价格排序；付费档提交后由 partners@aividcost.com 确认付款与排期。" : "Paid options only affect review speed or ad-slot placement. They never change published per-unit prices, watch-out notes or price-based sorting. After a paid submission, partners@aividcost.com confirms payment and scheduling."}</p>
      </form>
      <div class="sub-result" data-sub-result hidden>
        <pre class="sub-summary" data-sub-summary></pre>
        <div class="sub-result-actions">
          <button type="button" class="btn" data-copy-submit>${zh ? "一键复制申请模板" : "Copy submission template"}</button>
          <a class="btn ghost" data-mail-submit href="mailto:hello@aividcost.com">${zh ? "用邮箱客户端发送" : "Send with email client"}</a>
          <button type="button" class="sub-link" data-edit-submit>${zh ? "返回修改" : "Edit again"}</button>
          <span class="sub-status" data-sub-status role="status" aria-live="polite"></span>
        </div>
      </div>
    </div>
  </div>
</dialog>`;
}

/* 商务合作弹窗（全站所有 Sponsor / Advertise / partners@ 入口触发；原生 <dialog>） */
function sponsorDialogHTML(lang) {
  const zh = lang === "zh";
  const email = "partners@aividcost.com";
  const subj = zh ? "aividcost 首页赞助与广告投放咨询" : "aividcost sponsorship & advertising inquiry";
  return `<dialog class="sub-dlg sp-dlg" id="sponsorDlg" aria-labelledby="sponsorDlgTitle" data-lang="${zh ? "zh" : "en"}"
  data-copied="${zh ? "已复制 ✓" : "Copied ✓"}"
  data-copied-mail="${zh ? "邮箱已复制 ✓" : "Email copied ✓"}"
  data-copied-tpl="${zh ? "询价模板已复制 ✓" : "Inquiry template copied ✓"}"
  data-copy-failed="${zh ? "复制失败，请手动选择文本。" : "Copy failed — select the text manually."}"
  data-email="${email}"
  data-subject="${esc(subj)}"
  data-tpl-product="${zh ? "产品名称" : "Product name"}"
  data-tpl-website="${zh ? "官网" : "Official website"}"
  data-tpl-slot="${zh ? "意向槽位" : "Preferred slot"}"
  data-tpl-period="${zh ? "投放周期" : "Campaign period"}"
  data-tpl-title="${zh ? "aividcost 合作询价" : "aividcost sponsorship inquiry"}"
  data-tpl-ph-product="${zh ? "[请填写产品名称]" : "[your product name]"}"
  data-tpl-ph-website="${zh ? "[请填写官网 URL]" : "[official website URL]"}"
  data-tpl-ph-slot="${zh ? "首页顶部双赞助位（Hero Featured Slot）" : "Hero Featured Slot"}"
  data-tpl-ph-period="${zh ? "[起止日期或月数]" : "[start date or months]"}">
  <div class="sub-box">
    <div class="sub-head">
      <div>
        <p class="sub-eyebrow">SPONSOR &amp; ADVERTISE</p>
        <h2 id="sponsorDlgTitle">${zh ? "首页赞助与广告投放" : "Sponsor &amp; Advertising Inquiries"}</h2>
      </div>
      <button type="button" class="sub-x" data-close-sponsor aria-label="${zh ? "关闭" : "Close"}">×</button>
    </div>
    <div class="sub-body">
      <p class="sp-lead">${zh ? "合作档期、早鸟报价与付款排期统一走下面这个邮箱，工作时间内 48 小时回复。" : "Schedules, early-bird rates and invoicing all go through one inbox. We reply within 48 business hours."}</p>
      <div class="sp-mailbox">
        <div class="sp-mail-meta"><span>${zh ? "合作邮箱" : "Partnership inbox"}</span><code class="sp-mail" id="sponsorMail">${email}</code></div>
        <button type="button" class="btn" data-copy-sponsor-mail>${zh ? "一键复制邮箱" : "Copy email"}</button>
      </div>
      <div class="sp-pricegrid">
        <article class="sp-price is-featured">
          <span class="sp-price-tag">${zh ? "早鸟价" : "Early bird"}</span>
          <b>${zh ? "首页顶部双赞助位" : "Hero Featured Slot"}</b>
          <em>${zh ? "$49/月 <i>（约 ¥349/月）</i>" : "$49<span>/mo</span>"}</em>
          <small>${zh ? "Hero Featured Slot：首屏双广告位之一，标注 Sponsored，可选中文站、英文站或双语联投。" : "One of the two hero ad cards on the homepages, labelled Sponsored. Run on the Chinese site, the English site or both."}</small>
        </article>
        <article class="sp-price">
          <b>${zh ? "24h 极速收录与深度价格核验" : "24h fast-track + deep price check"}</b>
          <em>${zh ? "$19 <i>一次性（约 ¥139）</i>" : "$19<span> one-time</span>"}</em>
          <small>${zh ? "24 小时内完成官网定价、免费额度与避坑卡核验并上线，适合新品首发。" : "Official pricing, free tier and watch-out card verified and published within 24 hours — built for launches."}</small>
        </article>
        <article class="sp-price">
          <b>${zh ? "定制评测 / 邮件直连洽谈" : "Custom review / direct email"}</b>
          <em>${zh ? "按需报价" : "Custom quote"}</em>
          <small>${zh ? "专题评测、分类页首位或 CPS 分成测试，发邮件说明产品与目标即可。" : "Topic reviews, category top slots or CPS pilots — email us with the product and goal."}</small>
        </article>
      </div>
      <form class="sp-form" data-sponsor-form novalidate>
        <label class="sub-f"><span>${zh ? "产品名称" : "Product name"}</span><input name="sp_product" type="text" maxlength="80" placeholder="${zh ? "如：Seedance Studio" : "e.g. Seedance Studio"}"></label>
        <label class="sub-f"><span>${zh ? "官网" : "Official website"}</span><input name="sp_website" type="url" inputmode="url" placeholder="https://acme-video.ai"></label>
        <label class="sub-f"><span>${zh ? "意向槽位" : "Preferred slot"}</span><select name="sp_slot">
          <option value="" data-empty="1">${zh ? "首页顶部双赞助位" : "Hero Featured Slot"}</option>
          <option>${zh ? "24h 极速收录与深度价格核验" : "24h fast-track + deep price check"}</option>
          <option>${zh ? "定制评测 / CPS 分成" : "Custom review / CPS pilot"}</option>
        </select></label>
        <label class="sub-f"><span>${zh ? "投放周期" : "Campaign period"}</span><input name="sp_period" type="text" maxlength="60" placeholder="${zh ? "如：1 个月 / 2027-01 起" : "e.g. 1 month / from Jan 2027"}"></label>
      </form>
      <div class="sub-actions sp-actions">
        <button type="button" class="btn ghost" data-copy-sponsor-inquiry>${zh ? "一键复制询价模板" : "Copy inquiry template"}</button>
        <a class="btn" data-mail-sponsor href="mailto:${email}?subject=${encodeURIComponent(subj)}">${zh ? "打开邮件客户端发送" : "Open in email client"}</a>
      </div>
      <p class="sub-status" data-sponsor-status role="status" aria-live="polite"></p>
      <p class="sub-note">${zh ? '所有广告位均规范标注 <b>Sponsored</b>，外链统一 rel="noopener nofollow sponsored"；付费只影响展示位，不修改单价与避坑结论。' : 'Every ad placement is clearly labelled <b>Sponsored</b> and outbound links carry rel="noopener nofollow sponsored". Payment buys placement only — never edits rates or watch-out verdicts.'}</p>
    </div>
  </div>
</dialog>`;
}

module.exports = { sidebarHTML, langSwitchHTML, sponsorBarHTML, submitDialogHTML, submitPlansHTML, sponsorDialogHTML, toolbarHTML, mobileTopHTML, mobileControlsHTML, catItems, LOGO_SVG, ICONS, ICON_GIFT };
