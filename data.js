window.CATS = [
  { id: "model",      name: "视频生成模型",            note: "底层生成引擎，输出画面，不含剧集组装能力" },
  { id: "onestop",    name: "一站式 AI 剧 / 漫剧平台",  note: "从剧本到成片的完整工作台" },
  { id: "industrial", name: "工业级流水线",            note: "按产量计费的批量生产线" },
  { id: "light",      name: "轻量一键成片",            note: "低门槛的快速成片工具" },
  { id: "single",     name: "单点补位工具",            note: "解决单一环节的补位工具" },
  { id: "audio",      name: "AI 音频与音乐",          note: "AI 音乐、人声歌曲、配音与声音克隆" },
];

window.SITES = [
  { c: "model", n: "即梦", o: "字节跳动", u: "jimeng.jianying.com", k: "多镜头叙事与二次元画质，剪映生态打通", of: {"tier": "official-free", "zh": "注册赠送积分（720P 带水印）", "en": "Sign-up credits (720p, watermarked)", "verifiedAt": "2026-12-19", "expiresAt": null}, lu: {"key": "seedance-2.6", "date": "2026-12-18", "zh": "Seedance 2.6 已上架", "en": "Seedance 2.6 now available"}, bt: {"zh": "高峰时段 Seedance 排队久，免费额度带水印", "en": "Seedance queues run long at peak; free tier is watermarked"}, d: "AI 图像与视频生成平台，与剪映工作流直连。2026 年一季度月活 1352.5 万；会员 69 元/月起（725 积分），最高 4,299 元/月（54,600 积分）。", t: ["Seedance", "免费额度", "剪映打通"] },
  { c: "model", n: "可灵 AI", o: "快手", u: "klingai.com", vd: "2027-01-01", k: "大动态动作、长镜头人物稳定与 4K 写实", of: {"tier": "official-free", "zh": "非会员每日赠送灵感值", "en": "Daily credits for non-members", "verifiedAt": "2026-12-19", "expiresAt": null}, lu: {"key": "kling-4.5-preview", "date": "2026-12-14", "zh": "Kling 4.5 Preview 发布", "en": "Kling 4.5 Preview released"}, bt: {"zh": "标准通道高峰期排队拉长，高清档积分消耗快", "en": "Peak-hour queues; high-quality modes burn credits fast"}, d: "2026-12-14 发布 4.5 Preview：单次直出 45 秒，支持 16000 token 的复杂提示词与数十种方言、口音，提供样片模式（先以 480p 验证创意，再输出 1080p）。全球用户超过 4500 万。", t: ["Kling 4.5 Preview", "45 秒直出", "样片模式"] },
  { c: "model", n: "海螺 AI", o: "MiniMax", u: "hailuoai.com", vd: "2027-01-01", k: "高动态动作、原生双声道音画与 H3 家族按秒 API", of: {"tier": "official-free", "zh": "每日免费额度 + 新人积分礼包", "en": "Daily free quota + starter credit pack", "verifiedAt": "2026-12-19", "expiresAt": null}, bt: {"zh": "音频仍是相对短板，建议另行配音；视频输入按输出分辨率每秒同价计费", "en": "Audio is a relative weak spot; video input is billed at the output resolution per-second rate"}, d: "音画同出，支持原生双声道。H3 家族 API 按美元每秒计费：H3 768p $0.08/秒、2K $0.13/秒；H3-Max 480p $0.05/秒；H3-Lite 480p $0.025/秒、768p $0.04/秒。Hailuo 2.3 Fast 按条计费（768p 6 秒 $0.19、10 秒 $0.32）。前 5 张参考图与音频输入免费，视频输入按输出分辨率每秒同价计费。国内会员另按贝壳计费，基础档 105 元/月（限时 55 元），与美元 API 价分开。", t: ["H3 家族", "Hailuo 2.3", "原生音频", "双声道"] },
  { c: "model", n: "Vidu", o: "生数科技", u: "vidu.cn", k: "参考生视频，多主体与首尾帧一致性强，单价低", of: {"tier": "official-free", "zh": "注册送免费体验额度", "en": "Free trial credits on sign-up", "verifiedAt": "2026-12-19", "expiresAt": null}, bt: {"zh": "长片与时序稳定性一般，适合短片段", "en": "Weaker on long-form stability; best for short clips"}, d: "以参考生视频见长，多主体一致性控制较细。首尾帧控制能力强，适合人物戏与镜头语言较复杂的场景。", t: ["Q4", "参考生视频", "2K/4K"] },
  { c: "model", n: "通义万相", o: "阿里巴巴", u: "tongyi.aliyun.com", vd: "2027-01-01", k: "API 开放与私有化部署，长时段性价比", bt: {"zh": "能力均衡，非单项最强", "en": "Balanced but not best-in-class on any one axis"}, d: "接口开放并支持私有化部署，是国内少数适合接入自有生产系统的视频模型。", t: ["Wan 3.0", "API", "私有化"] },
  { c: "model", n: "腾讯混元视频", o: "腾讯", u: "hunyuan.tencent.com", k: "开源可本地部署，8.3B 轻量", d: "HunyuanVideo 1.5，8.3B 轻量模型，已开源。具备显卡即可本地运行，无需订阅。", t: ["开源", "本地部署", "8.3B"] },
  { c: "model", n: "智谱清影", o: "智谱 AI", u: "chatglm.cn", k: "零成本入门，基础生成免费", of: {"tier": "official-free", "zh": "基础视频生成免费开放", "en": "Basic generation open for free", "verifiedAt": "2026-12-19", "expiresAt": null}, bt: {"zh": "基础档能力有限，不建议作为主生产线", "en": "Basic-tier capability only; not a main pipeline"}, d: "基础视频生成能力免费开放，适合零成本试用。能力属基础档，不适合作为主生产线。", t: ["免费", "基础生成"] },
  { c: "model", n: "PixVerse", o: "爱诗科技", u: "pixverse.ai", vd: "2026-12-31", k: "社媒特效模板、多画幅与批量脚本", of: {"tier": "official-free", "zh": "Free：每日赠送积分（540p 带水印）", "en": "Free: daily credits (540p, watermarked)", "verifiedAt": "2026-12-31", "expiresAt": null}, bt: {"zh": "偏模板特效，长叙事与角色一致性一般", "en": "Effect templates over long-form consistency"}, d: "以模板特效见长，提供 Canvas 节点画布与 CLI，适合工程化批量脚本。订阅：Standard $10/月（年付 $8，1,200 积分）、Pro $30/月（年付 $24，6,000 积分）、Premium $60/月（年付 $48，15,000 积分）、Ultra $199（划线 $249；年付 $149，25,000 积分）；Free 每日赠送积分、输出 540p 带水印。", t: ["V6", "CLI", "节点画布"] },
  { c: "model", n: "SkyReels", o: "昆仑万维", u: "skyreels.ai", k: "多引擎聚合，音画同出与短剧出海", of: {"tier": "official-free", "zh": "提供免费体验额度", "en": "Free trial credits", "verifiedAt": "2026-12-19", "expiresAt": null}, bt: {"zh": "聚合多家引擎，单项能力非最强", "en": "Aggregates several engines; no single best-in-class"}, d: "音画同出，集成 Veo 3.1、Sora 2、可灵、Seedance 等多家引擎。曾开源国内首个面向 AI 短剧的视频模型。", t: ["V4", "音画同出", "出海"] },
  { c: "model", n: "火山引擎方舟", o: "字节跳动", u: "volcengine.com", k: "企业级 API，Seedance 2.6 / Seedream 批量调用", of: {"tier": "official-free", "zh": "新账号试用额度", "en": "New-account trial credits", "verifiedAt": "2026-12-19", "expiresAt": null}, lu: {"key": "seedance-2.6", "date": "2026-12-18", "zh": "Seedance 2.6 API 上线", "en": "Seedance 2.6 API live"}, bt: {"zh": "含视频输入的编辑/续写会叠加输入计费", "en": "Edit and Extend add input-video billing on top"}, d: "Seedance / Seedream 的 API 出口。Seedance 2.6 与 2.6 Flash 已于 2026-12-16 发布、12-18 上线 API：旗舰版 720p ¥1.5/秒、1080p ¥3.7/秒、4K ¥6.0/秒；Flash 720p ¥0.6/秒、1080p ¥1.2/秒。", t: ["API", "Seedance 2.6", "企业"] },
  { c: "model", n: "百度蒸汽机 MuseSteamer", o: "百度", u: "huixiang.baidu.com", v: "ok", k: "多人对话与中文语音还原", d: "多人对话音视频一体化生成，中文语音细节还原度高，支持数十种运镜语言。", t: ["多人对话", "中文语料"] },
  { c: "model", n: "讯飞绘镜", o: "科大讯飞", u: "typemovie.art", v: "ok", k: "PPT 转视频与知识类配音", d: "偏向科普与教学场景：支持 PPT 一键成片、配音与图表，适合知识类视频，不面向剧情创作。", t: ["PPT 成片", "科普"] },

  { c: "model", n: "HappyWan", o: "阿里巴巴", u: "qianwen.com", k: "45 秒直出、70 组参考，1080p 单价最低档", d: "2026-12-08 发布，全球首个一次直出 45 秒的视频模型，最多支持 70 组全模态参考（50 图 / 10 视频 / 10 音频），可按时间戳修改镜头。已接入千问创作、LibTV、Flova。", t: ["45 秒直出", "70 组参考", "0.3 元/秒起"] },
  { c: "model", n: "MAGI-2", o: "Sand.ai", u: "sand.ai", k: "开源 480B 大模型，1080p 约 ¥0.5/秒", d: "480B 参数，2026-11-25 发布当天登顶 Artificial Analysis 图生视频榜。原生 30 秒 1080p 带音频，1080p 单价约 ¥0.5/秒，约为 Seedance 2.5 的十分之一，官方宣布将开源。", t: ["30 秒 1080p", "¥0.5/秒", "将开源"] },
  { c: "onestop", n: "小云雀 AI", o: "字节跳动 / 剪映", u: "www.xiaoyunque.com", v: "ok", k: "长剧本直出剧集、角色三视图与智能预演", of: {"tier": "official-free", "zh": "每日签到赠积分", "en": "Daily check-in credits", "verifiedAt": "2026-12-19", "expiresAt": null}, bt: {"zh": "首月 39 元后恢复 79 元/月，自定义能力偏弱", "en": "~$5.8 first month, then ~$11.8/mo; limited customisation"}, d: "支持 10 万字剧本直出剧集，具备全局角色管理与人物三视图。可在画布内单独重拍某一段，合格素材予以保留。", t: ["剧本直出", "100 集", "39 元/月起"] },
  { c: "onestop", n: "纳逗 Pro", o: "爱奇艺", u: "nadoupro.iqiyi.com", v: "ok", k: "影视级分镜与视效分工，成片质感", d: "专业影视制作智能体，按编剧、美术、分镜、视效分工。镜头质量较好，偏向专业影视而非批量生产。", t: ["影视级", "分镜"] },
  { c: "onestop", n: "Seko", o: "商汤科技", u: "seko.sensetime.com", k: "跨集角色一致（SekoIDX）与多人独立口型", of: {"tier": "official-free", "zh": "免费会员每日赠积分（30 分镜）", "en": "Free tier: daily credits (30 shots)", "verifiedAt": "2026-12-19", "expiresAt": null}, bt: {"zh": "长文本解析偏弱，高阶档价格较高", "en": "Weak on long scripts; higher tiers cost more"}, d: "面向个人的一站式剧集工具。SekoIDX 解决跨集人物一致性问题，SekoTalk 支持同画面多人物独立对口型，支持 100 集以内。", t: ["SekoIDX", "多人对口型", "576 元/年起"] },
  { c: "onestop", n: "天工短剧工作台", o: "昆仑万维", u: "skyproduction.cn", k: "多 Agent 拆解流程、资产提取，偏出海", d: "多 Agent 拆解流程：剧本上传、资产提取、导演分镜、文字分镜转视频、批量合成。偏向出海与机构客户。", t: ["多 Agent", "资产库", "出海"] },
  { c: "onestop", n: "万镜一刻", o: "阿里云", u: "www.aliyun.com/product/wonderclip", v: "ok", k: "阿里云生态 API 与企业套件", d: "阿里云的全链路视频创作平台，覆盖短漫剧与营销视频两条线，提供 API 与企业套件。", t: ["短漫剧", "API"] },
  { c: "onestop", n: "LibTV", o: "LiblibAI", u: "www.libtv.com", v: "ok", k: "节点画布与 720° 全景，细粒度可控", d: "节点式无限画布，支持角色三视图、多机位九宫格与 720° 全景。控制粒度细，需要理解节点逻辑。", t: ["节点画布", "720 全景"] },
  { c: "onestop", n: "跳跃视界", o: "创业团队", u: "tiaoyue.com", k: "按集制作、转绘出海与接单广场", d: "影视模式按集制作，短视频支持一句话成片，转绘面向出海场景。附带接单广场与课程。", t: ["按集制作", "转绘出海", "3D 导演台"] },
  { c: "onestop", n: "有戏 AI", o: "风平智能", u: "youxi.fullpeace.net", v: "ok", k: "短剧内容测试与运营闭环，算力不清零", d: "将短剧作为可测试、可迭代的内容产品：题材定位、内容测试与运营反馈闭环。附带接单广场。", t: ["出海", "内容测试"] },
  { c: "onestop", n: "巨日禄 AI", o: "智绘星辰", u: "video.jurilu.com", v: "ok", k: "产能型漫剧流水线，老牌动漫视频工具", d: "2024 年 2 月上线，国内最早的一站式 AI 动漫视频平台之一。模型更新较慢。", t: ["动漫视频", "早期产品"] },
  { c: "onestop", n: "Aniv AI", o: "创业团队", u: "aniv.ai", v: "ok", k: "剧本到合成一体化，对新手友好", d: "从剧本端切入：剧本生成、分镜设计、角色设定到合成一体化。适合尚未完成剧本的创作者。", t: ["零基础", "剧本端"] },
  { c: "onestop", n: "泡漫", o: "掌阅科技", u: "www.popreels.cn", v: "ok", k: "掌阅网文 IP 改编全流程", d: "掌阅 IP 体系内的漫剧改编工作台，剧本拆解、角色设定、分镜与合成均已标准化。", t: ["IP 改编", "掌阅"] },

  { c: "onestop", n: "BeefTV", o: "BeefTV（开源）", u: "beeftv.app", v: "ok", k: "开源本地优先，Agent + MCP 可编程画布", d: "本地优先的开源创意工作台：Agent 在画布上推进分镜、角色、场景与镜头，产物可返回画布继续修改。支持通过 MCP/CLI 接入 Claude Code、Cursor 等外部 Agent，模型渠道由用户自备，无需注册。", t: ["开源", "本地优先", "MCP/CLI"] },
  { c: "onestop", n: "奇叙TV", o: "成都衍境合一", u: "qixu.tv", k: "世界模型录运镜与互动分支剧", d: "2026 年 12 月发布的 AI 漫剧平台：剧本拆解、无限画布、3D 预演，支持用世界模型录制运镜与制作互动分支剧。按积分扣费，无需订阅。", t: ["世界模型", "互动影游", "按积分"] },
  { c: "onestop", n: "StoryForge", o: "独立工具", u: "baogengtu.cn", k: "桌面端本地运行，小说与漫剧一条龙", d: "本地优先的桌面创作工具：覆盖小说与漫剧制作流程，内置 59 套画风，可按抖音、快手、视频号规格导出。稿件仅存本机。", t: ["本地优先", "桌面端", "免费"] },
  { c: "industrial", n: "纳米漫剧流水线", o: "360 集团", u: "namistory.com", k: "工业级批量，30–60 分钟一集，模板与资产多", d: "国内首个以「工业级」定位的 AI 漫剧平台。单集 30–60 分钟，官方宣称素材成功率超过 90%、120 集工期缩短 77%。", t: ["工业级", "世界模型", "企业定制"] },
  { c: "industrial", n: "WorkRally 我可接力", o: "腾讯视频", u: "workrally.qq.com", k: "腾讯视频 Auto 分镜调度与版权存证", d: "剧集流水线 Auto 模式按镜头自动匹配模型并优化提示词。提供资产库与版权存证。", t: ["流水线", "版权存证", "企业"] },
  { c: "industrial", n: "万兴剧厂", o: "万兴科技 300624", u: "reelmate.cn", k: "万兴喵影后剪辑闭环，质量与量产平衡", d: "官方宣称 1 人 / 天 / 10 集，已打通万兴喵影完成后剪辑。累计支持超过 1.5 万个 AI 影视项目。", t: ["多模型", "后剪辑闭环", "上市公司"] },
  { c: "industrial", n: "橙星梦工厂", o: "风行在线", u: "mgc.funshion.com", k: "八大智能体与剧本广场，一键分发变现", d: "八大智能体覆盖编剧到剪辑，自带 20,000+ 小说与 2,500+ 作者资源。官方数据近 10 万创作者、日产短剧 3000 集。", t: ["八大智能体", "IP 池", "发行一体"] },
  { c: "industrial", n: "AniShort", o: "八点八数字科技", u: "anishort.ai", v: "ok", k: "节点化双轨流水线与团队协作、帧级审片", d: "全流程节点化创作，双轨流水线并支持团队协同。个人版 89 元/月起，团队版 888 元/年起，国内少数公开标价的产品。", t: ["888–5888 元/年", "团队协同"] },

  { c: "light", n: "白日梦", o: "创业团队", u: "aibrm.com", k: "小说推文，单条最长 6 分钟，性价比入门", of: {"tier": "official-free", "zh": "注册一次性送 500 梦币", "en": "500 Dream coins once on sign-up", "verifiedAt": "2026-12-19", "expiresAt": null}, bt: {"zh": "偏入门性价比，专业控制能力有限", "en": "Budget-friendly entry; limited pro controls"}, d: "单条最长 6 分钟，高于多数平台，可减少拼接。29 元/月起，常用于小说推文。", t: ["6 分钟单条", "29 元/月", "小说推文"] },
  { c: "light", n: "来画", o: "来画科技", u: "laihua.com", k: "模板化动画与数字人，多形态覆盖", d: "覆盖 AI 视频、数字人、漫剧、3D 与可视化智能体。模板能力较强，适合新手，深度定制受模板限制。", t: ["数字人", "模板化", "多形态"] },
  { c: "light", n: "知漫剧", o: "创业团队", u: "tt.jiaxunai.cn", v: "ok", k: "静态漫画一键转动态漫剧", d: "将静态漫画一键转为动态漫剧，覆盖分镜拆解、运镜、配音与包装。适合已有素材但缺少剪辑能力的用户。", t: ["漫画转动态", "零基础"] },
  { c: "light", n: "灵绘 AI", o: "国内团队", u: "linghuiai.net", k: "短漫剧工作台，适合自媒体", d: "面向自媒体与内容创作者的专业级 AI 短漫剧创作工作台。", t: ["短漫剧", "工作台"] },
  { c: "light", n: "悠悠漫", o: "国内团队", u: "youyouman.com", k: "低门槛漫剧短剧，快速出样", d: "AI 漫剧 / 短剧创作平台，主打低门槛制作。", t: ["漫剧", "短剧", "零门槛"] },
  { c: "light", n: "快出片", o: "快歌智能", u: "http://www.kuaichupian.cn/", v: "ok", k: "一键剧本到成片，新手跑通流程", d: "将剧本、分镜与视频合成打包为一步。能力上限有限，适合先跑通流程再迁移至更专业的工具。官网仅支持 HTTP 访问（无 HTTPS），另有移动端 App 可下载使用。", t: ["一键成片", "新手", "移动端 App"] },

  { c: "single", n: "RunningHub", o: "海马云", u: "runninghub.cn", k: "ComfyUI 节点工作流，模型与节点最全", of: {"tier": "official-free", "zh": "注册赠送算力", "en": "Sign-up compute credits", "verifiedAt": "2026-12-19", "expiresAt": null}, bt: {"zh": "节点式工作流学习成本最高", "en": "Node workflows have the steepest learning curve"}, d: "7000+ 节点、8200+ 模型的在线 AIGC 工作流平台。自由度最高，学习成本也最高。", t: ["工作流", "ComfyUI", "按算力"] },
  { c: "single", n: "LiblibAI", o: "哩布哩布", u: "liblib.art", k: "模型与素材社区，LoRA 与角色立绘", of: {"tier": "official-free", "zh": "模型免费下载", "en": "Free model downloads", "verifiedAt": "2026-12-19", "expiresAt": null}, bt: {"zh": "偏素材与模型库，不是成片工具", "en": "Model and asset library, not a video maker"}, d: "模型与素材社区，提供漫剧风格模型、人物立绘、场景素材与封面模板。属于素材库，非成片工具。", t: ["模型社区", "素材", "LoRA"] },
  { c: "single", n: "蝉镜", o: "蝉妈妈", u: "www.chanjing.cc", v: "ok", k: "数字人口播与直播克隆，模板多", d: "数字人克隆与直播，200+ 模板。在漫剧链路中主要解决人物口播环节。", t: ["数字人", "口播"] },
  { c: "single", n: "有言 AI", o: "魔珐科技", u: "www.youyan3d.com", v: "ok", k: "3D 数字人口播与企业宣传", d: "3D 数字人口播，无需真人出镜、拍摄或复杂剪辑。不面向 2D 漫剧与剧情片。", t: ["3D 数字人", "企业宣传"] },
  { c: "single", n: "摄图 AI", o: "摄图网", u: "699pic.com", k: "封面海报与可商用素材", d: "封面、海报与可商用设计素材，用于漫剧包装环节，提供可商用授权。", t: ["素材", "可商用", "封面"] },

  { c: "model", rg: "intl", n: "Runway", o: "Runway AI", u: "runwayml.com", v: "unchecked", vd: "2026-12-31", k: "电影感画质、Aleph 帧级编辑与表演迁移，多模型同账单", of: {"tier": "official-free", "zh": "免费档一次性 125 积分", "en": "Free tier: 125 credits once", "verifiedAt": "2026-12-19", "expiresAt": null}, bt: {"zh": "积分消耗快，Standard（$15/月，625 积分）约够 52 秒 Gen-4.5（12 积分/秒）或 104 秒 Gen-4 Turbo", "en": "Credits burn fast; Standard ($15/mo, 625 credits) covers ~52s of Gen-4.5 (12 credits/s) or ~104s of Gen-4 Turbo"}, d: "海外综合能力较均衡的一档，强项在后期：Aleph 2.0 支持先预览单帧再整段渲染，Act-Two 可迁移实拍表演。平台已接入 Seedance 2.6、Kling 4.5 Preview、HappyWan、Seedream 5.5、GPT Image 2.6 与 Nano Banana 3。", t: ["Gen-4.5", "Aleph 2.0", "帧级编辑"] },
  { c: "model", rg: "intl", n: "Muse", o: "Meta", u: "muse.ai", v: "unchecked", k: "原生音画同步、4–30 秒单镜，多镜头自动拼接与对话式改片", of: {"tier": "official-free", "zh": "免费档可用（用量限额未公开）", "en": "Free tier available (limits unpublished)", "verifiedAt": "2026-12-19", "expiresAt": null}, lu: {"key": "muse-video-2", "date": "2026-12-16", "zh": "Muse Video 2 / Muse Image 2 发布", "en": "Muse Video 2 and Muse Image 2 launched"}, bt: {"zh": "消费端只出 720p / 24fps；API 输入视频同样按秒计费，重试成本翻倍", "en": "Consumer output is 720p / 24fps only; API bills input video per second too"}, d: "Meta 于 2026-12-16 为个人 AI 智能体 Muse 上线视频与图像生成。Muse Video 2 单条 4–30 秒、720p、原生同步音画，支持 20 图 + 5 视频 + 5 音频参考、尾帧续写与多轮自然语言改片；API 每秒 $0.08（≈¥0.54），Muse Image 2 每张 $0.01。", t: ["Muse Video 2", "原生音频", "30 秒"] },
  { c: "model", rg: "intl", n: "Google Veo 3.1 / Flow", o: "Google", u: "labs.google", v: "unchecked", k: "物理材质最真实、原生音画同步，Flow 按镜头编排", d: "画质与同帧口型的参照标准。最高 4K、最长约 2 分钟，Flow 为其导演式操作界面，当前模型含 Gemini Omni、Nano Banana 与 Veo 3.1。按量计费，短镜头成本可控，批量生成费用较高。", t: ["Veo 3.1", "原生音频", "4K"] },
  { c: "model", rg: "intl", n: "Luma Dream Machine", o: "Luma AI", u: "lumalabs.ai", v: "unchecked", k: "图生视频最多 16 个关键帧、16 位色彩，氛围感强", d: "Ray 3.2 强在图生视频的氛围表现与关键帧控制，并聚合 Kling 4.0、Seedance 2.5、MiniMax H3 等第三方模型。Plus 30 美元/月起。", t: ["Ray 3.2", "关键帧", "氛围感"] },
  { c: "model", rg: "intl", n: "Pika", o: "Pika Labs", u: "pika.art", v: "unchecked", k: "社媒特效模板与快节奏出片，单条成本低", of: {"tier": "official-free", "zh": "免费档可用全部模型（不含商用）", "en": "Free tier, all models, non-commercial", "verifiedAt": "2026-12-19", "expiresAt": null}, bt: {"zh": "免费与 Starter 档不支持商用，单条上限 30 秒", "en": "No commercial licence on Free/Starter; 30s clip cap"}, d: "速度与社媒特效见长，已接入 Seedance 2.5、HappyWan、Nano Banana 2.1 等模型。Pikaffects 支持换物、添加、反转等玩法，适合社交内容。", t: ["Pikaffects", "特效", "快速"] },
  { c: "model", rg: "intl", n: "Adobe Firefly Video", o: "Adobe", u: "firefly.adobe.com", v: "ok", k: "授权素材训练、商用最稳妥，Premiere 内直接生成", d: "商用安全是核心卖点，直接集成进 Premiere 与品牌工作流。生成质量不在第一梯队，但版权风险最低。", t: ["商用安全", "Adobe 生态", "品牌工作流"] },
  { c: "model", rg: "intl", n: "Higgsfield", o: "Higgsfield AI", u: "higgsfield.ai", affUrl: "https://higgsfield.ai?fpr=zhe-e39986", affApproved: true, v: "ok", k: "30+ 模型一账通，Soul ID 锁人设、Cinema Studio 控运镜", d: "30+ 模型的聚合器，强项是广告与短片：Soul ID 固定人设、Cinema Studio 4.0 控制运镜、Lipsync Studio 配音，统一按积分结算。", t: ["30+ 模型", "Soul ID", "15 美元/月起"] },
  { c: "model", rg: "intl", n: "Krea", o: "Krea AI", u: "krea.ai", v: "unchecked", k: "64+ 模型实时对比，可训练 LoRA 锁定角色", of: {"tier": "official-free", "zh": "每日 100 计算单元", "en": "100 compute units per day", "verifiedAt": "2026-12-19", "expiresAt": null}, bt: {"zh": "全量视频模型需 Pro 档（$42/月）", "en": "All video models need Pro ($42/mo)"}, d: "实时生成与多模型试验平台，覆盖 Seedance 2.5、Kling 4.0 与 Nano Banana 系列；Basic 9 美元/月起，年付 $5.25 起。", t: ["实时生成", "9 美元/月起", "多模型"] },
  { c: "model", rg: "intl", n: "Magnific（Freepik）", o: "Freepik", u: "magnific.ai", v: "ok", k: "模型覆盖最广，2.5 亿版权素材与 Spaces 节点画布", d: "模型覆盖 Seedance 2.5、Kling 4.0、Wan 3.0、HappyWan、MAGI-2、Veo 3.1、MiniMax H3 与 Nano Banana 3 等，另提供图库授权、节点画布 Spaces 与 API。", t: ["模型最全", "节点画布", "图库授权"] },
  { c: "model", rg: "intl", n: "Pollo AI", o: "Pollo", u: "pollo.ai", affUrl: "https://pollo.ai?ref=mtnlnwe", affApproved: true, v: "unchecked", k: "多模型一站式聚合，套餐档位灵活", of: {"tier": "official-free", "zh": "Free：每日赠送积分（540p 带水印）", "en": "Free: daily credits (540p, watermarked)", "verifiedAt": "2026-12-31", "expiresAt": null}, bt: {"zh": "聚合平台单价高于直购，促销价波动大；订阅积分不结转", "en": "Aggregator pricing runs above direct and promos fluctuate; subscription credits do not roll over"}, d: "短视频场景下模型覆盖较全的聚合站：Lite $15/月（年付 $12，400 积分）、Pro $29/月、Ultra $129/月，已上线 Seedance 2.6 与 Kling 4.5 Preview；Free 档 20 积分，订阅积分不结转。", t: ["聚合站", "短视频", "多模型"] },
  { c: "model", rg: "intl", n: "Kavel AI", o: "Kavel", u: "www.kavel.ai", v: "ok", k: "33 个图像与视频模型一账通，生成前先显示积分成本", of: {"tier": "official-free", "zh": "20 注册积分 + 每日签到（约 100/周）；免登录可用免费引擎", "en": "20 sign-in credits + daily check-in (~100/week); free engine without an account", "verifiedAt": "2026-12-19", "expiresAt": null}, bt: {"zh": "免费档带水印、无商用授权；按积分计价，单秒成本要自己折算", "en": "Free tier is watermarked with no commercial licence; credits pricing hides the real per-second cost"}, d: "浏览器端聚合站：18 个图像模型 + 15 个视频模型共用一个积分账本，含 Seedance 2.5 / 2.0、Veo 3.1、Kling 4.0 / 3.0、LTX 2.5、MiniMax H3、FLUX 3、Wan 3.0，以及 Nano Banana 2 / Pro、GPT Image 2、Seedream 5.0 Lite 等；生成前显示积分成本，失败自动退积分。运营方为个人独资的 Kavel，底层经 KIE.ai、PoYo 路由。", t: ["Seedance", "33 模型", "积分一账通"] },
  {"c":"model","rg":"intl","n":"WaveSpeedAI","o":"WaveSpeedAI","u":"wavespeed.ai","affUrl":"https://wavespeed.ai/?ref=zhe","affApproved":true,"v":"ok","vd":"2026-12-31","k":"按秒 API 计费的模型聚合层，Wan 3.0 $0.045/秒起","of":{"tier":"official-free","zh":"免注册可用免费工具","en":"Free tools without sign-up","verifiedAt":"2026-12-31","expiresAt":null},"bt":{"zh":"偏 API 与开发者调用，无完整时间线剪辑","en":"API/developer-oriented; no full timeline editing"},"d":"面向开发者的视频与图像模型 API 聚合：Wan 3.0 $0.045/秒、MAGI-2.5 $0.10/秒、MAGIXX $0.027/秒、HappyWan $0.0475/秒、Seedance 2.6 Flash $0.072/秒、Seedance 2.6 $0.342/秒，按秒计费、无需订阅；站内另有免费工具可直接试用。","t":["按秒 API","Wan 3.0","Seedance 2.6","0.045 美元/秒起"]},
  {"c":"model","rg":"intl","n":"OpenArt","o":"OpenArt","u":"openart.ai","affUrl":"https://openart.ai/home?utm_source=tolt&utm_medium=affiliate&utm_campaign=affiliate-tolt--acq-web&via=zhe","affApproved":true,"v":"ok","k":"图像与视频一体的创作平台，Free 试用 + 分级订阅","of":{"tier":"official-free","zh":"Free 档可试用","en":"Free trial available","verifiedAt":"2026-12-19","expiresAt":null},"bt":{"zh":"Starter 不含商用授权，商用与加购积分需 Plus 起；未用完积分周期结束清零","en":"Starter excludes commercial rights (Plus or above needed); unused credits expire each cycle"},"d":"图像与视频一体的创作平台：Free 可试用，订阅 Starter $14/月、Plus $34/月、Pro $56/月、Wonder $240/月；商用授权从 Plus 档开始。","t":["图像+视频","Free 试用","14 美元/月起"]},
  {"c":"model","rg":"intl","n":"getimg.ai","o":"getimg.ai","u":"getimg.ai","affUrl":"https://refer.getimg.ai/zhe-li","affApproved":true,"v":"ok","k":"图像起家的全模型视频工作台，支持 Veo 3.1 / Kling / Seedance / Wan / MiniMax H3","of":{"tier":"official-free","zh":"免费试用额度","en":"Free trial credits","verifiedAt":"2026-12-19","expiresAt":null},"bt":{"zh":"Entry 仅含部分精选模型，全模型池从 Core $35/月 起","en":"Entry covers only selected models; the full roster starts at Core $35/mo"},"d":"从图像生成扩展到视频的工作台，视频侧支持 Veo 3.1、Kling、Seedance、Wan 与 MiniMax H3。订阅 Entry $15/月、Core $35/月、Plus $79/月、Ultra $199/月。","t":["Veo 3.1","全模型池","15 美元/月起"]},
  { c: "onestop", rg: "intl", n: "LTX Studio", o: "Lightricks", u: "ltx.io", v: "ok", vd: "2026-12-31", k: "分镜到时间线剪辑的完整叙事流水线", of: {"tier": "official-free", "zh": "一次性 800 积分（个人使用）", "en": "800 credits once (personal use)", "verifiedAt": "2026-12-19", "expiresAt": null}, bt: {"zh": "学习曲线较陡，Lite 档不含商用授权", "en": "Steep learning curve; no commercial licence on Lite"}, d: "海外较完整的剧本到导出叙事流水线：分镜、Elements 资产、时间线剪辑与音效设计在同一工作台，当前模型为 LTX-2.5，Standard 档起含 Kling 3.0 Pro、Seedance 2.0、Nano Banana 2。学习曲线较陡。", t: ["分镜流水线", "LTX-2.5", "35 美元/月起"] },
  { c: "onestop", rg: "intl", n: "Morphic", o: "Morphic", u: "morphic.today", v: "unchecked", k: "Agent 自动编排多模型并行生成，实时画布", d: "智能体式 Copilot：提交需求后由其规划步骤、为每一步选择模型并发生成，在同一实时画布上完成剪辑。适合团队批量生产。", t: ["Agent 编排", "实时画布", "团队协作"] },
  { c: "onestop", rg: "intl", n: "Soup.video", o: "Soup", u: "soup.video", v: "ok", k: "AI 导演式规划分镜与节奏，按次付费", d: "定位导演而非生成：给出想法与限制，由系统决定故事、覆盖、节奏及各镜头使用的模型。按次付费，1 积分 = 0.01 美元。", t: ["AI 导演", "按次付费", "不订阅"] },
  { c: "onestop", rg: "intl", n: "Sky Studio", o: "Sky Studio", u: "skystudioai.com", v: "ok", k: "角色四视图与对话式分镜，积分不过期", d: "影视画布：通过对话写故事、拆分镜，每个镜头自动附带角色参考图。不订阅、积分不过期，且不使用用户数据训练模型。", t: ["角色四视图", "积分不过期", "隐私承诺"] },
  { c: "onestop", rg: "intl", n: "HypeStudio", o: "Supercent（韩）", u: "hypestudio.ai", v: "ok", k: "一句话生成整部短剧（封闭测试）", d: "韩国 Supercent 旗下的 AI 短剧与自动发布工具，官网首页已从「一句话成剧」转向增长自动化（系列、短视频、自动发布）；价格页未公开具体数字，待人工复核。", t: ["一句话成剧", "封闭测试", "英语市场"] },
  { c: "light", rg: "intl", n: "CapCut", o: "字节跳动", u: "capcut.com", v: "ok", k: "剪辑与 AI 生成一体，TikTok 原生工作流", of: {"tier": "official-free", "zh": "免费档可用，注册送 200 积分", "en": "Free tier + 200 sign-up credits", "verifiedAt": "2026-12-19", "expiresAt": null}, lu: {"key": "seedance-2.6", "date": "2026-12-18", "zh": "Seedance 2.6 入口上线", "en": "Seedance 2.6 entry added"}, bt: {"zh": "深度定制受模板限制，品牌方需注意数据合规", "en": "Templates limit deep customisation; check data compliance"}, d: "剪映国际版，TikTok 原生工作流，内置 Seedance 2.0 Mini 生成。免费档可用，Pro 19.99 美元/月（1,200 积分），Ultra 79 美元/月。品牌方需注意数据合规。", t: ["免费起", "TikTok 原生", "9.99 美元/月"] },
  { c: "light", rg: "intl", n: "Captions", o: "Captions", u: "captions.ai", v: "ok", k: "移动端口播、自动字幕与眼神校正，30+ 语言配音", d: "移动端优先的 AI 剪辑与口播工具，支持自动字幕、眼神校正与数字人。适合个人移动端批量产出。", t: ["移动端", "自动字幕", "数字人"] },
  {"c":"light","rg":"intl","n":"Creatify","o":"Creatify","u":"creatify.ai","affUrl":"https://creatify.ai/?via=zhe","affApproved":true,"v":"ok","vd":"2026-12-31","k":"电商 URL 转 UGC 口播广告，15 秒广告约耗 5 积分","of":{"tier":"official-free","zh":"Free：每月 10 积分","en":"Free: 10 credits per month","verifiedAt":"2026-12-19","expiresAt":null},"bt":{"zh":"聚焦电商 URL 转 UGC 口播广告，不适合剧情漫剧","en":"Built for e-commerce URL-to-UGC ads; not suited to narrative comic drama"},"d":"把商品链接转成 UGC 口播广告的一键成片工具，15 秒广告约耗 5 积分。订阅 Free 10 积分/月、Standard $15/月（55 积分）、Pro $55/月（280 积分）、Ultra $95/月（730 积分）、Business $195/月起（1,500–6,100 积分）。","t":["电商口播","URL 转视频","15 美元/月起"]},
  {"c":"light","rg":"intl","n":"Canva（可画）","o":"Canva","u":"canva.com","v":"ok","vd":"2027-01-01","k":"模板设计 + Magic Studio AI 生成，轻量成片与社媒素材","of":{"tier":"official-free","zh":"免费版 ¥0/月（每人），Free web generation；AI 额度限量","en":"Free web generation: $0 for one person, limited Magic Studio AI allowance; no public AI video API","verifiedAt":"2027-01-01","expiresAt":null},"bt":{"zh":"canva.cn 与 canva.com 的档位、币种与权益不同，不能混算；AI 额度按档位限量、共享额度每月重置；无公开 AI 视频生成 API；输出赔偿与企业版席位门槛绑定","en":"canva.cn runs a separate regional plan with different tiers, currency and allowances; AI usage is tier-limited and the shared pool resets monthly; no public AI video generation API; indemnity is tied to enterprise seat minimums"},"d":"模板优先的设计平台，Magic Studio / Magic Media 提供 AI 图像与视频生成（含 Image to Video），额度按档位限量。canva.com 国际版（美元）：Free $0、Pro $18/月（每人）、Business $25/月（每人），年付标注 Save from 16%；canva.cn 国内版（人民币）：免费版 ¥0、高级版 ¥30/月（每人，首月半价）、商业版 ¥49/月（每人）、企业版定制，两套档位权益不同。国内入口为 canva.cn，国际入口为 canva.com。商用版权与 AI 输出赔偿（Canva Shield）与企业版、最少席位相关，不是免费档买断；提供 REST API for custom apps / 自定义集成关联 API，但没有公开 AI 视频生成 API。","t":["模板设计","Magic Studio","Free 起"],"te":["Templates","Magic Studio","Free tier"]},
  { c: "single", rg: "intl", n: "Synthesia", o: "Synthesia", u: "synthesia.io", v: "ok", k: "企业培训数字人，140+ 语言，可导出 SCORM", of: {"tier": "official-free", "zh": "Basic 免费约 10 分钟/月（带水印）", "en": "Basic: ~10 free minutes/mo (watermarked)", "verifiedAt": "2026-12-19", "expiresAt": null}, bt: {"zh": "数字人仍有 AI 感，只适合口播类内容", "en": "Avatars still feel AI; best for presenter-style video"}, d: "输入脚本输出带配音的数字人视频，支持 140+ 语言。Basic 免费（带水印），Starter 29 美元/月起。企业培训与内部沟通的常用工具，不面向剧情创作。", t: ["数字人", "30+ 语言", "企业"] },
  { c: "single", rg: "intl", n: "HeyGen", o: "HeyGen", u: "heygen.com", v: "unchecked", vd: "2026-12-31", k: "175+ 语言口型翻译与数字人口播，Pro 档支持 4K", of: {"tier": "official-free", "zh": "每月 3 条带水印视频", "en": "3 watermarked videos per month", "verifiedAt": "2026-12-19", "expiresAt": null}, bt: {"zh": "口型翻译每分钟扣 6–10 积分，量大需 Pro 档", "en": "Lip-sync dubbing uses 6–10 credits/min; volume needs Pro"}, d: "数字人口播与多语言翻译配音，支持 175+ 语言与方言；Creator 起可用 Seedance 2.6、Veo 3.1、Kling 4.5 Preview 与 Muse Video 2，Pro 档起支持 4K 导出。人脸与声音克隆需注意授权合规。", t: ["数字人", "翻译配音", "营销"] },
  { c: "single", rg: "intl", n: "D-ID", o: "D-ID", u: "d-id.com", v: "ok", k: "说话头 API，轻量嵌入自有系统", of: {"tier": "official-free", "zh": "提供试用额度", "en": "Trial credits available", "verifiedAt": "2026-12-19", "expiresAt": null}, bt: {"zh": "只做说话头，功能较单一", "en": "Talking-head only; narrow feature set"}, d: "说话头（talking head）API，可将单张照片合成为讲话人物。更适合嵌入自有系统。", t: ["API", "talking head", "轻量"] },
  {"c":"audio","rg":"intl","n":"ElevenLabs","o":"ElevenLabs","u":"elevenlabs.io","affUrl":"","v":"ok","vd":"2026-12-21","k":"配音音质与音色克隆行业参照，Starter $6/月起含商用","of":{"tier":"official-free","zh":"每月 10,000 积分（非商用）","en":"10,000 credits per month (non-commercial)","verifiedAt":"2026-12-21","expiresAt":null},"bt":{"zh":"配音按输出语言分别计费，多语种成倍消耗额度；免费档不可商用，商业发布需订阅 Starter 及以上","en":"Dubbing bills per output language, multiplying usage; the free tier is non-commercial, so commercial work needs Starter or higher"},"d":"配音与声音克隆的行业参照，已扩展至 ElevenLabs Music 与音效：Starter $6/月（年付 $5，30,000 积分，含商用授权与 Music 商用）、Creator $22/月（121,000 积分）；ElevenLabs Music API 约 $0.15/分钟。","t":["配音标准","29+ 语言","$6/月起"]},
  { c: "single", rg: "intl", n: "Descript", o: "Descript", u: "descript.com", v: "ok", k: "改文字即改视频，声音克隆与长内容剪辑", d: "通过编辑文字修改视频，配声音克隆与自动去除口癖。Hobbyist 16 美元/月起。适合录播与长内容，不适用于纯生成需求。", t: ["文本剪辑", "声音克隆", "长内容"] },
  { c: "single", rg: "intl", n: "Domo AI", o: "Domo AI", u: "domoai.app", v: "ok", k: "实拍整段转绘为动画，真人转动漫", d: "将实拍素材整段转为动画或指定画风，适用于真人转漫剧、转绘出海等场景。", t: ["视频转绘", "真人转动漫", "出海"] },
  { c: "single", rg: "intl", n: "AKOOL", o: "AKOOL", u: "akool.com", affUrl: "https://akool.com/?via=zhe", affApproved: true, v: "ok", vd: "2026-12-30", k: "数字人 / 换脸 / 155+ 语种翻译 / 多模型", of: {"tier": "official-free", "zh": "Free：$0 免费档（全屏水印、慢速队列、720p 10 分钟、实时数字人/换脸各 5 分钟、TTS 总计限 5 次，无商用、无 API）", "en": "Free web generation: $0 tier (full-screen watermark, slow queue, 720p 10 min, 5 min each realtime avatar/face swap, 5 TTS runs total; no commercial use, no API)", "verifiedAt": "2026-12-30", "expiresAt": null}, bt: {"zh": "免费档全屏水印、慢速队列且无商用与 API；商用授权自 Business 档起步；所有付费档均按席位计费，API 自 Pro Max 档解锁", "en": "Free tier carries a full-screen watermark, slow queue, no commercial use and no API; the commercial licence starts at Business; all paid tiers are per seat, and API access unlocks at Pro Max"}, d: "数字人、换脸与 155+ 语种口型同步翻译工作台，并聚合 Seedance 2.6 / 2.6 Flash、Kling 4.5 Preview、PixVerse V6/V7、Wan 3.0、MAGI-2 等模型。Starter $12/席位/月（200 积分，1080p，去水印）；Pro 年付 $21/席位/月（月付 $30，600 积分，4K）；Pro Max 年付 $41.30/席位/月（月付 $59，1,200 积分，8K，解锁 API）；Business 年付 $174.30/席位/月（月付 $249，6,000 积分，16K，商用授权起步）；Enterprise 定制（积分永不过期）。", t: ["数字人", "换脸", "155+ 语种翻译", "多模型"], te: ["Avatars", "Face Swap", "155+ Lang Dubbing", "Multi-model"] },
  { c: "single", rg: "intl", n: "OpusClip", o: "OpusClip", u: "opus.pro", affUrl: "https://opus.pro/?via=zhe", affApproved: true, v: "ok", vd: "2026-12-21", k: "长视频智能切片成竖屏短视频，自动字幕与 9:16 重构图", of: {"tier": "official-free", "zh": "Free：每月 60 积分（带水印，3 天后不可导出）", "en": "Free: 60 credits/mo (watermarked; not exportable after 3 days)", "verifiedAt": "2026-12-21", "expiresAt": null}, bt: {"zh": "免费档带水印、不支持编辑，剪辑 3 天后不能再导出；定位切片与发布，不是完整时间线剪辑器", "en": "Free is watermarked with no editing and clips stop being exportable after 3 days; made for clipping and publishing, not full timeline editing"}, d: "把播客、访谈、直播等长视频切成带自动字幕与竖屏重构图的短视频，支持病毒感评分与多平台发布。Free 每月 60 积分（带水印）；Starter $15/月（150 积分）；Pro $29/月（年付折合 $14.50/月，300 积分）；Business 定制。", t: ["长转短", "自动字幕", "智能重构"], te: ["Long to Shorts", "Auto Captions", "AI Reframe"] },
  {"c":"audio","rg":"intl","n":"Suno","o":"Suno","u":"suno.com","v":"ok","vd":"2026-12-31","k":"人声歌曲与完整编曲，免费档每日积分","of":{"tier":"official-free","zh":"Free 每日 50 积分（7 次试用下载）","en":"Free: 50 credits/day (7 trial downloads)","verifiedAt":"2026-12-21","expiresAt":null},"bt":{"zh":"Free 自 2026-09-03 起无月度下载；Pro 仅 20 次下载/月、Premier 60 次/月，真实下载成本约 $0.50/首（年付 $0.40/首）","en":"Free has no monthly downloads since Sep 3, 2026 (7 trial downloads only); Pro allows 20 downloads/mo and Premier 60/mo — real cost ~$0.50/track ($0.40 annual)"},"d":"AI 写歌与人声歌曲生成平台：输入歌词或提示词即可生成完整编曲与演唱，最新模型 v6.1。Free 每日 50 积分；Pro $10/月（年付 $8）、Premier $30/月、Platinum $120/月（120 次下载）。","t":["人声歌曲","完整编曲"],"te":["Full Songs","Vocals"]},
  {"c":"audio","rg":"intl","n":"Mureka","o":"昆仑万维","u":"mureka.ai","affUrl":"https://www.mureka.ai/?utm_source=rewardful&via=6230b0","affApproved":true,"v":"ok","vd":"2026-12-31","k":"人声歌曲与 API，多语言风格覆盖","of":{"tier":"official-free","zh":"Free：每日 4 首（V7.5 免费模型，仅在线听，不可下载、无商用）","en":"Free: 4 songs/day on the free V7.5 model (listen-only, no downloads, no commercial use)","verifiedAt":"2026-12-31","expiresAt":null},"bt":{"zh":"Pro 约 500 首 MP3、Premier $30/月约 2,000 首；Free 每日 4 首（V7.5 免费模型，仅在线听、不可下载、无商用）；官方 API（platform.mureka.ai）$10 起充（1 并发），高并发档需 $1,000 起；第三方 AIMLAPI V9.5 约 $0.15/次","en":"Pro gives ~500 MP3 tracks and Premier $30/mo ~2,000; Free tier: 4 songs/day on the free V7.5 model (listen-only, no downloads, no commercial use); official API (platform.mureka.ai) starts at $10 (1 concurrent request), with high-concurrency tiers from $1,000; third-party AIMLAPI V9.5 ~$0.15/run"},"d":"昆仑万维旗下 AI 音乐生成平台，支持人声歌曲与器乐，覆盖多语种风格；最新模型 V9.6（2026-12-18 发布）。Free 每日 4 首（V7.5 免费模型，仅在线听、不可下载、无商用）；Pro $10/月（年付 $8）、Premier $30/月（年付 $24）；同时提供官方 API。","t":["人声歌曲","V9.6","API"],"te":["Full Songs","API"]},
  {"c":"audio","rg":"intl","n":"Google Flow Music","o":"Google Labs","u":"producer.ai","v":"ok","vd":"2026-12-21","k":"Google Labs 音乐工作台，Lyria 4 与每日免费补积分","of":{"tier":"official-free","zh":"Free 每日补积分","en":"Free: daily credit refill","verifiedAt":"2026-12-21","expiresAt":null},"bt":{"zh":"原 ProducerAI（Google Labs）；Gemini API 无免费档：Lyria 3.5 $0.08/首、Lyria 4 $0.10/首，每次编辑另算 $0.10；输出带 SynthID 水印与 C2PA","en":"Formerly ProducerAI (Google Labs); Gemini API has no free tier: Lyria 3.5 $0.08/song, Lyria 4 $0.10/song and every edit adds $0.10; output carries SynthID watermark and C2PA"},"d":"Google Labs 的音乐创作工作台（原 ProducerAI）：Starter $8/月（年付 $6）、Plus $24/月、Member $64/月；支持 Lyria 4。Gemini API 按首计费 $0.08–$0.10/song。","t":["音乐工作台","Lyria 4"],"te":["Music Studio","Lyria 4"]},
  {"c":"audio","rg":"intl","n":"Soundraw","o":"Soundraw","u":"soundraw.io","v":"ok","vd":"2026-12-21","k":"纯伴奏与无人声，无限 MP3 下载","bt":{"zh":"Free 仅试听不可下载；Creator 月付 $16.99、年付约 $11.04（2026-11 核验），无限 MP3 下载含个人与 10 人以下团队商用；全程无人声","en":"Free is preview-only with no downloads; Creator $16.99/mo or ~$11.04 annual (checked Nov 2026), unlimited MP3 downloads licensed for individuals and teams under 10; no vocals at all"},"d":"纯伴奏生成器：按风格、情绪、时长生成可编辑的无人声 BGM，适合视频配乐与直播背景。Creator 月付 $16.99，年付约 $11.04/月。","t":["纯伴奏","无人声"],"te":["Instrumental","No Vocals"]},
  {"c":"audio","rg":"intl","n":"Stable Audio","o":"Stability AI","u":"stableaudio.com","v":"ok","vd":"2026-12-21","k":"纯音乐与音效生成，适合氛围与配乐底轨","bt":{"zh":"Solo $12/月（660 积分，约 250 首 ≤3 分钟）；Session $30、Producer $90、Studio $199；偏纯乐与氛围音效，不适合带歌词人声曲","en":"Solo $12/mo (660 credits, ~250 tracks up to 3 min); Session $30, Producer $90, Studio $199; built for instrumentals and ambient SFX, not lyric vocals"},"d":"Stability AI 的音乐与音效生成工具：按风格与长度生成纯音乐和氛围音效。Solo $12/月、Session $30/月、Producer $90/月、Studio $199/月。","t":["纯音乐音效","氛围"],"te":["Instrumental","SFX"]},
  {"c":"audio","rg":"intl","n":"Mubert","o":"Mubert","u":"mubert.com","v":"ok","vd":"2026-12-21","k":"背景纯乐与商用授权，按生成次数计费","of":{"tier":"official-free","zh":"Free 25 首/5 次下载（带水印，非商用）","en":"Free: 25 tracks / 5 downloads (watermarked, non-commercial)","verifiedAt":"2026-12-21","expiresAt":null},"bt":{"zh":"Free 带水印非商用；Creator $14/月仅非商用，变现须上 Pro $39/月（500 生成/无限下载）；退订后不可用于新项目，禁流媒体发行与 Content ID，不退款（2026-12-14 核验）","en":"Free is watermarked and non-commercial; Creator $14/mo stays non-commercial — monetisation needs Pro $39/mo (500 generations/unlimited downloads); after cancellation no new projects, no streaming/Content ID, no refunds (checked Dec 14, 2026)"},"d":"AI 背景音乐生成：按场景无限生成 loop 与配乐。Free 可试用；Creator $14/月、Pro $39/月（商用）、Ultra $89/月（含客户外包与 App/游戏授权）。","t":["背景纯乐","商用授权"],"te":["Background","Commercial"]},
  {"c":"audio","rg":"intl","n":"AIVA","o":"AIVA","u":"aiva.ai","v":"ok","vd":"2026-12-21","k":"配乐与影视风格，Pro 档用户持完整版权","of":{"tier":"official-free","zh":"Free 每月 3 次下载（AIVA 持版权）","en":"Free: 3 downloads/mo (AIVA keeps copyright)","verifiedAt":"2026-12-21","expiresAt":null},"bt":{"zh":"Free 3 次下载/月且 AIVA 持版权；Standard €11/月（年付，15 下载，受限变现）；Pro €33/月（年付，300 下载 + WAV，用户持有完整版权）","en":"Free gives 3 downloads/mo and AIVA keeps the copyright; Standard €11/mo (annual, 15 downloads, restricted monetisation); Pro €33/mo (annual, 300 downloads + WAV, you own full copyright)"},"d":"AI 作曲与配乐工具，覆盖交响、影视、电子等风格，支持 MIDI 与分轨导出。Standard €11/月（年付）、Pro €33/月（年付，含 WAV 与完整版权）。","t":["配乐","版权"],"te":["Film Score","Copyright"]},
  {"c":"audio","rg":"intl","n":"Udio","o":"Udio","u":"udio.com","v":"ok","vd":"2026-12-31","k":"高保真人声歌曲（当前下载受限）","of":{"tier":"official-free","zh":"Free：每日 10 积分、每月 100 积分（不结转），每天 3 首完整长度","en":"Free: 10 credits/day and 100/month (no rollovers), 3 full-length songs per day","verifiedAt":"2026-12-31","expiresAt":null},"bt":{"zh":"高亮警示：2025-10-29 与 UMG 合作后关闭音视频/分轨下载（2025-11 仅开放过 48 小时窗口），过渡期协议生效且无法导出发行；2026-07 另遭 Sony Music 二次起诉","en":"Warning: since the Oct 29, 2025 UMG tie-up, audio/video and stem downloads are closed (only one 48-hour window in Nov 2025) and the transition deal blocks exporting for release; Sony Music filed a second suit in Jul 2026"},"d":"高保真人声歌曲生成，Suno 的主要竞品。Free 每日 10 积分 / 每月 100 积分（不结转）；Standard $10/月（年付 $8，2,400 积分）、Pro $30/月（年付 $24，6,000 积分）。当前受唱片公司协议影响，下载与商业发行受限，使用前务必确认最新条款。","t":["人声歌曲","下载受限"],"te":["Full Songs","Download limits"]},
  {"c":"audio","rg":"intl","n":"MiniMax Music 2.5 / 2.6","o":"MiniMax","u":"minimax.io","v":"ok","vd":"2026-12-21","k":"人声歌曲 API，最长约 6 分钟","bt":{"zh":"官网无永久免费档，预充值积分约 300 积分/次（估算约 $0.075/首，待控制台复核）；Venice API 上 2.6（最长约 6 分钟）与 2.5（约 4 分钟）均约 $0.18/首；官网以 MP3 为主，无 WAV/FLAC","en":"No permanent free tier; prepaid credits ~300/run (estimated ~$0.075/track, verify in console); on Venice API both 2.6 (up to ~6 min) and 2.5 (~4 min) cost ~$0.18/track; official output is MP3 only, no WAV/FLAC"},"d":"MiniMax 的音乐生成模型，官网以 MP3 输出为主，2.6 最长约 6 分钟、2.5 约 4 分钟。第三方 Venice API 约 $0.18/首，官网积分约 300 积分/次待控制台复核。","t":["音乐 API","最长 6 分钟"],"te":["Music API","Up to 6 min"]},
  {"c":"audio","rg":"intl","n":"Vocuno","o":"Vocuno","u":"vocuno.com","affUrl":"https://vocuno.com/?via=partners","affApproved":true,"v":"ok","vd":"2026-12-31","k":"多模型音乐聚合，一次订阅调用 Suno 等","of":{"tier":"official-free","zh":"免费注册，完成引导后送 1 首（一次性）","en":"Free signup; one free song after onboarding (one-off)","verifiedAt":"2026-12-31","expiresAt":null},"bt":{"zh":"Starter 4,000 积分约 160 首 Suno；Pro $49/月（年付 $34，含 WAV）、Studio $99/月（年付 $69）；免费注册完成引导送 1 首；Pro 年付 $34 含 20,000 积分（约 800 首 Suno），Studio 年付 $69 含无限创作 + 50,000 积分/月；订阅前先确认模型与商用条款","en":"Starter 4,000 credits ≈160 Suno tracks; Pro $49/mo (annual $34, WAV included), Studio $99/mo (annual $69); free signup includes one free song after onboarding; Pro annual $34 includes 20,000 credits (~800 Suno tracks), Studio annual $69 includes unlimited creation + 50,000 credits/mo; confirm the model list and licence terms before subscribing"},"d":"音乐生成聚合平台，一个订阅可调用 Suno 等多个模型。免费注册完成引导送 1 首；Starter $15/月（年付，月付 $19，4,000 积分）、Pro $49/月（年付 $34，20,000 积分，含 WAV）、Studio $99/月（年付 $69，无限创作 + 50,000 积分/月）。","t":["音乐聚合","多模型"],"te":["Music Aggregator","Multi-model"]},
  {"c":"audio","rg":"intl","n":"Fish Audio","o":"Fish Audio","u":"fish.audio","affUrl":"https://fish.audio/?fpr=2zt6ye","affApproved":true,"v":"ok","vd":"2026-12-31","k":"声音克隆与多语言 TTS，API 按字节约计费","of":{"tier":"official-free","zh":"Free 每月 8,000 积分（约 7 分钟，单次≤500 字符，3 个公开音色位）","en":"Free: 8,000 credits/month (~7 min; <=500 chars per run, 3 public voice slots)","verifiedAt":"2026-12-31","expiresAt":null},"bt":{"zh":"Free 8k 积分约 7 分钟；Plus $15/月（年付 $11，约 200 分钟）、Pro $100/月（年付 $75，约 1,620 分钟）；API s2-pro $15/M UTF-8 bytes（s3-pro 同价 $15 / 1M UTF-8 bytes），中文每字 3 字节，同字数约比英文贵 3 倍；s1 停用日期：2026-12-31（之后的 s1 请求自动转由 s3-pro 处理）","en":"Free 8k credits ≈7 minutes; Plus $15/mo (annual $11, ~200 min), Pro $100/mo (annual $75, ~1,620 min); API s2-pro bills $15 per M UTF-8 bytes (s3-pro same $15 / 1M UTF-8 bytes list price) — Chinese is 3 bytes/char, roughly 3× English cost per character; s1 retirement date: Dec 31, 2026 (s1 requests then go to s3-pro)"},"d":"开源起家的语音合成与声音克隆平台，支持多语言 TTS 与声音市场。Plus $15/月（年付 $11）、Pro $100/月（年付 $75）、Max $999/月（年付首年 50% off 约 $374.50，25M 积分）；API s2-pro 按 $15/M UTF-8 bytes 计费（s3-pro 同价）。","t":["配音克隆","API"],"te":["TTS & Clone","API"]},
  {"c":"audio","rg":"intl","n":"Cartesia","o":"Cartesia","u":"cartesia.ai","v":"ok","vd":"2026-12-21","k":"低延迟实时语音 TTS，Sonic 3.6 多语种","of":{"tier":"official-free","zh":"Free 20,000 积分（约 27 分钟，非商用）","en":"Free: 20,000 credits (~27 min, non-commercial)","verifiedAt":"2026-12-21","expiresAt":null},"bt":{"zh":"Sonic 3.6 首包 <90ms、44 语种、800+ 音色；Free 20k 积分约 27 分钟且非商用/无克隆；Pro $5/月（100k 积分 ≈ $0.038/分钟，按 750 字符/分钟）；Startup $49/月、Scale $299/月","en":"Sonic 3.6: <90ms first byte, 44 languages, 800+ voices; Free 20k credits ≈27 min, non-commercial and no cloning; Pro $5/mo (100k credits ≈ $0.038/min at 750 chars/min); Startup $49/mo, Scale $299/mo"},"d":"面向实时语音的 TTS API：Sonic 3.6 支持 44 语种与 800+ 音色。Pro $5/月（100k 积分）、Startup $49/月、Scale $299/月。","t":["实时语音","API"],"te":["Realtime TTS","API"]},
  {"c":"audio","rg":"intl","n":"MiniMax Audio","o":"MiniMax","u":"minimax.io/audio","v":"ok","vd":"2026-12-21","k":"配音、克隆与歌曲生成，免费额度含商用","of":{"tier":"official-free","zh":"Free 10,000 积分（约 12 分钟）","en":"Free: 10,000 credits (~12 min)","verifiedAt":"2026-12-21","expiresAt":null},"bt":{"zh":"Free 10k 积分约 12 分钟 HD 或约 33 首歌曲（标注免费期生成歌曲含商用）；Starter 100k、Creator $17/月（年付 $13，330k）、Standard $38/月、Pro $150/月","en":"Free 10k credits ≈12 min HD or ~33 songs (free-period songs marked commercially usable); Starter 100k, Creator $17/mo (annual $13, 330k), Standard $38/mo, Pro $150/mo"},"d":"MiniMax 的音频创作站：TTS、声音克隆与 AI 歌曲生成。Free 10,000 积分；Creator $17/月（年付 $13，330k 积分）、Standard $38/月、Pro $150/月。","t":["配音克隆","多语言"],"te":["TTS & Clone","Multilingual"]},
  {"c":"audio","rg":"intl","n":"Speechify Studio","o":"Speechify","u":"speechify.com/pricing-studio/","v":"ok","vd":"2026-12-21","k":"长配音与译制，年付大积分池含商用","of":{"tier":"official-free","zh":"Free 600 积分","en":"Free: 600 credits","verifiedAt":"2026-12-21","expiresAt":null},"bt":{"zh":"Free 600 积分；Starter $100/年（86,400 积分，含商用/配音/译制）、Creator $300/年（345,600 积分）；仅支持年付，不适合单月试用","en":"Free 600 credits; Starter $100/yr (86,400 credits with commercial use, voiceover and dubbing), Creator $300/yr (345,600 credits); annual billing only — no single-month trial"},"d":"Speechify 的配音与译制工作台：长文转语音、AI 配音与视频译制。Starter $100/年（86,400 积分）、Creator $300/年（345,600 积分），仅年付。","t":["长配音","译制"],"te":["Voiceover","Dubbing"]},
  {"c":"audio","rg":"intl","n":"Murf AI","o":"Murf AI","u":"murf.ai","v":"ok","vd":"2026-12-21","k":"课件与口播配音，团队小时池与 API","of":{"tier":"official-free","zh":"Free 总计 10 分钟（不可下载、无商用）","en":"Free: 10 minutes total (no download, no commercial use)","verifiedAt":"2026-12-21","expiresAt":null},"bt":{"zh":"Free 总计 10 分钟但不可下载、无商用；Creator $19/月（$228/年，24 小时/年）、Business $66/月（$792/年，96 小时/年）；重录同样扣减年池；API 含 $10 免费试算，TTS $0.01–$0.03/千字符","en":"Free is 10 minutes total with no downloads and no commercial use; Creator $19/mo ($228/yr, 24 h/yr), Business $66/mo ($792/yr, 96 h/yr); re-renders burn the same annual pool; API includes a $10 trial, TTS $0.01–$0.03 per 1k characters"},"d":"企业与教育场景常用的配音平台，支持团队协作与 API。Creator $19/月（年付 $228，24 小时/年）、Business $66/月（年付 $792，96 小时/年）。","t":["课件配音","API"],"te":["Studio TTS","API"]},
  {"c":"audio","rg":"intl","n":"Sonilo","o":"Sonilo","u":"sonilo.com","v":"ok","vd":"2026-12-21","k":"视频配音效与配乐，按秒 API 生成","bt":{"zh":"官网直订价待核验；第三方路由：Segmind 视频转音频 $0.01125/秒（音乐或音效）、$0.0225/秒（双轨）；Venice Sonilo V1.1 音效 $0.1242/分钟","en":"Official direct pricing unverified; third-party routes: Segmind video-to-audio $0.01125/s (music or SFX) or $0.0225/s (dual track); Venice Sonilo V1.1 SFX $0.1242/min"},"d":"把视频转成匹配的配乐或音效的 API 工具，按秒计费。第三方 Segmind 约 $0.01125/秒（单轨）、$0.0225/秒（双轨）；Venice Sonilo V1.1 音效 $0.1242/分钟。","t":["视频配音效","API"],"te":["Video-to-Audio","API"]},
  {"c":"audio","rg":"cn","n":"海绵音乐","o":"字节跳动 / 抖音","u":"haimian.com","v":"ok","vd":"2026-12-21","k":"抖音旗下网页版免费写歌（商用需授权）","of":{"tier":"official-free","zh":"网页版免费使用（商用需授权）","en":"Free on web (commercial licence required)","verifiedAt":"2026-12-21","expiresAt":null},"bt":{"zh":"抖音旗下网页版免费 AI 写歌；据 2026-06 协议报道，版权由用户与平台共同享有，个人非商用外须平台授权，平台保留独占商业开发权","en":"ByteDance/Douyin's free web AI song maker; per Jun 2026 reporting, copyright is shared between user and platform — commercial use needs a platform licence and the platform keeps exclusive commercial development rights"},"d":"抖音旗下的免费 AI 音乐生成工具，网页端可直接写歌与生成人声歌曲。个人可免费使用，商用需获得平台授权。","t":["人声歌曲","免费试用"],"te":["Full Songs","Free to try"]},
  {"c":"audio","rg":"cn","n":"天工 AI 音乐","o":"昆仑万维","u":"music.tiangong.cn","v":"ok","vd":"2026-12-21","k":"昆仑万维国内版 AI 音乐（待登录核验）","bt":{"zh":"昆仑万维国内版（Mureka 同集团），公开页未披露最新档位，需手机登录后核验","en":"Kunlun Tech's China-only edition (sister product to Mureka); public pages do not list current tiers — sign in by phone to verify"},"d":"昆仑万维旗下的国内 AI 音乐生成平台，与海外 Mureka 同集团。公开页未披露最新套餐价格，需手机登录后查看。","t":["人声歌曲","待核验"],"te":["Full Songs","Verify"]},
  {"c":"audio","rg":"cn","n":"魔音工坊","o":"魔音工坊","u":"moyin.com","v":"ok","vd":"2026-12-21","k":"短视频与有声书配音，约 ¥48/月起","bt":{"zh":"短视频/有声书配音平台；价格来自 2026-06 第三方评测，官网具体分档与音色解锁门槛待登录复核","en":"Short-video and audiobook voiceover platform; price comes from a Jun 2026 third-party review — plan tiers and voice-unlock thresholds need a signed-in check"},"d":"面向短视频与有声书的 AI 配音平台，提供多音色与声音克隆。第三方评测约 ¥48/月起，最新分档需登录官网核验。","t":["短视频配音","待核验"],"te":["Voiceover","Verify"]}

];

// 首页「场景算账」面板数据（zh/en），由首页与英文首页共用
window.SCENES = [
  {
    "id": "anime",
    "zh": "3 分钟漫剧（1080p）",
    "en": "3-min Anime (1080p)",
    "sub": {
      "zh": "按 180 秒、2.5 次重试估算",
      "en": "180s, 2.5x retries"
    },
    "items": [
      {
        "n": "MAGI-2",
        "price": {
          "zh": "¥0.5/秒",
          "en": "$0.07/s"
        },
        "bill": {
          "zh": "180 秒约 ¥90 · 含重试 ¥225",
          "en": "180s ≈ $13.4 · retries ≈ $33.6"
        },
        "note": {
          "zh": "1080p 最低单价，适合铺量",
          "en": "Lowest 1080p rate; suited to volume"
        },
        "href": "pricing.html"
      },
      {
        "n": {
          "zh": "可灵 API",
          "en": "Kling API"
        },
        "price": {
          "zh": "¥0.6–1.2/秒",
          "en": "$0.09–0.18/s"
        },
        "bill": {
          "zh": "180 秒约 ¥108–216 · 含重试 ¥270–540",
          "en": "180s ≈ $16.1–32.2 · retries ≈ $40.3–80.6"
        },
        "note": {
          "zh": "国内低价档，需自接 API",
          "en": "Low China rate; bring your own API setup"
        },
        "href": "pricing.html"
      },
      {
        "n": {
          "zh": "Seedance 2.6 Flash",
          "en": "Seedance 2.6 Flash"
        },
        "price": {
          "zh": "¥1.2/秒",
          "en": "$0.18/s"
        },
        "bill": {
          "zh": "180 秒约 ¥216 · 含重试 ¥540",
          "en": "180s ≈ $32.2 · retries ≈ $80.6"
        },
        "note": {
          "zh": "带原生音频，4–30 秒",
          "en": "Native audio, 4–30s clips"
        },
        "href": "seedance/2-6.html"
      }
    ]
  },
  {
    "id": "ad",
    "zh": "15 秒口播带货",
    "en": "15s Ad Clip",
    "sub": {
      "zh": "短视频 / 口播投放",
      "en": "Short social and talking-head ads"
    },
    "items": [
      {
        "n": "Pika",
        "price": {
          "zh": "$10/月起",
          "en": "from $10/mo"
        },
        "bill": {
          "zh": "5 秒片段约 $0.17",
          "en": "5s clip ≈ $0.17"
        },
        "note": {
          "zh": "社媒特效模板，快节奏出片",
          "en": "Social effect templates, fast output"
        },
        "href": "pricing.html"
      },
      {
        "n": "HeyGen",
        "price": {
          "zh": "$29/月",
          "en": "$29/mo"
        },
        "bill": {
          "zh": "Creator 档 600 积分/月",
          "en": "Creator: 600 credits/mo"
        },
        "note": {
          "zh": "175+ 语言口型翻译与数字人口播",
          "en": "175+ language lip-sync and avatar presenters"
        },
        "href": "tools/heygen/"
      },
      {
        "n": {
          "zh": "Seedance 2.6 Flash",
          "en": "Seedance 2.6 Flash"
        },
        "price": {
          "zh": "¥1.2/秒",
          "en": "$0.18/s"
        },
        "bill": {
          "zh": "15 秒约 ¥18",
          "en": "15s ≈ $2.7"
        },
        "note": {
          "zh": "原生音频，适合产品镜头",
          "en": "Native audio for product shots"
        },
        "href": "seedance/2-6.html"
      }
    ]
  },
  {
    "id": "cine",
    "zh": "4K 电影空镜",
    "en": "4K Cinematic",
    "sub": {
      "zh": "按 15 秒 4K 片段估算",
      "en": "15s 4K shot estimates"
    },
    "items": [
      {
        "n": {
          "zh": "Seedance 2.6 旗舰版",
          "en": "Seedance 2.6 flagship"
        },
        "price": {
          "zh": "¥6.0/秒（4K）",
          "en": "$0.9/s (4K)"
        },
        "bill": {
          "zh": "15 秒 4K 约 ¥90",
          "en": "15s 4K ≈ $13.4"
        },
        "note": {
          "zh": "原生 4K，支持视频编辑与续写",
          "en": "Native 4K with Edit and Extend"
        },
        "href": "seedance/2-6.html"
      },
      {
        "n": "Veo 3.1",
        "price": {
          "zh": "¥6.43/秒",
          "en": "$0.96/s"
        },
        "bill": {
          "zh": "15 秒约 ¥96",
          "en": "15s ≈ $14.3"
        },
        "note": {
          "zh": "物理材质与原生音频标杆",
          "en": "Physics realism and native audio reference"
        },
        "href": "pricing.html"
      },
      {
        "n": "Runway Gen-4.5",
        "price": {
          "zh": "¥0.64–1.93/秒",
          "en": "$0.1–0.29/s"
        },
        "bill": {
          "zh": "15 秒约 ¥10–29",
          "en": "15s ≈ $1.5–4.3"
        },
        "note": {
          "zh": "Aleph 帧级编辑与电影感",
          "en": "Aleph frame-level editing and cinematic look"
        },
        "href": "tools/runway/"
      }
    ]
  },
  {
    "id": "api",
    "zh": "最省钱按量 API",
    "en": "Cheapest Pay-as-you-go API",
    "sub": {
      "zh": "按秒计费、不绑月卡",
      "en": "Per-second billing, no monthly seat"
    },
    "items": [
      {
        "n": "MAGI-2",
        "price": {
          "zh": "¥0.5/秒",
          "en": "$0.07/s"
        },
        "bill": {
          "zh": "1080p，按秒计费",
          "en": "1080p, billed per second"
        },
        "note": {
          "zh": "1080p 最低价",
          "en": "Lowest 1080p rate"
        },
        "href": "pricing.html"
      },
      {
        "n": {
          "zh": "可灵 API",
          "en": "Kling API"
        },
        "price": {
          "zh": "¥0.6–1.2/秒",
          "en": "$0.09–0.18/s"
        },
        "bill": {
          "zh": "第三方口径区间",
          "en": "Third-party reported range"
        },
        "note": {
          "zh": "需自行完成 API 对接",
          "en": "Requires your own API integration"
        },
        "href": "pricing.html"
      },
      {
        "n": {
          "zh": "Seedance 2.6 Flash",
          "en": "Seedance 2.6 Flash"
        },
        "price": {
          "zh": "¥0.6/秒（720p）",
          "en": "$0.09/s (720p)"
        },
        "bill": {
          "zh": "720p ¥0.6 / 1080p ¥1.2",
          "en": "720p $0.09 / 1080p $0.18"
        },
        "note": {
          "zh": "官方 API，12-18 上线",
          "en": "Official API, live since Dec 18"
        },
        "href": "seedance/2-6.html"
      }
    ]
  }
];

// 首屏「3 秒场景算账」元数据：Tab 短标签、时长（秒）、每项单秒价区间 ps=[min,max]（CNY）。
// 说明：ad 场景原本的 Pika / HeyGen 为订阅制无法按秒折算，这里换成可按秒计价的同场景工具，保证 Top3 可算。
(function () {
  var S = window.SCENES; if (!S || !S.length) return;
  var TAB = {
    anime: { zh: "3分钟漫剧", en: "3-min Anime" },
    ad: { zh: "15秒带货", en: "15s Ad Clip" },
    cine: { zh: "4K空镜", en: "4K Cinematic" },
    api: { zh: "最省API", en: "Cheapest API" }
  };
  var SEC = { anime: 180, ad: 15, cine: 15, api: 60 };
  var PS = {
    "MAGI-2": [0.5, 0.5],
    "可灵 API": [0.6, 1.2],
    "Seedance 2.6 Flash": [1.2, 1.2],
    "Seedance 2.6 旗舰版": [6, 6],
    "Veo 3.1": [6.43, 6.43],
    "Veo 3.1 Fast": [1.01, 1.01],
    "Runway Gen-4.5": [0.64, 1.93]
  };
  function nm(it) { return typeof it.n === "string" ? it.n : it.n.zh; }
  S.forEach(function (sc) {
    sc.tab = TAB[sc.id] || { zh: sc.zh, en: sc.en };
    sc.sec = SEC[sc.id] || 60;
    sc.items = sc.items.filter(function (it) { return !!PS[nm(it)]; });
    sc.items.forEach(function (it) { it.ps = PS[nm(it)]; });
  });
  var ad = S.filter(function (s) { return s.id === "ad"; })[0];
  if (ad && ad.items.length < 3) {
    var anime = S.filter(function (s) { return s.id === "anime"; })[0];
    var kling = anime && anime.items.filter(function (it) { return nm(it) === "可灵 API"; })[0];
    if (kling) ad.items.push(JSON.parse(JSON.stringify(kling)));
    ad.items.push({
      n: { zh: "Veo 3.1 Fast", en: "Veo 3.1 Fast" },
      price: { zh: "¥1.01/秒", en: "$0.15/s" },
      bill: { zh: "15 秒约 ¥15", en: "15s ≈ $2.2" },
      note: { zh: "带音频，仅 API 渠道", en: "With audio, API-only" },
      href: "pricing.html",
      ps: [1.01, 1.01]
    });
  }
})();

// 7 日雷达选条目：按日期倒序，并按键（同一事件/模型的多条更新只保留最新一条）去重
(function () {
  window.pickUpdates = function (n) {
    var list = window.SITES.filter(function (s) { return s.lu && s.lu.date; });
    list.sort(function (a, b) { return String(b.lu.date).localeCompare(String(a.lu.date)); });
    var seen = {}, out = [];
    for (var i = 0; i < list.length && out.length < n; i++) {
      var s = list[i];
      var key = s.lu.key || String(s.lu.zh || s.lu.en || s.n).slice(0, 6);
      if (seen[key]) continue;
      seen[key] = 1; out.push(s);
    }
    return out;
  };
})();
