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
    note: "pixverse.ai。三条模型线，另提供 CLI 与 Canvas 节点画布，适合工程化调用。订阅：Standard $10/月（年付 $8，1,200 积分）、Pro $30/月（年付 $24，6,000 积分）、Premium $60/月（年付 $48，15,000 积分）、Ultra $199（划线 $249；年付 $149，25,000 积分）；Free 每日赠送积分、输出 540p 带水印。"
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
    models: "MiniMax H3 / H3-Max / H3-Lite（H3 已开源）；Hailuo 2.3 / 2.3 Fast",
    cap: "H3 4–15 秒 / 24fps；2.3 Fast 按 6 秒 / 10 秒条计费",
    cons: "12 项参考 · 原生双声道立体声 · 口型贴合 · 前 5 张参考图免费 · 音频输入免费",
    fit: "口型、台词与音色一体输出；风格化氛围片；按秒可控的 API 批量生成",
    notFor: "需要单条长叙事时长、或需要永久免费 API 档的项目",
    note: "hailuoai.com。H3 于 2026-07-31 发布、8 月开源。文本、图片、视频与音频处于同一上下文，可用自然语言修改角色、背景、台词与音色。H3 家族 API 按美元每秒计费：H3 768p $0.08/秒、2K $0.13/秒；H3-Max 480p $0.05/秒；H3-Lite 480p $0.025/秒、768p $0.04/秒。Hailuo 2.3 Fast 按条计费（768p 6 秒 $0.19、10 秒 $0.32），不是按秒线性折算。输入规则：前 5 张参考图免费、音频输入免费，视频输入按输出分辨率每秒同价计费。国内会员另按人民币贝壳计费：基础 105 元/月（限时 55 元，1,000 贝壳）、标准 385 元/月（限时 196 元，4,500 贝壳）、大师 799 元/月（限时 463 元，10,000 贝壳），与美元 API 价是两套口径，核对日期 2027-01-01。"
  },
  "Runway": {
    slug: "runway",
    models: "Gen-4.5 / Aleph 2.0 / Act-Two",
    cap: "Standard 625 积分/月（约 10 条 5 秒 Gen-4.5）",
    cons: "帧级编辑 · 表演捕捉 · 多模型聚合",
    fit: "剪辑控制、电影感生成、需要多模型统一账单的团队",
    notFor: "只用单一模型、对价格敏感的个人",
    note: "runwayml.com。Standard $15（625 积分）/ Pro $35（2,250）/ Max $95（9,500），年付 $12 / $28 / $76。Gen-4.5 每 5 秒 60 积分；Aleph 2.0 每 5 秒 140 积分；Kling 4.5 Preview 1080p 每 5 秒 123 积分；Seedance 2.6 720p 每 4 秒 128 积分。平台另接入 HappyWan、Seedream 5.5、GPT Image 2.6、Nano Banana 3，并提供 App Studio、Runway Ads 与 MCP。口碑：Gen-4.5 的画面上限获普遍认可，Aleph 帧级编辑被视为核心优势；常见抱怨集中在积分消耗快、高峰时段排队与客服响应慢。"
  },
  "AKOOL": {
    slug: "akool",
    models: "内置数字人/换脸 + Seedance 2.6 / 2.6 Flash、Kling 4.5 Preview、PixVerse V6/V7、Wan 3.0、MAGI-2",
    cap: "Free 720p 10 分钟；付费档最高 16K / 按积分与席位",
    cons: "实时/工作室数字人 · 换脸 · 155+ 语种口型同步翻译 · 多模型工作台",
    fit: "出海口播、数字人换脸、多语种视频翻译与需要多模型对比的团队",
    notFor: "只做单一模型最低单价、或需要免费商用的个人创作者",
    note: "akool.com。所有付费档按席位计费：Starter $12/席位/月（200 积分，1080p，去水印）；Pro $30/席位/月（年付 $21，600 积分，4K，部分模型 Unlimited Mode）；Pro Max $59/席位/月（年付 $41.30，1,200 积分，8K，解锁 API）；Business $249/席位/月（年付 $174.30，6,000 积分，16K，商用授权自此档起步）；Enterprise 定制（积分永不过期）。Free $0 档全屏水印、慢速队列、720p 10 分钟、实时数字人/换脸各 5 分钟、TTS 总计 5 次，无商用、无 API。核对于 2026-12-30。"
  },
  "HeyGen": {
    slug: "heygen",
    models: "数字人与口播",
    cap: "Free 每月 3 条带水印",
    cons: "多语言配音 · 形象克隆",
    fit: "口播、出海投放、企业培训",
    notFor: "剧情向、漫剧向创作",
    note: "heygen.com。Creator $29（600 积分）/ Pro $49（1,000 积分）/ Business $149（1,500 积分，另加席位 $20）；支持 175+ 语言与方言，Creator 起可用 Seedance 2.6、Veo 3.1、Kling 4.5 Preview 与 Muse Video 2，Pro 档起支持 4K 导出。人脸与声音克隆需注意授权合规。口碑：175+ 语言口型翻译是最受认可的卖点；Creator 档口型翻译每分钟扣 6–10 积分，批量本地化需 Pro 档以上。"
  },
  "ElevenLabs": {
    slug: "elevenlabs",
    models: "TTS 29+ 语言 / 配音 / 声音克隆 / 音效 / 音乐",
    cap: "Free 每月 10,000 积分",
    cons: "声音克隆 · 重对口型配音 · ElevenLabs Music",
    fit: "配音、多语言本地化、有声内容与 AI 音乐",
    notFor: "画面生成（它并非视频模型）；需要免费商用授权的团队",
    note: "elevenlabs.io。Starter $6/月（年付 $5，30,000 积分，含商用授权与 ElevenLabs Music 商用）/ Creator $22/月（121,000 积分）/ Pro $99（600k）/ Scale $299（1.8M）/ Business $990（6M）。ElevenLabs Music API 约 $0.15/分钟。Free 每月 10,000 积分（非商用）。"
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
    models: "Wan 3.0 / MAGI-2.5 / Seedance 2.6 / Seedance 2.6 Flash",
    cap: "按模型而定（单次 4–30 秒）",
    cons: "按秒 API 计费 · 一个密钥调用多家模型 · 免注册免费工具",
    fit: "开发者与团队批量调用视频模型、按量付费、做产品集成",
    notFor: "需要完整时间线剪辑与剧集管理的一站式团队",
    note: "wavespeed.ai。按秒 API 计费：Wan 3.0 $0.045/秒、MAGI-2.5 $0.10/秒、MAGIXX $0.027/秒、HappyWan $0.0475/秒、Seedance 2.6 Flash $0.072/秒、Seedance 2.6 $0.342/秒，无需订阅；站内另有免注册免费工具可直接试用。"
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
    note: "creatify.ai。Free 档每月 10 积分；订阅 Standard $15/月（55 积分）、Pro $55/月（280 积分）、Ultra $95/月（730 积分）、Business $195/月起（1,500–6,100 积分）。15 秒广告约耗 5 积分。聚焦电商 URL 转 UGC 口播广告，不适合剧情漫剧。"
  },
  "Suno": {
    slug: "suno",
    models: "Suno v6.1 / v6（免费档 v6-mini）",
    cap: "完整歌曲（含人声）",
    cons: "歌词驱动 · 完整编曲 · 多风格",
    fit: "个人写歌、短视频配乐、社媒传播",
    notFor: "需要无限制下载或纯伴奏版权分发的团队",
    note: "suno.com。最新模型 v6.1。Free 每日 50 积分（2026-09-03 起无月度下载，仅 7 次试用下载）；Pro $10/月（年付 $8，20 次下载/月），Premier $30/月（60 次/月），Platinum $120/月（120 次）。真实下载成本约 $0.50/首，年付约 $0.40/首。"
  },
  "Mureka": {
    slug: "mureka",
    models: "Mureka V9.6 音乐生成模型",
    cap: "完整歌曲 / 器乐",
    cons: "人声歌曲 · 多语言风格 · 官方 API",
    fit: "批量歌曲生成、需要 API 接入的产品团队",
    notFor: "只想一次性买断版权的个人",
    note: "mureka.ai。最新模型 V9.6（2026-12-18 发布）；Free 每日 4 首（V7.5 免费模型，仅在线听、不可下载、无商用）；Pro $10/月（年付 $8，约 500 首 MP3）、Premier $30/月（年付 $24，约 2,000 首）。官方 API 位于 platform.mureka.ai：$10 起充（1 并发），高并发档需 $1,000 起；第三方 AIMLAPI V9.5 约 $0.15/次。"
  },
  "Google Flow Music": {
    slug: "google-flow-music",
    models: "Lyria 4 / Lyria 3.5",
    cap: "完整歌曲 / 编辑",
    cons: "音乐工作台 · 分轨与编辑 · SynthID 水印",
    fit: "需要工作台创作与 Google 生态集成的团队",
    notFor: "希望免费 API 或去水印输出的开发者",
    note: "producer.ai（原 ProducerAI，Google Labs）。Free 每日补积分；Starter $8/月（年付 $6）、Plus $24/月、Member $64/月。Gemini API 无免费档：Lyria 3.5 $0.08/首、Lyria 4 $0.10/首，每次编辑另算 $0.10；输出带 SynthID 水印与 C2PA。"
  },
  "Soundraw": {
    slug: "soundraw",
    models: "Soundraw 伴奏生成",
    cap: "自定义时长 BGM",
    cons: "纯伴奏 · 无人声 · 可调情绪与长度",
    fit: "视频 BGM、直播背景、播客垫乐",
    notFor: "需要人声演唱或完整歌曲的项目",
    note: "soundraw.io。Free 仅试听不可下载；Creator 月付 $16.99、年付约 $11.04/月（2026-11 核验），无限 MP3 下载，含个人与 10 人以下团队商用。无人声。"
  },
  "Stable Audio": {
    slug: "stable-audio",
    models: "Stable Audio 生成模型",
    cap: "≤3 分钟纯乐 / 音效",
    cons: "纯音乐 · 氛围音效 · 时长可控",
    fit: "游戏音效、播客垫乐、短片氛围底轨",
    notFor: "需要带歌词人声演唱的歌曲",
    note: "stableaudio.com。Solo $12/月（660 积分，约 250 首 ≤3 分钟）、Session $30/月、Producer $90/月、Studio $199/月。偏纯乐与氛围音效，不适合带歌词人声曲。"
  },
  "Mubert": {
    slug: "mubert",
    models: "Mubert 背景音乐模型",
    cap: "loop / 无限背景乐",
    cons: "按场景生成 · 长时背景 · 商用档",
    fit: "直播、门店、App 与视频背景音乐",
    notFor: "流媒体发行或需要永久授权的项目",
    note: "mubert.com。Free 25 首/5 次下载（带水印，非商用）；Creator $14/月（仅非商用）；Pro $39/月（500 生成/无限下载，可商用）；Ultra $89/月（含客户外包与 App/游戏）。退订后不可用于新项目，禁流媒体发行与 Content ID，不退款（2026-12-14 核验）。"
  },
  "AIVA": {
    slug: "aiva",
    models: "AIVA 作曲模型",
    cap: "完整配乐（MIDI / 音频）",
    cons: "影视配乐 · 多风格 · 分轨导出",
    fit: "短片配乐、游戏音乐、需要买断版权的制作",
    notFor: "需要带歌词人声演唱的流行歌曲",
    note: "aiva.ai。Free 每月 3 次下载且 AIVA 持版权；Standard €11/月（年付，15 下载/月，受限变现）；Pro €33/月（年付，300 下载 + WAV，用户持有完整版权）。"
  },
  "Udio": {
    slug: "udio",
    models: "Udio 音乐生成模型",
    cap: "完整人声歌曲",
    cons: "高保真人声 · 多风格 · 可续写",
    fit: "灵感创作与试听（下载前确认最新政策）",
    notFor: "需要导出商用或流媒体发行的项目",
    note: "udio.com。Free 每日 10 积分、每月 100 积分（不结转），每天 3 首完整长度；Standard $10/月（年付 $8，2,400 积分）、Pro $30/月（年付 $24，6,000 积分）。2025-10-29 与 UMG 合作后关闭音视频/分轨下载（2025-11 仅开放过 48 小时窗口），过渡期协议生效且无法导出发行；2026-07 另有 Sony Music 二次起诉。"
  },
  "MiniMax Music 2.5 / 2.6": {
    slug: "minimax-music",
    models: "MiniMax Music 2.6 / 2.5",
    cap: "2.6 最长约 6 分钟；2.5 约 4 分钟",
    cons: "API 调用 · MP3 输出 · 多风格人声",
    fit: "需要接入音乐生成 API 的产品与批量场景",
    notFor: "需要无损 WAV/FLAC 交付或官网免费档的用户",
    note: "minimax.io。官网无永久免费档，预充值积分约 300 积分/次（估算约 $0.075/首，待控制台复核）；Venice API 上 2.6 与 2.5 均约 $0.18/首；官网以 MP3 为主，无 WAV/FLAC。"
  },
  "Vocuno": {
    slug: "vocuno",
    models: "Suno 等多模型聚合",
    cap: "完整歌曲",
    cons: "一个订阅多模型 · 积分制 · WAV 档",
    fit: "同时比较多个音乐模型、需要月付额度的创作者",
    notFor: "只使用单一模型且追求最低单价的用户",
    note: "vocuno.com。免费注册完成引导后送 1 首；Starter 4,000 积分（约 160 首 Suno，年付 $15/月，$19/月）；Pro $49/月（年付 $34，20,000 积分约 800 首，含 WAV）；Studio $99/月（年付 $69，无限创作 + 50,000 积分/月）。订阅前先确认可用模型与商用条款。"
  },
  "Fish Audio": {
    slug: "fish-audio",
    models: "Fish Audio s2-pro / s3-pro / s1 · s1 停用日期：2026-12-31（之后的 s1 请求自动转由 s3-pro 处理）",
    cap: "任意长度 TTS（按积分 / 字节）",
    cons: "声音克隆 · 多语言 · 声音市场",
    fit: "配音、有声书、需要克隆音色的 API 集成",
    notFor: "预算敏感且以中文为主的大批量 API 调用（字节计费更贵）",
    note: "fish.audio。Free 每月 8,000 积分（约 7 分钟，单次≤500 字符）；Plus $15/月（年付 $11，约 200 分钟）、Pro $100/月（年付 $75，约 1,620 分钟）、Max $999/月（年付首年 50% off 约 $374.50，25M 积分）；API s2-pro $15/M UTF-8 bytes（s3-pro 同价 $15 / 1M UTF-8 bytes），中文每字 3 字节；s1 停用日期：2026-12-31（之后的 s1 请求自动转由 s3-pro 处理）。"
  },
  "Cartesia": {
    slug: "cartesia",
    models: "Sonic 3.6",
    cap: "实时流式 TTS",
    cons: "首包 <90ms · 44 语种 · 800+ 音色",
    fit: "语音助手、实时客服、游戏角色对话",
    notFor: "需要音乐或带伴奏歌曲生成的场景",
    note: "cartesia.ai。Sonic 3.6 首包 <90ms、44 语种、800+ 音色；Free 20k 积分（约 27 分钟，非商用/无克隆）；Pro $5/月（100k 积分 ≈ $0.038/分钟，按 750 字符/分钟）；Startup $49/月、Scale $299/月。"
  },
  "MiniMax Audio": {
    slug: "minimax-audio",
    models: "MiniMax Audio / Speech / Music",
    cap: "配音与完整歌曲",
    cons: "配音 · 克隆 · 歌曲生成 · 多语言",
    fit: "短视频配音、出海本地化、歌曲生成",
    notFor: "超低延迟实时语音（可看 Cartesia）",
    note: "minimax.io/audio。Free 10,000 积分（约 12 分钟 HD / ~33 首歌曲，标注免费期生成歌曲含商用）；Starter 100k、Creator $17/月（年付 $13，330k）、Standard $38/月、Pro $150/月。"
  },
  "Speechify Studio": {
    slug: "speechify-studio",
    models: "Speechify Studio 配音 / 译制",
    cap: "长文本与视频译制",
    cons: "长配音 · 多语言译制 · 商用授权",
    fit: "有声书、课程、长视频本地化",
    notFor: "只想按月短试的用户（仅年付）",
    note: "speechify.com/pricing-studio/。Free 600 积分；Starter $100/年（86,400 积分，含商用/配音/译制）、Creator $300/年（345,600 积分）；仅支持年付，不适合单月试用。"
  },
  "Murf AI": {
    slug: "murf-ai",
    models: "Murf Studio TTS",
    cap: "长文本配音（按分钟计）",
    cons: "多音色 · 团队协作 · API",
    fit: "课件、企业培训、口播视频配音",
    notFor: "需要免费下载试用的个人（Free 不可下载）",
    note: "murf.ai。Free 总计 10 分钟（不可下载、无商用）；Creator $19/月（$228/年，24 小时/年）、Business $66/月（$792/年，96 小时/年）；重录同样扣减年池；API 含 $10 免费试算，TTS $0.01–$0.03/千字符。"
  },
  "Sonilo": {
    slug: "sonilo",
    models: "Sonilo V1.1",
    cap: "按视频长度生成配乐 / 音效",
    cons: "视频转音频 · 音乐与音效 · 按秒 API",
    fit: "剪辑后自动补配乐与音效的批量视频工作流",
    notFor: "需要完整人声歌曲或官网直订发票的团队",
    note: "sonilo.com。官网直订价待核验；第三方 Segmind 视频转音频 $0.01125/秒（音乐或音效）、$0.0225/秒（双轨）；Venice Sonilo V1.1 音效 $0.1242/分钟。"
  },
  "海绵音乐": {
    slug: "haimian-music",
    models: "海绵音乐生成模型",
    cap: "完整歌曲 / 人声",
    cons: "网页版免费 · 人声歌曲 · 抖音生态",
    fit: "个人娱乐写歌、短视频配乐试水",
    notFor: "需要明确商业授权或 API 批量调用的团队",
    note: "haimian.com。抖音旗下网页版免费 AI 写歌；据 2026-06 协议报道，版权由用户与平台共同享有，个人非商用外须平台授权，平台保留独占商业开发权。"
  },
  "天工 AI 音乐": {
    slug: "tiangong-ai-music",
    models: "天工音乐模型（与 Mureka 同集团）",
    cap: "完整歌曲 / 人声",
    cons: "国内直连 · 中文界面 · 昆仑万维生态",
    fit: "国内个人与团队快速尝试中文 AI 写歌",
    notFor: "需要公开稳定 API 或明确商用条款的项目",
    note: "music.tiangong.cn。昆仑万维国内版（Mureka 同集团），公开页未披露最新档位，需手机登录后核验。"
  },
  "魔音工坊": {
    slug: "moyin",
    models: "魔音工坊配音模型",
    cap: "短视频 / 有声书配音",
    cons: "多音色 · 声音克隆 · 中文口播",
    fit: "短视频口播、有声书与课程配音",
    notFor: "需要公开 API 或明确海外商用授权的团队",
    note: "moyin.com。短视频/有声书配音平台；价格来自 2026-06 第三方评测，约 ¥48/月起，官网具体分档与音色解锁门槛待登录复核。"
  },
  "Canva（可画）": {
    slug: "canva",
    models: "Magic Studio / Magic Media（AI 图像与视频，含 Image to Video）",
    cap: "模板设计为主；AI 生成为按档位限量的额度制，非按秒计费",
    cons: "12 万+ 免费模板（国内版） · 品牌工具箱 · 多设计类型 · AI 额度每月重置",
    fit: "社媒图、演示、品牌素材与轻量 AI 短片；零基础一键出图出片",
    notFor: "按秒 API 批量生成、原生多镜头叙事视频、UGC 口播广告批量生产、长转短自动切片",
    note: "国内入口 canva.cn，国际入口 canva.com，两套档位币种与权益不同，不能混算。canva.cn（人民币）：免费版 ¥0/月每人、高级版 ¥30/月每人（首月半价）、商业版 ¥49/月每人、企业版定制；免费版 12 万+ 模板、200+ 设计类型、400 万+ 免费图片插画、5GB；高级版超 1 亿高级素材、20 万+ 模板、20 多种 AI 工具、5 个品牌工具箱、100GB；商业版最多 100 人并含 AI 管理控制。canva.com（美元）：Free $0、Pro $18/月每人、Business $25/月每人，年付标注 Save from 16%。AI 额度为限量 / 高量级 / 超量级，共享额度每月重置。商用版权与 Canva Shield 的 AI 输出赔偿与企业版、最少席位相关，不是免费档买断；提供 REST API for custom apps / 自定义集成关联 API，但没有公开 AI 视频生成 API。核对日期 2027-01-01。"
  }
};
