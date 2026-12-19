/** 新增页面的中英正文内容：Seedance 集群、3 条工作流、合规四页、提交页、对比页、价格页表格。 */
window.PAGES = {
  seedance: {
    zh: {
      hero: "Seedance 是字节跳动 Seed 团队的视频生成模型系列：从文字或图片出发，一次生成带原生音频、多镜头叙事的视频片段。即梦、火山引擎方舟、LibTV 等平台均提供接入。",
      versions: [
        ["1.0", "2025-06-10", "首个版本，发布当天登顶 Artificial Analysis 文生/图生视频榜"],
        ["2.0", "2026-02-12", "统一多模态架构，最多 9 图 + 3 视频 + 3 音频，15 秒多镜头带音频"],
        ["2.5", "2026-07-31", "单次最长 30 秒，最多 50 个参考素材"],
        ["2.6", "2026-12-16", "旗舰版 + Flash：取消 480p，原生 4K，4–30 秒，支持视频编辑与续写"],
        ["3.0", "预计 2027 年初", "官方预告，仍在开发中，规格与定价未公布"]
      ],
      price: "Seedance 2.6（12-16 发布，12-18 上线 API）火山引擎国内刊例：旗舰版 720p ¥1.5/秒、1080p ¥3.7/秒、4K ¥6.0/秒；2.6 Flash 720p ¥0.6/秒、1080p ¥1.2/秒；取消 480p。上一代 2.5 的公开口径约 ¥3.74/秒，HappyWan 1080p 为 ¥1.2/秒，MAGI-2 为 ¥0.5/秒。",
      where: [
        ["即梦 jimeng.jianying.com", "国内个人主要入口，注册送积分；2.6 已陆续上架"],
        ["火山引擎方舟 volcengine.com", "企业 / API 接入，2.6 API 12-18 上线，按量计费"],
        ["LibTV", "第三方工作台内可直接调用（2.6 限时优惠进行中）"],
        ["SkyReels", "作为其集成的引擎之一"]
      ],
      alt: "同价位对比：Kling 4.5 Preview（订阅制，黄金会员 ¥58/月）、Veo 3.1（海外，约 ¥6.43/秒）、HappyWan（1080p ¥1.2/秒，与 2.6 Flash 持平）、MAGI-2（¥0.5/秒）。",
      faq: [
        ["Seedance 2.6 发布了吗？多少钱？", "已发布：2026-12-16 在火山引擎 FORCE 大会发布，12-18 上线 API。旗舰版 720p ¥1.5/秒、1080p ¥3.7/秒、4K ¥6.0/秒；Flash 720p ¥0.6/秒、1080p ¥1.2/秒，取消 480p。"],
        ["Seedance 3.0 什么时候发布？", "官方未公布日期。火山引擎总裁谭待表示 3.0 仍在开发中，或于 2027 年春节前后推出。"],
        ["国内个人怎么用 Seedance？", "最直接是即梦（jimeng.jianying.com），注册送积分，按积分消耗；2.6 已陆续上架。"],
        ["Seedance 和 Kling 怎么选？", "需要一次生成多镜头与对白时选择 Seedance；需要长单镜、动作戏或预算敏感时选择 Kling。"],
        ["Seedance 2.6 和 2.5 比有什么变化？", "官方口径为指令遵循、长镜头一致性、高动态画面与多模态编辑的提升；国内刊例价与 2.5 系列持平，取消 480p。"]
      ],
      s26: {
        h1: "Seedance 2.6 是什么？价格、参数与 2.5 对比",
        lead: "Seedance 2.6 是字节跳动 Seed 于 2026 年 12 月 16 日在火山引擎 FORCE 原动力大会发布的视频生成模型，分旗舰版与 2.6 Flash 两档，12 月 18 日上线 API。单次生成 4–30 秒并带原生音频，旗舰版支持原生 4K，取消 480p 档位。",
        badges: ["已核验 · 12-16 发布", "12-18 上线 API", "4–30 秒带原生音频", "核对 2026-12-19"],
        tableHead: ["维度", "Seedance 2.6 旗舰版", "Seedance 2.6 Flash"],
        rows: [
          ["定位", "原生 4K、复杂多参考与视频编辑", "速度与成本优先，批量出稿"],
          ["分辨率", "720p / 1080p / 原生 4K（24fps，1080p 与 4K 为 10-bit）", "720p / 1080p"],
          ["单次时长", "4–30 秒，原生音画同步", "4–30 秒，原生音画同步"],
          ["多模态参考", "最多 50 个（30 图 + 10 视频 + 10 音频）", "最多 20 个（10 图 + 5 视频 + 5 音频）"],
          ["国内 API（火山引擎）", "720p ¥1.5/秒 · 1080p ¥3.7/秒 · 4K ¥6.0/秒", "720p ¥0.6/秒 · 1080p ¥1.2/秒"],
          ["海外 API（BytePlus）", "$0.244 / $0.603 / $0.972 每秒（720p / 1080p / 4K）", "$0.097 / $0.194 每秒（720p / 1080p）"],
          ["480p", "已取消", "已取消"],
          ["编辑与续写", "支持视频编辑（Edit）与续写（Extend）", "支持视频编辑（Edit）与续写（Extend）"]
        ],
        changes: [
          "官方口径：指令遵循、长镜头一致性、高动态画面与多模态编辑较 2.5 全面提升。",
          "取消 480p：旗舰版 720p / 1080p / 4K，Flash 720p / 1080p。",
          "国内 API 刊例价与 2.5 系列持平；Flash 约为旗舰版的三分之一到六分之一。",
          "含视频输入（编辑、续写）的任务会叠加输入视频的计费，账单高于纯文生视频。",
          "官方演示与媒体实测集中在人物情绪表演、复杂动作迁移与大规模场面调度。"
        ],
        episode: "按 1080p 官方刊例测算：旗舰版 ¥3.7/秒，3 分钟（180 秒）约 ¥666，按 2.5 次重试约 ¥1,665；2.6 Flash ¥1.2/秒，3 分钟约 ¥216，按 2.5 次重试约 ¥540。30 秒单条：旗舰版 1080p 约 ¥111，Flash 约 ¥36。",
        tips: [
          "先用 720p Flash 试镜与抽卡，定稿后再用旗舰版出 1080p 或 4K。",
          "纯生成任务按输出时长计费；编辑与续写含视频输入，费用更高。",
          "需要 4K、复杂参考或视频编辑选旗舰版；批量出稿、社交内容选 Flash。"
        ],
        faq: [
          ["Seedance 2.6 什么时候发布的？", "2026-12-16 在火山引擎 FORCE 原动力大会发布，12-18 上线火山引擎方舟 API 与 BytePlus ModelArk，即梦、Dreamina、剪映等入口陆续上架。"],
          ["Seedance 2.6 多少钱？", "国内火山引擎刊例：旗舰版 720p ¥1.5/秒、1080p ¥3.7/秒、4K ¥6.0/秒；2.6 Flash 720p ¥0.6/秒、1080p ¥1.2/秒，取消 480p。海外 BytePlus：旗舰版 $0.244 / $0.603 / $0.972 每秒，Flash $0.097 / $0.194 每秒。核对于 2026-12-19。"],
          ["Seedance 2.6 和 2.6 Flash 怎么选？", "需要原生 4K、更多参考素材（最多 50 个）或频繁做视频编辑，选旗舰版；批量出稿、快速试错，选 Flash。"],
          ["Seedance 2.6 和 2.5 有什么区别？", "官方口径为指令遵循、长镜头一致性、高动态画面与多模态编辑的提升；国内刊例价与 2.5 系列持平，并取消 480p 档位。"]
        ]
      },
      s30: {
        h1: "Seedance 3.0 什么时候发布？已确认信息与传闻核对",
        lead: "截至 2026-12-19，字节跳动尚未发布 Seedance 3.0。2026-12-16 火山引擎 FORCE 原动力大会发布的是 Seedance 2.6 与 2.6 Flash；火山引擎总裁谭待会后对媒体表示，Seedance 3.0 仍在开发中、将有较大变化，或于 2027 年春节前后推出。具体日期、规格与定价均未公布。",
        badges: ["官方预告 · 尚未发布", "预计 2027 年初", "无官方参数与报价", "核对 2026-12-19"],
        factsHead: ["项目", "当前状态"],
        facts: [
          ["开发状态", "官方确认在研（火山引擎总裁谭待，2026-12-16 会后采访）"],
          ["发布时间", "官方口径「或于 2027 年春节前后（2027 年初）」；具体日期未公布"],
          ["规格 / 分辨率 / 时长", "未公布。任何确切的参数、时长或价格均非官方消息"],
          ["定价", "未公布"],
          ["当前最新可用版本", "Seedance 2.6（2026-12-16 发布，12-18 上线 API）与 2.6 Flash"],
          ["同名产品提醒", "Seedream 3.0 是图像模型，Seed3D 3.0 是 3D 模型，Seed 2.2 Turbo 是语言模型，均不是 Seedance 3.0"]
        ],
        faq: [
          ["Seedance 3.0 发布了吗？", "尚未发布。2026-12-16 发布的是 Seedance 2.6 与 2.6 Flash。"],
          ["Seedance 3.0 什么时候发布？", "官方未公布具体日期。火山引擎总裁谭待表示 3.0 仍在开发中，或于 2027 年春节前后推出。"],
          ["Seedance 3.0 的参数和价格是多少？", "未公布。目前所有关于 3.0 规格或定价的具体数字都属传闻，请以火山引擎官方发布为准。"],
          ["现在要等 3.0 还是先用 2.6？", "有交付需求可直接用 Seedance 2.6（旗舰版或 Flash）；3.0 发布后本页会第一时间更新。"]
        ]
      }
    },
    en: {
      hero: "Seedance is ByteDance Seed's video-generation model family: text or image in, multi-shot video with native audio out. It powers Jimeng (Dreamina), Volcengine Ark and partner editors like LibTV.",
      versions: [
        ["1.0", "Jun 10, 2025", "First release; topped Artificial Analysis text-to-video and image-to-video on day one"],
        ["2.0", "Feb 12, 2026", "Unified multimodal: up to 9 images + 3 videos + 3 audios, 15s multi-shot with audio"],
        ["2.5", "Jul 31, 2026", "Up to 30s per generation, up to 50 references"],
        ["2.6", "Dec 16, 2026", "Flagship + Flash: 480p dropped, native 4K, 4–30s, video Edit and Extend"],
        ["3.0", "Expected early 2027", "Announced, still in development; no specs or pricing published"]
      ],
      price: "Seedance 2.6 (released Dec 16, API live Dec 18) China Volcengine list price: flagship 720p ¥1.5/s, 1080p ¥3.7/s, 4K ¥6.0/s; 2.6 Flash 720p ¥0.6/s, 1080p ¥1.2/s; 480p removed. The previous 2.5 is publicly cited at about ¥3.74/sec; HappyWan 1080p is ¥1.2/sec and MAGI-2 is ¥0.5/sec.",
      where: [
        ["Jimeng (jimeng.jianying.com)", "Main consumer entry in China; sign-up credits; 2.6 rolling out"],
        ["Volcengine Ark (volcengine.com)", "Enterprise / API access; 2.6 API live Dec 18, pay as you go"],
        ["LibTV", "Callable inside the third-party canvas (2.6 promo running)"],
        ["SkyReels", "One of the engines it aggregates"]
      ],
      alt: "Same-budget options: Kling 4.5 Preview (subscription from ¥58/mo), Veo 3.1 (overseas, ~¥6.43/sec), HappyWan (1080p ¥1.2/sec, level with 2.6 Flash), MAGI-2 (¥0.5/sec).",
      faq: [
        ["Is Seedance 2.6 out, and what does it cost?", "Yes. Released Dec 16, 2026 at the Volcengine FORCE conference; API live Dec 18. Flagship 720p ¥1.5/s, 1080p ¥3.7/s, 4K ¥6.0/s; Flash 720p ¥0.6/s, 1080p ¥1.2/s; 480p removed."],
        ["When will Seedance 3.0 be released?", "No official date. Volcengine president Tan Dai said 3.0 is still in development and may launch around Spring Festival 2027."],
        ["How do I use Seedance as an individual?", "Simplest is Jimeng (jimeng.jianying.com): sign-up credits, consumed per generation. 2.6 is rolling out there."],
        ["Seedance vs Kling?", "Pick Seedance for multi-shot scenes with dialogue in one pass; pick Kling for long single takes, action and tighter budgets."],
        ["What changed in Seedance 2.6 vs 2.5?", "Officially: better instruction following, long-take consistency, high-motion scenes and multimodal editing. China list prices are unchanged from the 2.5 series and the 480p tier is removed."]
      ],
      s26: {
        h1: "Seedance 2.6: price, specs and 2.6 vs 2.5",
        lead: "Seedance 2.6 is ByteDance Seed's video-generation model, released on Dec 16, 2026 at the Volcengine FORCE conference in two tiers, Seedance 2.6 and 2.6 Flash. The API went live on Dec 18. It generates 4–30s clips with native audio; the flagship adds native 4K, and the 480p tier is gone.",
        badges: ["Verified · released 12-16", "API live 12-18", "4–30s with native audio", "Checked 2026-12-19"],
        tableHead: ["", "Seedance 2.6 flagship", "Seedance 2.6 Flash"],
        rows: [
          ["Positioning", "Native 4K, heavy reference use and video editing", "Speed and cost: batch drafts"],
          ["Resolution", "720p / 1080p / native 4K (24fps; 10-bit at 1080p and 4K)", "720p / 1080p"],
          ["Clip length", "4–30s, native synchronized audio", "4–30s, native synchronized audio"],
          ["Multimodal references", "Up to 50 (30 images + 10 videos + 10 audios)", "Up to 20 (10 images + 5 videos + 5 audios)"],
          ["China API (Volcengine)", "720p ¥1.5/s · 1080p ¥3.7/s · 4K ¥6.0/s", "720p ¥0.6/s · 1080p ¥1.2/s"],
          ["Global API (BytePlus)", "$0.244 / $0.603 / $0.972 per sec (720p / 1080p / 4K)", "$0.097 / $0.194 per sec (720p / 1080p)"],
          ["480p", "Removed", "Removed"],
          ["Edit & Extend", "Video editing (Edit) and continuation (Extend)", "Video editing (Edit) and continuation (Extend)"]
        ],
        changes: [
          "Official line: better instruction following, long-take consistency, high-motion scenes and multimodal editing than 2.5.",
          "480p removed: the flagship covers 720p / 1080p / 4K, Flash covers 720p / 1080p.",
          "China list prices match the 2.5 series; Flash costs about one-third to one-sixth of the flagship.",
          "Tasks with video input (edit, extend) add input-video billing on top of the output, so those bills run higher than text-to-video.",
          "Official demos focus on character performance and complex action transfer, plus large-scale scene staging."
        ],
        episode: "At 1080p list prices: the flagship at ¥3.7/sec means a 3-minute (180s) episode costs about ¥666, or about ¥1,665 with 2.5x retries; Flash at ¥1.2/sec costs about ¥216 per 3-minute episode, or about ¥540 with 2.5x retries. A 30s clip: about ¥111 on the flagship, about ¥36 on Flash.",
        tips: [
          "Draft and test with 720p Flash, then finish in 1080p or 4K on the flagship.",
          "Text or image generation is billed on output length; edit and extend include video input and cost more.",
          "Pick the flagship for 4K, heavy reference use or video editing; pick Flash for batch drafts and social content."
        ],
        faq: [
          ["When was Seedance 2.6 released?", "Announced Dec 16, 2026 at the Volcengine FORCE conference; the API opened Dec 18 on Volcengine Ark and BytePlus ModelArk, with Jimeng, Dreamina and CapCut rolling out access."],
          ["How much does Seedance 2.6 cost?", "China Volcengine list price: flagship 720p ¥1.5/s, 1080p ¥3.7/s, 4K ¥6.0/s; 2.6 Flash 720p ¥0.6/s, 1080p ¥1.2/s; 480p removed. BytePlus: flagship $0.244 / $0.603 / $0.972 per sec, Flash $0.097 / $0.194 per sec. Checked 2026-12-19."],
          ["Seedance 2.6 or 2.6 Flash?", "Pick the flagship for native 4K, up to 50 references or frequent video editing; pick Flash for batch drafts and fast iteration."],
          ["What changed from 2.5?", "Officially: better instruction following, long-take consistency, high-motion scenes and multimodal editing. China list prices are unchanged from the 2.5 series and the 480p tier is removed."]
        ]
      },
      s30: {
        h1: "Seedance 3.0: release date, confirmed facts and rumours",
        lead: "As of Dec 19, 2026, ByteDance has not released Seedance 3.0. The Dec 16, 2026 Volcengine FORCE conference launched Seedance 2.6 and 2.6 Flash; Volcengine president Tan Dai said afterwards that Seedance 3.0 is still in development, will change substantially, and may arrive around Spring Festival 2027 (early 2027). No date, specs or pricing have been published.",
        badges: ["Announced · not released", "Expected early 2027", "No official specs or pricing", "Checked 2026-12-19"],
        factsHead: ["Item", "Current status"],
        facts: [
          ["Development status", "Confirmed in development (Volcengine president Tan Dai, press briefing after the Dec 16, 2026 keynote)"],
          ["Release date", "Officially 'around Spring Festival 2027' (early 2027); no specific date"],
          ["Specs / resolution / length", "Not published. Any exact spec, clip length or price is unofficial"],
          ["Pricing", "Not published"],
          ["Latest available version", "Seedance 2.6 (released Dec 16, 2026; API live Dec 18) and 2.6 Flash"],
          ["Name clash warning", "Seedream 3.0 is an image model, Seed3D 3.0 is a 3D model and Seed 2.2 Turbo is a language model. None of them is Seedance 3.0."]
        ],
        faq: [
          ["Is Seedance 3.0 out yet?", "No. The Dec 16, 2026 releases were Seedance 2.6 and 2.6 Flash."],
          ["When will Seedance 3.0 be released?", "No official date. Volcengine president Tan Dai said 3.0 is still in development and may launch around Spring Festival 2027."],
          ["What are the specs and price of Seedance 3.0?", "Not published. Any specific numbers circulating now are rumours; wait for the official Volcengine release."],
          ["Should I wait for 3.0 or use 2.6 now?", "If you have work to ship, start with Seedance 2.6 (flagship or Flash). This page will be updated on release day."]
        ]
      }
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
      zh: ["剧造导航收录 AI 视频创作平台，共五类 71 家：视频生成模型、一站式 AI 剧 / 漫剧平台、工业级流水线、轻量成片、单点工具。发行与分账平台不予收录。", "仅收录可核验的信息：链接状态分三态（已核验 / 未检测 / 待核验），价格标注核对日期，每页写明「不适合谁」。不售卖排名，不接受付费修改评价。"],
      en: ["Juzhao Directory lists AI video creation platforms — 71 tools across five layers: video models, all-in-one drama platforms, industrial pipelines, lightweight generators, and single-step tools. Distribution and revenue-share platforms are deliberately excluded.", "We only claim what we can check: three-state links (verified / unchecked / pending), prices stamped with a check date, and an explicit not-for line on every page. We never sell ranking."]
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
      en: ["For corrections, tool submissions, partnerships or privacy requests, email hello@aividcost.com", "Please include the page URL and details. We reply on business days.",
        "What to send for each request: a dead link or price change (page URL, what is wrong, and the official source if you have it); a tool submission (product name, official website, one-line positioning and pricing model); a partnership or sponsorship enquiry (the package you are interested in and the product it covers).",
        "Corrections from listed vendors are always free, and no payment can change a listing assessment or its price figures. Privacy questions about local preferences or the geo_hint cookie can go to the same address: include the browser and page involved so we can reproduce the issue."]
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
      ["Seedance 2.6 (720p / 1080p / 4K)", "¥1.5 / 3.7 / 6.0 per sec", "—", "¥1.50 – 6.00"],
      ["Seedance 2.6 Flash (720p / 1080p)", "¥0.6 / 1.2 per sec", "—", "¥0.60 – 1.20"],
      ["Muse Video 2 (720p, native audio)", "$0.08 (API)", "—", "¥0.54"],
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
      ["Veo 3.1 (Standard monthly)", "¥6.43/sec", "¥1,157", "¥2,893"],
      ["Seedance 2.6 (1080p, official API)", "¥3.7/sec", "¥666", "¥1,665"],
      ["Seedance 2.6 Flash (1080p, official API)", "¥1.2/sec", "¥216", "¥540"],
      ["Muse Video 2 (API, 720p)", "¥0.54/sec", "¥97", "¥243"]
    ]
  }
};
