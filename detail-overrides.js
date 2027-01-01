/**
 * 重点详情页的价格决策主题覆写（title / H1 / meta description / 首段直接回答 / 价格拆解表 / FAQ）。
 * 被 build-detail.js 读取：window.DETAIL_PRICING[工具名][lang]。
 */
window.DETAIL_PRICING = {
  "AKOOL": {
    zh: {
      title: "AKOOL 价格 2026：$12/月起、积分与商用门槛｜aividcost",
      h1: "AKOOL 价格与商用授权（2026）：席位、积分、API 与免费水印",
      desc: "AKOOL 按席位计费：Starter $12/席位/月、Pro 年付 $21、Pro Max 年付 $41.30 解锁 API、Business 年付 $174.30 起含商用授权；Free 档全屏水印且无商用。免费额度、155+ 语种翻译与多模型覆盖一并核对。",
      lead: "AKOOL 是数字人、换脸与 155+ 语种口型同步翻译工作台，并接入 Seedance 2.6 / 2.6 Flash、Kling 4.5 Preview、PixVerse V6/V7、Wan 3.0、MAGI-2 等模型。所有付费档按席位计费：Starter $12/席位/月（200 积分，1080p，去水印）起步；API 需 Pro Max（年付 $41.30/席位/月）；商用授权自 Business（年付 $174.30/席位/月）起步。Free $0 档带全屏水印、慢速队列，无商用、无 API。核对日期 2026-12-30。",
      extraHtml: `
<section id="pricing">
<h2>AKOOL 阶梯定价（美元 / 席位 / 月）</h2>
<div style="overflow-x:auto"><table><thead><tr><th>档位</th><th class="num">月付</th><th class="num">年付折合</th><th class="num">积分</th><th>清晰度与能力</th><th>API / 商用</th></tr></thead><tbody>
<tr><td><b>Free</b></td><td class="num">$0</td><td class="num">$0</td><td class="num">按免费配额</td><td>720p 10 分钟；实时数字人 / 换脸各 5 分钟；TTS 总计限 5 次；全屏水印、慢速队列</td><td>无商用、无 API</td></tr>
<tr><td><b>Starter</b></td><td class="num">$12 / 席位 / 月</td><td class="num">$12 / 席位 / 月</td><td class="num">200</td><td>1080p；去水印</td><td>无 API；商用范围以官网条款为准</td></tr>
<tr><td><b>Pro</b></td><td class="num">$30 / 席位 / 月</td><td class="num">$21 / 席位 / 月</td><td class="num">600</td><td>4K；部分模型支持 Unlimited Mode</td><td>无 API；商用范围以官网条款为准</td></tr>
<tr><td><b>Pro Max</b></td><td class="num">$59 / 席位 / 月</td><td class="num">$41.30 / 席位 / 月</td><td class="num">1,200</td><td>8K；解锁 API</td><td>API 自此档解锁</td></tr>
<tr><td><b>Business</b></td><td class="num">$249 / 席位 / 月</td><td class="num">$174.30 / 席位 / 月</td><td class="num">6,000</td><td>16K；团队席位</td><td>商业授权自此档起步</td></tr>
<tr><td><b>Enterprise</b></td><td class="num" colspan="2">定制报价</td><td class="num">按合同</td><td>定制配额与部署</td><td>积分永不过期</td></tr>
</tbody></table></div>
<div class="note">核对于 2026-12-30。官方定价页：<a href="https://akool.com/zh-cn/pricing" target="_blank" rel="noopener">akool.com/zh-cn/pricing</a>（英文：<a href="https://akool.com/pricing" target="_blank" rel="noopener">akool.com/pricing</a>）。所有价格为美元按席位计费，未做人民币折算；商业授权范围请以上线前官网条款为准。</div>
</section>
<section id="capabilities">
<h2>支持模型与核心能力</h2>
<table><tbody>
<tr><td><b>数字人</b></td><td>实时数字人（Realtime Avatar）与工作室数字人（Studio Avatar），支持口播、脚本驱动与多语种配音</td></tr>
<tr><td><b>换脸</b></td><td>图片 / 视频换脸，用于广告与本地化素材替换；需取得肖像授权</td></tr>
<tr><td><b>翻译与配音</b></td><td>155+ 语种口型同步翻译（lip-sync dubbing）与 TTS</td></tr>
<tr><td><b>多模型工作台</b></td><td>Seedance 2.6 / 2.6 Flash、Kling 4.5 Preview、PixVerse V6/V7、Wan 3.0、MAGI-2 等模型统一按积分结算</td></tr>
</tbody></table>
</section>`,
      faq: [
        ["AKOOL 免费版有水印吗？", "有：Free $0 档为全屏水印，并限制为慢速队列、720p 10 分钟、实时数字人 / 换脸各 5 分钟、TTS 总计 5 次；无商用授权、无 API。去水印需从 Starter $12/席位/月起。"],
        ["AKOOL 的商用授权从哪一档开始？", "官方商用授权自 Business 档起步：年付 $174.30/席位/月（月付 $249/席位/月，6,000 积分，16K）。Starter / Pro / Pro Max 的商用范围请以官网最新条款为准，发布前务必核对。"],
        ["AKOOL API 在哪一档解锁？", "Pro Max 档解锁 API：年付 $41.30/席位/月（月付 $59，1,200 积分，8K）。Free、Starter 与 Pro 均无 API 访问。"],
        ["AKOOL 是按席位还是按账号计费？", "所有付费档均按席位（seat）计费，积分随档位附赠；团队增加成员需购买额外席位。Enterprise 为定制报价，积分永不过期。核对于 2026-12-30。"]
      ]
    },
    en: {
      title: "AKOOL Pricing 2026: From $12/mo, Credits & License | aividcost",
      h1: "AKOOL Pricing (2026): Per-Seat Tiers, Credits, API & Commercial License",
      desc: "AKOOL bills per seat: Starter $12, Pro $21 annual, Pro Max $41.30 annual (API), Business $174.30 annual (commercial licence); Free is watermarked.",
      lead: "AKOOL is an avatar, face-swap and 155+ language lip-sync dubbing workspace that also aggregates Seedance 2.6 / 2.6 Flash, Kling 4.5 Preview, PixVerse V6/V7, Wan 3.0 and MAGI-2. Every paid tier is priced per seat: Starter starts at $12/seat/mo (200 credits, 1080p, watermark removed); API access unlocks at Pro Max ($41.30/seat/mo annual); the commercial licence starts at Business ($174.30/seat/mo annual). The $0 Free tier carries a full-screen watermark, slow queue, no commercial use and no API. Checked 2026-12-30.",
      extraHtml: `
<section id="pricing">
<h2>AKOOL tiers (USD per seat / month)</h2>
<div style="overflow-x:auto"><table><thead><tr><th>Tier</th><th class="num">Monthly</th><th class="num">Annual equiv.</th><th class="num">Credits</th><th>Resolution &amp; features</th><th>API / commercial</th></tr></thead><tbody>
<tr><td><b>Free</b></td><td class="num">$0</td><td class="num">$0</td><td class="num">Free quota</td><td>720p 10 min; 5 min each realtime avatar / face swap; 5 TTS runs total; full-screen watermark, slow queue</td><td>No commercial use, no API</td></tr>
<tr><td><b>Starter</b></td><td class="num">$12 / seat / mo</td><td class="num">$12 / seat / mo</td><td class="num">200</td><td>1080p; watermark removed</td><td>No API; commercial scope per official terms</td></tr>
<tr><td><b>Pro</b></td><td class="num">$30 / seat / mo</td><td class="num">$21 / seat / mo</td><td class="num">600</td><td>4K; Unlimited Mode on selected models</td><td>No API; commercial scope per official terms</td></tr>
<tr><td><b>Pro Max</b></td><td class="num">$59 / seat / mo</td><td class="num">$41.30 / seat / mo</td><td class="num">1,200</td><td>8K; API unlocked</td><td>API access starts here</td></tr>
<tr><td><b>Business</b></td><td class="num">$249 / seat / mo</td><td class="num">$174.30 / seat / mo</td><td class="num">6,000</td><td>16K; team seats</td><td>Commercial licence starts here</td></tr>
<tr><td><b>Enterprise</b></td><td class="num" colspan="2">Custom quote</td><td class="num">By contract</td><td>Custom quota and deployment</td><td>Credits never expire</td></tr>
</tbody></table></div>
<div class="note">Checked 2026-12-30. Official pricing: <a href="https://akool.com/pricing" target="_blank" rel="noopener">akool.com/pricing</a> (Chinese interface: <a href="https://akool.com/zh-cn/pricing" target="_blank" rel="noopener">akool.com/zh-cn/pricing</a>). All figures are USD per seat; no CNY conversion is applied here. Confirm commercial rights on the official terms before publishing.</div>
</section>
<section id="capabilities">
<h2>Models and capabilities</h2>
<table><tbody>
<tr><td><b>Avatars</b></td><td>Realtime Avatar and Studio Avatar for script-led presenter videos and multilingual delivery</td></tr>
<tr><td><b>Face swap</b></td><td>Image and video face swap for ad localisation and replacement shots; obtain portrait consent first</td></tr>
<tr><td><b>Translation</b></td><td>155+ language lip-sync dubbing and TTS</td></tr>
<tr><td><b>Multi-model workspace</b></td><td>Seedance 2.6 / 2.6 Flash, Kling 4.5 Preview, PixVerse V6/V7, Wan 3.0, MAGI-2 on one credit ledger</td></tr>
</tbody></table>
</section>`,
      faq: [
        ["Does the AKOOL free tier have a watermark?", "Yes. The $0 Free tier applies a full-screen watermark and limits usage to a slow queue, 720p 10 minutes, 5 minutes each for realtime avatars and face swap, and 5 TTS runs total. It has no commercial licence and no API. Watermark removal starts at Starter, $12/seat/mo."],
        ["Which AKOOL tier includes a commercial licence?", "The official commercial licence starts at Business: $174.30/seat/mo billed annually ($249/seat/mo monthly, 6,000 credits, 16K). Check the official terms for commercial scope on Starter, Pro and Pro Max before publishing."],
        ["Which AKOOL tier unlocks the API?", "Pro Max unlocks API access: $41.30/seat/mo annual ($59/seat/mo monthly, 1,200 credits, 8K). Free, Starter and Pro have no API access."],
        ["Does AKOOL charge per seat or per account?", "Every paid tier is billed per seat with an included credit allowance; adding team members requires additional seats. Enterprise is a custom quote with credits that never expire. Checked 2026-12-30."]
      ]
    }
  },
  "通义万相": {
    zh: {
      title: "通义万相 Wan 3.0 & HappyWan API 价格（2026）：单秒成本与区域差价｜aividcost",
      h1: "Wan 3.0 & HappyWan API 价格（2026）：每秒成本与区域费率",
      desc: "Wan 3.0 与 HappyWan API 美元定价：新加坡标准价 $0.05 / $0.10 / $0.20 每秒（480p/720p/1080p），Prime $0.068 / $0.14 / $0.28；美东与北京区更低；输入视频同样计费；新用户 30 秒免费额度 90 天。",
      lead: "Wan 3.0 是阿里云百炼（Model Studio）上的托管视频 API，不是开源权重：新加坡标准价 $0.05 / $0.10 / $0.20 每秒（480p / 720p / 1080p），Prime 档 $0.068 / $0.14 / $0.28；美东与北京区更便宜；输入视频同样按秒计费；新账号可领 30 秒免费额度（有效期 90 天）。HappyWan 于 2026-12-07 上线，新加坡标准价同为 $0.05 / $0.10 / $0.20 每秒，区别在单条最长时长（45 秒）与接口能力。",
      extraHtml: `
<section id="pricing">
<h2>Wan 3.0 与 HappyWan API 价格（美元 / 秒）</h2>
<div style="overflow-x:auto"><table><thead><tr><th>模型</th><th>区域 / 档位</th><th class="num">480p</th><th class="num">720p</th><th class="num">1080p</th><th>说明</th></tr></thead><tbody>
<tr><td><b>Wan 3.0</b></td><td>新加坡 — 标准价</td><td class="num">$0.05</td><td class="num">$0.10</td><td class="num">$0.20</td><td>托管 API，非开源权重；输入视频同样计费</td></tr>
<tr><td><b>Wan 3.0</b></td><td>新加坡 — Prime</td><td class="num">$0.068</td><td class="num">$0.14</td><td class="num">$0.28</td><td>优先容量档</td></tr>
<tr><td><b>Wan 3.0</b></td><td>美东 / 北京</td><td class="num" colspan="3">低于新加坡价 — 以 Model Studio 控制台实时区域价为准</td><td>按区域计费</td></tr>
<tr><td><b>HappyWan</b></td><td>新加坡 — 标准价</td><td class="num">$0.05</td><td class="num">$0.10</td><td class="num">$0.20</td><td>2026-12-07 上线；单条最长 45 秒</td></tr>
</tbody></table></div>
<div class="note">核对于 2026-12-19。价格为阿里云百炼（Model Studio）美元价；新用户赠 30 秒免费额度，有效期 90 天；带视频输入（编辑 / 续写）的任务按相同单秒价叠加输入视频费用。</div>
</section>
<section>
<h2>Wan 3.0 与 HappyWan 的区别</h2>
<table><tbody>
<tr><td><b>是什么</b></td><td>Wan 3.0 是阿里云百炼上的托管视频 API，<b>不是</b>开源权重下载；HappyWan 是独立 API 模型，面向更长单条与大量参考素材。</td></tr>
<tr><td><b>上线时间</b></td><td>HappyWan 于 2026-12-07 上线；Wan 3.0 是上一代旗舰线。</td></tr>
<tr><td><b>单条最长</b></td><td>Wan 3.0 最长 30 秒；HappyWan 单次最长 45 秒。</td></tr>
<tr><td><b>参考素材</b></td><td>HappyWan 支持最多 70 组全模态参考；Wan 3.0 以文本、图片与视频编辑工作流为主。</td></tr>
<tr><td><b>计费</b></td><td>新加坡标准价相同（$0.05 / $0.10 / $0.20 每秒），输入视频都计费；Prime 档在 Wan 3.0 价格表列出，HappyWan 按标准价计。</td></tr>
</tbody></table>
</section>`,
      faq: [
        ["Wan 3.0 API 多少钱？", "新加坡标准价 $0.05 / $0.10 / $0.20 每秒（480p / 720p / 1080p），Prime 档 $0.068 / $0.14 / $0.28；美东与北京区更低。输入视频同样计费。核对于 2026-12-19。"],
        ["Wan 3.0 是开源模型吗？", "不是。Wan 3.0 通过阿里云百炼托管 API 提供，需要按量付费，不提供开源权重下载。"],
        ["HappyWan 和 Wan 3.0 有什么区别？", "HappyWan 于 2026-12-07 上线，新加坡标准价与 Wan 3.0 相同（$0.05 / $0.10 / $0.20 每秒），但单条最长 45 秒、支持最多 70 组全模态参考；Wan 3.0 最长 30 秒。"],
        ["Wan 3.0 / HappyWan 有免费额度吗？", "有：新用户 30 秒免费生成额度，有效期 90 天。"]
      ]
    },
    en: {
      title: "Wan 3.0 & HappyWan API Pricing: $/sec Rates | aividcost",
      h1: "Wan 3.0 & HappyWan API Pricing (2026): Cost per Second & Region Rates",
      desc: "Wan 3.0 / HappyWan API in USD: Singapore standard $0.05 / $0.10 / $0.20 per second (480p / 720p / 1080p), Prime $0.068 / $0.14 / $0.28; 30s free for 90 days.",
      lead: "Wan 3.0 is Alibaba's hosted video API on Model Studio — not open weights. In Singapore the standard price is $0.05 / $0.10 / $0.20 per second (480p / 720p / 1080p), and the Prime tier is $0.068 / $0.14 / $0.28. US East and Beijing regions cost less, input video is billed at the same per-second rate, and new accounts get 30 seconds free for 90 days. HappyWan (launched Dec 7, 2026) uses the same Singapore standard rates — $0.05 / $0.10 / $0.20 per second — and differs in maximum clip length (45s) and API surface.",
      extraHtml: `
<section id="pricing">
<h2>Wan 3.0 vs HappyWan API pricing (USD per second)</h2>
<div style="overflow-x:auto"><table><thead><tr><th>Model</th><th>Region / tier</th><th class="num">480p</th><th class="num">720p</th><th class="num">1080p</th><th>Notes</th></tr></thead><tbody>
<tr><td><b>Wan 3.0</b></td><td>Singapore — Standard</td><td class="num">$0.05</td><td class="num">$0.10</td><td class="num">$0.20</td><td>Hosted API, not open weights; input video billed like output</td></tr>
<tr><td><b>Wan 3.0</b></td><td>Singapore — Prime</td><td class="num">$0.068</td><td class="num">$0.14</td><td class="num">$0.28</td><td>Priority capacity tier</td></tr>
<tr><td><b>Wan 3.0</b></td><td>US East / Beijing</td><td class="num" colspan="3">Lower than Singapore — check the live regional rate in the Model Studio console</td><td>Region-specific billing</td></tr>
<tr><td><b>HappyWan</b></td><td>Singapore — Standard</td><td class="num">$0.05</td><td class="num">$0.10</td><td class="num">$0.20</td><td>Launched 2026-12-07; up to 45s per clip</td></tr>
</tbody></table></div>
<div class="note">Checked 2026-12-19. Prices are USD on Alibaba Cloud Model Studio. New accounts get 30 seconds of free generation for 90 days. Tasks with video input (edit or extend) add input-video billing on top at the same per-second rate.</div>
</section>
<section>
<h2>Wan 3.0 vs HappyWan: what is different</h2>
<table><tbody>
<tr><td><b>What it is</b></td><td>Wan 3.0 is Alibaba's managed video API on Model Studio; it is <b>not</b> an open-weights download. HappyWan is a separate API model aimed at longer single takes and heavy reference use.</td></tr>
<tr><td><b>Launch</b></td><td>HappyWan went live on 2026-12-07; Wan 3.0 is the preceding flagship line.</td></tr>
<tr><td><b>Max clip length</b></td><td>Wan 3.0 up to 30s; HappyWan up to 45s per generation.</td></tr>
<tr><td><b>References</b></td><td>HappyWan accepts up to 70 multimodal references; Wan 3.0 centres on text, image and video editing workflows.</td></tr>
<tr><td><b>Billing</b></td><td>Identical Singapore standard rate ($0.05 / $0.10 / $0.20 per second); input video is billed on both. The Prime tier is listed for Wan 3.0; HappyWan bills at the standard rate.</td></tr>
</tbody></table>
</section>`,
      faq: [
        ["How much does the Wan 3.0 API cost?", "In Singapore the standard rate is $0.05 / $0.10 / $0.20 per second (480p / 720p / 1080p) and Prime is $0.068 / $0.14 / $0.28; US East and Beijing cost less. Input video is billed too. Checked 2026-12-19."],
        ["Is Wan 3.0 open source?", "No. Wan 3.0 is offered as a hosted, pay-as-you-go API on Alibaba Cloud Model Studio; there is no open-weights download."],
        ["What is the difference between HappyWan and Wan 3.0?", "HappyWan launched on 2026-12-07 at the same Singapore standard rates ($0.05 / $0.10 / $0.20 per second) but supports up to 45s per clip and up to 70 multimodal references; Wan 3.0 tops out at 30s."],
        ["Is there a free tier for Wan 3.0 or HappyWan?", "Yes: new accounts get 30 seconds of free generation valid for 90 days."]
      ]
    }
  },
  "可灵 AI": {
    zh: {
      title: "可灵 AI Kling 4.5 Preview 价格（2026）：API Units、积分与单条成本｜aividcost",
      h1: "Kling 4.5 Preview 价格（2026）：API Units、订阅积分与单条成本",
      desc: "Kling 4.5 Preview 计费拆解：官方 API 480p 0.42 Units/s（约 $0.065/s）、1080p 1.57 Units/s（约 $0.242/s）；海外 Pro $37/月含 3,000 积分，Standard $10/月起。",
      lead: "官方 Kling API 对 4.5 Preview（无输入视频）按 Units 计费：480p 0.42 Units/s、1080p 1.57 Units/s。按 Package 1 的 $500 / 3,250 Units（约 $0.15386/Unit）折算，约 $0.065/s 与 $0.242/s。海外订阅（kling.ai）Pro 档 $37/月含 3,000 积分：480p 4 积分/s（约 $0.049/s）、1080p 15 积分/s（约 $0.185/s），Standard $10/月起。国内站（klingai.com）以人民币会员与灵感值计费，档位不同。注意：Preview 不含 Reference-to-Video，也没有 720p 与 4K 档位。",
      extraHtml: `
<section id="pricing">
<h2>Kling 4.5 Preview 价格拆解（无输入视频）</h2>
<div style="overflow-x:auto"><table><thead><tr><th>渠道</th><th class="num">480p</th><th class="num">1080p</th><th>说明</th></tr></thead><tbody>
<tr><td><b>官方 Kling API（Units/s）</b></td><td class="num">0.42 Units/s<br>约 $0.065/s</td><td class="num">1.57 Units/s<br>约 $0.242/s</td><td>Package 1：$500 / 3,250 Units ≈ $0.15386/Unit</td></tr>
<tr><td><b>海外订阅（kling.ai）Pro $37/月</b></td><td class="num">4 积分/s<br>约 $0.049/s</td><td class="num">15 积分/s<br>约 $0.185/s</td><td>3,000 积分/月；Standard $10/月起</td></tr>
<tr><td><b>10 秒单条</b></td><td class="num">API $0.65 · 订阅 $0.49</td><td class="num">API $2.42 · 订阅 $1.85</td><td>仅输出，1× 理想值</td></tr>
<tr><td><b>30 秒单条</b></td><td class="num">API $1.95 · 订阅 $1.47</td><td class="num">API $7.26 · 订阅 $5.55</td><td>重试预算按 2.5× 估算</td></tr>
</tbody></table></div>
<div class="note">核对于 2026-12-31。订阅单秒成本 = 月费 ÷ 积分数 × 每秒积分：按标价 $37 ÷ 3,000 = $0.01233/积分；4 积分/s → $0.049/s，15 积分/s → $0.185/s。API 成本 = Units/s × $0.15386。全球版 2026-12 限时首月 30% off（Standard $6.99 首月后续费 $8.80、Pro $25.99 首月后续费 $32.56、Premier $144.99 首月后续费 $181.99、Ultra+ $432.99 首月后续费 $544.99），年付 34% off；单秒成本表仍按标价 $37 计算。</div>
</section>
<section>
<h2>海外（kling.ai）与国内（klingai.com）差异</h2>
<div style="overflow-x:auto"><table><thead><tr><th></th><th>海外 — kling.ai</th><th>国内 — klingai.com</th></tr></thead><tbody>
<tr><td><b>币种与档位</b></td><td>美元：Standard $10/月（首月 $6.99，续费 $8.80）；Pro $37/月（首月 $25.99，续费 $32.56，含 3,000 积分）；年付 34% off</td><td>人民币：黄金 ¥58（660 灵感值）、铂金 ¥234（3,000）、钻石 ¥586（8,000）、黑钻 ¥4,049（57,000）每月</td></tr>
<tr><td><b>4.5 Preview 积分</b></td><td>480p 4 积分/s；1080p 15 积分/s</td><td>按人民币会员灵感值扣，单价可能与海外方案不同</td></tr>
<tr><td><b>API 计费</b></td><td>官方 API 按 Units/s：480p 0.42、1080p 1.57</td><td>同一套 Units API，结算币种随账号区域</td></tr>
<tr><td><b>Preview 缺失能力</b></td><td colspan="2">不含 Reference-to-Video，也没有 720p 与 4K 档位（仅 480p / 1080p）；需要这些能力请用 Kling 4.0 或其他模型。</td></tr>
</tbody></table></div>
<div class="note">国内档位以人民币（¥）计，海外档位以美元（$）计，比较时不要混用。</div>
</section>`,
      faq: [
        ["Kling 4.5 Preview 多少钱？", "官方 API（无输入视频）：480p 0.42 Units/s（按 $500/3,250 Units 折算约 $0.065/s），1080p 1.57 Units/s（约 $0.242/s）。海外订阅 Pro $37/月含 3,000 积分：480p 4 积分/s（约 $0.049/s）、1080p 15 积分/s（约 $0.185/s）。核对于 2026-12-19。"],
        ["Kling 4.5 Preview 有免费额度吗？", "非会员每日赠送灵感值，可体验基础生成；高频使用需要订阅或 API 充值。"],
        ["Kling 4.5 Preview 支持哪些分辨率与能力？", "只提供 480p 与 1080p 两档，单次 45 秒；不含 Reference-to-Video，也没有 720p / 4K 档位。"],
        ["Kling 海外版和国内版有什么区别？", "海外站 kling.ai 以美元计费（标价 Standard $10/月、Pro $37/月含 3,000 积分；限时首月 30% off：Standard $6.99 首月后续费 $8.80、Pro $25.99 首月后续费 $32.56，年付 34% off）；国内站 klingai.com 以人民币会员灵感值计费（黄金 ¥58/月起）。API 均按 Units 计费。"]
      ]
    },
    en: {
      title: "Kling 4.5 Preview Pricing: API Units & Credits | aividcost",
      h1: "Kling 4.5 Preview Pricing (2026): API Units, Credits & Cost per Clip",
      desc: "Kling 4.5 Preview cost in 2026: API 0.42 Units/s at 480p (~$0.065/s), 1.57 Units/s at 1080p (~$0.242/s); global Pro $37/mo for 3,000 credits; Standard from $10/mo.",
      lead: "The official Kling API bills 4.5 Preview (no input video) in Units: 0.42 Units/s at 480p and 1.57 Units/s at 1080p. At Package 1 pricing of $500 for 3,250 Units (about $0.15386 per Unit) that works out to roughly $0.065/s and $0.242/s. On the global subscription (kling.ai), Pro at $37/mo includes 3,000 credits — 4 credits/s at 480p (about $0.049/s) and 15 credits/s at 1080p (about $0.185/s); Standard starts at $10/mo. The China site (klingai.com) bills in CNY membership tiers with different plans. Note: Preview has no Reference-to-Video and no 720p or 4K tier.",
      extraHtml: `
<section id="pricing">
<h2>Kling 4.5 Preview pricing breakdown (no input video)</h2>
<div style="overflow-x:auto"><table><thead><tr><th>Route</th><th class="num">480p</th><th class="num">1080p</th><th>Notes</th></tr></thead><tbody>
<tr><td><b>Official Kling API (Units/s)</b></td><td class="num">0.42 Units/s<br>≈ $0.065/s</td><td class="num">1.57 Units/s<br>≈ $0.242/s</td><td>Package 1: $500 / 3,250 Units ≈ $0.15386 per Unit</td></tr>
<tr><td><b>Global subscription (kling.ai) — Pro $37/mo</b></td><td class="num">4 credits/s<br>≈ $0.049/s</td><td class="num">15 credits/s<br>≈ $0.185/s</td><td>3,000 credits/mo; Standard starts at $10/mo</td></tr>
<tr><td><b>10-second clip</b></td><td class="num">API $0.65 · sub $0.49</td><td class="num">API $2.42 · sub $1.85</td><td>Output only, 1× ideal</td></tr>
<tr><td><b>30-second clip</b></td><td class="num">API $1.95 · sub $1.47</td><td class="num">API $7.26 · sub $5.55</td><td>Multiply by 2.5 for retries</td></tr>
</tbody></table></div>
<div class="note">Checked 2026-12-31. Subscription cost per second at list price = monthly price ÷ credits × credits per second: $37 ÷ 3,000 = $0.01233 per credit; 4 credits/s → $0.049/s, 15 credits/s → $0.185/s. API cost = Units/s × $0.15386. Global plans currently run a limited-time 30%-off first month (Standard $6.99 then $8.80; Pro $25.99 then $32.56; Premier $144.99 then $181.99; Ultra+ $432.99 then $544.99) and 34% off yearly billing; the per-second table stays on the $37 list price.</div>
</section>
<section>
<h2>Global (kling.ai) vs China (klingai.com)</h2>
<div style="overflow-x:auto"><table><thead><tr><th></th><th>Global — kling.ai</th><th>China — klingai.com</th></tr></thead><tbody>
<tr><td><b>Currency &amp; tiers</b></td><td>USD: Standard $10/mo list ($6.99 first month, $8.80 after); Pro $37/mo list ($25.99 first month, $32.56 after) for 3,000 credits; yearly 34% off</td><td>China plan (USD equivalents at FX 1 USD = 6.7 CNY): Gold ~$8.7 (660 credits), Platinum ~$34.9 (3,000), Diamond ~$87.5 (8,000), Black Diamond ~$604 (57,000) per month</td></tr>
<tr><td><b>4.5 Preview credits</b></td><td>480p 4 credits/s; 1080p 15 credits/s</td><td>Deducted from CNY membership credits; per-second rates can differ from the global plan</td></tr>
<tr><td><b>API billing</b></td><td>Official API bills Units/s: 480p 0.42, 1080p 1.57</td><td>Same Units-based API; settlement currency follows the account region</td></tr>
<tr><td><b>Missing in Preview</b></td><td colspan="2">No Reference-to-Video, and no 720p or 4K tier — Preview offers 480p and 1080p only. Use Kling 4.0 or another model for those.</td></tr>
</tbody></table></div>
<div class="note">China tiers above are converted to USD at 1 USD = 6.7 CNY for orientation; global tiers are billed directly in USD. Do not treat converted equivalents as USD billing.</div>
</section>`,
      faq: [
        ["How much does Kling 4.5 Preview cost?", "Official API with no input video: 480p 0.42 Units/s (about $0.065/s at $500/3,250 Units) and 1080p 1.57 Units/s (about $0.242/s). Global Pro at $37/mo includes 3,000 credits: 480p 4 credits/s (about $0.049/s), 1080p 15 credits/s (about $0.185/s). Checked 2026-12-19."],
        ["Does Kling 4.5 Preview have a free tier?", "Non-members get daily credits for basic generations; regular use needs a subscription or API top-up."],
        ["Which resolutions and features does Kling 4.5 Preview support?", "Only 480p and 1080p with 45s single takes; there is no Reference-to-Video and no 720p or 4K tier."],
        ["What is the difference between Kling global and China?", "Global kling.ai bills in USD (list Standard $10/mo, Pro $37/mo for 3,000 credits; limited-time first month 30% off — Standard $6.99 then $8.80, Pro $25.99 then $32.56; yearly 34% off); China klingai.com uses a separate membership-credit plan (Gold ~$8.7/mo equivalent at FX 1 USD = 6.7 CNY, billed locally). The API bills in Units on both."]
      ]
    }
  }
};
