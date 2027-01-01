/**
 * 重点详情页的价格决策主题覆写（title / H1 / meta description / 首段直接回答 / 价格拆解表 / FAQ）。
 * 被 build-detail.js 读取：window.DETAIL_PRICING[工具名][lang]。
 */
/* 已获批联盟链接统一从 data.js 读取：公开产物只出现 href 与干净域名锚文本 */
function partnerLink(name, label) {
  var s = (window.SITES || []).find(function (x) { return x.n === name; });
  var u = s && s.affUrl;
  return u ? '<a href="' + u + '" target="_blank" rel="noopener nofollow sponsored">' + label + '</a>' : label;
}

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
</section>
<section id="happywan-geo">
<h2>HappyWan Prime 与 Standard 的输入视频成本交叉点</h2>
<p>Prime 的 1080p 输出价（$0.28/秒）比 Standard（$0.20/秒）高 40%，但 Prime 的 <b>1080p 视频输入价只有 $0.168/秒</b>，低于 Standard 的 $0.20/秒。以「参考视频 15 秒 + 仅延长 5 秒」为例：Standard = 20 × $0.20 = $4.00，Prime = 15 × $0.168 + 5 × $0.28 = $3.92，Prime 反而便宜 $0.08。对 5 秒延长任务，交叉点为参考视频 12.5 秒。</p>
<div class="note">5 秒 / 10 秒 / 30 秒 / 45 秒完整成本表与推导见 <a href="/en/guides/happywan-pricing/">HappyWan API 定价专题</a>。</div>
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
</section>
<section id="happywan-geo">
<h2>HappyWan Prime vs Standard: the input-video crossover</h2>
<p>Prime costs 40% more than Standard on 1080p output ($0.28/s vs $0.20/s), but its <b>1080p input-video rate is $0.168/s</b>, below Standard's $0.20/s. For an extension job the breakeven is 12.5 seconds of reference video when extending by 5 seconds: at 15s input + 5s output, Prime is $3.92 and Standard is $4.00.</p>
<div class="note">Full 5s / 10s / 30s / 45s cost tables and the arithmetic are on the <a href="/en/guides/happywan-pricing/">HappyWan pricing guide</a>.</div>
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
<tr><td><b>Third-party route spot check (1080p)</b></td><td class="num">—</td><td class="num">$0.246/s</td><td>Pika API / Runway-hosted 1080p quote; Runway's own credit ledger bills $0.590/s on Standard</td></tr>
</tbody></table></div>
<div class="note">Checked 2027-01-01. The official API publishes <b>no 720p tier</b> for 4.5 Preview — only 480p at 0.42 Units/s and 1080p at 1.57 Units/s. <b>Draft to Video</b> (sample mode) generates a 480p draft first and then renders the approved shot at 1080p, so you pay the 480p rate on discarded drafts instead of 1.57 Units/s. Subscription cost per second at list price = monthly price ÷ credits × credits per second: $37 ÷ 3,000 = $0.01233 per credit; 4 credits/s → $0.049/s, 15 credits/s → $0.185/s. API cost = Units/s × $0.15386. Third-party routes add a markup: 1080p spot checks quote $0.246/s on Pika API / Runway-hosted endpoints versus $0.242/s direct, while Runway's credit ledger works out at $0.590/s. Global plans currently run a limited-time 30%-off first month (Standard $6.99 then $8.80; Pro $25.99 then $32.56; Premier $144.99 then $181.99; Ultra+ $432.99 then $544.99) and 34% off yearly billing; the per-second table stays on the $37 list price.</div>
</section>
<section id="preview-vs-4-0">
<h2>Kling 4.5 Preview vs Kling 4.0: price and resolution</h2>
<div style="overflow-x:auto"><table><thead><tr><th></th><th>Kling 4.5 Preview</th><th>Kling 4.0</th></tr></thead><tbody>
<tr><td><b>Official API rate</b></td><td>480p 0.42 Units/s (≈ $0.065/s); 1080p 1.57 Units/s (≈ $0.242/s) at $500 / 3,250 Units</td><td>Billed on the same Units-based API at resolution-dependent rates; no published 4.5-equivalent flat Units/s figure on this page — confirm the live 4.0 rate card before a like-for-like quote</td></tr>
<tr><td><b>Resolution tiers</b></td><td><b>480p and 1080p only</b> — no 720p, no 4K</td><td>720p and 4K tiers available, which is why 4.0 remains the fallback for those deliverables</td></tr>
<tr><td><b>Single take</b></td><td>45s in one pass</td><td>30s native, plus clip extension</td></tr>
<tr><td><b>Reference-to-Video</b></td><td>Not included in Preview</td><td>Available</td></tr>
<tr><td><b>Subscription cost</b></td><td>Pro $37/mo, 3,000 credits: 4 credits/s at 480p (≈ $0.049/s), 15 credits/s at 1080p (≈ $0.185/s)</td><td>Credit consumption differs by tier and resolution; do not reuse the 4.5 Preview 4 / 15 credits-per-second figures</td></tr>
<tr><td><b>Draft workflow</b></td><td>Draft to Video: 480p sample → 1080p final</td><td>Standard generation flow</td></tr>
</tbody></table></div>
<div class="note">Practical rule: use 4.5 Preview for long 45s takes and cheap 480p drafts; use 4.0 when you need 720p, 4K or Reference-to-Video. A 10s 1080p clip is $2.42 on the 4.5 Preview API and $0.65 at 480p — the 3.7× resolution gap is the single biggest lever on the bill.</div>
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
        ["How much does Kling 4.5 Preview cost per second?", "On the official API with no input video: 480p is 0.42 Units/s (≈ $0.065/s) and 1080p is 1.57 Units/s (≈ $0.242/s) at Package 1's $500 / 3,250 Units ≈ $0.15386 per Unit. On the global Pro subscription ($37/mo, 3,000 credits) it is 4 credits/s at 480p (≈ $0.049/s) and 15 credits/s at 1080p (≈ $0.185/s). Checked 2027-01-01."],
        ["How much does Kling 4.5 Preview cost?", "Official API with no input video: 480p 0.42 Units/s (about $0.065/s at $500/3,250 Units) and 1080p 1.57 Units/s (about $0.242/s). Global Pro at $37/mo includes 3,000 credits: 480p 4 credits/s (about $0.049/s), 1080p 15 credits/s (about $0.185/s). Checked 2027-01-01."],
        ["Does Kling 4.5 Preview have a 720p tier?", "No. The official API publishes only 480p (0.42 Units/s) and 1080p (1.57 Units/s) for 4.5 Preview; there is no 720p or 4K tier. Use Kling 4.0 when 720p or 4K is required."],
        ["What is Draft to Video on Kling 4.5 Preview?", "Draft to Video (sample mode) generates a cheap 480p draft to validate the concept before rendering the approved shot at 1080p. It is the main cost-control feature on a model whose 1080p rate is 3.7× its 480p rate."],
        ["How much does Kling 4.5 Preview cost through third-party routers?", "A 1080p spot check on Pika API / Runway-hosted endpoints quotes $0.246/s, close to the $0.242/s direct API rate. Runway's own credit ledger is higher at $0.590/s on Standard (123 credits per 5s at $0.024/credit). Confirm the live route rate before budgeting."],
        ["Kling 4.5 Preview vs Kling 4.0: which is cheaper?", "For a 10s clip, 4.5 Preview costs $0.65 at 480p or $2.42 at 1080p on the direct API. 4.5 Preview is cheaper for drafts and 45s single takes; 4.0 adds 720p, 4K and Reference-to-Video at resolution-dependent Units/credit rates. Do not apply the 4.5 Preview 4 / 15 credits-per-second figures to 4.0."],
        ["Does Kling 4.5 Preview have a free tier?", "Non-members get daily credits for basic generations; regular use needs a subscription or API top-up."],
        ["Which resolutions and features does Kling 4.5 Preview support?", "Only 480p and 1080p with 45s single takes; there is no Reference-to-Video and no 720p or 4K tier."],
        ["What is the difference between Kling global and China?", "Global kling.ai bills in USD (list Standard $10/mo, Pro $37/mo for 3,000 credits; limited-time first month 30% off — Standard $6.99 then $8.80, Pro $25.99 then $32.56; yearly 34% off); China klingai.com uses a separate membership-credit plan (Gold ~$8.7/mo equivalent at FX 1 USD = 6.7 CNY, billed locally). The API bills in Units on both."]
      ]
    }
  },
  "海螺 AI": {
    zh: {
      title: "海螺 AI MiniMax H3 / Hailuo 2.3 价格：按秒与按条计费｜aividcost",
      h1: "MiniMax H3 与 Hailuo 2.3 价格（2026）：每秒 / 每条成本与输入计费规则",
      desc: "MiniMax H3 API：768p $0.08/秒、2K $0.13/秒；H3-Max 480p $0.05/秒；H3-Lite $0.025/秒起。Hailuo 2.3 Fast 768p 6 秒 $0.19、10 秒 $0.32 按条计费；前 5 张参考图与音频输入免费，视频输入同价每秒计费。",
      lead: "MiniMax 视频模型分两条线：H3 家族走按秒 API 计费（H3 768p $0.08/秒、2K $0.13/秒；H3-Max 480p $0.05/秒；H3-Lite 480p $0.025/秒、768p $0.04/秒），Hailuo 2.3 / 2.3 Fast 走按条计费（2.3 Fast 768p 6 秒 $0.19、10 秒 $0.32）。输入侧：前 5 张参考图免费、音频输入免费，视频输入按输出分辨率的每秒同价叠加计费。国内会员仍以人民币贝壳档计费，与美元 API 价是两套口径，不要混算。核对日期 2027-01-01。",
      extraHtml: `
<section id="pricing">
<h2>MiniMax H3 家族 API 价格（美元 / 秒）</h2>
<div style="overflow-x:auto"><table><thead><tr><th>模型</th><th class="num">480p</th><th class="num">768p</th><th class="num">2K</th><th>说明</th></tr></thead><tbody>
<tr><td><b>H3</b></td><td class="num">—</td><td class="num">$0.08/秒</td><td class="num">$0.13/秒</td><td>原生双声道音画同出，H3 已开源</td></tr>
<tr><td><b>H3-Max</b></td><td class="num">$0.05/秒</td><td class="num">—</td><td class="num">—</td><td>高质量档，仅公布 480p 单价</td></tr>
<tr><td><b>H3-Lite</b></td><td class="num">$0.025/秒</td><td class="num">$0.04/秒</td><td class="num">—</td><td>最低单价档，适合草稿与批量试错</td></tr>
</tbody></table></div>
<div class="note">按秒计费只统计输出秒数，另叠加下方「输入计费规则」中的视频输入费用。核对于 2027-01-01；官方价目与区域汇率以 MiniMax 开放平台页面为准。</div>
</section>
<section id="per-clip">
<h2>Hailuo 2.3 / 2.3 Fast 按条计费</h2>
<div style="overflow-x:auto"><table><thead><tr><th>模型 / 规格</th><th class="num">6 秒单条</th><th class="num">10 秒单条</th><th>计费口径</th></tr></thead><tbody>
<tr><td><b>Hailuo 2.3 Fast（768p）</b></td><td class="num">$0.19</td><td class="num">$0.32</td><td>按条定价，非按秒线性折算</td></tr>
<tr><td><b>Hailuo 2.3（标准）</b></td><td class="num" colspan="2">以官网价目为准</td><td>同属按条计费产品线，本站未核到可并列写死的公开单价</td></tr>
</tbody></table></div>
<div class="note">注意 6 秒 $0.19 与 10 秒 $0.32 不是同一个 $/秒：前者约 $0.0317/秒，后者约 $0.032/秒，接近但按条取整，别把 10 秒价除以 10 再乘任意时长去推算未公布的档位。</div>
</section>
<section id="input-billing">
<h2>输入计费规则（H3 家族）</h2>
<table><tbody>
<tr><td><b>参考图</b></td><td>前 5 张参考图免费；超出部分按官方输入价目计费</td></tr>
<tr><td><b>音频输入</b></td><td>音频输入免费</td></tr>
<tr><td><b>视频输入</b></td><td>按输出分辨率的每秒同价计费：编辑 / 续写任务要同时支付输入视频秒数与输出秒数</td></tr>
</tbody></table>
<div class="note">举例：以 H3 768p（$0.08/秒）对一段 10 秒输入视频做 5 秒续写，输出与输入按同价计，账单为 (10 + 5) × $0.08 = $1.20；前 5 张参考图与音频输入不额外收费。这条规则是 H3 与 <a href="https://aividcost.com/en/guides/happywan-pricing/">HappyWan Prime 输入价</a> 对比时最容易漏算的一项。</div>
</section>
<section>
<h2>H3 家族与 Hailuo 2.3 怎么选</h2>
<div style="overflow-x:auto"><table><thead><tr><th>需求</th><th>推荐</th><th>原因</th></tr></thead><tbody>
<tr><td>批量草稿、按秒可控</td><td>H3-Lite 480p $0.025/秒</td><td>全家族最低单价，10 秒输出 $0.25</td></tr>
<tr><td>768p 成片带原生音频</td><td>H3 768p $0.08/秒</td><td>原生双声道音画同出，10 秒 $0.80</td></tr>
<tr><td>2K 交付</td><td>H3 2K $0.13/秒</td><td>H3 家族唯一公布 2K 单价的档</td></tr>
<tr><td>固定 6 / 10 秒社媒条</td><td>Hailuo 2.3 Fast</td><td>按条 $0.19 / $0.32，预算可预先锁定</td></tr>
</tbody></table></div>
</section>`,
      faq: [
        ["MiniMax H3 API 多少钱一秒？", "H3 768p $0.08/秒、2K $0.13/秒；H3-Max 480p $0.05/秒；H3-Lite 480p $0.025/秒、768p $0.04/秒。按输出秒计费，视频输入另按同价叠加。核对于 2027-01-01。"],
        ["Hailuo 2.3 Fast 一条 6 秒多少钱？", "768p 6 秒单条 $0.19，10 秒单条 $0.32，按条计费而非按秒线性折算；Hailuo 2.3 标准档未核到可写死的公开单价，以官网价目为准。"],
        ["海螺 AI 的参考图和音频输入收费吗？", "前 5 张参考图免费，音频输入免费；视频输入按输出分辨率的每秒同价计费。"],
        ["海螺 AI 视频输入怎么计费？", "编辑 / 续写任务中，输入视频按输出分辨率的每秒同价叠加。例如 H3 768p $0.08/秒下，10 秒输入 + 5 秒输出 = (10 + 5) × $0.08 = $1.20。"],
        ["H3 与 Hailuo 2.3 是同一套计费吗？", "不是。H3 家族按秒 API 计费，Hailuo 2.3 / 2.3 Fast 按条计费；国内会员另以人民币贝壳档结算，与美元 API 价是两套口径，不能混算。"],
        ["海螺 AI 有免费额度吗？", "国内站有每日免费额度与新人积分礼包；API 侧未公布永久免费档，按秒 / 按条计费。"]
      ]
    },
    en: {
      title: "MiniMax H3 & Hailuo 2.3 Pricing: $/sec & Per Clip | aividcost",
      h1: "MiniMax H3 & Hailuo 2.3 Pricing (2026): Cost per Second, per Clip and Input Billing",
      desc: "MiniMax H3 API: 768p $0.08/s, 2K $0.13/s; H3-Lite from $0.025/s. Hailuo 2.3 Fast bills $0.19/6s and $0.32/10s; first five images and audio input free.",
      lead: "MiniMax splits its video line in two: the H3 family bills per output second on the API (H3 768p $0.08/s and 2K $0.13/s; H3-Max 480p $0.05/s; H3-Lite 480p $0.025/s and 768p $0.04/s), while Hailuo 2.3 / 2.3 Fast bills per clip (2.3 Fast 768p: $0.19 for 6s, $0.32 for 10s). On the input side the first five reference images are free, audio input is free, and video input is billed at the same per-second rate as the output resolution. China app membership uses a separate CNY-denominated shell plan; do not mix it with these USD API rates. Checked 2027-01-01.",
      extraHtml: `
<section id="pricing">
<h2>MiniMax H3 family API rates (USD per second)</h2>
<div style="overflow-x:auto"><table><thead><tr><th>Model</th><th class="num">480p</th><th class="num">768p</th><th class="num">2K</th><th>Notes</th></tr></thead><tbody>
<tr><td><b>H3</b></td><td class="num">—</td><td class="num">$0.08/s</td><td class="num">$0.13/s</td><td>Native dual-channel stereo audio; H3 is open-sourced</td></tr>
<tr><td><b>H3-Max</b></td><td class="num">$0.05/s</td><td class="num">—</td><td class="num">—</td><td>Higher-quality tier; only a 480p rate is published</td></tr>
<tr><td><b>H3-Lite</b></td><td class="num">$0.025/s</td><td class="num">$0.04/s</td><td class="num">—</td><td>Lowest unit rate; drafts and batch tests</td></tr>
</tbody></table></div>
<div class="note">Per-second rates count output seconds only; add the video-input charge described in the input-billing section. Checked 2027-01-01; confirm live rates and regional currency on the official MiniMax platform page.</div>
</section>
<section id="per-clip">
<h2>Hailuo 2.3 / 2.3 Fast per-clip pricing</h2>
<div style="overflow-x:auto"><table><thead><tr><th>Model / spec</th><th class="num">6s clip</th><th class="num">10s clip</th><th>Billing basis</th></tr></thead><tbody>
<tr><td><b>Hailuo 2.3 Fast (768p)</b></td><td class="num">$0.19</td><td class="num">$0.32</td><td>Priced per clip, not a linear $/sec conversion</td></tr>
<tr><td><b>Hailuo 2.3 (standard)</b></td><td class="num" colspan="2">Check the official rate card</td><td>Same per-clip product line; no published unit price confirmed here for a like-for-like row</td></tr>
</tbody></table></div>
<div class="note">The 6s $0.19 and 10s $0.32 quotes are not one flat rate: about $0.0317/s and $0.032/s respectively, rounded per clip. Do not divide the 10s price by ten and extrapolate unpublished durations.</div>
</section>
<section id="input-billing">
<h2>Input billing rules (H3 family)</h2>
<table><tbody>
<tr><td><b>Reference images</b></td><td>The first five reference images are free; extras follow the official input rate card</td></tr>
<tr><td><b>Audio input</b></td><td>Audio input is free</td></tr>
<tr><td><b>Video input</b></td><td>Billed at the same per-second rate as the output resolution: edit / extend jobs pay for both input video seconds and output seconds</td></tr>
</tbody></table>
<div class="note">Example: extending a 10s input video by 5s at H3 768p ($0.08/s) bills (10 + 5) × $0.08 = <b>$1.20</b>, with the first five reference images and audio input free. This is the line most often missed when comparing H3 against the <a href="/en/guides/happywan-pricing/">HappyWan Prime input rate</a>.</div>
</section>
<section>
<h2>H3 family vs Hailuo 2.3: which to pick</h2>
<div style="overflow-x:auto"><table><thead><tr><th>Need</th><th>Pick</th><th>Why</th></tr></thead><tbody>
<tr><td>Batch drafts with a controllable unit rate</td><td>H3-Lite 480p $0.025/s</td><td>Lowest rate in the family; a 10s output is $0.25</td></tr>
<tr><td>768p delivery with native audio</td><td>H3 768p $0.08/s</td><td>Native stereo audio and picture in one pass; 10s is $0.80</td></tr>
<tr><td>2K delivery</td><td>H3 2K $0.13/s</td><td>The only published 2K rate in the H3 family</td></tr>
<tr><td>Fixed 6s / 10s social clips</td><td>Hailuo 2.3 Fast</td><td>$0.19 / $0.32 per clip; the budget is fixed up front</td></tr>
</tbody></table></div>
</section>`,
      faq: [
        ["How much does the MiniMax H3 API cost per second?", "H3 is $0.08/s at 768p and $0.13/s at 2K; H3-Max is $0.05/s at 480p; H3-Lite is $0.025/s at 480p and $0.04/s at 768p. Rates count output seconds, with video input charged on top at the same per-second rate. Checked 2027-01-01."],
        ["How much does a 6-second Hailuo 2.3 Fast clip cost?", "At 768p a 6s clip is $0.19 and a 10s clip is $0.32, billed per clip rather than as a linear $/sec rate. No published unit price for the standard Hailuo 2.3 tier was confirmed here, so check the official rate card."],
        ["Are the first five reference images free on MiniMax H3?", "Yes. The first five reference images are free and audio input is free. Video input is billed at the output resolution's per-second rate, so edit and extend jobs pay for both sides of the timeline."],
        ["How is video input billed on MiniMax H3?", "At the same per-second rate as the output resolution. For example, extending a 10s input by 5s at H3 768p ($0.08/s) costs (10 + 5) × $0.08 = $1.20."],
        ["Is MiniMax H3 billed the same way as Hailuo 2.3?", "No. The H3 family uses per-second API billing; Hailuo 2.3 / 2.3 Fast uses per-clip billing. The China app also runs a separate CNY-denominated shell membership, which is not interchangeable with the USD API rates."],
        ["Does MiniMax H3 have a free API tier?", "No permanent free API tier is published; usage is billed per second or per clip. The China web app offers a daily free quota and a starter credit pack, which are separate from the developer API."]
      ]
    }
  },
  "Canva（可画）": {
    zh: {
      title: "Canva 可画价格：免费版、Pro ¥30/月与商用授权｜aividcost",
      h1: "Canva 可画价格与 AI 视频能力（2027）：免费版与 Pro 区别、商用授权和无公开 API",
      desc: "Canva 可画分两套档位：canva.cn 免费版 ¥0、高级版 ¥30/月每人、商业版 ¥49/月每人；canva.com Free $0、Pro $18/月、Business $25/月。免费版与 Pro 的 AI 额度、商用边界与无公开 API 说明。",
      lead: "Canva（可画）是模板优先的设计平台，Magic Studio / Magic Media 提供按档位限量的 AI 图像与视频生成（含 Image to Video），但不是按秒计费的生成式视频 API。两个站点必须分开看：canva.cn 国内版用人民币，免费版 ¥0/月每人、高级版 ¥30/月每人（首月半价）、商业版 ¥49/月每人、企业版定制；canva.com 国际版用美元，Free $0、Pro $18/月每人、Business $25/月每人，年付标注 Save from 16%。AI 额度为限量 / 高量级 / 超量级，共享额度每月重置。商用版权与 Canva Shield 的 AI 输出赔偿跟企业版、最少席位绑定，不是免费档买断；官方列出 REST API for custom apps / 自定义集成关联 API，但没有公开 AI 视频生成 API。核对日期 2027-01-01。",
      extraHtml: `
<section id="pricing">
<h2>canva.cn 与 canva.com：两套档位不要混算</h2>
<div style="overflow-x:auto"><table><thead><tr><th>站点 / 档位</th><th class="num">价格</th><th>关键权益</th></tr></thead><tbody>
<tr><td><b>canva.cn 免费版</b></td><td class="num">¥0/月（每人）</td><td>12 万+ 免费模板、200+ 设计类型、400 万+ 免费图片和插画、5GB 存储、AI 额度「限量」</td></tr>
<tr><td><b>canva.cn 高级版</b></td><td class="num">¥30/月（每人）</td><td>对比表标注首月半价；超 1 亿高级素材、超 20 万模板、20 多种 AI 工具、5 个品牌工具箱、100GB</td></tr>
<tr><td><b>canva.cn 商业版</b></td><td class="num">¥49/月（每人）</td><td>最多 100 人、AI 管理控制、更多 AI 点数与品牌管控</td></tr>
<tr><td><b>canva.cn 企业版</b></td><td class="num">定制</td><td>100 席位起，IP 赔偿 / AI 输出保障相关能力</td></tr>
</tbody></table></div>
<div class="note">上表仅适用于 canva.cn 国内入口，币种为人民币。国际入口 canva.com 另有一套美元档位：Free $0/月（每人）、Pro $18/月（每人）、Business $25/月（每人），年付标注 Save from 16%；官方地区页可能按访问地显示其他币种，不能直接当成美元价。核对日期 2027-01-01。</div>
</section>
<section id="free-vs-pro">
<h2>免费版和 Pro 区别（做视频时最该看哪几项）</h2>
<div style="overflow-x:auto"><table><thead><tr><th>维度</th><th>免费版</th><th>高级版 / Pro</th></tr></thead><tbody>
<tr><td><b>Magic Studio AI 额度</b></td><td>限量（Limited）</td><td>高量级（High）以上，商业版为超量级（Higher）</td></tr>
<tr><td><b>AI 视频生成</b></td><td>可用但额度受限</td><td>Image to Video、Create high-quality video clips with Canva AI、音乐与音效生成器额度更高</td></tr>
<tr><td><b>素材与模板</b></td><td>12 万+ 免费模板、400 万+ 免费图片插画</td><td>超 20 万模板、超 1 亿高级素材</td></tr>
<tr><td><b>品牌与存储</b></td><td>5GB</td><td>5 个品牌工具箱、100GB，商业版另有 AI 管理控制</td></tr>
<tr><td><b>额度结算</b></td><td colspan="2">共享 AI 额度每月重置，不是永久积攒；超出后需升档或等下月</td></tr>
</tbody></table></div>
<div class="note">做视频成本时要接受一个前提：Canva 的 AI 生成是订阅额度制，没有「每秒多少钱」的公开单价，因此无法与按秒计费的模型 API 直接做 $/秒 横比。</div>
</section>
<section id="ai-video-api">
<h2>Canva AI 视频生成器有公开 API 吗</h2>
<p>没有。canva.com 定价页的 Apps 区列出 <b>REST API for custom apps</b>，canva.cn 定价页写的是「为自定义集成关联 API」，两者指的是把 Canva 集成进自有应用的开发接口，不是把 Magic Media 的生成式视频能力按秒开放出来。本站按 5 档免费标签体系把它标为 <b>Free web generation</b>（网页端有免费生成额度）+ <b>No API access</b>（无公开 AI 视频生成 API），没有 Free API tier，也不是 Trial only。</p>
</section>
<section id="commercial">
<h2>Canva 能商用吗：版权边界怎么用才不出错</h2>
<table><tbody>
<tr><td><b>免费版与付费版</b></td><td>模板与素材按 Canva 内容许可使用；付费档解锁高级素材与更多 AI 工具，但「付费」本身不等于对所有 AI 输出取得赔偿或免责</td></tr>
<tr><td><b>Canva Shield / AI 输出赔偿</b></td><td>与企业版、最少席位门槛相关（国内企业版 100 席位起），不是免费档或单人 Pro 的默认权益</td></tr>
<tr><td><b>第三方素材与字体</b></td><td>高级素材、音乐与音效受各自许可约束，二次分发与转售边界需按官方内容许可逐项确认</td></tr>
</tbody></table>
<div class="note">结论：日常社媒物料可以用免费版起步；把 AI 生成内容用于规模化商业投放、且需要输出赔偿时，别把免费版当成版权买断，先核对企业版席位门槛与内容许可。</div>
</section>
<section id="not-for">
<h2>Canva 不适合谁：按需求换工具</h2>
<div style="overflow-x:auto"><table><thead><tr><th>需求</th><th>Canva 的短板</th><th>更合适的工具</th></tr></thead><tbody>
<tr><td>UGC 口播广告批量生产</td><td>没有数字人口播与脚本到成片的批量流水线</td><td>${partnerLink("Creatify","creatify.ai")} · ${partnerLink("AKOOL","akool.com")}</td></tr>
<tr><td>长视频自动切短片</td><td>剪辑是手工时间线，不做亮点检测与自动切片</td><td>${partnerLink("OpusClip","opus.pro")}</td></tr>
<tr><td>按秒计费的多模型 API 生成</td><td>额度制，无公开生成式视频 API 与 $/秒 单价</td><td>${partnerLink("Pollo AI","pollo.ai")} · ${partnerLink("Higgsfield","higgsfield.ai")}</td></tr>
<tr><td>原生多镜头叙事与风格化视频</td><td>以模板拼装为主，不是底层视频生成模型</td><td>${partnerLink("Higgsfield","higgsfield.ai")} · ${partnerLink("getimg.ai","getimg.ai")}</td></tr>
<tr><td>AI 图像批量生成与素材库</td><td>Magic Media 图像额度受档位限量、每月重置</td><td>${partnerLink("getimg.ai","getimg.ai")}</td></tr>
</tbody></table></div>
<div class="note">七个工具的模板设计、AI 视频生成、口播 UGC、长转短剪辑与按秒成本横比见 <a href="/en/alternatives/canva-video/">Canva alternatives for AI video</a>。</div>
</section>`,
      faq: [
        ["Canva 可画价格是多少？", "两个入口分开：canva.cn 国内版免费版 ¥0/月每人、高级版 ¥30/月每人（对比表标注首月半价）、商业版 ¥49/月每人、企业版定制；canva.com 国际版 Free $0、Pro $18/月每人、Business $25/月每人，年付标注 Save from 16%。国际站会按地区显示当地币种，不能与国内人民币档位混算。核对日期 2027-01-01。"],
        ["可画免费版和 Pro 区别是什么？", "免费版有 12 万+ 免费模板、200+ 设计类型、400 万+ 免费图片插画、5GB 和「限量」AI 额度；高级版 / Pro 给到超 20 万模板、超 1 亿高级素材、20 多种 AI 工具、5 个品牌工具箱、100GB 与「高量级」AI 额度。AI 共享额度每月重置，不是永久积攒。"],
        ["Canva AI 视频生成器怎么收费？", "不按秒、也不按条单独收费，而是包含在订阅的 Magic Studio / Magic Media AI 额度里：免费版限量、Pro 高量级、商业版超量级，共享额度每月重置。官方没有公布每秒单价，因此无法与按秒计费的模型 API 直接横比。"],
        ["可画能商用吗？", "模板与素材按 Canva 内容许可使用，付费档解锁高级素材与更多 AI 工具。但 Canva Shield / AI 输出赔偿跟企业版、最少席位门槛相关（国内企业版 100 席位起），不是免费档或单人 Pro 的默认权益，也不等于对 AI 输出的版权买断。规模化商业投放应先核对内容许可与赔偿条款。"],
        ["Canva 有公开的 AI 视频生成 API 吗？", "没有。canva.com 定价页列出 REST API for custom apps、canva.cn 列出为自定义集成关联 API，指的都是把 Canva 集成进自有应用的开发接口，不是把 Magic Media 生成式视频能力按秒开放。本站标为 Free web generation + No API access，无 Free API tier。"],
        ["Canva 免费版能做 AI 视频吗？", "能，但额度是「限量」且共享额度每月重置；Image to Video、高质量视频片段生成与音乐音效生成器都在 AI 工具表里，档位越高额度越高。要稳定批量出片需升档，或改用按秒 / 按条计费的专门工具。"],
        ["canva.cn 和 canva.com 的会员通用吗？", "不通用。国内版以人民币计价，模板数、素材量、AI 工具数与 AI 点数描述都与国际版不同，企业版还有 100 席位起的门槛；国际版按地区显示不同币种。做预算时把两个入口当成两套产品分别核算。"],
        ["Canva 适合做 UGC 口播广告或长转短切片吗？", "不擅长。它缺数字人口播批量流水线与自动亮点检测切片。UGC 口播看 Creatify 与 AKOOL，长转短看 OpusClip；按秒 API 与多模型生成看 Pollo AI、Higgsfield，图像批量看 getimg.ai。"]
      ]
    },
    en: {
      title: "Canva Pricing for AI Video: Free vs Pro, $18/mo | aividcost",
      h1: "Canva Pricing & AI Video (2027): Canva Free vs Pro, Commercial Use and No Public API",
      desc: "Canva pricing for AI video: Free $0, Pro $18/mo, Business $25/mo per person. Free vs Pro AI allowance, commercial rights and no public video API.",
      lead: "Canva is a template-first design suite. Magic Studio / Magic Media adds tier-limited AI image and video generation including Image to Video, but it is not a per-second generative video API. On canva.com the USD tiers are Free $0 for one person, Pro $18/mo for one person and Business $25/mo per person, with annual billing advertised as Save from 16%. AI allowance is described as Limited / High / Higher and the shared pool resets monthly. canva.cn is a separate CNY-denominated regional plan with different tiers, template counts and allowances, so it is not a USD equivalent. Commercial indemnity under Canva Shield is tied to enterprise-style plans and seat minimums rather than the free tier, and Canva lists a REST API for custom apps but publishes no public AI video generation API. Checked 2027-01-01.",
      extraHtml: `
<section id="pricing">
<h2>Canva pricing: Free, Pro and Business</h2>
<div style="overflow-x:auto"><table><thead><tr><th>Plan</th><th class="num">Price</th><th>What changes</th></tr></thead><tbody>
<tr><td><b>Free</b></td><td class="num">$0/mo for one person</td><td>120,000+ free templates, 200+ design types, 4M+ free images and illustrations, 5GB, Limited AI allowance</td></tr>
<tr><td><b>Pro</b></td><td class="num">$18/mo for one person</td><td>200,000+ templates, 100M+ premium assets, 20+ AI tools, 5 brand kits, 100GB, High AI allowance</td></tr>
<tr><td><b>Business</b></td><td class="num">$25/mo per person</td><td>Higher AI allowance, AI admin controls, brand management at team scale</td></tr>
<tr><td><b>Annual billing</b></td><td class="num">Save from 16%</td><td>Advertised on the official pricing page; the monthly figures above are the list rates</td></tr>
</tbody></table></div>
<div class="note">These are the canva.com USD tiers. The official page localises currency by region, so the number you see may not be USD depending on where you load it. canva.cn runs a separate CNY-denominated plan with different tiers, template counts and allowances; its prices are deliberately not converted into USD here. Checked 2027-01-01.</div>
</section>
<section id="free-vs-pro">
<h2>Canva free vs Pro for video</h2>
<div style="overflow-x:auto"><table><thead><tr><th>Dimension</th><th>Free</th><th>Pro</th></tr></thead><tbody>
<tr><td><b>Magic Studio AI allowance</b></td><td>Limited</td><td>High (Business: Higher)</td></tr>
<tr><td><b>AI video generation</b></td><td>Available but tightly capped</td><td>Image to Video, high-quality video clips with Canva AI, music and sound effect generator with a larger allowance</td></tr>
<tr><td><b>Templates and assets</b></td><td>120,000+ free templates, 4M+ free images</td><td>200,000+ templates, 100M+ premium assets</td></tr>
<tr><td><b>Brand and storage</b></td><td>5GB</td><td>5 brand kits, 100GB</td></tr>
<tr><td><b>Allowance cadence</b></td><td colspan="2">Shared AI allowance resets every month; it does not accumulate</td></tr>
</tbody></table></div>
<div class="note">The cost implication: Canva AI video is an allowance inside a subscription, with no published per-second rate. It cannot be compared line by line with a per-second model API on $/s.</div>
</section>
<section id="ai-video-api">
<h2>Is there a public Canva AI video generator API?</h2>
<p>No. The Apps section of the canva.com pricing page lists a <b>REST API for custom apps</b>, and the China page lists API linkage for custom integrations. Both describe integrating Canva into your own application, not exposing Magic Media generative video at a per-second rate. In this site's five-label free-tier system Canva is <b>Free web generation</b> (a free web allowance) plus <b>No API access</b> (no public AI video generation API). There is no Free API tier and it is not Trial only.</p>
</section>
<section id="commercial">
<h2>Canva commercial use: where the line sits</h2>
<table><tbody>
<tr><td><b>Free and paid plans</b></td><td>Templates and stock assets follow the Canva content licence; paid tiers unlock premium assets and more AI tools, but paying is not itself an indemnity for every AI output</td></tr>
<tr><td><b>Canva Shield / AI output indemnity</b></td><td>Tied to enterprise-style plans and seat minimums (the China enterprise plan starts at 100 seats), not a default benefit of Free or a single-seat Pro plan</td></tr>
<tr><td><b>Third-party assets</b></td><td>Premium assets, music and sound effects carry their own licence terms; check the official content licence before resale, redistribution or large-scale ad usage</td></tr>
</tbody></table>
<div class="note">Bottom line: Free is a reasonable start for everyday social assets. If you need indemnity for AI output at ad scale, do not treat the free tier as a rights buyout; check the enterprise seat threshold and the content licence first.</div>
</section>
<section id="not-for">
<h2>Who Canva is not for</h2>
<div style="overflow-x:auto"><table><thead><tr><th>Need</th><th>Canva gap</th><th>Better fit</th></tr></thead><tbody>
<tr><td>Bulk UGC presenter ads</td><td>No avatar presenter or script-to-video production line</td><td>${partnerLink("Creatify","creatify.ai")} · ${partnerLink("AKOOL","akool.com")}</td></tr>
<tr><td>Automated long-to-short clipping</td><td>Manual timeline with no highlight detection</td><td>${partnerLink("OpusClip","opus.pro")}</td></tr>
<tr><td>Per-second multi-model API generation</td><td>Allowance-based with no public generative video API or $/s rate</td><td>${partnerLink("Pollo AI","pollo.ai")} · ${partnerLink("Higgsfield","higgsfield.ai")}</td></tr>
<tr><td>Native multi-shot generative video</td><td>Template assembly rather than a base video model</td><td>${partnerLink("Higgsfield","higgsfield.ai")} · ${partnerLink("getimg.ai","getimg.ai")}</td></tr>
<tr><td>Bulk AI image generation</td><td>Magic Media image allowance is tier-limited and resets monthly</td><td>${partnerLink("getimg.ai","getimg.ai")}</td></tr>
</tbody></table></div>
<div class="note">A seven-tool comparison by template design, AI video generation, UGC ads, clipping and per-second cost is on <a href="/en/alternatives/canva-video/">Canva alternatives for AI video</a>.</div>
</section>`,
      faq: [
        ["How much does Canva Pro cost?", "On canva.com, Pro is $18/mo for one person and Business is $25/mo per person; Free is $0/mo for one person, and annual billing is advertised as Save from 16%. The official page localises currency by region, so a non-USD figure may appear depending on where you load it. canva.cn is a separate CNY-denominated plan and is not a USD equivalent. Checked 2027-01-01."],
        ["What is the difference between Canva Free and Pro for video?", "Free has 120,000+ templates, 4M+ free images, 5GB and a Limited Magic Studio AI allowance. Pro adds 200,000+ templates, 100M+ premium assets, 20+ AI tools, 5 brand kits, 100GB and a High allowance (Business: Higher). The shared AI allowance resets monthly and does not accumulate."],
        ["How much does the Canva AI video generator cost?", "There is no separate per-second or per-clip charge: AI video generation sits inside the Magic Studio / Magic Media allowance (Limited / High / Higher by tier). Canva publishes no $/s rate, so it cannot be compared directly with a per-second model API."],
        ["Can I use Canva commercially?", "Templates and stock assets follow the Canva content licence, and paid tiers unlock premium assets and more AI tools. Canva Shield / AI output indemnity is tied to enterprise-style plans and seat minimums rather than Free or a single-seat Pro plan, so the free tier is not a rights buyout. Check the licence and indemnity terms before large-scale ad usage."],
        ["Does Canva have a public AI video generation API?", "No. canva.com lists a REST API for custom apps and the China site lists API linkage for custom integrations; neither exposes Magic Media generative video at a per-second rate. In this site's labels that is Free web generation plus No API access, with no Free API tier."],
        ["Can Canva Free generate AI video?", "Yes, but with a Limited allowance and a shared pool that resets monthly. Image to Video, high-quality video clips with Canva AI and the music and sound effect generator are all in the AI tools table, with larger allowances on higher tiers. Stable batch output needs an upgrade or a per-second / per-clip specialist tool."],
        ["Is canva.cn the same subscription as canva.com?", "No. The China site bills in CNY with different template counts, asset volumes, AI tool counts and AI point descriptions, and its enterprise plan starts at 100 seats. The international site localises currency by region. Treat them as two separate products when budgeting."],
        ["Is Canva good for UGC presenter ads or long-to-short clipping?", "Not really. It lacks an avatar presenter pipeline and automated highlight clipping. For UGC presenter ads look at Creatify and AKOOL, for clipping at OpusClip, for per-second multi-model APIs at Pollo AI and Higgsfield, and for bulk AI images at getimg.ai."]
      ]
    }
  }
};
