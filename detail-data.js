/**
 * 16 个深度详情页的编辑字段。
 * 按品牌搜索量选取：国内为即梦、可灵、智谱清影、通义万相、Vidu、PixVerse、SkyReels、海螺；
 * 海外为 Runway、HeyGen、ElevenLabs、Higgsfield（全球流量头部）。
 * 其余 58 家仅保留首页卡片，不建独立页面。
 */
window.DETAIL = {
  "即梦": {
    slug: "jimeng",
    models: "Seedance 2.5 / Seedream（图像）",
    cap: "单次 30 秒",
    cons: "角色一致性强 · 智能画布 · 与剪映工作流直连",
    fit: "电影质感短片、多镜头故事、分镜预演、抖音及短视频创作",
    notFor: "一季数十集的连载（额度不足）；需要跨集资产管理的团队",
    note: "jimeng.jianying.com。2026 年一季度月活 1352.5 万、下载量 558.9 万。2026 年 12 月会员分四档：基础 69 元/月（725 积分）、标准 199 元/月（2,210 积分）、高级 998 元/月（12,320 积分）、超级 4,299 元/月（54,600 积分）；基础与标准档含 Seedance 2.0 Fast / Mini 限时无限生成；年付首年有折扣。Seedance 高峰期排队可达数十小时。"
  },
  "可灵 AI": {
    slug: "kling-ai",
    models: "Kling 4.5 Preview / Kling 4.0 / Kling Image 4.0",
    cap: "4.5 Preview 单次 45 秒；4.0 原生 30 秒，可续写",
    cons: "15 项多模态参考 · 10 张关键帧 · 口型同步 · 16000 token 提示词",
    fit: "长镜头、跟拍环绕、动作戏、广告；短剧出海的多语种对白",
    notFor: "需要跨集成片管理；要求纯本地部署",
    note: "klingai.com。4.5 Preview 于 2026-12-14 发布：45 秒直出、数十种语言与方言、新增样片模式（先以 480p 验证创意，再输出 1080p）。4.0 于 2026-10-15 全量上线。全球用户超过 4500 万。会员分四档：黄金 58 元、铂金 234 元、钻石 586 元、黑钻 4,049 元每月。"
  },
  "智谱清影": {
    slug: "zhipu-qingying",
    models: "自研视频模型（清影）",
    cap: "短片",
    cons: "基础生成为主，指令理解中规中矩",
    fit: "零成本试用、轻量生成",
    notFor: "需要强一致性与多集连载的项目",
    note: "chatglm.cn。基础视频生成功能免费开放，可作为零成本起点。能力偏基础，不适合作为主生产线。"
  },
  "通义万相": {
    slug: "tongyi-wanxiang",
    models: "Wan 3.0 / HappyWan",
    cap: "Wan 3.0 最长 30 秒；HappyWan 最长 45 秒",
    cons: "全能参考 · 动作迁移 · 视频编辑 · 支持私有化",
    fit: "电商、企业营销、需要接入 API 或私有化部署的团队",
    notFor: "希望点击即出片的零基础用户",
    note: "tongyi.aliyun.com。接口开放，支持私有化部署。HappyWan（2026-12-08 发布）支持 45 秒直出、70 组全模态参考，API 价格为 480p 0.3 元 / 720p 0.6 元 / 1080p 1.2 元每秒。"
  },
  "Vidu": {
    slug: "vidu",
    models: "Vidu Q4 / S2",
    cap: "约 16 秒，2K / 4K",
    cons: "15 张参考图 + 3 段参考音频 · 多主体一致性",
    fit: "人物演绎、镜头语言、动漫风内容",
    notFor: "工业化批量生产（更适合嵌入既有工作流）",
    note: "vidu.cn。参考生视频是主要能力，首尾帧控制较细。S2 支持数字人与实时编辑。"
  },
  "PixVerse": {
    slug: "pixverse",
    models: "V6 / C1 / R2",
    cap: "数秒级",
    cons: "模板特效 · Canvas 节点 · CLI",
    fit: "社媒特效、节点工作流、批量脚本",
    notFor: "需要中文剧本理解与多集管理的长内容",
    note: "pixverse.ai。三条模型线，另提供 CLI 与 Canvas 节点画布，适合工程化调用。"
  },
  "SkyReels": {
    slug: "skyreels",
    models: "SkyReels-V4",
    cap: "1080p / 32fps",
    cons: "音画同出 · 数字人 · AI 音乐",
    fit: "专业团队、画质优先、出海内容",
    notFor: "需要现成剧集工作流的用户",
    note: "skyreels.ai。集成 Veo 3.1、Sora 2、可灵、Seedance 等引擎，曾开源国内首个面向 AI 短剧的 V1。配套海外分发平台 DramaWave。"
  },
  "海螺 AI": {
    slug: "hailuo-ai",
    models: "MiniMax H3（已开源）",
    cap: "4–15 秒 / 24fps",
    cons: "12 项参考 · 原生双声道立体声 · 口型贴合",
    fit: "口型、台词与音色一体输出；风格化氛围片",
    notFor: "需要单条长叙事时长的项目",
    note: "hailuoai.com。H3 于 2026-07-31 发布、8 月开源。文本、图片、视频与音频处于同一上下文，可用自然语言修改角色、背景、台词与音色。会员按贝壳计费：基础 105 元/月（限时 55 元，1,000 贝壳）、标准 385 元/月（限时 196 元，4,500 贝壳）、大师 799 元/月（限时 463 元，10,000 贝壳）。"
  },
  "Runway": {
    slug: "runway",
    models: "Gen-4.5 / Aleph 2.0 / Act-Two",
    cap: "Standard 625 积分/月（约 10 条 5 秒 Gen-4.5）",
    cons: "帧级编辑 · 表演捕捉 · 多模型聚合",
    fit: "剪辑控制、电影感生成、需要多模型统一账单的团队",
    notFor: "只用单一模型、对价格敏感的个人",
    note: "runwayml.com。Standard $15（625 积分）/ Pro $35（2,250）/ Max $95（9,500），年付 $12 / $28 / $76。Gen-4.5 每 5 秒 60 积分；Aleph 2.0 每 5 秒 140 积分；Kling 4.0 1080p 每 5 秒 118 积分。平台另接入 Seedance 2.5、HappyWan、Nano Banana Pro，并提供 App Studio、Runway Ads 与 MCP。口碑：Gen-4.5 的画面上限获普遍认可，Aleph 帧级编辑被视为核心优势；常见抱怨集中在积分消耗快、高峰时段排队与客服响应慢。"
  },
  "HeyGen": {
    slug: "heygen",
    models: "数字人与口播",
    cap: "Free 每月 3 条带水印",
    cons: "多语言配音 · 形象克隆",
    fit: "口播、出海投放、企业培训",
    notFor: "剧情向、漫剧向创作",
    note: "heygen.com。Creator $29（600 积分）/ Pro $49（1,000 积分）/ Business $149（1,500 积分，另加席位 $20）；支持 175+ 语言与方言，Pro 档起可用 Seedance 2.5、Veo 3.1 与 4K 导出。人脸与声音克隆需注意授权合规。口碑：175+ 语言口型翻译是最受认可的卖点；Creator 档口型翻译每分钟扣 6–10 积分，批量本地化需 Pro 档以上。"
  },
  "ElevenLabs": {
    slug: "elevenlabs",
    models: "TTS 29+ 语言 / 配音 / 音效 / 音乐",
    cap: "Free 每月 10,000 积分",
    cons: "声音克隆 · 重对口型配音",
    fit: "配音、多语言本地化、有声内容",
    notFor: "画面生成（它并非视频模型）",
    note: "elevenlabs.io。Starter $6（30k 积分）/ Creator $22（121k）/ Pro $99（600k）/ Scale $299（1.8M）/ Business $990（6M）。平台已扩展至音乐、音效与配音工作室；音质是行业参照标准。口碑：G2 评分 4.7/5（500 余条评论），英语语音自然度在多家横评中列第一；配音按输出语言分别计费，10 分钟视频译成三种语言按 30 分钟额度扣。"
  },
  "Higgsfield": {
    slug: "higgsfield",
    models: "30+ 模型（Cinema Studio 4.0 / Soul ID 等）",
    cap: "按积分",
    cons: "人设一致 · 运镜预设 · 口型",
    fit: "广告与短片、需要在一个账单内使用多家模型",
    notFor: "只关注单一模型最低价的用户",
    note: "higgsfield.ai。2026 年 12 月档位：Basic $9/月（120 积分，年付）、Plus $49/月或年付 $25（1,000 积分）、Ultra $129/月或年付 $45（3,000 积分）。2026 年 3 月全球 AI 视频生成站流量榜第一（2471 万/月）。口碑：Soul ID 锁人设与 Marketing Studio（1,500+ 广告模板）是主要卖点；Cinema Studio 4.0 等高端模型积分消耗较快。"
  }
,
  "WaveSpeedAI": {
    slug: "wavespeed-ai",
    models: "Wan 3.0 / MAGI-2 / Seedance 2.6 / Seedance 2.6 Flash",
    cap: "按模型而定（单次 4–30 秒）",
    cons: "按秒 API 计费 · 一个密钥调用多家模型 · 免注册免费工具",
    fit: "开发者与团队批量调用视频模型、按量付费、做产品集成",
    notFor: "需要完整时间线剪辑与剧集管理的一站式团队",
    note: "wavespeed.ai。按秒 API 计费：Wan 3.0 $0.045/秒、MAGI-2 $0.08/秒、Seedance 2.6 Flash $0.144/秒、Seedance 2.6 $0.342/秒，无需订阅；站内另有免注册免费工具可直接试用。"
  },
  "OpenArt": {
    slug: "openart",
    models: "多模型视频与图像生成",
    cap: "按模型 / 积分",
    cons: "图像 + 视频一体 · 多模型同平台 · 分档订阅",
    fit: "个人创作者、图像与视频混合生产、想先用 Free 档试用的用户",
    notFor: "只关注最低单秒 API 价格的开发者；停留在 Starter 档却需要商用授权的用户",
    note: "openart.ai。Free 可试用；订阅 Starter $14/月、Plus $34/月、Pro $56/月、Wonder $240/月。注意：Starter 不含商用授权，商用与加购积分需 Plus 起；未用完积分周期结束清零。"
  },
  "getimg.ai": {
    slug: "getimg-ai",
    models: "Veo 3.1 / Kling / Seedance / Wan / MiniMax H3",
    cap: "按模型 / 积分",
    cons: "图像起家的全模型工作台 · 多模型同平台",
    fit: "图像与视频混合工作流、需要多模型对比的用户",
    notFor: "只想用 Entry 低价解锁全部模型的用户；需要剧本到成片时间线的团队",
    note: "getimg.ai。订阅 Entry $15/月、Core $35/月、Plus $79/月、Ultra $199/月，支持 Veo 3.1、Kling、Seedance、Wan、MiniMax H3。注意：Entry 仅含部分精选模型，全模型池从 Core $35/月 起。"
  },
  "Creatify": {
    slug: "creatify",
    models: "电商 URL 转 UGC 口播广告",
    cap: "常见 15 秒广告，约耗 5 积分",
    cons: "商品链接转口播视频 · UGC 模板 · 多语种配音",
    fit: "电商投放、效果广告批量口播素材",
    notFor: "剧情短剧、漫剧等叙事内容",
    note: "creatify.ai。Free 档每月 10 积分；订阅 Starter $15/月、Pro $55/月、Ultra $95/月、Business $195/月起。15 秒广告约耗 5 积分。聚焦电商 URL 转 UGC 口播广告，不适合剧情漫剧。"
  }
};
