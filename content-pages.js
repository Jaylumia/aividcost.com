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
      price: "Seedance 2.6（12-16 发布，12-18 上线 API）官方按秒计费：旗舰版 720p 约 $0.253/秒、1080p 约 $0.622/秒、4K 约 $1.011/秒；2.6 Flash 720p 约 $0.102/秒、1080p 约 $0.204/秒。海外 BytePlus 与国内火山引擎刊例换算后接近（国内固定刊例：旗舰版 ¥1.5 / ¥3.7 / ¥6.0 每秒，Flash ¥0.6 / ¥1.2 每秒），取消 480p。上一代 2.5 的公开口径约 $0.56/秒（¥3.74/秒）；HappyWan 480p 起 $0.05/秒，MAGI-2 1080p 约 $0.075/秒。核对于 2026-12-19。",
      where: [
        ["即梦 jimeng.jianying.com", "国内个人主要入口，注册送积分；2.6 已陆续上架"],
        ["火山引擎方舟 volcengine.com", "企业 / API 接入，2.6 API 12-18 上线，按量计费"],
        ["LibTV", "第三方工作台内可直接调用（2.6 限时优惠进行中）"],
        ["SkyReels", "作为其集成的引擎之一"]
      ],
      alt: "同价位对比：Kling 4.5 Preview（官方 API 480p 约 $0.065/秒起；全球订阅 $10/月起）、Veo 3.1（带音频 API 约 $0.40/秒）、HappyWan（480p 起 $0.05/秒，1080p $0.20/秒）、MAGI-2（1080p 约 $0.075/秒）。",
      faq: [
        ["Seedance 2.6 发布了吗？多少钱？", "已发布：2026-12-16 在火山引擎 FORCE 大会发布，12-18 上线 API。海外 BytePlus 口径：旗舰版 720p 约 $0.253/秒、1080p 约 $0.622/秒、4K 约 $1.011/秒；Flash 720p 约 $0.102/秒、1080p 约 $0.204/秒，取消 480p。国内火山引擎固定刊例为旗舰版 ¥1.5 / ¥3.7 / ¥6.0 每秒，Flash ¥0.6 / ¥1.2 每秒。"],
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
          ["海外 API（BytePlus / OpenRouter / Yotta / WaveSpeedAI / Revana 等渠道）", "约 $0.253 / $0.622 / $1.011 每秒（720p / 1080p / 4K）", "约 $0.102 / $0.204 每秒（720p / 1080p）"],
          ["480p", "已取消", "已取消"],
          ["编辑与续写", "支持视频编辑（Edit）与续写（Extend）", "支持视频编辑（Edit）与续写（Extend）"]
        ],
        changes: [
          "官方口径：指令遵循、长镜头一致性、高动态画面与多模态编辑较 2.5 全面提升。",
          "取消 480p：旗舰版 720p / 1080p / 4K，Flash 720p / 1080p。",
          "国内 API 刊例价与 2.5 系列持平；Flash 约为旗舰版的三分之一到六分之一。Flash 1080p（约 $0.204/秒）比旗舰版 720p（约 $0.253/秒）更便宜。",
          "含视频输入（编辑、续写）的任务会叠加输入视频的计费，账单高于纯文生视频。",
          "官方演示与媒体实测集中在人物情绪表演、复杂动作迁移与大规模场面调度。"
        ],
        episode: "按 1080p 官方刊例测算：旗舰版 ¥3.7/秒，3 分钟（180 秒）约 ¥666，按 2.5 次重试约 ¥1,665；2.6 Flash ¥1.2/秒，3 分钟约 ¥216，按 2.5 次重试约 ¥540。30 秒单条：旗舰版 1080p 约 ¥111，Flash 约 ¥36。",
        tips: [
          "先用 720p Flash 试镜与抽卡，定稿后再用旗舰版出 1080p 或 4K。",
          "纯生成任务按输出时长计费；编辑与续写含视频输入，费用更高。",
          "需要 4K、复杂参考或视频编辑选旗舰版；批量出稿、社交内容选 Flash。"
        ],
        sources: [
          ["BytePlus ModelArk（官方）", "旗舰版约 $0.253 / $0.622 / $1.011 每秒（720p / 1080p / 4K）；Flash 约 $0.102 / $0.204 每秒", "2026-12-19"],
          ["WaveSpeedAI（API 聚合）", "Seedance 2.6 Flash $0.072/秒；Seedance 2.6 $0.342/秒", "2026-12-31"],
          ["OpenRouter", "已列出路由；单秒价未在 2026-12-19 快照中抓到，结算页为准", "2026-12-19"],
          ["Yotta", "已列出路由；单秒价未在 2026-12-19 快照中抓到，结算页为准", "2026-12-19"],
          ["Revana", "已列出路由；单秒价未在 2026-12-19 快照中抓到，结算页为准", "2026-12-19"]
        ],
        faq: [
          ["Seedance 2.6 什么时候发布的？", "2026-12-16 在火山引擎 FORCE 原动力大会发布，12-18 上线火山引擎方舟 API 与 BytePlus ModelArk，即梦、Dreamina、剪映等入口陆续上架。"],
          ["Seedance 2.6 多少钱？", "海外 BytePlus 口径：旗舰版 720p 约 $0.253/秒、1080p 约 $0.622/秒、4K 约 $1.011/秒；2.6 Flash 720p 约 $0.102/秒、1080p 约 $0.204/秒，取消 480p。国内火山引擎固定刊例：旗舰版 ¥1.5 / ¥3.7 / ¥6.0 每秒，Flash ¥0.6 / ¥1.2 每秒。核对于 2026-12-19。"],
          ["Seedance 2.6 和 2.6 Flash 怎么选？", "需要原生 4K、更多参考素材（最多 50 个）或频繁做视频编辑，选旗舰版；批量出稿、快速试错，选 Flash。"],
          ["Seedance 2.6 和 2.5 有什么区别？", "官方口径为指令遵循、长镜头一致性、高动态画面与多模态编辑的提升；国内刊例价与 2.5 系列持平，并取消 480p 档位。"]
        ]
      },
      s25: {
        lead: "Seedance 2.5 是字节跳动 Seed 于 2026-07-31 发布的视频模型：单次最长 30 秒、最多 50 个参考、原生音画同步。2026-12-16 发布 2.6 后它退居上一代，但仍可通过官方 API 与部分第三方工作台调用。",
        apiNote: "API 接入：全球走 BytePlus ModelArk、国内走火山引擎方舟——与现在提供 2.6 的是同一套控制台，老项目可沿用既有模型 ID 与计费账号（以控制台是否仍开放 2.5 为准）。个人入口为即梦，第三方画布如 LibTV 也可调用。",
        tableHead: ["供应商 / 渠道", "模型与条件", "720p 文生视频 + 音频单价", "核验日期", "说明"],
        tableRows: [
          ["字节官方（火山引擎方舟 / BytePlus ModelArk）", "Seedance 2.5，720p 文生视频，原生音频", "约 $0.56/秒（按 token 计费，约 ¥3.74/秒换算）", "旧快照 2026-08-20 · 待复核", "旧刊例；2.6 已于 12-18 上线，2.5 退居上一代"],
          ["即梦（个人入口）", "Seedance 2.5，720p", "订阅积分制（约 $10.3/月起，725 积分）", "2026-12-19", "不公开 API 单秒价"],
          ["Runway（订阅积分）", "Seedance 2.5，720p", "含在 Pro / Max 套餐内，价格页未公开单条积分", "2026-12-19", "站内按 5 秒扣积分口径执行"],
          ["WaveSpeedAI（API 聚合）", "Seedance 2.5 系列", "未列出；当前在售 2.6 Flash $0.072/秒、2.6 $0.342/秒", "2026-12-31", "2.5 已下架或改名"],
          ["LibTV（第三方画布）", "Seedance 2.5", "促销期低至约 $0.03/秒（¥0.2/秒）", "2026-12-19", "面向个人画布，不是 API"]
        ],
        tableNote: "只列已确认来源；未公开 720p 音频单秒价的渠道如实标注，不做估算。2.6 的最新多渠道报价见 Seedance 2.6 页面。"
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
      price: "Seedance 2.6 (released Dec 16, API live Dec 18) is billed per second: flagship ~$0.253/s at 720p, ~$0.622/s at 1080p and ~$1.011/s at 4K; 2.6 Flash ~$0.102/s at 720p and ~$0.204/s at 1080p. The 480p tier is gone. On BytePlus ModelArk these rates approximate the China Volcengine list after conversion. Seedance 2.5 was publicly cited at about $0.56/s; HappyWan starts at $0.05/s (480p) and MAGI-2 is about $0.075/s at 1080p. Checked 2026-12-19.",
      where: [
        ["Jimeng (jimeng.jianying.com)", "Main consumer entry in China; sign-up credits; 2.6 rolling out"],
        ["Volcengine Ark (volcengine.com)", "Enterprise / API access; 2.6 API live Dec 18, pay as you go"],
        ["LibTV", "Callable inside the third-party canvas (2.6 promo running)"],
        ["SkyReels", "One of the engines it aggregates"]
      ],
      alt: "Same-budget options: Kling 4.5 Preview (official API from about $0.065/s at 480p; global subscription from $10/mo), Veo 3.1 with audio (~$0.40/s API), HappyWan (from $0.05/s at 480p, $0.20/s at 1080p), MAGI-2 (~$0.075/s at 1080p).",
      faq: [
        ["Is Seedance 2.6 out, and what does it cost?", "Yes. Released Dec 16, 2026 at the Volcengine FORCE conference; API live Dec 18. BytePlus rates: flagship ~$0.253/s (720p), ~$0.622/s (1080p), ~$1.011/s (4K); Flash ~$0.102/s (720p), ~$0.204/s (1080p); 480p removed."],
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
          ["Official API (BytePlus ModelArk)", "~$0.253 / $0.622 / $1.011 per sec (720p / 1080p / 4K)", "~$0.102 / $0.204 per sec (720p / 1080p)"],
          ["480p", "Removed", "Removed"],
          ["Edit & Extend", "Video editing (Edit) and continuation (Extend)", "Video editing (Edit) and continuation (Extend)"]
        ],
        changes: [
          "Official line: better instruction following, long-take consistency, high-motion scenes and multimodal editing than 2.5.",
          "480p removed: the flagship covers 720p / 1080p / 4K, Flash covers 720p / 1080p.",
          "Flash costs about one-third to one-sixth of the flagship. Flash at 1080p (~$0.204/s) is cheaper than the flagship at 720p (~$0.253/s).",
          "Tasks with video input (edit, extend) add input-video billing on top of the output, so those bills run higher than text-to-video.",
          "Official demos focus on character performance and complex action transfer, plus large-scale scene staging."
        ],
        episode: "At 1080p official rates: the flagship at ~$0.622/s costs about $111.96 for a 3-minute (180s) episode, or about $279.90 with 2.5× retries; Flash at ~$0.204/s costs about $36.72 per 3-minute episode, or about $91.80 with 2.5× retries. A 30s clip: about $18.66 on the flagship, about $6.12 on Flash. At 720p, Flash is ~$0.102/s (3-min ≈ $18.36) and the flagship ~$0.253/s (3-min ≈ $45.54).",
        tips: [
          "Draft and test with 720p Flash, then finish in 1080p or 4K on the flagship.",
          "Text or image generation is billed on output length; edit and extend include video input and cost more.",
          "Pick the flagship for 4K, heavy reference use or video editing; pick Flash for batch drafts and social content."
        ],
        sources: [
          ["BytePlus ModelArk (official)", "Flagship ~$0.253 / $0.622 / $1.011 per sec (720p / 1080p / 4K); Flash ~$0.102 / $0.204 per sec", "2026-12-19"],
          ["WaveSpeedAI (API aggregator)", "Seedance 2.6 Flash $0.072/s; Seedance 2.6 $0.342/s", "2026-12-31"],
          ["OpenRouter", "Route listed; per-second rate not captured in the 2026-12-19 snapshot — verify at checkout", "2026-12-19"],
          ["Yotta", "Route listed; per-second rate not captured in the 2026-12-19 snapshot — verify at checkout", "2026-12-19"],
          ["Revana", "Route listed; per-second rate not captured in the 2026-12-19 snapshot — verify at checkout", "2026-12-19"]
        ],
        faq: [
          ["When was Seedance 2.6 released?", "Announced Dec 16, 2026 at the Volcengine FORCE conference; the API opened Dec 18 on Volcengine Ark and BytePlus ModelArk, with Jimeng, Dreamina and CapCut rolling out access."],
          ["How much does Seedance 2.6 cost?", "BytePlus official rates: flagship ~$0.253/s (720p), ~$0.622/s (1080p), ~$1.011/s (4K); 2.6 Flash ~$0.102/s (720p), ~$0.204/s (1080p); 480p removed. Flash 1080p (~$0.204/s) is cheaper than flagship 720p (~$0.253/s). WaveSpeedAI lists Flash at $0.072/s and flagship at $0.342/s. Checked 2026-12-31."],
          ["Seedance 2.6 or 2.6 Flash?", "Pick the flagship for native 4K, up to 50 references or frequent video editing; pick Flash for batch drafts and fast iteration."],
          ["What changed from 2.5?", "Officially: better instruction following, long-take consistency, high-motion scenes and multimodal editing. China list prices are unchanged from the 2.5 series and the 480p tier is removed."]
        ]
      },
      s25: {
        lead: "Seedance 2.5 is ByteDance Seed's video model released Jul 31, 2026: up to 30s per generation, up to 50 references and native synchronized audio. After Seedance 2.6 launched on Dec 16 it became the previous generation, but it remains callable through official APIs and some partner canvases.",
        apiNote: "API access: BytePlus ModelArk globally and Volcengine Ark in China — the same consoles that now serve 2.6, so existing accounts and billing can be reused where 2.5 is still exposed (confirm the model ID in your console). Consumer access is through Jimeng; third-party canvases such as LibTV also call it.",
        tableHead: ["Supplier / route", "Model & setting", "Price at 720p T2V + audio", "Verified", "Note"],
        tableRows: [
          ["ByteDance official (Volcengine Ark / BytePlus ModelArk)", "Seedance 2.5, 720p text-to-video, native audio", "~$0.56/s (token-billed; converted from ~CNY 3.74/s at 6.7)", "Legacy snapshot 2026-08-20 · pending re-check", "Legacy list price; 2.6 went live Dec 18 and 2.5 is now the previous generation"],
          ["Jimeng (consumer app)", "Seedance 2.5, 720p", "Credit membership (from ~$10.3/mo for 725 credits)", "2026-12-19", "No public per-second API rate"],
          ["Runway (subscription credits)", "Seedance 2.5, 720p", "Included on Pro / Max; per-clip credit rate not published on the pricing page", "2026-12-19", "Billed in 5s increments in-app"],
          ["WaveSpeedAI (API aggregator)", "Seedance 2.5 family", "Not listed; current listings are Seedance 2.6 Flash $0.072/s and Seedance 2.6 $0.342/s", "2026-12-31", "2.5 delisted or renamed"],
          ["LibTV (third-party canvas)", "Seedance 2.5", "Promo from about $0.03/s (converted from CNY 0.2/s at 6.7)", "2026-12-19", "Consumer canvas, not an API"]
        ],
        tableNote: "Only confirmed sources are listed. Where a supplier does not publish a 720p-with-audio per-second rate it is marked as not published instead of estimated. For current multi-channel 2.6 rates see the Seedance 2.6 page."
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
      { id: "free-stack", name: "Zero-budget stack", tag: "First clip at $0", total: "$0 per episode (within free tiers)", time: "First clip: 1–2 hours",
        intro: "Everything on free credits: sign-up grants and daily free tiers are enough to finish one 30–60s sample.",
        steps: [["Script", "Expand with built-in tools or a free chat model", "$0"], ["Character sheets", "Jimeng: 260 sign-up credits", "$0"], ["Video", "Zhipu Qingying (basic free) → Hailuo AI (daily credits)", "$0"], ["Voice", "Built-in TTS, or ElevenLabs 10k free credits", "$0"], ["Edit", "CapCut free tier", "$0"]],
        warn: "Free tiers add watermarks or cap at 720p — check commercial terms before publishing; queues are long at peak." },
      { id: "indie-budget", name: "Indie budget stack", tag: "$15–30 / month", total: "≈$0.45–3 per episode", time: "2–4 hours per clip",
        intro: "One or two people paying subscriptions for reliable output: Kling for hero shots, Daydream or Xiaoyunque for script-to-episode shortcuts.",
        steps: [["Script / board", "Xiaoyunque ~$5.8/mo (1,200 credits) or Daydream from ~$4.3/mo", "$4.3–5.8 / mo"], ["Video", "Kling AI Standard $8.80/mo ($6.99 first month, 660 credits)", "~$8.8 / mo"], ["Voice", "Built-in, or Hailuo credits", "metered"], ["Edit", "CapCut", "free"]],
        warn: "Draft at 720p before spending credits at 1080p; credits reset monthly and do not roll over. CNY list prices converted at 1 USD = 6.7 CNY." },
      { id: "studio-pipeline", name: "Studio pipeline", tag: "Enterprise / quote", total: "Quoted by episode count and compute", time: "30–60 min per episode (vendor claim)",
        intro: "For serials and batch delivery: asset libraries, cross-episode consistency and team roles handled by a pipeline; finish in CapCut / Wondershare Filmora.",
        steps: [["Full-chain production", "Nami Drama Pipeline / Wondershare ReelMate / WorkRally / Chengxing Dream Factory", "custom quote"], ["Team seats", "AniShort (~$133–879/yr) or main/sub accounts of the above", "per seat"], ["Post", "CapCut / Filmora", "free+"]],
        warn: "Enterprise tiers publish no price list. Before signing confirm: episode cap, whether compute is metered separately, commercial export rights, data ownership." }
    ]
  },
  legal: {
    about: {
      zh: ["aividcost 收录 AI 视频与音频创作平台，共六类 94 家：视频生成模型、一站式 AI 剧 / 漫剧平台、工业级流水线、轻量成片、单点工具、AI 音频与音乐。发行与分账平台不予收录。", "仅收录可核验的信息：链接状态分三态（已核验 / 未检测 / 待核验），价格标注核对日期，每页写明「不适合谁」。不售卖排名，不接受付费修改评价。"],
      en: ["aividcost lists AI video and audio creation platforms — 94 tools across six layers: video models, all-in-one drama platforms, industrial pipelines, lightweight generators, single-step tools, and AI audio and music. Distribution and revenue-share platforms are deliberately excluded.", "We only claim what we can check: three-state links (verified / unchecked / pending), prices stamped with a check date, and an explicit not-for line on every page. We never sell ranking."]
    },
    privacy: {
      zh: ["本站不要求注册，不收集姓名、手机号等个人信息。", "本地存储：您选择的深浅色主题、语言偏好、已关闭的地区提示保存在浏览器的 localStorage 中，不上传服务器。", "访问日志与统计：托管服务商可能记录 IP、浏览器标识与访问时间，用于安全与匿名流量统计；如启用统计工具，仅用于匿名访问分析，不用于识别个人。", "第三方链接：点击官网或返佣链接会离开本站，对方的隐私政策适用。", "商务联系邮箱来件仅在处理合作事宜期间保留。如需查询或删除，可邮件联系。"],
      en: ["No account is required, and we do not collect personal information such as name or phone number.", "Local storage: theme choice, language preference and dismissed geo-banner live in your browser's localStorage and are never uploaded.", "Logs and analytics: the hosting provider may log IP, user agent and timestamps for security and aggregate traffic analysis. Any analytics we enable is anonymous and not used to identify individuals.", "Third-party links: clicking an official or affiliate link leaves this site; the destination's privacy policy applies.", "Business email is kept only while handling the enquiry. Write to us to request access or deletion."]
    },
    disclaimer: {
      zh: ["部分外链为联盟返佣链接（Affiliate）：通过此类链接访问或注册不会增加您的费用，本站可能获得佣金。所有推广位均标注「推广 / 赞助」；「推荐」排序会优先展示已合作工具，「最低价 / 最近更新」排序、核验状态与避坑内容保持独立。", "价格、免费额度、集数上限与分账政策可能随时调整；本站数据经人工核对并标注日期（汇率基准 1 USD = 6.7 CNY，仅用于比较），不构成购买或投资建议，请以官网为准。", "部分产品标为「待核验」或「未检测」：本站按实际情况标注，但不保证第三方平台的可用性、合法性或内容。", "本站不生成 AI 内容；若页面出现 AI 生成的示例画面，将按《人工智能生成合成内容标识办法》作显式标识。"],
      en: ["Some outbound links are affiliate links: they cost you nothing extra and we may earn a commission. Every paid placement is labeled Sponsored. The Recommended sort may place partner tools first; the Lowest price / Recently updated sorts, verification status and Watch out notes stay independent.", "Prices, free tiers, episode caps and revenue-share policies change at any time. Data is checked by hand and dated (FX baseline 1 USD = 6.7 CNY, for comparison only). Nothing here is purchase or investment advice — verify on the official site.", "Some products are marked Pending or Unchecked. We state what we know, but do not guarantee third-party availability, legality or content.", "We do not generate AI content. Any AI-generated sample imagery, if shown, will carry an explicit label per applicable labeling rules."]
    },
    contact: {
      zh: ["纠错、提交工具、商务合作、隐私请求，请发邮件至：hello@aividcost.com", "请注明页面 URL 与具体问题，便于定位。工作日回复。"],
      en: ["For corrections, tool submissions, partnerships or privacy requests, email hello@aividcost.com", "Please include the page URL and details. We reply on business days.",
        "What to send for each request: a dead link or price change (page URL, what is wrong, and the official source if you have it); a tool submission (product name, official website, one-line positioning and pricing model); a partnership or sponsorship enquiry (the package you are interested in and the product it covers).",
        "Corrections from listed vendors are always free, and no payment can change a listing assessment or its price figures. Privacy questions about local preferences or the geo_hint cookie can go to the same address: include the browser and page involved so we can reproduce the issue."]
    },
    submit: {
      zh: ["标准免费收录：提交后 3–7 个工作日核验上线；欢迎互挂 aividcost 核验徽章享优先审核。", "24h 极速核验：$19 一次性（约 ¥139），24 小时内完成官方定价与避坑卡核验上线，免挂徽章。", "首页顶部赞助位：$49/月（早鸟价约 ¥349/月），首屏双广告位独立曝光并标注 Sponsored。", "透明承诺：付费仅影响审核速度或广告位展示，不修改客观单价、避坑提示与客观价格排序；付费档提交后由 partners@aividcost.com 确认付款与排期。", "已收录平台认领：可要求更正数据或申请删除收录，均免费。"],
      en: ["Standard free listing: verified and published within 3–7 business days. Link an aividcost verification badge for priority review.", "24h fast-track verification: $19 one-time — official pricing and the watch-out card checked and live within 24 hours, no badge needed.", "Homepage hero sponsor slot: $49/mo early-bird — independent exposure in one of the two hero ad cards, labelled Sponsored.", "Transparency: payment only affects review speed or ad placement; it never changes published per-unit prices, watch-out notes or price-based sorting. After a paid submission, partners@aividcost.com confirms payment and scheduling.", "Claim an existing listing: request data corrections or removal, free of charge."]
    }
  },
  vs: {
    seedanceVsKling: {
      en: {
        title: "Seedance 2.5 vs Kling 4.5: pricing, output length and when to pick each",
        intro: "Seedance 2.5 and Kling 4.5 Preview are the two strongest Chinese video models right now, but they sell differently: Seedance is token-billed and expensive per second, Kling is subscription-first and cheaper per second via API.",
        rows: [
          ["Pricing", "≈$0.56/sec (token-billed; ~$17 for 30s; CNY 3.74/s at FX 6.7)", "Official API: <b>480p 0.42 Units/s (≈$0.065/s), 1080p 1.57 Units/s (≈$0.242/s)</b> at $500/3,250 Units; no 720p tier; Draft to Video drafts at 480p. Global from $10/mo; third-party 1080p route spot check $0.246/s", "Flash ~$0.102/s (720p), ~$0.204/s (1080p); Flagship ~$0.253 / $0.622 / $1.011/s (720p / 1080p / 4K)"],
          ["Single-shot length", "Up to 30s", "45s (4.5 Preview); 30s native + extension on 4.0", "4–30s; 480p removed"],
          ["Multi-shot storytelling", "Native multi-shot with synchronous audio in one pass", "Best single-take camera moves; multi-shot via storyboard", "Native multi-shot with reference-to-video and editing"],
          ["Audio / dialogue", "Native audio, wide language set", "Dozens of languages and dialects, lip-sync; 16k-token prompts", "Native synchronized audio and dialogue"],
          ["Entry route", "Jimeng / Volcengine Ark / LibTV", "klingai.com membership, direct or API", "Jimeng / BytePlus ModelArk / Volcengine Ark"],
          ["Best for", "Multi-shot scenes with dialogue, storyboard previz", "Long takes, action, follow/orbit shots, export dialogue", "New productions needing 1080p Flash or native 4K Flagship"]
        ],
        verdict: "Choose Seedance when a single generation must contain shots and dialogue. Choose Kling when you need long continuous action or the lowest cost per shot; at API rates Kling is roughly one-third to one-fifth the price. Inside Kling itself, 4.5 Preview wins on the 45s take and 480p Draft to Video drafts (0.42 Units/s), while 4.0 is the fallback for 720p, 4K and Reference-to-Video. Checked 2027-01-01."
      }
    },
    runwayAlternatives: {
      en: {
        title: "Cheaper Runway alternatives in 2026: 10s / 30s / 3-min cost comparison",
        h1: "Cheaper Runway alternatives (2026): cost at 10s, 30s and 3 minutes",
        lead: "Runway Gen-4.5 costs $0.288/s on the Standard plan ($0.096/s on Max annual, $0.12/s on the Runway Dev API). A 3-minute video therefore costs $51.84 on Standard, $21.60 on the Dev API and $17.28 on Max annual. Direct routes go lower: Kling 4.5 Preview from $0.065/s (480p), Seedance 2.6 Flash ~$0.102/s (720p), HappyWan from $0.05/s (480p, $0.20/s at 1080p) and MAGI-2 ~$0.075/s (1080p). Runway still wins when you need frame-level editing: Aleph 2.0 is billed at 28 credits/s.",
        costHead: ["Route", "USD/sec", "10s", "30s", "180s (3 min)", "vs Runway Standard at 180s"],
        costRows: [
          ["Runway Gen-4.5 — Standard monthly", "$0.288", "$2.88", "$8.64", "$51.84", "Baseline"],
          ["Runway Gen-4.5 — Max annual", "$0.096", "$0.96", "$2.88", "$17.28", "−67%"],
          ["Runway Gen-4.5 — Runway Dev API", "$0.12", "$1.20", "$3.60", "$21.60", "−58%"],
          ["Kling 4.5 Preview — official API (480p)", "$0.065", "$0.65", "$1.95", "$11.70", "−77%"],
          ["Kling 4.5 Preview — official API (1080p)", "$0.242", "$2.42", "$7.26", "$43.56", "−16%"],
          ["Kling 4.5 Preview via Runway credits (1080p)", "$0.590", "$5.90", "$17.70", "$106.20", "+105%"],
          ["Seedance 2.6 via Runway credits (720p)", "$0.768", "$7.68", "$23.04", "$138.24", "+167%"],
          ["Seedance 2.6 Flash — direct API (720p)", "~$0.102", "$1.02", "$3.06", "$18.36", "−65%"],
          ["Seedance 2.6 flagship — direct API (720p)", "~$0.253", "$2.53", "$7.59", "$45.54", "−12%"],
          ["HappyWan — official API (1080p)", "$0.20", "$2.00", "$6.00", "$36.00", "−31%"],
          ["MAGI-2 — API (1080p)", "~$0.075", "$0.75", "$2.25", "$13.50", "−74%"]
        ],
        costNote: "All figures at 1× ideal length; multiply by 2.5 for a realistic retry budget. Runway credit routing works out at $0.024 per credit on Standard ($15 for 625 credits): Kling 4.5 Preview 1080p uses 123 credits per 5s (24.6 credits/s); Seedance 2.6 720p uses 128 credits per 4s (32 credits/s). Direct API rates checked 2026-12-19.",
        qualityHead: ["Dimension", "Runway Gen-4.5", "Kling 4.5 Preview", "Seedance 2.6", "HappyWan"],
        qualityRows: [
          ["Camera & motion control", "Strong; frame-level direction and Aleph 2.0 edits", "Long single takes (45s), follow/orbit moves, 10 keyframes", "Multi-shot camera language inside one generation; up to 50 references", "Motion transfer and all-round references; 45s output"],
          ["Multi-shot narrative", "Storyboard-driven; shots are stitched separately", "Multi-shot via storyboard; 16k-token prompts, dozens of languages and dialects", "Native multi-shot with dialogue in one pass", "Single long take; scene changes via references"],
          ["Physics & consistency", "High on cinematic shots; repeated takes vary", "Stable characters and action; sample mode (480p preview → 1080p)", "Better long-take consistency than 2.5; native 4K on the flagship", "Strong reference adherence with up to 70 multimodal references"],
          ["Native audio", "Music, voice and sound effects generated in the plan", "Dialogue, lip-sync and dialects built in", "Native audio in the same pass", "Native audio with video"]
        ],
        qualityNote: "Qualitative comparison from vendor specs and published reviews, checked 2026-12-19; test on your own shots before committing a production budget.",
        editHead: ["Editing capability", "Runway", "Kling 4.5 Preview", "Seedance 2.6", "HappyWan"],
        editRows: [
          ["Frame-level video editing", "Aleph 2.0: 28 credits/s → $0.672/s Standard, $0.224/s Max annual", "Not included in Preview", "Video Edit with multimodal references", "Video editing supported per API listing"],
          ["Local redraw / region edit", "Aleph 2.0 frame-level edit", "Not included in Preview", "Video Edit with multimodal references", "Video edit per API listing"],
          ["First / last frame control", "Yes, image-to-video", "Yes; 10 keyframes", "Yes, first/last frame with references", "Yes"],
          ["Extend / continue", "Clip extension", "45s single pass on 4.5 Preview; 30s + extension on 4.0", "Edit and Extend on 4–30s clips", "Up to 45s single pass"],
          ["Performance / motion transfer", "Act-Two performance capture", "Motion references", "Up to 50 multimodal references (30 images + 10 videos + 10 audios)", "Motion transfer"]
        ],
        editNote: "Kling 4.5 Preview does not include Reference-to-Video and has no 720p or 4K tier — use Kling 4.0 or another model when you need those.",
        scenarioHead: ["If you are…", "Stay or move", "Why"],
        scenarioRows: [
          ["Editing frames, replacing performances, or putting 5+ models on one bill", "Stay on Runway", "Aleph 2.0 at 28 credits/s and Act-Two are not matched by cheaper APIs, and Standard at $15/mo is the cheapest way in."],
          ["Rendering one model at volume", "Go direct to the model API", "Kling 4.5 Preview 480p is $0.065/s vs $0.590/s through Runway credits; Seedance 2.6 Flash 720p is ~$0.102/s vs $0.768/s routed."],
          ["Winning on the lowest 1080p bill", "HappyWan or MAGI-2", "HappyWan is $0.20/s at 1080p and MAGI-2 ~$0.075/s — both below Runway Max annual ($0.096/s) and far below Standard ($0.288/s)."],
          ["Wanting many models on one small subscription", "Aggregators and low-cost subscriptions", "Runway Standard ($15), Krea ($9), Pika ($10) and Pollo ($15) bundle several models; check credits per second before committing."]
        ],
        verdict: "If you need frame-level editing and a multi-model bill, Runway stays worth $15/mo. If you generate at volume on one model, go direct: Kling 4.5 Preview 480p ($0.065/s), Seedance 2.6 Flash 720p (~$0.102/s), HappyWan ($0.05–$0.20/s) and MAGI-2 (~$0.075/s) all beat Runway's routed credit rates."
      }
    }
  },
  pricingEn: {
    h1: "How much does it cost to make an AI video? (2026 pricing)",
    lead: "Short answer: at published 2026 rates a 10-second AI video costs about $0.50–$10, 30 seconds about $1.50–$30 and a 3-minute episode about $9–$182 at 1× ideal length. Real budgets need a 2.5× retry multiplier. This page separates official per-second API rates, third-party router markups and monthly subscription credits so the numbers are not mixed.",
    fx: "All figures in USD. Where an official rate is quoted in CNY it is converted at 1 USD = 6.7 CNY for comparison only. Checked 2026-12-19.",
    answerHead: ["Length", "Cheapest route (1× ideal)", "Typical route (1× ideal)", "Premium route (1× ideal)", "Realistic with 2.5× retries"],
    answerRows: [
      ["10 seconds", "$0.50 (HappyWan 480p, $0.05/s)", "$1.00–$2.50 (Flash 720p → flagship 720p)", "$6.20–$10.10 (flagship 1080p → 4K)", "$1.25–$25.25"],
      ["30 seconds", "$1.50", "$3.00–$7.50", "$18.70–$30.30", "$3.75–$75.75"],
      ["3 minutes (180s)", "$9.00", "$18.00–$45.50", "$112.00–$182.00", "$22.50–$455.00"]
    ],
    variables: [
      ["Resolution", "480p to 4K can move the per-second rate 10–20×: HappyWan is $0.05/s at 480p and $0.20/s at 1080p; Seedance 2.6 Flash 720p is ~$0.102/s while the flagship 4K tier is ~$1.011/s."],
      ["Native audio", "Models that generate synchronized audio in the same pass price it in (HappyWan, Seedance 2.6, Kling 4.5 Preview). Silent pipelines can use cheaper tiers and add TTS separately."],
      ["API per second vs subscription credits", "Pay-as-you-go APIs bill output seconds only. Subscriptions meter credits (Runway Gen-4.5 = 12 credits/s; Kling 4.5 Preview = 4 credits/s at 480p, 15 credits/s at 1080p) and leftover credits usually reset each cycle."],
      ["Retry multiplier", "Generation is stochastic. Budget 2.5× the ideal length: a 3-minute episode is 180s ideal but 450s billed at 2.5×, and the same multiplier applies to every route below."]
    ],
    officialHead: ["Model", "Official route", "Resolution & rate (USD/s)", "Notes · checked"],
    officialRows: [
      ["Wan 3.0 (Alibaba Model Studio)", "Singapore — Standard", "$0.05 / $0.10 / $0.20 (480p / 720p / 1080p)", "Hosted API, not open weights; input video billed; Prime tier $0.068 / $0.14 / $0.28; US East and Beijing lower · 2026-12-19"],
      ["HappyWan (Alibaba)", "Singapore — Standard", "$0.05 / $0.10 / $0.20 (480p / 720p / 1080p)", "Launched 2026-12-07; up to 45s clips; input video billed · 2026-12-19"],
      ["Seedance 2.6 flagship (BytePlus ModelArk)", "Global API", "~$0.253 (720p) / ~$0.622 (1080p) / ~$1.011 (4K)", "480p removed; 4–30s with native audio · 2026-12-19"],
      ["Seedance 2.6 Flash (BytePlus ModelArk)", "Global API", "~$0.102 (720p) / ~$0.204 (1080p)", "Flash 1080p costs less than flagship 720p · 2026-12-19"],
      ["Kling 4.5 Preview (official Kling API)", "Units per second", "480p 0.42 Units/s ≈ $0.065 · 1080p 1.57 Units/s ≈ $0.242", "Package 1: $500 / 3,250 Units ≈ $0.15386/Unit; no input video · 2026-12-19"],
      ["Runway Gen-4.5 (Runway Dev API)", "$0.01 per credit", "$0.12 (12 credits/s)", "60 credits per 5s; same credit rate as the Standard plan · 2026-12-19"],
      ["Veo 3.1 with audio (Gemini API)", "Pay-as-you-go", "$0.40", "Audio-native model; confirm tier pricing in Google AI Studio · 2026-12-19"],
      ["MAGI-2 (Sand.ai API)", "1080p flat", "~$0.075 (converted at 1 USD = 6.7 CNY)", "30s 1080p with audio; open weights planned · 2026-12-19"],
      ["Muse Video 2 (Meta API)", "Pay-as-you-go", "$0.08 (720p, native audio)", "4–30s; input video is billed too · 2026-12-19"]
    ],
    routerHead: ["Platform", "Model", "Price", "Versus official", "Checked"],
    routerRows: [
      ["Runway (credit routing, Standard plan)", "Kling 4.5 Preview 1080p", "123 credits/5s = 24.6 credits/s → $0.590/s at $0.024/credit", "~2.4× the $0.242/s direct API", "2026-12-19"],
      ["Runway (credit routing, Standard plan)", "Seedance 2.6 720p", "128 credits/4s = 32 credits/s → $0.768/s", "~3.0× the ~$0.253/s BytePlus rate", "2026-12-19"],
      ["WaveSpeedAI (API aggregator)", "Seedance 2.6 Flash / Seedance 2.6", "$0.072/s (Flash) · $0.342/s (flagship)", "Flash -29% · flagship +35% vs official 720p (BytePlus $0.102 / $0.253)", "2026-12-31"],
      ["Pollo AI (subscription aggregator)", "Seedance 2.6, HappyWan, Kling (promo pricing)", "Lite $15/mo (annual $12) for 400 credits · Pro $29/mo 800 · Ultra $129/mo 5,000", "Credits reset each cycle and do not roll over", "2026-12-19"],
      ["Krea (subscription units)", "Seedance 2.6, Kling 4.5 Preview", "Basic $9/mo 5,000 units · Pro $42/mo 20,000 units", "Unit-based; per-second cost varies by model", "2026-12-19"]
    ],
    subHead: ["Plan", "Monthly price", "Credits included", "Output at that rate", "Cost per 10s", "Commercial use", "Rollover"],
    subRows: [
      ["Runway Standard", "$15", "625 credits", "~52s Gen-4.5 (12 credits/s)", "$2.88", "Yes", "No rollover"],
      ["Runway Pro", "$35", "2,250 credits", "~187s Gen-4.5", "$1.56", "Yes", "No rollover; Max rolls 1 month"],
      ["Runway Max", "$95 ($76 annual)", "9,500 credits", "~791s Gen-4.5", "$1.20 monthly · $0.96 annual", "Yes", "Unused credits roll 1 month"],
      ["Kling 4.5 Preview — Global Pro (kling.ai)", "$37", "3,000 credits", "480p 4 credits/s → 750s · 1080p 15 credits/s → 200s", "480p $0.49 · 1080p $1.85", "Yes", "Resets each cycle"],
      ["Pika Starter", "$10 (annual $8)", "600 credits", "~5 Seedance clips (~25s)", "~$4.00", "Yes on paid plans", "Resets each cycle"]
    ],
    subNote: "Kling 4.5 Preview on the global site starts at the Standard plan ($10/mo); Pro is $37/mo for 3,000 credits. Subscription cost per 10s is computed from the plan's effective price per credit; actual credit burn varies by model and resolution.",
    ways: [
      ["Draft cheap, finish expensive", "Lock prompt, camera and character at 720p on Seedance 2.6 Flash (~$0.102/s) or HappyWan 480p ($0.05/s), then render only the approved shots at 1080p or 4K. A 3-minute draft at $0.102/s costs ≈$18.36 versus ≈$112 on the flagship 1080p tier."],
      ["Find the API versus subscription crossover", "Runway Standard is $15 for 625 credits ≈ 52s of Gen-4.5 ($0.288/s). Below roughly 52s a month, pay-as-you-go beats it: the Runway Dev API at $0.12/s buys ~125s for $15. At volume, subscriptions win: Runway Max annual works out to $0.096/s and Kling 4.5 Preview Global Pro to $0.049/s at 480p."],
      ["Stop paying for retries", "At 2.5× retries a $9 3-minute clip becomes $22.50 and a $112 clip becomes $280. Lock camera moves, references and first/last frames before 1080p or 4K renders, prefer Flash tiers for exploratory shots, and avoid re-rolling the whole clip when one shot is wrong."]
    ],
    faq: [
      ["How much does it cost to make an AI video?", "At 2026 published rates a 10-second AI video costs about $0.50–$10, 30 seconds about $1.50–$30 and a 3-minute (180s) episode about $9–$182 at 1× ideal length. With a 2.5× retry multiplier the ranges become roughly $1.25–$25, $3.75–$76 and $22.50–$455."],
      ["What is the cheapest AI video API?", "At standard published rates, Alibaba's HappyWan 480p and Wan 3.0 480p at $0.05/s (Singapore) are the lowest. MAGI-2 1080p is about $0.075/s and Seedance 2.6 Flash 720p about $0.102/s."],
      ["What is the cheapest way to make AI videos?", "Draft at 480p or 720p on the cheapest model, keep retries low, and pay for 1080p or 4K only on final shots. Under roughly one minute of output a month, pay-as-you-go APIs beat subscriptions; above that, subscription credit plans reduce the per-second cost."],
      ["What is the best low-cost AI video generator?", "For the lowest per-second API rate, HappyWan / Wan 3.0 at $0.05/s (480p) and MAGI-2 at ~$0.075/s (1080p). For quality per dollar with native audio, Seedance 2.6 Flash at ~$0.102/s (720p). If you need frame-level editing, Runway Standard at $15/mo is the cheapest entry."]
    ]
  }
};
