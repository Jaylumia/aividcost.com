/** 新增页面的中英正文内容：Seedance 集群、3 条工作流、合规四页、提交页、对比页、价格页表格。 */
window.PAGES = {
  seedance: {
    zh: {
      hero: "Seedance 是字节跳动 Seed 团队的视频生成模型系列：从文字或图片出发，一次生成带原生音频、多镜头叙事的视频片段。即梦、火山引擎方舟、LibTV 等平台均提供接入。",
      versions: [
        ["1.0", "2025-06-10", "首个版本，发布当天登顶 Artificial Analysis 文生/图生视频榜"],
        ["2.0", "2026-02-12", "统一多模态架构，最多 9 图 + 3 视频 + 3 音频，15 秒多镜头带音频"],
        ["2.5", "2026 年 7 月", "单次最长 30 秒，多镜头一致性与口型继续提升（当前主力）"],
        ["2.6", "2026-12-16 预告", "火山引擎 FORCE 大会亮相，业内预期主攻更长单次时长，以官方发布为准"]
      ],
      price: "Seedance 2.5 按 token 计费，公开口径约 ¥3.74/秒：一条 30 秒成片约 ¥37.4，是 HappyWan（¥1.2/秒 1080p）的 3 倍左右、MAGI-2（¥0.5/秒）的 7 倍左右。",
      where: [
        ["即梦 jimeng.jianying.com", "国内个人主要入口，注册送积分"],
        ["火山引擎方舟 volcengine.com", "企业 / API 接入，按量计费"],
        ["LibTV", "第三方工作台内可直接调用"],
        ["SkyReels", "作为其集成的引擎之一"]
      ],
      alt: "同价位对比：Kling 4.5 Preview（订阅制，黄金会员 ¥58/月）、Veo 3.1（海外，约 ¥6.43/秒）、HappyWan（¥1.2/秒）、MAGI-2（¥0.5/秒）。",
      faq: [
        ["Seedance 2.5 多少钱？", "按 token 计费，公开口径约 ¥3.74/秒，30 秒约 ¥37.4。实际以火山引擎 / 即梦结算页为准。"],
        ["Seedance 2.6 发布了吗？", "2026-12-16 在火山引擎 FORCE 大会亮相，版本号与定价以官方为准。"],
        ["国内个人怎么用 Seedance？", "最直接是即梦（jimeng.jianying.com），注册送积分，按积分消耗。"],
        ["Seedance 和 Kling 怎么选？", "需要一次生成多镜头与对白时选择 Seedance；需要长单镜、动作戏或预算敏感时选择 Kling。"]
      ]
    },
    en: {
      hero: "Seedance is ByteDance Seed's video-generation model family: text or image in, multi-shot video with native audio out. It powers Jimeng (Dreamina), Volcengine Ark and partner editors like LibTV.",
      versions: [
        ["1.0", "Jun 10, 2025", "First release; topped Artificial Analysis text-to-video and image-to-video on day one"],
        ["2.0", "Feb 12, 2026", "Unified multimodal: up to 9 images + 3 videos + 3 audios, 15s multi-shot with audio"],
        ["2.5", "Jul 2026", "Up to 30s per generation, better cross-shot consistency and lip-sync (current mainstream)"],
        ["2.6", "Teased Dec 16, 2026", "Previewed at Volcengine FORCE; expected to push longer single takes — confirm on official release"]
      ],
      price: "Seedance 2.5 is token-billed, publicly cited at about ¥3.74/sec (~$0.56): a 30s clip costs about ¥37 — roughly 3x HappyWan (¥1.2/sec at 1080p) and 7x MAGI-2 (¥0.5/sec).",
      where: [
        ["Jimeng (jimeng.jianying.com)", "Main consumer entry in China; sign-up credits"],
        ["Volcengine Ark (volcengine.com)", "Enterprise / API access, pay as you go"],
        ["LibTV", "Callable inside the third-party canvas"],
        ["SkyReels", "One of the engines it aggregates"]
      ],
      alt: "Same-budget options: Kling 4.5 Preview (subscription from ¥58/mo), Veo 3.1 (overseas, ~¥6.43/sec), HappyWan (¥1.2/sec), MAGI-2 (¥0.5/sec).",
      faq: [
        ["How much does Seedance 2.5 cost?", "Token-billed, publicly cited around ¥3.74/sec (~$0.56); ~¥37 for 30s. Check Volcengine or Jimeng billing for the live rate."],
        ["Is Seedance 2.6 out?", "Previewed at Volcengine FORCE on Dec 16, 2026. Version number and pricing follow the official launch."],
        ["How do I use Seedance as an individual?", "Simplest is Jimeng (jimeng.jianying.com): sign-up credits, consumed per generation."],
        ["Seedance vs Kling?", "Pick Seedance for multi-shot scenes with dialogue in one pass; pick Kling for long single takes, action and tighter budgets."]
      ]
    }
  },
  workflows: {
    zh: [
      { id: "free-stack", name: "零成本流", tag: "¥0 出第一条", total: "0 元 / 集（免费额度内）", time: "首条约 1–2 小时",
        intro: "全程使用免费额度：注册赠送的积分与每日免费次数足以完成 1 条 30–60 秒的样片。",
        steps: [["剧本", "让平台自带能力扩写，或直接用免费对话模型", "0 元"], ["定妆 / 角色图", "即梦：注册送 260 积分", "0 元"], ["视频生成", "智谱清影（基础免费）→ 海螺 AI（每日额度）", "0 元"], ["配音", "海螺 / 剪映自带朗读，或 ElevenLabs 免费 10k 积分", "0 元"], ["剪辑", "剪映免费版", "0 元"]],
        warn: "免费档带水印或限制 720P，商用前需确认条款；高峰期排队时间较长，建议错峰使用。" },
      { id: "indie-budget", name: "独立性价比流", tag: "¥100–200 / 月", total: "约 ¥3–20 / 集", time: "单条约 2–4 小时",
        intro: "适合一至两人小团队，以订阅换取稳定产出：主力视频使用可灵，一站式流程使用白日梦或小云雀。",
        steps: [["剧本 / 分镜", "小云雀 39 元/月（含 1,200 积分）或白日梦 29 元/月起", "¥29–39 / 月"], ["视频", "可灵 AI 黄金会员 ¥58/月（660 灵感值）", "¥58 / 月"], ["配音", "平台自带或海螺按积分", "按量"], ["剪辑", "剪映", "免费"]],
        warn: "先用 720P 试错再输出 1080P；积分月底清零，不建议一次购买过多。" },
      { id: "studio-pipeline", name: "工作室批量流", tag: "企业 / 商务定制", total: "按集数与算力包谈", time: "30–60 分钟 / 集（流水线口径）",
        intro: "面向连载与批量交付：资产库、跨集一致性与团队协作由流水线负责，后期用剪映或万兴喵影收尾。",
        steps: [["全链路生产", "纳米漫剧流水线 / 万兴剧厂 / WorkRally / 橙星梦工厂", "商务定制"], ["团队协作", "AniShort（888–5,888 元/年）或上述平台主子账号", "按年 / 按席"], ["后期", "剪映 / 万兴喵影", "免费起"]],
        warn: "企业定制无公开价目表，签约前需确认：集数上限、算力是否单独计费、导出是否可商用、数据归属。" }
    ],
    en: [
      { id: "free-stack", name: "Zero-budget stack", tag: "First clip at $0", total: "¥0 per episode (within free tiers)", time: "First clip: 1–2 hours",
        intro: "Everything on free credits: sign-up grants and daily free tiers are enough to finish one 30–60s sample.",
        steps: [["Script", "Expand with built-in tools or a free chat model", "¥0"], ["Character sheets", "Jimeng: 260 sign-up credits", "¥0"], ["Video", "Zhipu Qingying (basic free) → Hailuo AI (daily credits)", "¥0"], ["Voice", "Built-in TTS, or ElevenLabs 10k free credits", "¥0"], ["Edit", "CapCut free tier", "¥0"]],
        warn: "Free tiers add watermarks or cap at 720p — check commercial terms before publishing; queues are long at peak." },
      { id: "indie-budget", name: "Indie budget stack", tag: "¥100–200 / month", total: "≈¥3–20 per episode", time: "2–4 hours per clip",
        intro: "One or two people paying subscriptions for reliable output: Kling for hero shots, Daydream or Xiaoyunque for script-to-episode shortcuts.",
        steps: [["Script / board", "Xiaoyunque ¥39/mo (1,200 credits) or Daydream from ¥29/mo", "¥29–39 / mo"], ["Video", "Kling AI Gold ¥58/mo (660 credits)", "¥58 / mo"], ["Voice", "Built-in, or Hailuo credits", "metered"], ["Edit", "CapCut", "free"]],
        warn: "Draft at 720p before spending credits at 1080p; credits reset monthly and do not roll over." },
      { id: "studio-pipeline", name: "Studio pipeline", tag: "Enterprise / quote", total: "Quoted by episode count and compute", time: "30–60 min per episode (vendor claim)",
        intro: "For serials and batch delivery: asset libraries, cross-episode consistency and team roles handled by a pipeline; finish in CapCut / Wondershare Filmora.",
        steps: [["Full-chain production", "Nami Drama Pipeline / Wondershare ReelMate / WorkRally / Chengxing Dream Factory", "custom quote"], ["Team seats", "AniShort (¥888–5,888/yr) or main/sub accounts of the above", "per seat"], ["Post", "CapCut / Filmora", "free+"]],
        warn: "Enterprise tiers publish no price list. Before signing confirm: episode cap, whether compute is metered separately, commercial export rights, data ownership." }
    ]
  },
  legal: {
    about: {
      zh: ["剧造导航收录 AI 视频创作平台，共五类 70 家：视频生成模型、一站式 AI 剧 / 漫剧平台、工业级流水线、轻量成片、单点工具。发行与分账平台不予收录。", "仅收录可核验的信息：链接状态分三态（已核验 / 未检测 / 待核验），价格标注核对日期，每页写明「不适合谁」。不售卖排名，不接受付费修改评价。"],
      en: ["Juzhao Directory lists AI video creation platforms — 70 tools across five layers: video models, all-in-one drama platforms, industrial pipelines, lightweight generators, and single-step tools. Distribution and revenue-share platforms are deliberately excluded.", "We only claim what we can check: three-state links (verified / unchecked / pending), prices stamped with a check date, and an explicit not-for line on every page. We never sell ranking."]
    },
    privacy: {
      zh: ["本站不要求注册，不收集姓名、手机号等个人信息。", "本地存储：您选择的深浅色主题、语言偏好、已关闭的地区提示保存在浏览器的 localStorage 中，不上传服务器。", "访问日志与统计：托管服务商可能记录 IP、浏览器标识与访问时间，用于安全与匿名流量统计；如启用统计工具，仅用于匿名访问分析，不用于识别个人。", "第三方链接：点击官网或返佣链接会离开本站，对方的隐私政策适用。", "商务联系邮箱来件仅在处理合作事宜期间保留。如需查询或删除，可邮件联系。"],
      en: ["No account is required, and we do not collect personal information such as name or phone number.", "Local storage: theme choice, language preference and dismissed geo-banner live in your browser's localStorage and are never uploaded.", "Logs and analytics: the hosting provider may log IP, user agent and timestamps for security and aggregate traffic analysis. Any analytics we enable is anonymous and not used to identify individuals.", "Third-party links: clicking an official or affiliate link leaves this site; the destination's privacy policy applies.", "Business email is kept only while handling the enquiry. Write to us to request access or deletion."]
    },
    disclaimer: {
      zh: ["部分外链为联盟返佣链接（Affiliate）：通过此类链接访问或注册不会增加您的费用，本站可能获得佣金。所有推广位均标注「推广 / 赞助」，不影响收录与排序。", "价格、免费额度、集数上限与分账政策可能随时调整；本站数据经人工核对并标注日期（汇率基准 1 USD = 6.7 CNY，仅用于比较），不构成购买或投资建议，请以官网为准。", "部分产品标为「待核验」或「未检测」：本站按实际情况标注，但不保证第三方平台的可用性、合法性或内容。", "本站不生成 AI 内容；若页面出现 AI 生成的示例画面，将按《人工智能生成合成内容标识办法》作显式标识。"],
      en: ["Some outbound links are affiliate links: they cost you nothing extra and we may earn a commission. Every paid placement is labeled Sponsored and never affects inclusion or ranking.", "Prices, free tiers, episode caps and revenue-share policies change at any time. Data is checked by hand and dated (FX baseline 1 USD = 6.7 CNY, for comparison only). Nothing here is purchase or investment advice — verify on the official site.", "Some products are marked Pending or Unchecked. We state what we know, but do not guarantee third-party availability, legality or content.", "We do not generate AI content. Any AI-generated sample imagery, if shown, will carry an explicit label per applicable labeling rules."]
    },
    contact: {
      zh: ["纠错、提交工具、商务合作、隐私请求，请发邮件至：hello@aividcost.com", "请注明页面 URL 与具体问题，便于定位。工作日回复。"],
      en: ["For corrections, tool submissions, partnerships or privacy requests, email hello@aividcost.com", "Please include the page URL and details. We reply on business days."]
    },
    submit: {
      zh: ["免费收录：发邮件说明平台名称、官网、一句话定位、定价方式，排队审阅，不保证收录。", "加急审核：$29（约 ¥199）一次性，48 小时内核验并优先上线；付费不改变评价内容，是否标注「不适合谁」不受付费影响。", "已收录平台认领：可要求更正数据或申请删除收录，均免费。"],
      en: ["Free listing: email the tool name, official site, one-line positioning and pricing model. Reviewed in queue, no guarantee of inclusion.", "Expedited review: $29 one-off (about ¥199), checked and published within 48 hours. Payment does not affect the assessment; whether a not-for note is included is not for sale.", "Claim an existing listing: request data corrections or removal, free of charge."]
    }
  },
  vs: {
    seedanceVsKling: {
      en: {
        title: "Seedance 2.5 vs Kling 4.5: pricing, output length and when to pick each",
        intro: "Seedance 2.5 and Kling 4.5 Preview are the two strongest Chinese video models right now, but they sell differently: Seedance is token-billed and expensive per second, Kling is subscription-first and cheaper per second via API.",
        rows: [
          ["Pricing", "≈¥3.74/sec (token-billed; ~¥37 for 30s)", "Subscription from ¥58/mo; API roughly ¥0.6–1.2/sec"],
          ["Single-shot length", "Up to 30s", "45s (4.5 Preview); 30s native + extension on 4.0"],
          ["Multi-shot storytelling", "Native multi-shot with synchronous audio in one pass", "Best single-take camera moves; multi-shot via storyboard"],
          ["Audio / dialogue", "Native audio, wide language set", "Dozens of languages and dialects, lip-sync; 16k-token prompts"],
          ["Entry route", "Jimeng / Volcengine Ark / LibTV", "klingai.com membership, direct or API"],
          ["Best for", "Multi-shot scenes with dialogue, storyboard previz", "Long takes, action, follow/orbit shots, export dialogue"]
        ],
        verdict: "Choose Seedance when a single generation must contain shots and dialogue. Choose Kling when you need long continuous action or the lowest cost per shot; at API rates Kling is roughly one-third to one-fifth the price."
      }
    },
    runwayAlternatives: {
      en: {
        title: "Cheaper Runway alternatives in 2026: per-second cost comparison",
        intro: "Runway's value is its editing suite (Aleph 2.0 frame-level edits, Act-Two performance capture). If you mainly need generation, you pay a premium: Gen-4.5 costs $0.288/sec on Standard monthly, while direct Chinese models are cheaper by 3–10x.",
        rows: [
          ["Runway Gen-4.5 (Standard monthly)", "$0.288/sec", "≈¥1.93/sec", "Reference"],
          ["Runway Gen-4.5 (Max yearly)", "$0.096/sec", "≈¥0.64/sec", "Needs $95/mo plan"],
          ["Kling 3.0 Pro (direct, yearly)", "$0.098/sec", "≈¥0.66/sec", "Best if you stay on Kling"],
          ["HappyWan 1080p (Alibaba API)", "¥1.2/sec", "≈$0.18/sec", "45s output, 70 references"],
          ["MAGI-2 1080p (Sand.ai)", "¥0.5/sec", "≈$0.07/sec", "Open-weights planned"],
          ["Seedance 2.5 (token-billed)", "≈¥3.74/sec", "≈$0.56/sec", "Premium; multi-shot"],
          ["Veo 3.1 with audio (API)", "$0.40/sec", "≈¥2.68/sec", "Top quality"]
        ],
        verdict: "If you need frame-level editing and a multi-model bill, Runway stays worth $15/mo. If you generate at volume on one model, go direct: MAGI-2 and HappyWan are the cheapest 1080p routes in this table."
      }
    }
  },
  pricingEn: {
    perSec: [
      ["Kling 3.0 Pro (1080p, with audio)", "$0.098", "$0.136 (Runway Max yearly)", "¥0.66 – 1.14"],
      ["Kling 3.0 Standard (720p)", "—", "$0.09 no audio / $0.13 with audio", "¥0.60 – 0.87"],
      ["Runway Gen-4.5", "$0.096 (Max yearly)", "$0.288 (Standard monthly)", "¥0.64 – 1.93"],
      ["Runway Aleph 2.0 (editing)", "$0.224 (Max yearly)", "$0.672 (Standard monthly)", "¥1.50 – 4.50"],
      ["Veo 3.1 with audio", "$0.40 (API)", "$0.96 (Standard monthly)", "¥2.68 – 6.43"],
      ["Wan 3.0 (1080p)", "$0.20 (API)", "$0.48 (Standard monthly)", "¥1.34 – 3.22"],
      ["Seedance 2.5 (720p)", "$0.30 (API)", "$0.72 (Standard monthly)", "¥2.01 – 4.82"],
      ["HappyWan (1080p, official API)", "¥1.2/sec", "—", "¥1.20"],
      ["MAGI-2 (1080p)", "¥0.5/sec", "—", "¥0.50"],
      ["Kling API (reported range)", "¥0.6 – 1.2/sec", "—", "¥0.60 – 1.20"]
    ],
    episode: [
      ["Kling API", "¥0.6 – 1.2/sec", "¥108 – 216", "¥270 – 540"],
      ["Kling 3.0 Pro direct (yearly)", "¥0.66/sec", "¥119", "¥297"],
      ["Runway Gen-4.5 (Max yearly)", "¥0.64/sec", "¥116", "¥290"],
      ["Runway Gen-4.5 (Standard monthly)", "¥1.93/sec", "¥347", "¥868"],
      ["Kling 4.0 via Runway Standard", "¥3.86/sec", "¥695", "¥1,737"],
      ["Veo 3.1 (Standard monthly)", "¥6.43/sec", "¥1,157", "¥2,893"]
    ]
  }
};
