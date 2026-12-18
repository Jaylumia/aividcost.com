# 剧造导航 · 联盟申请与冷启动外联工具包

> 全部链接与路径替换成你的正式域名后再发。以下平台与「佣金参考」来自行业公开信息，
> **我未逐一登录后台核验费率**，请以申请时官方页面为准，不要直接引用本文件里的比例对外承诺。

---

## 一、Affiliate 申请优先级

| 梯队 | 平台 | 承接哪类页面 | 入口路径 | 备注 |
|---|---|---|---|---|
| T1 | Pollo AI | Seedance / Kling / 海螺 平替位 | 官网页脚 Affiliates | 多模型聚合，对内容站友好 |
| T1 | OpenArt | 漫剧流水线、角色一致性内容 | 官网页脚 Affiliate | 与漫剧人群重合度高 |
| T1 | Hailuo AI（海螺海外） | 模型详情页、价格对比页 | 官网页脚 / Partner | 转化率口碑较好 |
| T1 | Creatify | 商业短片、电商 UGC | 官网页脚 Affiliates | 客单价高 |
| T1 | InVideo | Seedance 集群、一站式分类页 | Impact 平台内搜索 | 订阅分成 |
| T1 | WaveSpeedAI | pricing 页、API 场景 | 官网 Affiliate / Referral | 按量 API，承接开发者流量 |
| T2 | Kling AI（海外） | 可灵详情页、Seedance vs Kling | 官网页脚 / 创作者计划 | 费率待核验 |
| T2 | Vidu | 动漫 / 一致性详情页 | 官网页脚 Partner | 费率待核验 |
| T2 | PixVerse | 轻量成片、免费平替页 | 官网 Affiliate | 费率待核验 |
| T2 | VEED.io | 剪辑 / 字幕页 | PartnerStack | 费率待核验 |
| T2 | Fliki | 脚本转视频、配音 | 官网页脚 Affiliate | 费率待核验 |
| T2 | Captions / Submagic | 字幕 / 口播单点页 | 官网页脚 / FirstPromoter | 费率待核验 |
| T2 | fal.ai / Replicate | 工作室流水线、API 页 | 官网 Referral / Partner | 费率待核验 |
| T3 | HeyGen | 数字人 / 口型页 | 官网 Affiliate | 门槛偏高，先攒流量再申 |
| T3 | Runway | 影视级详情页、平替源头 | 官网 Partner | 偏品牌合作，先做平替拦截 |

**申请顺序**：先拿 T1 六家，过审一家就把链接填进 `data.js` 对应条目的 `a` 字段，
重新跑三套构建脚本即可全站自动生效（外链自动带 `rel="sponsored noopener"`）。

```js
// data.js 里给某条加一个 a 字段即可（没有 a 就用官网原链）
{ c: "model", n: "Pollo AI", o: "Pollo", u: "pollo.ai", a: "https://你的返佣链接", ... }
```

---

## 二、英文申请表单话术（直接复制）

> **Website / Promotion Description:**
> We operate a vertical decision hub strictly for AI video and short-drama creators (https://aividcost.com/en/). Unlike generic AI link lists, we exclude distribution portals and focus on high-intent comparison pages: a per-second & per-episode cost calculator that recalculates by clip length and retry rate (/en/pricing.html), version-tracked model hubs such as /en/seedance/, and head-to-head alternative guides.
>
> **How we will promote your product:**
> We feature your platform inside our pricing benchmark tables, creation-layer category pages and "alternatives" modules, with clear workflow notes and transparent affiliate disclosure (rel="sponsored"). Visitors arrive from searches comparing per-second costs and choosing a paid subscription — i.e. right before checkout.

---

## 三、冷启动开发信

### 英文（发给海外工具 Growth / Founder）

Subject: Listed [Tool Name] in our AI Video Per-Second Pricing Benchmark (+ quick verify)

Hi [Name / Team],

We recently listed [Tool Name] in Juzhao AI (https://aividcost.com/en/), a creation-side decision hub for AI video and short-drama creators, with its per-second and per-episode cost estimate on our pricing page:
https://aividcost.com/en/pricing.html

Two quick things:
1. Accuracy check: could you confirm whether our per-second pricing and watermark note for [Tool Name] are current? Happy to update them right away.
2. Partnership: if you run an affiliate programme or want top-slot visibility on the pricing calculator and Seedance / Runway alternative pages, our media kit is here (launch rates from $79):
https://aividcost.com/en/media-kit.html

Either way, thanks for building a great tool.

Best,
[Your Name]
Founder, Juzhao AI
https://aividcost.com/en/

### 中文（发给国产出海工具 / 漫剧平台 BD）

主题：【已免费收录】贵司 [产品名] 已入驻剧造导航（含英文站与单秒成本测算表）

你好 [称呼 / 商务团队]：

我们做了一个只收录 AI 视频与漫剧创作端工具的中英双语决策库「剧造导航」（https://aividcost.com/），目前已免费收录贵司产品 [产品名]，并在单秒成本 / 单集测算表中做了客观标注：

中文：https://aividcost.com/pricing.html
英文：https://aividcost.com/en/pricing.html

联系你们主要有两件事：
1. 信息核对：目前标注的免费额度、单秒成本与 API 状态如有变化，直接回复，我们免费同步修正。
2. 出海引流与合作：如贵司有海外拉新预算或 Affiliate 计划，可在英文站价格页 / 热门模型平替位做曝光。合作方案与刊例（$79 起，可谈 CPS 测试）见：https://aividcost.com/en/media-kit.html

方便的话留个微信或合作负责人邮箱。

[你的称呼]
剧造导航站长

---

## 四、上站与收款前要做的事

1. 全局替换 `aividcost.com`（canonical / hreflang / sitemap / JSON-LD / 邮箱）。
2. 邮箱 `hello@aividcost.com` 换成真实可收件邮箱，否则刊例页和提交页的按钮全是死的。
3. 收款：先走 LemonSqueezy / Paddle 建 $29 单品，或直接邮件谈转账；没成交前不要接复杂支付。
4. 外联前确认站内可点：`/en/`、`/en/pricing.html`、`/en/media-kit.html` 三个链接都能打开。
