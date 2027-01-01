/**
 * 英文 AI 视频高密度 SEO 专题页（6 个规范目录页，带尾斜杠）。
 * 数据口径：data.js / price-data.js / content-en.js / audit/pricing-verify-2026-12-19.md，
 * 以及各厂商公开定价页（核对日期 Dec 30, 2026）。
 * 渲染：build-site.js 调用 renderVideoGuide(g) 写入 public/en/<path>
 */
const CHECKED = "Dec 30, 2026";
const ISO = "2026-12-30";
const DOM = "https://aividcost.com";

const a = (href, label, ext) => `<a href="${href}"${ext ? ' target="_blank" rel="noopener"' : ""}>${label}</a>`;
const tool = (slug, label) => a(`/en/tools/${slug}/`, label);
const guide = (path, label) => a(`/${String(path).replace(/^\/+|\/+$/g, "")}/`, label);
const pguide = (path, label) => a(`/${String(path).replace(/^\/+|\/+$/g, "")}`, label);

/* 已获批联盟链接统一从 data.js 读取，不在此硬编码佣金或内部备注 */
const SITES = (global.window && global.window.SITES) || [];
function aff(name, label) {
  const s = SITES.find(x => x.n === name);
  const href = s && (s.affUrl || (s.u ? "https://" + s.u : ""));
  if (!href) return label;
  return `<a href="${href}" target="_blank" rel="noopener nofollow sponsored">${label}</a>`;
}
/* sources 条目可用 "aff:<工具名>" 引用 data.js 的正式联盟链接，避免在指南里硬编码 */
function affSource(name, label) {
  const s = SITES.find(x => x.n === name);
  if (!s || !s.affUrl) return null;
  return `<a href="${s.affUrl}" target="_blank" rel="noopener nofollow sponsored">${label}</a>`;
}

const tbl = (head, rows, minW) =>
  `<div class="tbl-wrap" style="overflow-x:auto;margin:8px 0 12px"><table${minW ? ` style="min-width:${minW}px"` : ""}><thead><tr>${head.map(h => `<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => i === 0 ? `<td><b>${c}</b></td>` : `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
const ul = arr => `<ul style="margin:8px 0;padding-left:18px;line-height:1.8">${arr.map(x => `<li>${x}</li>`).join("")}</ul>`;
const note = html => `<div class="note">${html}</div>`;

const FREE_LEGEND = `<div class="note"><b>Free-tier labels used on this site:</b> <b>Free web generation</b> = free generations inside the web app (usually with daily limits); <b>Free monthly credits</b> = recurring free credit grant each month; <b>Free API tier</b> = metered developer calls at $0; <b>Trial only</b> = one-off trial credits or a time-limited trial, no ongoing free allowance; <b>No API access</b> = no public developer API on any listed tier. Paid commercial rights are checked separately from free generation.</div>`;

/* 10s / 30s / 3-min (1× and 2.5× retries) at a flat $/sec rate */
function secBill(rate, billableSeconds) {
  const m = n => "$" + (Math.round(n * 100) / 100).toFixed(2);
  const s = billableSeconds;
  return [m(rate * s), m(rate * s * 2.5)];
}
function costRows(rates) {
  return rates.map(([label, rate, basis]) => {
    const a10 = secBill(rate, 10), a30 = secBill(rate, 30), a180 = secBill(rate, 180);
    return [label, "$" + rate.toFixed(rate < 0.1 ? 3 : 2) + "/s",
      `${a10[0]} / ${a10[1]}`, `${a30[0]} / ${a30[1]}`, `${a180[0]} / ${a180[1]}`, basis];
  });
}
const BILL_HEAD = ["Tier / route", "$/sec", "10s (1× / 2.5×)", "30s (1× / 2.5×)", "3-min (1× / 2.5×)", "Billing basis"];

const sourcesFoot = (checked) => `<p style="margin-top:10px"><b>Last checked: ${checked || CHECKED}.</b> API rates and subscription limits change without notice; confirm the live numbers on the official pricing pages listed above before committing budget.</p>`;

const GUIDES = [
  /* ------------------------------------------------------------------ 1. Veo 3.1 pricing */
  {
    key: "veo-3-1-pricing",
    path: "en/guides/veo-3-1-pricing/index.html",
    crumb: "Veo 3.1 pricing",
    crumbUrl: DOM + "/en/#guides",
    title: "Veo 3.1 Pricing 2026: Lite vs Fast & Standard $/sec | aividcost",
    desc: "Veo 3.1 pricing (Dec 30, 2026): Lite $0.05–$0.08/s, Fast $0.10–$0.30/s, Standard $0.40–$0.60/s with audio; 10s, 30s, 3-min bills at 1×/2.5×.",
    h1: "Veo 3.1 Pricing (2026): Lite, Fast and Standard Cost per Second",
    lead: `<b>Direct answer (Last checked: ${CHECKED}):</b> On the Gemini API, Veo 3.1 with native audio bills per output second: <b>Lite $0.05/s (720p) or $0.08/s (1080p)</b> — 8-second cap, no 4K — <b>Fast $0.10/s (720p), $0.12/s (1080p), $0.30/s (4K)</b>, and <b>Standard $0.40/s at 720p–1080p, $0.60/s at 4K</b>. Audio is always on. Official source: ${a("https://ai.google.dev/gemini-api/docs/pricing", "Google Gemini API pricing", true)}. Because Veo 3.1 generates 4/6/8-second takes, a 10s, 30s or 3-minute deliverable must be stitched from multiple 8s clips — budget <b>16 / 32 / 184 billable seconds</b> before retries, then multiply by 2.5× for typical re-rolls.`,
    sections: [
      {
        id: "rates",
        title: "Gemini API Veo 3.1 rates by tier and resolution (USD)",
        html: tbl(
          ["Tier", "720p (audio on)", "1080p (audio on)", "4K (audio on)", "Max clip", "8s one-take cost"],
          [
            ["Veo 3.1 Lite", "$0.05/s", "$0.08/s", "Not offered", "8s", "$0.40 (720p) · $0.64 (1080p)"],
            ["Veo 3.1 Fast", "$0.10/s", "$0.12/s", "$0.30/s", "8s at 1080p/4K", "$0.80 (720p) · $0.96 (1080p) · $2.40 (4K)"],
            ["Veo 3.1 Standard", "$0.40/s", "$0.40/s", "$0.60/s", "8s at 1080p/4K", "$3.20 (720p/1080p) · $4.80 (4K)"]
          ], 900) +
          note(`Rates are Google's published Gemini API prices for video with audio, checked ${CHECKED}. Vertex AI lists separate silent-output SKUs (lower per-second rates); Flow and Google AI subscription plans bill credits rather than dollars per second, so never compare a Flow credit allowance directly with a Gemini API $/sec figure.`)
      },
      {
        id: "real-bills",
        title: "What 10s, 30s and 3-minute videos actually cost (1× vs 2.5× retries)",
        html: `<p>Veo 3.1 clips are generated in 4, 6 or 8-second takes, and 1080p/4K with audio is capped at 8 seconds. To deliver a <b>10s</b> edit you need two 8s takes (<b>16 billable seconds</b>); <b>30s</b> needs four (<b>32s</b>); a <b>3-minute (180s)</b> timeline needs 23 takes (<b>184s</b>). Every failed or discarded take is billed at the same rate, so a <b>2.5× retry multiplier</b> is the realistic planning figure.</p>` +
          tbl(
            ["Tier / route", "$/sec", "10s → 16s billed (1× / 2.5×)", "30s → 32s billed (1× / 2.5×)", "3-min → 184s billed (1× / 2.5×)", "Planning note"],
            [
              ["Lite 720p", "$0.050/s", "$0.80 / $2.00", "$1.60 / $4.00", "$9.20 / $23.00", "Cheapest audio-native drafts; no 4K"],
              ["Lite 1080p", "$0.080/s", "$1.28 / $3.20", "$2.56 / $6.40", "$14.72 / $36.80", "1080p draft floor on Gemini API"],
              ["Fast 720p", "$0.100/s", "$1.60 / $4.00", "$3.20 / $8.00", "$18.40 / $46.00", "Good balance for social batches"],
              ["Fast 1080p", "$0.120/s", "$1.92 / $4.80", "$3.84 / $9.60", "$22.08 / $55.20", "Default shipping tier under $0.15/s"],
              ["Fast 4K", "$0.300/s", "$4.80 / $12.00", "$9.60 / $24.00", "$55.20 / $138.00", "4K without Standard's $0.60/s"],
              ["Standard 1080p", "$0.400/s", "$6.40 / $16.00", "$12.80 / $32.00", "$73.60 / $184.00", "Best physics/dialogue; 5× Fast 1080p"],
              ["Standard 4K", "$0.600/s", "$9.60 / $24.00", "$19.20 / $48.00", "$110.40 / $276.00", "Only for hero shots"]
            ], 1080) +
          note(`If you compare against a model that generates continuous 10s/30s takes (for example ${guide("en/seedance/2-6", "Seedance 2.6")} at 4–30s), Veo's 8s ceiling adds roughly 60% billable seconds on a 10s deliverable (16s vs 10s). Factor that stitch overhead in before calling Lite "cheaper per second".`)
      },
      {
        id: "lite-vs-fast",
        title: "Veo 3.1 Lite vs Fast: Which Should You Pick?",
        html: ul([
          `<b>Pick Lite 720p ($0.05/s) for throwaway drafts.</b> An 8s audio-native Lite clip is $0.40; ten losing concepts cost $4.00. At 2.5× retries that is still $10.00 — less than a single 8s Standard 1080p take ($3.20 × 2.5 = $8.00 for one approved shot plus drafts).`,
          `<b>Pick Lite 1080p ($0.08/s) when framing or lip-sync must be judged at final resolution.</b> It costs $0.64 per 8s take, 40% more than Lite 720p, but 33% less than Fast 1080p ($0.12/s).`,
          `<b>Pick Fast 1080p ($0.12/s) as the shipping default.</b> It is the lowest 1080p tier with a practical quality margin for paid social and ads; $0.96 per 8s clip, or $2.40 at 2.5× retries.`,
          `<b>Pick Fast 4K ($0.30/s) instead of Standard 4K ($0.60/s)</b> when you need a 4K master but not the top-tier physics pass — exactly half the price at the same 8s limit.`,
          `<b>Reserve Standard ($0.40/s, 4K $0.60/s) for final hero shots.</b> One 8s 1080p Standard take equals 3.3 Fast 1080p takes or 5 Lite 720p takes; spend it only after the storyboard is locked.`
        ]) +
          note(`<b>Cost-control pattern:</b> draft 8s concepts on Lite 720p, approve composition on Lite 1080p or Fast 1080p, then render only the winning shots on Standard. For longer continuous takes (beyond 8s), compare ${guide("en/seedance/2-6", "Seedance 2.6")}, ${tool("kling-ai", "Kling 4.5 Preview")} or ${guide("en/guides/muse-video-2-pricing", "Muse Video 2")} before stitching Veo clips.`)
      },
      {
        id: "routes",
        title: "Cheaper Veo 3.1 routes: aggregators and direct API",
        html: `<p>The Gemini API is the cheapest direct Veo 3.1 route, but it requires a developer key and code. If you want one credit balance across Veo 3.1, Kling, Seedance and Wan without building an integration, compare these two approved partners (affiliate links):</p>` +
          tbl(
            ["Route", "Entry price", "Veo 3.1 access", "Best for", "Free-tier label"],
            [
              [`${aff("getimg.ai", "getimg.ai")}`, "Entry $15/mo (selected models); Core $35/mo (all models)", "Veo 3.1, Kling, Seedance, Wan, MiniMax H3 in one credit pool", "Image-first teams mixing models in a web UI", "Trial only (free trial credits)"],
              [`${aff("WaveSpeedAI", "WaveSpeedAI")}`, "Pay-as-you-go, no subscription", "Per-second API calls across Veo-class, Wan, MAGI-2.5 and Seedance models", "Developers who want one API key and no monthly floor", "No API access (paid metered API)"],
              ["Google AI plans / Flow", "AI Plus $4.99/mo (200 credits); AI Pro $19.99/mo (1,000 credits)", "Flow credit metering (Lite 10, Fast 20, Quality 100 credits per generation)", "Existing Google subscribers; no-code shot direction", "Free web generation (limited by region/plan)"]
            ], 980) +
          note(`Flow credit costs are not interchangeable with Gemini API $/sec. Check the live allowance in your region on Google's subscription page, and check model availability in AI Studio before production builds — Google rotates preview model access.`)
      },
      {
        id: "free",
        title: "Free tiers and API availability",
        html: FREE_LEGEND + tbl(["Provider", "Free-tier label", "What you actually get", "Commercial use"], [
          ["Gemini API (Veo 3.1)", "No API access", "No free Veo 3.1 API tier in Google's published pricing; every output second is billed", "Paid API calls"],
          ["Google AI / Flow", "Free web generation", "Small, region-dependent free credit allowance; paid Plus/Pro plans add credits", "Follow plan terms; confirm commercial rights"],
          ["getimg.ai", "Trial only", "Free trial credits to test the web workbench", "Paid plans"],
          ["WaveSpeedAI", "No API access", "Pay-per-use API, no recurring free credit pool", "Paid usage"]
        ])
      }
    ],
    faq: [
      ["How much does Veo 3.1 cost per second?", "On the Gemini API with audio (checked Dec 30, 2026): Lite $0.05/s at 720p and $0.08/s at 1080p (no 4K, 8s cap); Fast $0.10/s (720p), $0.12/s (1080p) and $0.30/s (4K); Standard $0.40/s at 720p/1080p and $0.60/s at 4K. Audio is always enabled."],
      ["Is Veo 3.1 Lite or Fast better for drafts?", "Lite 720p at $0.05/s is the cheapest audio-native draft: $0.40 for an 8s take. Use Fast 1080p at $0.12/s ($0.96 per 8s) when you need final-resolution framing or lip-sync checks. Upgrade to Standard $0.40/s only for approved hero shots."],
      ["Why does a 10-second Veo 3.1 video cost more than 10 × $/sec?", "Veo 3.1 outputs 4, 6 or 8-second takes and caps 1080p/4K with audio at 8 seconds. A 10s deliverable needs two 8s takes = 16 billable seconds; 30s needs 32s; 3 minutes needs 184s. Multiply by 2.5 for typical retries."],
      ["Does Veo 3.1 have a free API tier?", "No. Google's published Gemini API pricing lists no free Veo 3.1 tier; every generated output second is billed. Google AI / Flow subscriptions include a limited, region-dependent web allowance measured in credits, not dollars per second."],
      ["Can I run Veo 3.1 without writing code?", "Yes. Google Flow, getimg.ai (Core $35/mo for all models) and other multi-model studios expose Veo 3.1 in a web UI. Expect a credit or subscription markup versus the raw Gemini API $/sec rate."],
      ["What is cheaper than Veo 3.1 for long, continuous shots?", "For 4–30s takes with native audio, compare Seedance 2.6 Flash (~$0.102/s at 720p, ~$0.204/s at 1080p on BytePlus) or Kling 4.5 Preview API (~$0.065–$0.18/s). See the Seedance vs Kling comparison and the Sora alternatives guide."]
    ],
    sources: [
      ["Google Gemini API pricing", "https://ai.google.dev/gemini-api/docs/pricing", "Veo 3.1 Lite / Fast / Standard per-second rates with audio"],
      ["Google AI subscription plans", "https://one.google.com/about/google-ai-plans/", "AI Plus / Pro credit allowances for Flow"],
      ["getimg.ai pricing", "https://getimg.ai/pricing", "Entry $15/mo, Core $35/mo all-model access"],
      ["WaveSpeedAI pricing", "https://wavespeed.ai/pricing", "Pay-per-second API billing"]
    ],
    related: [
      ["en/guides/muse-video-2-pricing/", "Muse Video 2 pricing &amp; API routes"],
      ["en/alternatives/openai-sora/", "OpenAI Sora alternatives"],
      ["en/compare/fal-ai-vs-replicate/", "fal.ai vs Replicate API price test"],
      ["en/seedance/2-6/", "Seedance 2.6 pricing"],
      ["en/tools/kling-ai/", "Kling 4.5 Preview pricing"],
      ["en/pricing", "Full AI video pricing table"]
    ]
  },

  /* ------------------------------------------------------------------ 2. Muse Video 2 pricing */
  {
    key: "muse-video-2-pricing",
    path: "en/guides/muse-video-2-pricing/index.html",
    crumb: "Muse Video 2 pricing",
    crumbUrl: DOM + "/en/#guides",
    title: "Muse Video 2 Pricing 2026: $0.08/s API & Routes | aividcost",
    desc: "Muse Video 2 (Meta, Dec 16, 2026): $0.08/s 720p audio API, fal $0.04/s promo, Treza $0.08/s, Nereo 1.5 credits/s; 10s, 30s, 3-min bills at 1×/2.5×.",
    h1: "Muse Video 2 Pricing (2026): Meta API, fal and Consumer Access",
    lead: `<b>Direct answer (Last checked: ${CHECKED}):</b> <b>Muse Video 2</b> is Meta Superintelligence Labs' 4–30-second, 720p/24fps video model with native synced audio, released <b>Dec 16, 2026</b> — not the older consumer "Muse" app or the still-image Muse Image 2. The Meta Model API lists <b>$0.08 per output second</b>, and <b>input video is also billed at $0.08/s on edits/extensions</b>. fal lists $0.08/s with a $0.04/s launch promotion through Jan 1, 2027; Treza lists $0.08/s on prepaid credits. Official sources: ${a("https://dev.meta.ai/", "Meta Model API", true)}, ${a("https://fal.ai/models/fal-ai/muse-video-2", "fal Muse Video 2", true)}, ${a("https://www.trezalabs.com/blog/muse-video-2-api-pricing-through-a-pipeline", "Treza API pricing notes", true)}.`,
    sections: [
      {
        id: "disambiguation",
        title: "Which Muse Video 2 are we talking about?",
        html: ul([
          `<b>Muse Video 2 (this page):</b> Meta's video generation model launched Dec 16, 2026. 4–30s clips, 720p at 24fps, six aspect ratios, native dialogue/SFX/music, up to 20 images / 5 videos / 5 audio references, text-based editing and extension.`,
          `<b>Muse Image 2:</b> Meta's still-image model ($0.01/image on the API). Different endpoint, different unit — do not mix its price into video budgets.`,
          `<b>Muse App / Meta AI consumer plans:</b> Power $20/mo and Maximum $100/mo subscriptions with a free tier whose exact generation limits are unpublished. These are consumer app plans, not a developer API price.`
        ]) +
          note(`Disambiguation matters because search results mix a legacy "Muse" AI video app with Meta's December 2026 release. Every rate below refers to Meta's Muse Video 2 model unless explicitly labelled otherwise. Checked ${CHECKED}.`)
      },
      {
        id: "rates",
        title: "Muse Video 2 API &amp; third-party route prices",
        html: tbl(
          ["Route", "Output rate", "Input video billing", "10s (1× / 2.5×)", "30s (1× / 2.5×)", "3-min (1× / 2.5×)", "Notes"],
          [
            ["Meta Model API (dev.meta.ai)", "$0.08/s", "$0.08/s of input video too", "$0.80 / $2.00", "$2.40 / $6.00", "$14.40 / $36.00", "Output-only 10/30/180s; edits with equal-length input double the bill"],
            ["fal.ai (standard)", "$0.08/s", "$0.08/s on video-to-video input", "$0.80 / $2.00", "$2.40 / $6.00", "$14.40 / $36.00", "One API key across video/image models"],
            ["fal.ai (launch promo)", "$0.04/s", "Confirm promo scope on fal", "$0.40 / $1.00", "$1.20 / $3.00", "$7.20 / $18.00", "Promotional rate through Jan 1, 2027; verify before scaling"],
            ["Treza", "$0.08/s", "Reference images free in tests", "$0.80 / $2.00", "$2.40 / $6.00", "$14.40 / $36.00", "Versioned HTTP endpoint; prepaid credits from $5, no expiry"],
            ["Nereo (consumer)", "1.5 credits/s", "Reference clip free on edit; billed on extension", "15 credits", "45 credits", "270 credits", "4s = 6 credits; new accounts get 12 free credits (~2 short tests)"]
          ], 1180) +
          note(`<b>Video-to-video trap:</b> on Meta's API and fal, editing or extending a clip bills <b>$0.08/s of input video plus $0.08/s of output video</b>. A 10s edit from a 10s source costs $1.60 at 1× and $4.00 at 2.5×, not $0.80 / $2.00. All figures are output-only unless stated. Checked ${CHECKED}.`)
      },
      {
        id: "api-availability",
        title: "Muse Video 2 API Availability &amp; Cheaper Routes",
        html: `<p>Muse Video 2 is not limited to a single consumer app. As of <b>${CHECKED}</b>, three developer paths exist, plus multi-model studios that route the model inside a broader workflow:</p>` +
          ul([
            `<b>Meta Model API (dev.meta.ai):</b> model ID <code>muse-video-2.0</code>, one key for Muse Image 2, Spark and Video 2; $0.08/s output and $0.08/s input video. Best if you want first-party access and control over 30-day server-side file deletion.`,
            `<b>fal.ai:</b> Playground, API, Agent and MCP access at $0.08/s (promotional $0.04/s through Jan 1, 2027). One key also reaches Seedance, Wan, Kling and Veo — practical when you A/B models on the same brief.`,
            `<b>Treza:</b> packages Muse Video 2 as a versioned HTTP endpoint with an OpenAI-compatible route; prepaid credits start at $5 and never expire. Useful if you want a stable pipeline API without writing fal/Meta SDK glue.`,
            `<b>${aff("WaveSpeedAI", "WaveSpeedAI")} and ${aff("Pollo AI", "Pollo AI")}:</b> approved multi-model partners on this site. If Muse Video 2's 720p-only output or input-video surcharge does not fit your workflow, compare their per-second and credit routing against Seedance 2.6, Wan 3.0 and Kling 4.5 in the same place.`
          ]) +
          note(`<b>Cheaper route verdict:</b> for pure text-to-video, fal's $0.04/s launch rate is currently half the Meta API list price (confirm the promo end date). For video-to-video, keep source clips short — every input second is billed at the full $0.08/s — or render a fresh 4–8s take instead of editing a long source. ${aff("WaveSpeedAI", "WaveSpeedAI")} is worth checking if you need per-second billing without a Meta account.`)
      },
      {
        id: "free",
        title: "Free tiers and billing labels",
        html: FREE_LEGEND + tbl(["Route", "Free-tier label", "Free allowance", "Commercial use"], [
          ["Muse App / Meta AI", "Free web generation", "Free tier available; exact limits unpublished", "App terms; paid Power/Maximum for higher volume"],
          ["Meta Model API", "No API access", "No free API tier listed at $0.08/s", "Paid API usage"],
          ["fal.ai", "No API access", "Pay per generation; promo $0.04/s until Jan 1, 2027", "Paid usage"],
          ["Treza", "Trial only", "$5 prepaid credit minimum, no expiry; no ongoing free grant", "Paid credits"],
          ["Nereo", "Free web generation", "12 free credits for new accounts (6 credits per 4s clip)", "Paid credits / app terms"]
        ])
      }
    ],
    faq: [
      ["What is Muse Video 2?", "Meta Superintelligence Labs' video model released Dec 16, 2026. It generates 4–30s clips at 720p/24fps with native synced audio, accepts up to 20 images, 5 videos and 5 audio references, and supports text editing and extension. It is distinct from Muse Image 2 (stills) and older consumer apps named Muse."],
      ["How much does the Muse Video 2 API cost?", "$0.08 per output second on the Meta Model API and fal.ai standard rate (checked Dec 30, 2026): $0.32 for 4s, $0.80 for 10s, $2.40 for 30s. fal lists a $0.04/s launch rate through Jan 1, 2027; Treza lists $0.08/s on prepaid credits."],
      ["Why is my Muse Video 2 edit bill twice the expected rate?", "Video-to-video edits and extensions bill input video seconds at the same $0.08/s as generated output seconds. A 10s edit from a 10s clip costs $1.60 at 1× ($4.00 at 2.5×), not $0.80 ($2.00). Reference images were not billed in Treza's tests."],
      ["Does Muse Video 2 support 1080p or 4K?", "No. Every Muse Video 2 clip is 720p at 24fps with sound, across six aspect ratios. That single resolution is why its $0.08/s rate is simple to budget, but it is not a substitute for 1080p/4K models such as Seedance 2.6 or Veo 3.1 Fast/Standard."],
      ["Is there a free way to try Muse Video 2?", "Nereo gives new accounts 12 free credits (6 credits for a 4s clip, 1.5 credits/s), enough for two short tests. Muse App / Meta AI has a free tier with unpublished limits. There is no free Meta Model API or fal API tier."],
      ["Which is cheaper for 30 seconds: Muse Video 2 or Seedance 2.6?", "Muse Video 2 at $0.08/s costs $2.40 for 30s at 1× and $6.00 at 2.5× retries, versus Seedance 2.6 Flash ~$0.102/s ($3.06 / $7.65) or flagship 1080p ~$0.622/s ($18.66 / $46.65). Muse Video 2 is cheaper per second, but capped at 720p."]
    ],
    sources: [
      ["Meta Model API", "https://dev.meta.ai/", "Muse Video 2 official developer API and $0.08/s list rate"],
      ["Meta AI / Muse consumer", "https://muse.ai/", "Consumer app, Power $20/mo and Maximum $100/mo"],
      ["fal.ai — Muse Video 2", "https://fal.ai/models/fal-ai/muse-video-2", "API rate, launch promo and input-video billing"],
      ["Treza — Muse Video 2 API pricing", "https://www.trezalabs.com/blog/muse-video-2-api-pricing-through-a-pipeline", "$0.08/s list, $5 prepaid credits, reference-image tests"],
      ["Nereo — Muse Video 2 review", "https://www.nereo.io/zh/blog/muse-video-2-review", "1.5 credits/s, 12 free credits, fal promo window"]
    ],
    related: [
      ["en/guides/veo-3-1-pricing/", "Veo 3.1 pricing: Lite vs Fast"],
      ["en/alternatives/openai-sora/", "OpenAI Sora alternatives"],
      ["en/seedance/2-6/", "Seedance 2.6 pricing"],
      ["en/compare/fal-ai-vs-replicate/", "fal.ai vs Replicate price test"],
      ["en/pricing", "Full AI video pricing table"]
    ]
  },

  /* ------------------------------------------------------------------ 3. OpenAI Sora alternatives */
  {
    key: "openai-sora-alternatives",
    path: "en/alternatives/openai-sora/index.html",
    crumb: "OpenAI Sora alternatives",
    crumbUrl: DOM + "/en/#guides",
    title: "OpenAI Sora Alternatives 2026: Seedance, Kling, Veo | aividcost",
    desc: "Sora app and API closed: Seedance 2.6, Kling 4.5, Veo 3.1, Runway Gen-4.5 and Hailuo compared by $/sec, 2.5× retry costs and free tiers.",
    h1: "OpenAI Sora Alternatives (2026): Where to Move After the Shutdown",
    lead: `<b>Direct answer (Last checked: ${CHECKED}):</b> OpenAI retired the <b>Sora app in April 2026</b> and the <b>Sora API in September 2026</b>. The strongest migration targets are <b>${guide("en/seedance/2-6", "Seedance 2.6")}</b> (Flash ~$0.102/s, flagship ~$0.622/s at 1080p, 4–30s native audio), <b>${tool("kling-ai", "Kling 4.5 Preview")}</b> (API ~$0.065–$0.18/s; global subscription from $10/mo, 45s takes), <b>${guide("en/guides/veo-3-1-pricing", "Veo 3.1")}</b> ($0.05–$0.60/s, best physics), <b>${tool("runway", "Runway Gen-4.5")}</b> ($0.288/s Standard, $0.12/s Dev API, strongest editor) and <b>${tool("hailuo-ai", "Hailuo AI")}</b> ($9.99/mo global). For a single login across many models, use ${aff("Pollo AI", "Pollo AI")}, ${aff("getimg.ai", "getimg.ai")} or ${aff("Higgsfield", "Higgsfield")}.`,
    sections: [
      {
        id: "timeline",
        title: "Sora shutdown timeline and what broke",
        html: tbl(["Date", "Event", "Practical impact"], [
          ["Dec 2025", "Sora 2 released with native audio and cameo-style references", "Short-lived window for API and app production"],
          ["Apr 2026", "OpenAI shuts down the Sora consumer app", "No more consumer generation or reference library"],
          ["Sep 2026", "OpenAI retires the Sora API", "Pipelines calling sora-2 endpoints must be migrated"],
          [CHECKED, "Migration market checked across six engines + three aggregators", "Sub-$0.20/s audio-native alternatives now standard; 30–45s single takes available"]
        ], 760) +
          note(`If you still have archived Sora clips, export them now from your own storage — do not assume continued host retention. The comparison below uses the same $/sec + 2.5× retry formula as ${pguide("en/pricing", "the main pricing page")} so numbers are comparable across guides. Checked ${CHECKED}.`)
      },
      {
        id: "head-to-head",
        title: "Sora alternatives compared: cost, consistency, editing and free tiers",
        html: tbl(
          ["Model / platform", "Cost basis ($/sec or entry plan)", "10s / 30s / 3-min at 2.5× retries", "Physics &amp; visual consistency", "Editing capability", "Free-tier label"],
          [
            [`${guide("en/seedance/2-6", "Seedance 2.6")} Flash / flagship`, "Flash ~$0.102/s (720p), ~$0.204/s (1080p); flagship ~$0.253 / $0.622 / $1.011/s", "Flash 1080p: $5.10 / $15.30 / $91.80; flagship 1080p: $15.55 / $46.65 / $279.90", "Native multi-shot with synchronous dialogue and strong character lock across 4–30s", "Reference-to-video, editing and extension; 480p draft option", "Free web generation (Jimeng sign-up credits); no free API tier"],
            [`${tool("kling-ai", "Kling 4.5 Preview")}`, "Global from $10/mo; API ~$0.065/s (480p) to ~$0.18/s; China plan ~$8.7/mo eq. (FX 1 USD = 6.7 CNY)", "API $0.09–$0.18/s: $2.25–$4.50 / $6.75–$13.50 / $40.50–$81.00", "Best single-take camera moves, action and 45s continuity", "Storyboard multi-shot, start/end frame, lip-sync dialogue", "Free web generation (limited daily credits); no free API tier"],
            [`${guide("en/guides/veo-3-1-pricing", "Veo 3.1")} Lite / Fast / Standard`, "Lite $0.05–$0.08/s; Fast $0.10–$0.30/s; Standard $0.40–$0.60/s (8s takes, audio on)", "Fast 1080p (16/32/184s billed): $4.80 / $9.60 / $55.20; Standard: $16 / $32 / $184", "Best physics and natural sound; capped at 8s per take", "Shot-by-shot direction in Flow; no continuous 30s take", "Free web generation (Google AI plans); no free API tier"],
            [`${tool("runway", "Runway Gen-4.5")}`, "$0.288/s Standard; $0.12/s Dev API; Aleph 2.0 for video-to-video", "$7.20 / $21.60 / $129.60 (Standard); $3.00 / $9.00 / $54.00 (Dev API)", "Strong cinematic look, controlled camera presets", "Best-in-class editor: Aleph, motion brush, inpainting, timeline", "Free monthly credits (limited)"],
            [`${tool("hailuo-ai", "Hailuo AI")}`, "Global Standard $9.99/mo, Pro $34.99, Master $79.99; H3 open-sourced Aug 2026", "Subscription credits; no single public $/sec rate", "Strong character performance and expressive faces; H3 unified context", "Plain-language edits across text, image, video and audio", "Free web generation (daily credits)"],
            [`${aff("Pollo AI", "Pollo AI")}`, "Credit plans; multi-model (Seedance, Kling, Veo, Hailuo, Wan)", "Varies by model; credit ledger shown before generation", "Model-dependent; one login for comparison runs", "Multi-model UI, template and short-video workflows", "Free web generation (limited daily credits)"],
            [`${aff("getimg.ai", "getimg.ai")}`, "Entry $15/mo (selected models); Core $35/mo (all models)", "Credit-based; Core unlocks Veo 3.1, Kling, Seedance, Wan, H3", "Model-dependent; image-first workbench", "Image + video in one workspace", "Trial only (free trial credits)"],
            [`${aff("Higgsfield", "Higgsfield")}`, "Basic $9/mo (120 credits, annual); Plus $49/mo ($25 annual, 1,000)", "Credit-based, varies by model and resolution", "Soul ID identity lock and Cinema Studio camera presets", "Cinema Studio 4.0, Lipsync Studio, ad templates", "Trial only (promo credits via official link)"]
          ], 1280) +
          note(`<b>2.5× retry formula:</b> rate × seconds × 2.5. Veo 3.1 rows additionally account for 8s take stitching (16/32/184 billed seconds for 10s/30s/3-min, as detailed in ${guide("en/guides/veo-3-1-pricing", "the Veo 3.1 pricing guide")}). China-only Kling membership CNY figures are converted at the site's FX baseline 1 USD = 6.7 CNY for orientation; buy global kling.ai in USD if you need USD billing. Checked ${CHECKED}.`)
      },
      {
        id: "choose",
        title: "How to pick your Sora replacement by workload",
        html: ul([
          `<b>Dialogue scenes and multi-shot storyboards → Seedance 2.6.</b> One 4–30s pass with synchronous audio removes stitching overhead; Flash 720p at ~$0.102/s is the cheapest way to block scenes before paying flagship 1080p ~$0.622/s.`,
          `<b>Long continuous action or a $10/mo subscription floor → Kling 4.5 Preview.</b> 45s single takes and global Standard from $10/mo, with an API route around $0.065–$0.18/s for automation.`,
          `<b>Photoreal physics and native sound in short shots → Veo 3.1 Fast/Standard.</b> Use Lite $0.05/s for drafts, Fast $0.12/s (1080p) for shipping, Standard $0.40/s for 8s hero shots.`,
          `<b>Post-production and iterative editing → Runway Gen-4.5.</b> Aleph 2.0 and the timeline editor matter more than raw per-second price when you are cutting an ad or film.`,
          `<b>Cost-controlled model shopping → ${aff("Pollo AI", "Pollo AI")}, ${aff("getimg.ai", "getimg.ai")} or ${aff("Higgsfield", "Higgsfield")}.</b> One credit pool to test five engines on the same brief; then move winning prompts to a direct ${aff("WaveSpeedAI", "WaveSpeedAI")} or first-party API key for volume.`
        ])
      },
      {
        id: "free",
        title: "Free-tier labels for Sora replacements",
        html: FREE_LEGEND + tbl(["Platform", "Free-tier label", "Typical free allowance", "Commercial use"], [
          ["Seedance 2.6 (Jimeng)", "Free web generation", "Sign-up credits; queue times spike at peak", "Paid / platform terms"],
          ["Kling AI Global", "Free web generation", "Limited daily credits", "Paid plans"],
          ["Google AI / Flow", "Free web generation", "Region-dependent web credits; no Veo free API tier", "Plan terms"],
          ["Runway", "Free monthly credits", "Small monthly credit grant", "Paid plans / enterprise terms"],
          ["Hailuo AI", "Free web generation", "Daily credits", "Paid plans"],
          ["Pollo AI", "Free web generation", "Limited daily credits", "Paid plans"],
          ["getimg.ai", "Trial only", "Free trial credits", "Paid plans"],
          ["Higgsfield", "Trial only", "Limited promo credits via official link", "Paid plans"]
        ], 760)
      }
    ],
    faq: [
      ["Is OpenAI Sora still available in 2026?", "No. The Sora consumer app shut down in April 2026 and the Sora API was retired in September 2026. New projects need a different model; existing clips should be exported from your own storage."],
      ["What is the closest replacement for Sora 2?", "For native audio plus multi-shot dialogue in one pass, Seedance 2.6 is the closest functional successor (4–30s, Flash from ~$0.102/s, flagship 1080p ~$0.622/s). For photoreal physics in short 8s shots, Veo 3.1 Standard is the quality benchmark; for long continuous takes, Kling 4.5 Preview reaches 45s."],
      ["Which Sora alternative is cheapest per second?", "MAGI-2 1080p ~$0.075/s and HappyWan 480p ~$0.045/s are the low-cost API floors; among audio-native successors, Veo 3.1 Lite 720p $0.05/s and Seedance 2.6 Flash ~$0.102/s lead. Always price in 2.5× retries and take-length caps before choosing."],
      ["Can I keep one subscription and switch between Sora replacements?", "Yes. Pollo AI, getimg.ai and Higgsfield aggregate Seedance, Kling, Veo, Wan and other engines on one credit balance. You trade a per-second API markup for the convenience of one login and a shared credit ledger."],
      ["Do any Sora alternatives offer a permanent free API tier?", "None of the eight models in this comparison publishes a permanent $0 API tier. Free access is web-generation credits or a one-off trial; commercial rights generally require a paid plan."],
      ["Which replacement has the best editing controls?", "Runway Gen-4.5 with Aleph 2.0 leads for timeline editing, inpainting and motion control. Seedance 2.6 adds reference-to-video editing and extension, while Veo 3.1 is best directed shot-by-shot in Flow rather than edited as one long take."]
    ],
    sources: [
      ["OpenAI Sora retirement notices", "https://openai.com/sora/", "App and API shutdown timeline"],
      ["BytePlus ModelArk — Seedance", "https://www.byteplus.com/en/product/modelark", "Official Seedance 2.6 per-second rates"],
      ["Kling AI pricing", "https://klingai.com/pricing", "Global subscription and API Units"],
      ["Google Gemini API pricing", "https://ai.google.dev/gemini-api/docs/pricing", "Veo 3.1 Lite / Fast / Standard rates"],
      ["Runway pricing", "https://runwayml.com/pricing", "Gen-4.5 Standard, Dev API and Aleph"],
      ["Hailuo AI pricing", "https://hailuoai.video/pricing", "Global USD subscription tiers"],
      ["Pollo AI pricing", "https://pollo.ai/pricing", "Multi-model credit plans"],
      ["getimg.ai pricing", "https://getimg.ai/pricing", "Entry / Core all-model access"],
      ["Higgsfield pricing", "https://higgsfield.ai/pricing", "Basic / Plus / Ultra credit tiers"]
    ],
    related: [
      ["en/guides/veo-3-1-pricing/", "Veo 3.1 pricing: Lite vs Fast"],
      ["en/guides/muse-video-2-pricing/", "Muse Video 2 pricing"],
      ["en/seedance/2-6/", "Seedance 2.6 pricing"],
      ["en/alternatives/runway-alternatives", "Cheaper Runway alternatives"],
      ["en/vs/seedance-vs-kling", "Seedance vs Kling price comparison"],
      ["en/pricing", "Full AI video pricing table"]
    ]
  },

  /* ------------------------------------------------------------------ 4. Best AI UGC ad tools */
  {
    key: "best-ai-ugc-ad-tools",
    path: "en/compare/best-ai-ugc-ad-tools/index.html",
    crumb: "Best AI UGC ad tools",
    crumbUrl: DOM + "/en/#guides",
    title: "Best AI UGC Ad Tools 2026: Creatify, HeyGen, Arcads | aividcost",
    desc: "Best AI UGC ad tools for DTC: Creatify $15/mo (10 free credits), HeyGen $29/mo, Arcads $110/mo ($88 annual). Compare 15–30s ad cost, seats, batch variants.",
    h1: "Best AI UGC Ad Tools (2026): Cost per 15–30s Ad Compared",
    lead: `<b>Direct answer (Last checked: ${CHECKED}):</b> For fast URL-to-UGC ads, <b>${aff("Creatify", "Creatify")}</b> is the lowest entry cost: <b>Free 10 credits/mo</b> (a 15s ad uses ~5 credits ≈ 2 free ads), then <b>Standard $15/mo</b> (annual promo ~$10/mo, 55 credits) and Pro $55/mo (annual $27, 280 credits). <b>${tool("heygen", "HeyGen")}</b> starts at <b>Creator $29/mo</b> (600 credits; Pro $49, Business $149 + $20/seat) for avatar-led ads and 175+ language dubbing. <b>Arcads</b> starts at <b>Starter $110/mo</b> (annual $88 ≈ 10 ads ≈ $11 each) and Creator $220/mo, with a 72-hour trial but no permanent free tier. Trim long creator footage into ad variants with ${aff("OpusClip", "OpusClip")}.`,
    sections: [
      {
        id: "total-table",
        title: "UGC ad tools ranked by entry cost per 15–30s ad",
        html: tbl(
          ["Tool", "Entry price", "Approx. cost per 15–30s ad", "Seat limits", "Batch variants", "URL-to-video", "Free-tier label"],
          [
            [`${aff("Creatify", "Creatify")}`, "Free 10 credits/mo; Standard $15/mo (annual ~$10, 55 credits); Pro $55 (annual $27, 280); Ultra $95 (annual $47, 730); Business from $195 (annual $136, 1,500–6,100)", "~5 credits per 15s ad = 2 ads on Free; lowest paid entry at $15/mo", "Single seat on Standard/Pro; team seats on Business", "Templates + product URL variants; multi-platform ad manager", "Yes — product URL to talking-head ad", "Free monthly credits (10 credits/mo)"],
            [`${tool("heygen", "HeyGen")}`, "Creator $29/mo (600 credits); Pro $49 (1,000); Business $149 (1,500 + $20/extra seat); annual = 2 months free", "Credit-metered by avatar/lip-sync length; Creator+ includes Seedance 2.6, Veo 3.1, Kling 4.5 Preview, Muse Video 2; Pro adds 4K", "Business adds paid seats at $20/seat", "Avatar and script variations; strong 175+ language translation", "No — avatar/avatar-clone workflow", "Free web generation (3 watermarked videos/mo, ≤1 min)"],
            ["Arcads", "Starter $110/mo (annual $88); Creator $220/mo; Pro/custom tiers", "~10 ads on Starter ≈ $11/ad at annual billing; Creator adds Workflows batch variants", "Team-oriented; seats by plan (confirm in app)", "Strongest batch hook/actor/angle testing on Creator+", "No — actor-led scripts and product showcases", "Trial only (72-hour trial, 1,000 credits; no permanent free tier)"],
            [`${aff("AKOOL", "akool.com")}`, "Starter $12/seat/mo (200 credits, 1080p); Pro $30 ($21 annual, 4K); Pro Max $59 ($41.30 annual, 8K, API); Business $249 ($174.30 annual, commercial licence)", "Seat + credit metered; avatar/face-swap and 155+ language lip-sync dubbing for localised ad variants", "All paid tiers per seat", "Avatar, face swap and multi-model (Seedance 2.6, Kling 4.5, Wan 3.0, MAGI-2) variants", "No — avatar and face-swap workflow", "Free web generation ($0 tier, full-screen watermark, slow queue, no commercial use, no API)"],
            [`${aff("OpusClip", "OpusClip")}`, "Free tier; paid plans from ~$15/mo", "Not a generator — repurposes long videos into short ad cuts", "1 seat on entry plans", "Auto clip + caption variants from one source", "No — link/video-to-clips", "Free web generation (limited monthly minutes)"]
          ], 1200) +
          note(`Cost-per-ad figures use each vendor's published credit or plan allowance; Arcads currently displays some plan prices in-app, so confirm the live Starter/Creator tiers before purchase. Prices and limits checked ${CHECKED}.`)
      },
      {
        id: "creatify-vs-heygen",
        title: "Creatify vs HeyGen",
        html: tbl(
          ["Dimension", `${aff("Creatify", "Creatify")}`, `${tool("heygen", "HeyGen")}`],
          [
            ["Core workflow", "Paste a product URL → script, talking-head avatar, UGC templates and ad export", "Studio avatar video, voice cloning and lip-sync translation in 175+ languages"],
            ["Entry price", "Free 10 credits/mo; Standard $15/mo (annual promo ~$10)", "Creator $29/mo (600 credits); Pro $49/mo (1,000); Business $149/mo (1,500 + $20/seat)"],
            ["15–30s ad cost", "~5 credits per 15s ad; 10 free credits ≈ 2 test ads; $15/mo Standard is the cheapest paid UGC entry", "Meted by credits; cheaper per ad if you already need multilingual avatar dubbing"],
            ["Seats &amp; scale", "Standard/Pro for solo sellers; Business from $195/mo for teams", "Business $149/mo + $20 per extra seat; annual billing gives 2 months free"],
            ["Model access", "UGC-focused pipeline", "Creator+ adds Seedance 2.6, Veo 3.1, Kling 4.5 Preview, Muse Video 2; Pro adds 4K export"],
            ["Pick this when", "You run e-commerce/DTC product-link ads and need the lowest cost per creative test", "You need polished presenter avatars, corporate training or 175+ language lip-sync"]
          ], 960) +
          note(`<b>Verdict:</b> ${aff("Creatify", "Creatify")} wins on URL-to-ad speed and entry cost ($15/mo vs $29/mo). ${tool("heygen", "HeyGen")} wins when the job is presenter-grade avatars and localization rather than bulk DTC UGC. Checked ${CHECKED}.`)
      },
      {
        id: "creatify-vs-arcads",
        title: "Creatify vs Arcads",
        html: tbl(
          ["Dimension", `${aff("Creatify", "Creatify")}`, "Arcads"],
          [
            ["Starter tier", "Free 10 credits/mo; Starter $15/mo (annual promo ~$10/mo), Pro $55/mo", "Starter $110/mo, or $88/mo billed annually; ~10 ads ≈ $11 per ad"],
            ["Effective entry cost", "≈ $0 on Free for 2 test ads; $15/mo paid entry (≈ 7× cheaper than Arcads Starter monthly)", "$88–$110/mo minimum paid commitment; Creator $220/mo for batch Workflows"],
            ["Batch creative testing", "Template and URL variants inside the ad workflow", "Dedicated Workflows for bulk hook, actor and angle variations on Creator+"],
            ["Actor library &amp; localization", "UGC talking-head templates and multilingual voiceover", "1,000+ AI actors, custom actors and 176 language/accent lip-sync translations"],
            ["Free access", "Free monthly credits (10 credits/mo, ongoing)", "Trial only — 72-hour trial with 1,000 credits; no permanent free tier"],
            ["Pick this when", "You are validating a product or running lean DTC creative tests on a small budget", "You are scaling paid social volume and need actor diversity, batch variants and ad-performance feedback"]
          ], 960) +
          note(`<b>Verdict:</b> Arcads is built for high-volume paid-social teams and costs roughly <b>6–7× more</b> at entry than Creatify Standard. Start on ${aff("Creatify", "Creatify")}'s free 10 credits, then upgrade only when you need batch actor testing. Checked ${CHECKED}.`)
      },
      {
        id: "workflow",
        title: "A practical DTC ad workflow on a $15–$30/mo budget",
        html: ul([
          `<b>1. Generate variants:</b> feed 2–3 product URLs into ${aff("Creatify", "Creatify")} and produce 15s talking-head hooks (~5 credits each; 10 free credits cover two tests).`,
          `<b>2. Repurpose long footage:</b> turn creator interviews, unboxings or livestream replays into 15–30s ad cuts with ${aff("OpusClip", "OpusClip")} instead of paying for new avatar generations.`,
          `<b>3. Localize winners:</b> only after a creative wins, dub it with ${tool("heygen", "HeyGen")} (Creator $29/mo) or an API TTS route — see ${guide("en/pricing/tts-api", "the cheapest TTS API comparison")} for $0.015–$0.08 per 1,000 characters.`,
          `<b>4. Scale volume:</b> if you need dozens of actor/hook permutations a week, move to Arcads Starter ($88/mo annual ≈ $11/ad) or Creator ($220/mo).`
        ])
      },
      {
        id: "free",
        title: "Free-tier labels",
        html: FREE_LEGEND + tbl(["Tool", "Free-tier label", "Free allowance", "Export / watermark"], [
          ["Creatify", "Free monthly credits", "10 credits/mo ≈ 2 × 15s ads", "Confirm watermark and commercial terms on Free"],
          ["HeyGen", "Free web generation", "3 watermarked videos/mo, ≤1 min each", "Watermarked"],
          ["Arcads", "Trial only", "72-hour trial, 1,000 credits", "Trial limits apply"],
          ["OpusClip", "Free web generation", "Limited monthly processing minutes", "Watermark / export caps on Free"]
        ])
      }
    ],
    faq: [
      ["What is the best AI UGC ad tool for small e-commerce teams?", "Creatify: Free 10 credits/mo (a 15s ad uses ~5 credits) and Standard $15/mo (annual promo ~$10/mo) give the cheapest URL-to-UGC workflow. Scale to Arcads Starter $110/mo ($88 annual) only when you need batch actor testing."],
      ["How much does a 15-second AI UGC ad cost?", "On Creatify, ~5 credits per 15s ad means two ads from the 10 free monthly credits. On Arcads Starter ($88/mo annual, ~10 ads), roughly $11 per ad. HeyGen credits are metered by avatar length and model; Creator is $29/mo for 600 credits."],
      ["Is Creatify cheaper than HeyGen?", "Yes for entry-level UGC ads: $15/mo vs $29/mo, plus an ongoing 10-credit free month. HeyGen is worth the extra cost when you need 175+ language lip-sync, presenter avatars or 4K export on Pro ($49/mo)."],
      ["Is Creatify cheaper than Arcads?", "Yes — roughly 6–7× cheaper at entry ($15/mo vs $110/mo, or $88/mo annual). Arcads justifies the premium with 1,000+ AI actors, batch Workflows on Creator ($220/mo) and connected ad-performance analysis."],
      ["Do any AI UGC ad tools have a permanent free tier?", "Creatify (10 credits/mo), HeyGen (3 watermarked videos/mo) and OpusClip (limited minutes) offer recurring free web allowances. Arcads offers only a 72-hour trial with 1,000 credits — no permanent free tier."],
      ["Can I turn long videos into UGC ad clips?", "Yes. OpusClip repurposes long creator footage, podcasts or livestreams into short vertical clips with auto captions, which is usually cheaper than generating every ad from scratch."]
    ],
    sources: [
      ["Creatify pricing", "https://creatify.ai/pricing", "Free 10 credits, Standard $15/mo (55 credits), Pro $55/mo (280 credits), ~5 credits per 15s ad"],
      ["HeyGen pricing", "https://www.heygen.com/pricing", "Creator $29, Pro $49, Business $149 + $20/seat"],
      ["Arcads pricing", "https://www.arcads.ai/pricing", "Starter / Creator tiers and 72-hour trial"],
      ["AKOOL pricing", "https://akool.com/pricing", "Per-seat Starter $12, Pro $30 ($21 annual), Pro Max $59 ($41.30 annual, API), Business $249 ($174.30 annual, commercial licence)"],
      ["OpusClip pricing", "https://www.opus.pro/pricing", "Free tier and short-form repurposing plans"]
    ],
    related: [
      ["en/alternatives/higgsfield/", "Higgsfield alternatives"],
      ["en/compare/fal-ai-vs-replicate/", "fal.ai vs Replicate developer pricing"],
      ["en/pricing/tts-api/", "Cheapest TTS API comparison"],
      ["en/tools/creatify/", "Creatify tool profile"],
      ["en/tools/heygen/", "HeyGen tool profile"],
      ["en/tools/akool/", "AKOOL tool profile"],
      ["en/pricing", "Full AI video pricing table"]
    ]
  },

  /* ------------------------------------------------------------------ 5. Higgsfield alternatives */
  {
    key: "higgsfield-alternatives",
    path: "en/alternatives/higgsfield/index.html",
    crumb: "Higgsfield alternatives",
    crumbUrl: DOM + "/en/#guides",
    title: "Higgsfield Alternatives 2026: vs OpenArt & Pollo AI | aividcost",
    desc: "Higgsfield credits checked Dec 30, 2026: Basic $9, Plus $49 ($25 annual), Ultra $129 ($45 annual). Compare Higgsfield vs OpenArt $14–$240 and Pollo AI.",
    h1: "Higgsfield Alternatives (2026): Credits, OpenArt and Cheaper Routes",
    lead: `<b>Direct answer (Last checked: ${CHECKED}):</b> ${aff("Higgsfield", "Higgsfield")} bills by credits: <b>Basic $9/mo (120 credits, annual), Plus $49/mo or $25/mo annual (1,000 credits), Ultra $129/mo or $45/mo annual (3,000 credits)</b>; a time-limited official promotion via our ${aff("Higgsfield", "approved link")} offers <b>up to 50% off for 3 hours after login</b> — a login window discount, not a permanent price cut. Heavy 1080p re-rolls across 30+ models can exhaust 1,000 credits quickly. Top alternatives: <b>${tool("openart", "OpenArt")}</b> (Starter $14/mo <b>without commercial rights</b>, Plus $34, Pro $56, Wonder $240), ${aff("Pollo AI", "Pollo AI")}, ${aff("getimg.ai", "getimg.ai")} and per-second ${aff("WaveSpeedAI", "WaveSpeedAI")}.`,
    sections: [
      {
        id: "credits",
        title: "Higgsfield credit burn: why 1,000 credits disappear on 1080p retries",
        html: tbl(["Plan", "Monthly price", "Annual effective", "Credits / month", "What the credit pool buys"], [
          ["Basic", "$9/mo", "$9/mo (annual billing)", "120", "A handful of test generations; not enough for ad batches"],
          ["Plus", "$49/mo", "$25/mo ($300/yr)", "1,000", "One serious creative sprint; 1080p re-rolls on multiple models burn it fast"],
          ["Ultra", "$129/mo", "$45/mo ($540/yr)", "3,000", "Team-scale Cinema Studio / Soul ID iteration"]
        ], 820) +
          ul([
            `<b>Model and resolution multiply credit consumption.</b> Higgsfield's 30+ models and Cinema Studio 4.0 do not share a flat per-clip cost; 1080p, longer durations, lipsync and extra references each consume more credits. Always read the in-app rate shown before you hit generate.`,
            `<b>2.5× retries hit credit plans harder than $/sec APIs.</b> Ten 10-second 1080p drafts that need two or three re-rolls each can eat several hundred credits on Plus. If you iterate visually before locking the shot, a flat $/sec route (${aff("WaveSpeedAI", "WaveSpeedAI")}) or a cheaper credit pool (${aff("Pollo AI", "Pollo AI")}, ${aff("getimg.ai", "getimg.ai")}) gives a clearer ceiling.`,
            `<b>Promo anchoring is temporary.</b> The official 3-hour, up-to-50%-off promotion available through our ${aff("Higgsfield", "Higgsfield affiliate link")} applies to that login window only; budget at standard Plus $49/mo ($25/mo annual) or Ultra $129/mo ($45/mo annual) for recurring costs.`
          ]) +
          note(`Credit costs are plan-level facts checked ${CHECKED}; per-model credit rates vary by resolution and are confirmed in the app before each run. No credit multiplier is invented here.`)
      },
      {
        id: "higgsfield-vs-openart",
        title: "Higgsfield vs OpenArt",
        html: tbl(["Dimension", `${aff("Higgsfield", "Higgsfield")}`, `${tool("openart", "OpenArt")}`], [
          ["Entry price", "Basic $9/mo (120 credits, annual); Plus $49/mo ($25 annual, 1,000)", "Starter $14/mo (4,000 credits; ~$13 annual)"],
          ["Commercial rights", "Paid plans include commercial use (confirm per plan)", "<b>Starter excludes commercial licence</b> — commercial use starts on Plus"],
          ["Upper tiers", "Ultra $129/mo ($45 annual, 3,000 credits)", "Plus $34/mo (12,000; ~$26 annual), Pro $56/mo (24,000; ~$36 annual), Wonder $240/mo (106,000; ~$151 annual)"],
          ["Credit value", "Fewer credits per dollar, but Cinema Studio, Soul ID and Lipsync Studio are built in", "4,000 credits on Starter and 12,000 on Plus give a larger raw generation allowance"],
          ["Strengths", "Camera presets, identity lock, ad and short-film aesthetics", "Image + video in one studio, broad model roster, free trial"],
          ["Pick this when", "You want directed cinema looks and character consistency in one bill", "You want more raw credits per dollar and can pay Plus+ for commercial rights"]
        ], 980) +
          note(`<b>Key trap:</b> OpenArt's $14/mo Starter is <b>non-commercial</b>. For client or paid-ad work the real OpenArt entry is <b>Plus $34/mo</b> — still cheaper than Higgsfield Plus $49/mo monthly, but close to Higgsfield's $25/mo annual billing. Checked ${CHECKED}.`)
      },
      {
        id: "alternatives",
        title: "Other Higgsfield alternatives by budget",
        html: tbl(
          ["Alternative", "$/sec or entry", "Why switch", "Free-tier label"],
          [
            [`${aff("Pollo AI", "Pollo AI")}`, "Credit plans; multi-model (Seedance, Kling, Veo, Hailuo, Wan)", "One login for model shopping and short-form templates; lower entry friction", "Free web generation (limited daily credits)"],
            [`${aff("getimg.ai", "getimg.ai")}`, "Entry $15/mo (selected models); Core $35/mo (all models)", "Image-first workbench with Veo 3.1, Kling, Seedance, Wan and MiniMax H3 on one balance", "Trial only (free trial credits)"],
            [`${aff("WaveSpeedAI", "WaveSpeedAI")}`, "Pay-per-second API, no monthly floor", "Transparent $/sec billing (e.g. Wan 3.0 $0.045/s, HappyWan from $0.0475/s, MAGI-2.5 $0.10/s); no credit-burn surprises", "No API access (paid metered API)"],
            [`${guide("en/compare/best-ai-ugc-ad-tools", "Best AI UGC ad tools comparison")}`, "Free 10 credits/mo; Starter $15/mo", "If your actual output is e-commerce UGC ads rather than cinematic shots", "Free monthly credits (10 credits/mo)"]
          ], 1040) +
          note(`For a per-second benchmark, see ${pguide("en/pricing", "the AI video pricing table")} and ${guide("en/compare/fal-ai-vs-replicate", "the fal.ai vs Replicate price test")}. Checked ${CHECKED}.`)
      },
      {
        id: "free",
        title: "Free tiers and promo labels",
        html: FREE_LEGEND + tbl(["Platform", "Free-tier label", "What you get", "Commercial use"], [
          ["Higgsfield", "Trial only", "Limited promo credits via the official 3-hour, up-to-50%-off login promotion", "Paid plans"],
          ["OpenArt", "Free web generation", "Free trial credits (4,000 paid credits start on Starter $14/mo)", "Plus $34/mo and above only"],
          ["Pollo AI", "Free web generation", "Limited daily credits", "Paid plans"],
          ["getimg.ai", "Trial only", "Free trial credits", "Paid plans"],
          ["WaveSpeedAI", "No API access", "Pay-per-use API with no recurring free credit pool", "Paid usage"]
        ])
      }
    ],
    faq: [
      ["How much does Higgsfield cost?", "Basic $9/mo (120 credits, billed annually), Plus $49/mo or $25/mo annual (1,000 credits), and Ultra $129/mo or $45/mo annual (3,000 credits), checked Dec 30, 2026. An official 3-hour promotion via our approved link offers up to 50% off at login."],
      ["Why do 1,000 Higgsfield credits run out so fast?", "Higgsfield's 30+ models bill different credit rates by model, resolution, duration, lipsync and references. Heavy 1080p re-rolls with 2.5× retries can consume several hundred credits in a single ad sprint; check the in-app rate before batch generation."],
      ["Is Higgsfield cheaper than OpenArt?", "On annual billing, Higgsfield Plus ($25/mo effective, 1,000 credits) is cheaper than OpenArt Plus ($34/mo, 12,000 credits). On raw credits per dollar, OpenArt gives far more, but OpenArt Starter $14/mo has no commercial licence, so paid work starts at Plus $34/mo."],
      ["What is the best alternative to Higgsfield for cinematic camera control?", "Pollo AI and getimg.ai both aggregate multiple models with camera/ad workflows on one credit balance. If you want predictable per-second costs instead of credits, use WaveSpeedAI or a direct model API such as Seedance 2.6 or Kling 4.5."],
      ["Does Higgsfield have a permanent free tier?", "No permanent free generation tier is listed. Access is via paid credit plans and limited promotional credits, including the time-limited 3-hour discount available through the official link."],
      ["Is the 50% Higgsfield discount permanent?", "No. It is a 3-hour login-window promotion accessed through the official approved link. Budget recurring spend at the standard $49/mo Plus or $25/mo annual rate."]
    ],
    sources: [
      ["Higgsfield pricing", "https://higgsfield.ai/pricing", "Basic / Plus / Ultra credit tiers and annual rates"],
      ["openart.ai", "aff:OpenArt", "Official site and pricing — Starter $14 (no commercial), Plus $34, Pro $56, Wonder $240"],
      ["Pollo AI pricing", "https://pollo.ai/pricing", "Multi-model credit plans"],
      ["getimg.ai pricing", "https://getimg.ai/pricing", "Entry $15, Core $35 all-model access"],
      ["WaveSpeedAI pricing", "https://wavespeed.ai/pricing", "Per-second API billing"]
    ],
    related: [
      ["en/compare/best-ai-ugc-ad-tools/", "Best AI UGC ad tools"],
      ["en/alternatives/openai-sora/", "OpenAI Sora alternatives"],
      ["en/compare/fal-ai-vs-replicate/", "fal.ai vs Replicate"],
      ["en/tools/higgsfield/", "Higgsfield tool profile"],
      ["en/tools/openart/", "OpenArt tool profile"],
      ["en/pricing", "Full AI video pricing table"]
    ]
  },

  /* ------------------------------------------------------------------ 6. fal.ai vs Replicate */
  {
    key: "fal-ai-vs-replicate",
    path: "en/compare/fal-ai-vs-replicate/index.html",
    crumb: "fal.ai vs Replicate",
    crumbUrl: DOM + "/en/#guides",
    title: "fal.ai vs Replicate 2026: Same-Model 5s API Costs | aividcost",
    desc: "fal.ai vs Replicate on identical 5s runs: Seedance 2.5 $2.37 vs $1.16, Kling 3 Pro audio $0.84 vs $1.68, Wan 3.0 $1.00 both, H100 $4.50 vs $5.49/hr.",
    h1: "fal.ai vs Replicate (2026): Same-Model, Same-Length API Costs",
    lead: `<b>Direct answer (Last checked: ${CHECKED}):</b> Neither platform is always cheaper. On identical <b>5-second</b> runs (Nov 5, 2026 published snapshot), <b>Seedance 2.5 720p</b> costs <b>~$2.37 on fal vs ~$1.16 on Replicate</b> (Replicate 2× cheaper), while <b>Kling 3 Pro with audio</b> costs <b>$0.84 on fal vs $1.68 on Replicate</b> (fal 2× cheaper). <b>Wan 3.0 1080p is $1.00 on both</b> ($0.20/s). Custom H100 compute: fal lists <b>$4.50/GPU-hr</b> ($2.49 sales) versus Replicate <b>$0.001525/s ≈ $5.49/hr</b>. Third route: ${aff("WaveSpeedAI", "WaveSpeedAI")} plus direct vendor APIs can beat both on specific models.`,
    sections: [
      {
        id: "five-sec",
        title: "Same model, same 5s spec: fal.ai vs Replicate",
        html: tbl(
          ["Model (5s text-to-video)", "fal.ai", "Replicate", "Cheaper", "Billing nuance"],
          [
            ["Seedance 2.5, 720p", "~$2.37 (~$0.473/s)", "~$1.16 (~$0.232/s)", "Replicate (~2×)", "Token-billed on fal; input video duration also charges on both"],
            ["Wan 3.0, 1080p", "$1.00 ($0.20/s)", "$1.00 ($0.20/s)", "Tie", "$0.05–$0.20/s across resolutions; input seconds added on both"],
            ["Wan 3.0, 720p", "$0.50 ($0.10/s)", "$0.50 ($0.10/s)", "Tie", "Default 1080p on fal — set resolution explicitly"],
            ["Kling 3 Pro, with audio", "$0.84 ($0.168/s)", "$1.68 ($0.336/s)", "fal (2×)", "Silent: fal $0.112/s vs Replicate $0.224/s"],
            ["Kling 2.6 Pro, with audio", "$0.70 ($0.14/s)", "$0.70 ($0.14/s)", "Tie", "Same published 5s price"],
            ["Veo 3.1, with audio", "$2.00 ($0.40/s)", "$2.00 ($0.40/s)", "Tie", "Mirrors Google's Gemini API Standard $0.40/s"],
            ["Veo 3.1 Fast, with audio", "$0.75 ($0.15/s)", "$0.75 ($0.15/s)", "Tie", "8s cap on native Veo 3.1 takes"],
            ["Custom H100 GPU", "$4.50/hr list ($2.49/hr as low as)", "$0.001525/s ≈ $5.49/hr", "fal (list)", "Replicate bills public models on active time only; fal serverless bills setup/idle while the runner lives"]
          ], 1060) +
          note(`The 5s model table follows TeamDay's Nov 5, 2026 price audit of fal and Replicate model pages, cross-checked against ${a("https://fal.ai/pricing", "fal.ai pricing", true)} and ${a("https://replicate.com/pricing", "Replicate pricing", true)}; H100 rates checked ${CHECKED}. Package prices move often — treat this as a method, not a lifetime quote.`)
      },
      {
        id: "bill-math",
        title: "Projecting 10s, 30s and 3-minute bills (1× vs 2.5× retries)",
        html: `<p>Normalize each 5s test to a per-second rate, then apply the same <b>rate × duration × 2.5</b> retry model used across aividcost. This exposes where a 2× platform gap turns into hundreds of dollars at production scale:</p>` +
          tbl(BILL_HEAD, costRows([
            ["Seedance 2.5 720p · fal", 0.473, "Token-billed; 5s ~$2.37"],
            ["Seedance 2.5 720p · Replicate", 0.232, "5s ~$1.16; video input extra"],
            ["Wan 3.0 1080p · both", 0.20, "$1.00 per 5s on both"],
            ["Kling 3 Pro audio · fal", 0.168, "$0.84 per 5s"],
            ["Kling 3 Pro audio · Replicate", 0.336, "$1.68 per 5s"]
          ]), 1120) +
          note(`A 3-minute (180s) production at 2.5× retries is <b>450 billable seconds</b>. On Seedance 2.5 720p that is ~$212.85 on fal versus ~$104.40 on Replicate; flip to Kling 3 Pro audio and it is $75.60 on fal versus $151.20 on Replicate. Model choice and platform choice interact — benchmark both axes on your own prompts.`)
      },
      {
        id: "third-route",
        title: "The third cheapest route: WaveSpeedAI and direct vendor APIs",
        html: `<p>Choosing between fal and Replicate is not the whole market. Two additional routes frequently undercut both once you remove multi-model platform overhead:</p>` +
          ul([
            `<b>${aff("WaveSpeedAI", "WaveSpeedAI")} (approved partner):</b> pay-per-second API billing across Wan 3.0, MAGI-2, Seedance 2.6 and other engines with no monthly subscription. Published examples include Wan 3.0 $0.045/s, MAGI-2.5 $0.10/s and Seedance 2.6 Flash $0.072/s / flagship $0.342/s — compare those directly with fal's Seedance 2.5 ~$0.473/s and you see why per-second routers matter.`,
            `<b>Direct vendor APIs:</b> ${a("https://www.byteplus.com/en/product/modelark", "BytePlus ModelArk", true)} lists Seedance 2.6 Flash ~$0.102/s (720p) and ~$0.204/s (1080p), flagship ~$0.253 / $0.622 / $1.011/s; ${a("https://www.alibabacloud.com/en/product/modelstudio", "Alibaba Model Studio", true)} and ${a("https://app.klingai.com/global/dev/document-api/", "Kling API", true)} publish their own unit rates. Direct access usually wins on high volume, at the cost of separate keys, quotas and regional restrictions.`,
            `<b>When fal or Replicate still wins:</b> one API key for 1,000+ models, managed queues, webhooks, and fast A/B testing without provisioning GPUs. For bursty custom workloads, fal's $4.50/hr H100 list (billed per second while alive) vs Replicate's $5.49/hr equivalent deserves a real timing test — a slower cheaper GPU can cost more per finished clip.`
          ]) +
          note(`All comparative numbers in USD. ${aff("WaveSpeedAI", "WaveSpeedAI")} is an affiliate link (noopener nofollow sponsored); vendor API links are official pricing pages. Checked ${CHECKED}.`)
      },
      {
        id: "free",
        title: "Free tiers and API availability",
        html: FREE_LEGEND + tbl(["Platform", "Free-tier label", "Free allowance", "Commercial use"], [
          ["fal.ai", "No API access", "Playground access with paid per-generation billing; no permanent $0 API tier in the published rate card", "Paid usage"],
          ["Replicate", "No API access", "Limited free trial credits for new accounts, then pay-as-you-go", "Paid usage"],
          ["WaveSpeedAI", "No API access", "Pay-per-second API, no monthly commitment", "Paid usage"],
          ["Direct vendor APIs", "Trial only", "Sign-up / promotional credits vary by vendor and region", "Paid usage / vendor terms"]
        ])
      }
    ],
    faq: [
      ["Is fal.ai cheaper than Replicate?", "It depends on the model. On identical 5s runs (Nov 5, 2026 snapshot), fal was 2× cheaper for Kling 3 Pro with audio ($0.84 vs $1.68), while Replicate was 2× cheaper for Seedance 2.5 720p (~$1.16 vs ~$2.37). Wan 3.0 1080p cost $1.00 on both."],
      ["How much does an H100 cost on fal vs Replicate?", "fal lists $4.50 per GPU-hour at list price, as low as $2.49 through sales, billed per second while the runner is alive. Replicate lists H100 at $0.001525/s ≈ $5.49/hr; public models bill active processing time only, while private dedicated hardware bills setup and idle time."],
      ["Why does Seedance 2.5 cost ~2× more on fal?", "fal bills Seedance by generated tokens with model- and resolution-dependent rates (roughly $0.473/s at 720p in the Nov 5 snapshot), whereas Replicate's Seedance 2.5 text/image-to-video price worked out to ~$0.232/s. Always check whether video input duration is billed too."],
      ["What is a cheaper alternative to both fal.ai and Replicate?", "WaveSpeedAI offers pay-per-second API billing with no subscription (Wan 3.0 $0.045/s; Seedance 2.6 Flash $0.072/s), and direct vendor APIs such as BytePlus ModelArk list Seedance 2.6 Flash ~$0.102/s (720p). Compare those before locking a router."],
      ["Do fal.ai or Replicate have a free API tier?", "Neither publishes a permanent $0 developer API tier for video models. Replicate offers limited trial credits for new accounts; fal offers a paid playground and per-generation billing."],
      ["How should I model retries when comparing API providers?", "Use rate × seconds × 2.5 as a realistic budget for 2.5× re-rolls (one kept take plus 1.5 discarded takes). For a 3-minute video that is 450 billable seconds; a $0.20/s difference becomes $90 across the two platforms."]
    ],
    sources: [
      ["fal.ai pricing", "https://fal.ai/pricing", "Model APIs and serverless H100 $4.50/hr list ($2.49 as low as)"],
      ["Replicate pricing", "https://replicate.com/pricing", "Hardware-second rates including H100 $0.001525/s"],
      ["TeamDay — fal.ai vs Replicate 30-model price comparison", "https://www.teamday.ai/zh/blog/fal-ai-vs-replicate-comparison", "Nov 5, 2026 identical 5s specification price table"],
      ["fal.ai — Wan 3 vs Seedance 2.5", "https://fal.ai/learn/devs/wan-3-vs-seedance-2-5", "Per-second and token billing, input video charges"],
      ["BytePlus ModelArk", "https://www.byteplus.com/en/product/modelark", "Direct Seedance 2.6 official per-second rates"],
      ["WaveSpeedAI pricing", "https://wavespeed.ai/pricing", "Pay-per-second API billing"]
    ],
    related: [
      ["en/guides/veo-3-1-pricing/", "Veo 3.1 pricing: Lite vs Fast"],
      ["en/guides/muse-video-2-pricing/", "Muse Video 2 pricing"],
      ["en/alternatives/openai-sora/", "OpenAI Sora alternatives"],
      ["en/seedance/2-6/", "Seedance 2.6 pricing"],
      ["en/alternatives/higgsfield/", "Higgsfield alternatives"],
      ["en/pricing", "Full AI video pricing table"]
    ]
  },
  /* ------------------------------------------------------------------ 7. HappyWan pricing */
  {
    key: "happywan-pricing",
    path: "en/guides/happywan-pricing/index.html",
    crumb: "HappyWan pricing",
    crumbUrl: DOM + "/en/#guides",
    checked: "Jan 1, 2027",
    iso: "2027-01-01",
    title: "HappyWan API Pricing: Standard vs Prime $/s | aividcost",
    desc: "HappyWan pricing (Jan 1, 2027): Singapore Standard $0.05/$0.10/$0.20 per second, Prime $0.068/$0.14/$0.28; 5s-45s bills, input video and router rates.",
    h1: "HappyWan API Pricing (2027): Standard vs Prime Cost per Second",
    lead: `<b>Direct answer (Last checked: Jan 1, 2027):</b> HappyWan is Alibaba Cloud's hosted video API on Model Studio (Singapore). The <b>Standard</b> edition bills <b>$0.05/s at 480p, $0.10/s at 720p and $0.20/s at 1080p</b>; the <b>Prime</b> edition bills <b>$0.068/s, $0.14/s and $0.28/s</b>. Prime buys priority capacity and up to <b>45-second, 24fps</b> single takes. Input video is billed on both editions, and the Prime 1080p input rate is <b>$0.168/s</b> — below Standard's $0.20/s — so a long reference clip can make Prime the cheaper route. Official source: ${a("https://www.alibabacloud.com/help/en/model-studio/models", "Alibaba Cloud Model Studio model pricing", true)}.`,
    sections: [
      {
        id: "rates",
        title: "Singapore API rates: Standard vs Prime (USD per second)",
        html: tbl(
          ["Edition", "480p", "720p", "1080p", "Max take", "Billing basis"],
          [
            ["HappyWan Standard", "$0.05/s", "$0.10/s", "$0.20/s", "45s at 24fps", "Output seconds; input video billed separately"],
            ["HappyWan Prime", "$0.068/s", "$0.14/s", "$0.28/s", "45s at 24fps", "Priority capacity; lower 1080p input rate"]
          ], 920) +
          note(`Prime is <b>36% more</b> than Standard on 480p output, <b>40% more</b> on 720p and <b>40% more</b> on 1080p. There is no 720p surcharge hidden inside a 1080p request — pick the resolution explicitly. Rates above are the Singapore region list prices checked Jan 1, 2027; US East and Beijing regions publish separate regional rates, so confirm the live number in the Model Studio console before budgeting.`)
      },
      {
        id: "real-bills",
        title: "What 5s, 10s, 30s and 45s HappyWan clips actually cost",
        html: `<p>HappyWan bills by output second, so a clip's cost is simply rate × duration. The table below gives the 1× ideal bill and the realistic <b>2.5× retry</b> bill for the four durations teams actually request. Only output seconds are counted here — see the input-video section for edit/extend jobs.</p>` +
          tbl(
            ["Duration", "Std 480p (1× / 2.5×)", "Std 720p (1× / 2.5×)", "Std 1080p (1× / 2.5×)", "Prime 1080p (1× / 2.5×)"],
            [
              ["5s", "$0.25 / $0.63", "$0.50 / $1.25", "$1.00 / $2.50", "$1.40 / $3.50"],
              ["10s", "$0.50 / $1.25", "$1.00 / $2.50", "$2.00 / $5.00", "$2.80 / $7.00"],
              ["30s", "$1.50 / $3.75", "$3.00 / $7.50", "$6.00 / $15.00", "$8.40 / $21.00"],
              ["45s (max take)", "$2.25 / $5.63", "$4.50 / $11.25", "$9.00 / $22.50", "$12.60 / $31.50"]
            ], 1080) +
          note(`A 45-second 1080p Standard take is <b>$9.00</b> ideal and <b>$22.50</b> at 2.5× retries. Compare that with ${guide("en/tools/tongyi-wanxiang", "Wan 3.0")} (30s ceiling) before stitching clips: one 45s HappyWan take avoids the seam and the extra billed seconds of a 30s + 15s two-take edit.`)
      },
      {
        id: "input-billing",
        title: "Input-video billing: when Prime is actually cheaper",
        html: `<p>This is the non-obvious part of HappyWan pricing. On edit and extend jobs the <b>input video is billed per second</b> at the same resolution rate as output on Standard. Prime uses a lower 1080p input rate of <b>$0.168/s</b>, while its 1080p output rate is $0.28/s. Standard charges $0.20/s for both input and output at 1080p.</p>` +
          tbl(
            ["1080p job", "Standard", "Prime", "Cheaper"],
            [
              ["5s output, no input", "5 × $0.20 = $1.00", "5 × $0.28 = $1.40", "Standard by $0.40"],
              ["15s input + 5s output", "20 × $0.20 = $4.00", "15 × $0.168 + 5 × $0.28 = $3.92", "Prime by $0.08"],
              ["20s input + 5s output", "25 × $0.20 = $5.00", "20 × $0.168 + 5 × $0.28 = $4.76", "Prime by $0.24"],
              ["30s input + 5s output", "35 × $0.20 = $7.00", "30 × $0.168 + 5 × $0.28 = $6.44", "Prime by $0.56"]
            ], 940) +
          note(`<b>The crossover is 12.5 seconds of 1080p reference video when extending by 5 seconds.</b> Solve 0.168I + 5 × 0.28 &lt; 0.20(I + 5): the inequality holds for I &gt; 12.5s. If your reference clip is at least 15s and you only extend by 5s, Prime wins despite its higher output rate. Shortening the reference or extending longer flips the result back to Standard — run the arithmetic on your own durations.`)
      },
      {
        id: "routes",
        title: "Direct API vs aggregator routing (WaveSpeedAI, getimg.ai)",
        html: `<p>The direct Model Studio API is the reference price, but it needs a cloud account, a key and code. If you want one balance across HappyWan, Wan 3.0, Seedance and Kling, these approved partners (affiliate links) expose multi-model routes:</p>` +
          tbl(
            ["Route", "Published rate", "What you get", "Free-tier label"],
            [
              [`${aff("WaveSpeedAI", "WaveSpeedAI")}`, "HappyWan $0.0475/s; Wan 3.0 $0.045/s; Seedance 2.6 Flash $0.072/s", "Pay-per-second API across Wan-family, MAGI and Seedance models; no subscription", "No API access (paid metered API); free tools without sign-up"],
              [`${aff("getimg.ai", "getimg.ai")}`, "Entry $15/mo (selected models); Core $35/mo (all models)", "Web workbench with Veo 3.1, Kling, Seedance, Wan and MiniMax H3 in one credit pool", "Trial only (free trial credits)"],
              ["Alibaba Cloud Model Studio (direct)", "Standard $0.05 / $0.10 / $0.20 per second", "Official HappyWan endpoint, 45s / 24fps, regional rate cards, 30s of free generation for 90 days on new accounts", "Trial only (one-off free seconds)"]
            ], 1050) +
          note(`WaveSpeedAI's published HappyWan route is $0.0475/s, marginally below the direct Standard 480p rate of $0.05/s, but its rate card does not restate the resolution tier — confirm the live tier in its console before treating it as a like-for-like discount. Aggregator web studios add a subscription or credit markup over raw per-second API pricing; the trade-off is a UI and one bill rather than a lower unit rate.`)
      },
      {
        id: "free",
        title: "Free tiers and API availability",
        html: FREE_LEGEND + tbl(["Provider", "Free-tier label", "What you actually get", "Commercial use"], [
          ["Alibaba Cloud Model Studio (HappyWan)", "Trial only", "30 seconds of free generation valid 90 days for new accounts; after that every output second is billed", "Paid API calls; confirm output terms"],
          ["WaveSpeedAI", "No API access", "Paid per-second API with no recurring free credit pool; some free browser tools without sign-up", "Paid usage"],
          ["getimg.ai", "Trial only", "Free trial credits to test the web workbench", "Paid plans"],
          ["Alibaba Cloud (China region)", "Trial only", "Separate CNY regional rate card; free quota follows the regional console", "Paid usage / regional terms"]
        ])
      },
      {
        id: "pick",
        title: "When HappyWan is (and is not) the right pick",
        html: ul([
          `<b>Pick Standard 480p ($0.05/s) for drafts and high-volume batch tests.</b> A 45s take is $2.25; ten losing concepts at 2.5× retries still cost under $6.`,
          `<b>Pick Standard 1080p ($0.20/s) for shipping 45s masters.</b> It is the lowest 1080p rate with the full 45s / 24fps ceiling, and $9.00 for one ideal 45s take.`,
          `<b>Pick Prime when you extend long 1080p references.</b> The $0.168/s input rate beats Standard's $0.20/s once the reference exceeds 12.5s for a 5s extension.`,
          `<b>Do not pick HappyWan for a no-code editor or a timeline.</b> It is an API; for a web UI compare ${guide("en/alternatives/canva-video", "Canva video alternatives")} or a multi-model studio such as ${aff("getimg.ai", "getimg.ai")}.`,
          `<b>Do not pick HappyWan for open-weights or on-prem inference.</b> It is a hosted API. If you need deployable weights or private deployment, see the ${guide("en/tools/tongyi-wanxiang", "Wan 3.0 &amp; HappyWan tool profile")} and confirm the licensing directly.`,
          `<b>Do not compare a Flow-style credit allowance with a $/s rate.</b> Subscription credits and per-second API calls are different units; convert one to the other before drawing a conclusion.`
        ])
      }
    ],
    faq: [
      ["How much does the HappyWan API cost per second?", "On Alibaba Cloud Model Studio in Singapore (checked Jan 1, 2027): Standard is $0.05/s at 480p, $0.10/s at 720p and $0.20/s at 1080p; Prime is $0.068/s, $0.14/s and $0.28/s. US East and Beijing publish separate regional rates."],
      ["How much does a 45-second HappyWan video cost?", "At the 45s maximum take: Standard 480p $2.25, 720p $4.50, 1080p $9.00; Prime 1080p $12.60. Multiply by 2.5 for a realistic retry budget — $22.50 on Standard 1080p."],
      ["Is HappyWan Prime cheaper than Standard?", "Not for plain generation: Prime is 36–40% more per output second. It becomes cheaper on 1080p edit/extend jobs because its input-video rate is $0.168/s versus Standard's $0.20/s. For a 5s extension the crossover is 12.5s of reference video; at 15s input Prime costs $3.92 versus $4.00 on Standard."],
      ["Is input video billed on HappyWan?", "Yes. On edit and extension jobs the input video is billed per second at the output resolution rate. Standard 1080p charges $0.20/s for both; Prime 1080p charges $0.168/s for input and $0.28/s for output. Audio and image references are handled separately from video input."],
      ["How long can a single HappyWan generation be?", "Up to 45 seconds at 24fps on the Prime edition, which is the main reason to choose HappyWan over Wan 3.0's 30s ceiling. Longer deliverables need multiple takes stitched together."],
      ["Is there a free tier or free API for HappyWan?", "No permanent free API tier. New Model Studio accounts get 30 seconds of free generation valid for 90 days (Trial only), after which every output second is billed. WaveSpeedAI and getimg.ai offer metered or trial access through their own routes."],
      ["Is HappyWan cheaper through WaveSpeedAI?", "For raw per-second calls WaveSpeedAI publishes HappyWan at $0.0475/s, slightly below the direct Standard 480p rate of $0.05/s, but the tier is not restated on its rate card. Ask for the live resolution tier in the console before assuming a like-for-like saving; subscription-based studios generally add a markup."],
      ["Does HappyWan have open weights or a public video API for no-code teams?", "It is a hosted API on Alibaba Cloud Model Studio, not an open-weights download. There is a public developer API, but no no-code timeline editor; for that, use a web studio or a template-based tool and compare the Canva video alternatives guide."]
    ],
    sources: [
      ["Alibaba Cloud Model Studio model pricing", "https://www.alibabacloud.com/help/en/model-studio/models", "HappyWan Standard / Prime per-second rates, 45s / 24fps ceiling, input-video billing and regional rate cards"],
      ["Wan 3.0 & HappyWan tool profile", "https://aividcost.com/en/tools/tongyi-wanxiang/", "Model comparison, 30s vs 45s ceiling and Singapore standard rates"],
      ["wavespeed.ai", "aff:WaveSpeedAI", "Published per-second route rates for HappyWan, Wan 3.0 and Seedance 2.6 Flash"],
      ["getimg.ai pricing", "https://getimg.ai/pricing", "Entry $15/mo and Core $35/mo all-model access"]
    ],
    related: [
      ["en/tools/tongyi-wanxiang/", "Wan 3.0 & HappyWan tool profile"],
      ["en/guides/veo-3-1-pricing/", "Veo 3.1 pricing: Lite vs Fast"],
      ["en/compare/fal-ai-vs-replicate/", "fal.ai vs Replicate API price test"],
      ["en/seedance/2-6/", "Seedance 2.6 pricing"],
      ["en/alternatives/canva-video/", "Canva alternatives for AI video"],
      ["en/pricing", "Full AI video pricing table"]
    ]
  },

  /* ------------------------------------------------------------------ 8. Canva video alternatives */
  {
    key: "canva-video",
    path: "en/alternatives/canva-video/index.html",
    crumb: "Canva video alternatives",
    crumbUrl: DOM + "/en/#guides",
    checked: "Jan 1, 2027",
    iso: "2027-01-01",
    title: "Canva Alternatives for AI Video: 7 Tools | aividcost",
    desc: "Canva alternatives for AI video (Jan 1, 2027): Canva vs CapCut pricing and Creatify, OpusClip, Pollo AI, Higgsfield, AKOOL by templates, UGC ads and cost.",
    h1: "Canva Alternatives for AI Video (2027): 7-Tool Comparison",
    lead: `<b>Direct answer (Last checked: Jan 1, 2027):</b> Canva is a template-first design suite with limited AI video generation inside Magic Studio; it is <b>not</b> a per-second video API or a talking-head UGC ad generator. On canva.com the Free tier is <b>$0</b>, Pro is <b>$18/mo for one person</b> and Business is <b>$25/mo per person</b>. If you need AI-native generation, UGC presenter ads or long-to-short clipping, the seven tools below split those jobs cleanly. Full Canva tier and licence notes live on the ${guide("en/tools/canva", "Canva pricing profile")}.`,
    sections: [
      {
        id: "matrix",
        title: "Seven tools by template design, AI generation, UGC ads, clipping and per-second cost",
        html: tbl(
          ["Tool", "Template design", "AI video generation", "Talking-head UGC ads", "Long-to-short clipping", "Per-second cost"],
          [
            ["Canva", "Best-in-class: 120,000+ free templates and 200+ design types on the China site; 100M+ premium assets on Pro", "Magic Studio / Magic Media: AI clips and Image to Video, quota limited by tier", "Not the core product; presenter video is not its strength", "Basic trimming in a design timeline, not AI clipping", "No public $/s rate; subscription tiers"],
            [`${aff("Creatify", "Creatify")}`, "Ad templates only", "URL-to-video generation built for e-commerce", "Purpose-built: product URL to UGC talking-head ad; ~5 credits per 15s", "Not offered", "No public $/s rate; Free 10 credits/mo, Standard $15/mo"],
            [`${aff("OpusClip", "OpusClip")}`, "No design templates", "No generative model; works on existing footage", "Not offered", "Purpose-built: podcast / interview / livestream to vertical shorts with auto captions and virality score", "No public $/s rate; Free 60 credits/mo, Starter $15/mo"],
            [`${aff("Pollo AI", "Pollo AI")}`, "Template effects for short-form", "Multi-model aggregator including Seedance 2.6 and Kling 4.5 Preview", "Not offered", "Not offered", "No public $/s rate; Lite $15/mo (annual $12), Pro $29/mo, Ultra $129/mo"],
            [`${aff("Higgsfield", "Higgsfield")}`, "Cinema Studio 4.0 shot control", "30+ models on one credit ledger, Soul ID character lock", "Possible through avatars, not ad-URL automation", "Not offered", "No public $/s rate; from $15/mo (credit plan)"],
            [`${aff("AKOOL", "AKOOL")}`, "Avatar and face-swap templates", "Multi-model workspace: Seedance 2.6, Kling 4.5 Preview, PixVerse, Wan 3.0, MAGI-2", "Realtime / Studio avatars with 155+ language lip-sync dubbing", "Not offered", "No public $/s rate; Starter $12/seat/mo; API from Pro Max"],
            ["CapCut", "Strong short-form template library", "Built-in Seedance 2.0 Mini generation; Seedance 2.6 entry added Dec 18, 2026", "Not offered", "Manual editor with AI assist, not automated clipping", "No public $/s rate; Free + 200 sign-up credits, Pro $19.99/mo"]
          ], 1180) +
          note(`Only the hosted model APIs on this site publish a true dollar-per-second rate — for example ${aff("WaveSpeedAI", "WaveSpeedAI")} at $0.045/s for Wan 3.0 and $0.0475/s for HappyWan. Every subscription tool above bills by seat, credit or month, so a "per-second cost" figure for them would be invented. Checked Jan 1, 2027.`)
      },
      {
        id: "pricing",
        title: "Canva vs CapCut pricing (and the rest of the field)",
        html: tbl(
          ["Tool", "Free tier", "Entry paid tier", "Billing unit"],
          [
            ["Canva (canva.com)", "Free $0 for one person", "Pro $18/mo for one person; Business $25/mo per person", "Per person / month; AI allowance Limited / High / Higher"],
            ["CapCut", "Free tier + 200 sign-up credits", "Pro $19.99/mo (1,200 credits); Ultra $79/mo", "Credits + monthly plan"],
            [`${aff("Creatify", "Creatify")}`, "10 credits/mo", "Standard $15/mo (55 credits); Pro $55/mo (280)", "Credits"],
            [`${aff("OpusClip", "OpusClip")}`, "60 credits/mo (watermarked; not exportable after 3 days)", "Starter $15/mo (150 credits); Pro $29/mo (annual $14.50)", "Credits"],
            [`${aff("Pollo AI", "Pollo AI")}`, "Daily credits (540p, watermarked)", "Lite $15/mo (annual $12, 400 credits); Pro $29/mo", "Credits, no rollover"],
            [`${aff("Higgsfield", "Higgsfield")}`, "No permanent free tier on the credit plan", "From $15/mo", "Credits"],
            [`${aff("AKOOL", "AKOOL")}`, "$0 tier with full-screen watermark, slow queue, no commercial use", "Starter $12/seat/mo (200 credits, 1080p)", "Per seat + credits"]
          ], 980) +
          note(`Canva's Pro price is per person but for one seat; Business is explicitly per person. canva.cn runs a separate CNY-denominated China plan with different allowances — do not compare those figures directly with the USD tiers above. Canva offers annual billing ("Save from 16%") but does not publish a fixed dollar annual price on the pricing page.`)
      },
      {
        id: "canva-vs-creatify",
        title: "Canva vs Creatify: design templates vs UGC ad output",
        html: ul([
          `<b>Canva wins on design surface:</b> templates, brand kits, stock assets and a full layout editor. Its AI video features (Magic Media, Image to Video) sit inside that editor and are capped by a tier-level AI allowance described as Limited / High / Higher.`,
          `<b>${aff("Creatify", "Creatify")} wins on ad throughput:</b> paste a product URL and get a talking-head UGC ad; a 15s ad uses about 5 credits. Free gives 10 credits/mo, Standard $15/mo gives 55.`,
          `<b>Commercial rights are not the same thing.</b> Canva Shield / AI output indemnity is tied to enterprise-style plans and seat minimums; Creatify's commercial scope follows its subscription terms. Neither is a blanket "free commercial buyout" — confirm the current licence before paid distribution.`,
          `<b>No public AI video API on either.</b> Canva lists a REST API for custom apps and Canva.cn lists API linkage for custom integrations, but neither publishes a public AI video generation API with a $/s rate. For a real video API use a model host or ${aff("WaveSpeedAI", "WaveSpeedAI")}.`,
          `<b>For long-to-short repurposing neither is right.</b> That is ${aff("OpusClip", "OpusClip")}'s job: auto captions, 9:16 reframe and a virality score on existing footage.`
        ])
      },
      {
        id: "pick",
        title: "Which tool for which job",
        html: tbl(
          ["If you need…", "Pick", "Why"],
          [
            ["Social posts, decks, brand kits and light AI clips", "Canva", "Template depth and one editor; Free $0 is enough to test"],
            ["E-commerce UGC presenter ads in bulk", `${aff("Creatify", "Creatify")}`, "URL-to-ad workflow, ~5 credits per 15s, tiered batch credits"],
            ["Turning podcasts or webinars into vertical shorts", `${aff("OpusClip", "OpusClip")}`, "Automated clipping, captions and reframing from existing footage"],
            ["Many video models on one credit balance", `${aff("Pollo AI", "Pollo AI")} or ${aff("Higgsfield", "Higgsfield")}`, "Aggregators covering Seedance, Kling, Veo-class models with character control"],
            ["Avatars, face swap and 155+ language lip-sync", `${aff("AKOOL", "AKOOL")}`, "Realtime/Studio avatars plus a multi-model workspace; API from Pro Max"],
            ["A metered API billed in dollars per second", `${aff("WaveSpeedAI", "WaveSpeedAI")}`, "No subscription floor; published per-second routes for Wan, HappyWan and Seedance"],
            ["A free hand-edited short-form timeline", "CapCut", "Free tier plus 200 sign-up credits and a large template library"]
          ], 980)
      },
      {
        id: "free",
        title: "Free tiers and API availability",
        html: FREE_LEGEND + tbl(["Tool", "Free-tier label", "What you actually get", "Public AI video API"], [
          ["Canva", "Free web generation", "$0 tier with limited Magic Studio AI usage and 120,000+ free templates (China site); no permanent free API allowance", "No"],
          ["CapCut", "Free web generation", "Free tier plus 200 sign-up credits; watermarked/limited output", "No"],
          ["Creatify", "Free monthly credits", "10 credits each month", "No"],
          ["OpusClip", "Free monthly credits", "60 credits/mo, watermarked, clips not exportable after 3 days", "No"],
          ["Pollo AI", "Free monthly credits", "Daily credits at 540p, watermarked", "No"],
          ["Higgsfield", "Trial only", "No permanent free tier on the published credit plan", "No"],
          ["AKOOL", "Free web generation", "$0 tier, full-screen watermark, slow queue, no commercial use, no API", "API from Pro Max only"],
          ["WaveSpeedAI", "No API access", "Paid per-second API; free browser tools without sign-up", "Yes, metered"]
        ])
      }
    ],
    faq: [
      ["What are the best Canva alternatives for AI video?", "It depends on the job: Creatify for e-commerce UGC talking-head ads, OpusClip for long-to-short clipping, Pollo AI or Higgsfield for many video models on one credit balance, AKOOL for avatars and 155+ language lip-sync, and WaveSpeedAI for a metered per-second API. Checked Jan 1, 2027."],
      ["Canva vs CapCut pricing: which is cheaper?", "Canva Free is $0 and Pro is $18/mo for one person ($25/mo per person for Business); CapCut has a free tier plus 200 sign-up credits, Pro at $19.99/mo (1,200 credits) and Ultra at $79/mo. CapCut's free tier is more usable for video, Canva's paid tier is cheaper at the entry point but is a design suite first."],
      ["Canva vs Creatify for AI video ads: which should I use?", "Canva is a template-first editor with quota-limited Magic Studio generation; Creatify turns a product URL into a UGC talking-head ad at roughly 5 credits per 15s (Free 10 credits/mo, Standard $15/mo). Use Canva for design assets, Creatify for ad throughput."],
      ["Does Canva have a public AI video API?", "No. Canva lists a REST API for custom apps (and the China site lists API linkage for custom integrations), but no public AI video generation API with a per-second rate. AKOOL unlocks API access at Pro Max; WaveSpeedAI and Alibaba Model Studio publish metered video APIs."],
      ["Is Canva free for commercial use?", "Canva's $0 Free tier is usable for design, but AI usage is limited per tier and commercial/indemnity terms are not a blanket buyout. Canva Shield / AI output indemnity is associated with enterprise-style plans and seat minimums. Confirm the current licence on the official terms before paid distribution."],
      ["Which of these tools has a real per-second cost?", "None of the subscription tools: Canva, CapCut, Creatify, OpusClip, Pollo AI, Higgsfield and AKOOL bill by month, seat or credit, so any $/s figure for them would be a guess. WaveSpeedAI publishes metered routes such as Wan 3.0 at $0.045/s and HappyWan at $0.0475/s; see the HappyWan pricing guide for the direct Alibaba rate card."],
      ["What is Canva not for?", "Not for per-second API budgeting, native multi-shot generative video, automated long-to-short clipping, or bulk UGC presenter ads. Those jobs map to WaveSpeedAI, Pollo AI / Higgsfield, OpusClip and Creatify respectively."]
    ],
    sources: [
      ["Canva pricing (international)", "https://www.canva.com/pricing/", "Free $0, Pro $18/mo for one person, Business $25/mo per person, annual Save from 16%, tiered AI allowance"],
      ["Canva pricing (China site)", "https://www.canva.cn/pricing/", "Separate CNY-denominated Free / Pro / Business / Enterprise plans with different allowances"],
      ["Canva pricing profile", "https://aividcost.com/en/tools/canva/", "Tier, Magic Studio allowance, commercial use and free-tier labels"],
      ["wavespeed.ai", "aff:WaveSpeedAI", "Published per-second route rates used as the metered-API reference"],
      ["creatify.ai", "aff:Creatify", "URL-to-UGC ad workflow, 10 free credits/mo and Standard $15/mo"]
    ],
    related: [
      ["en/tools/canva/", "Canva pricing & AI video limits"],
      ["en/guides/happywan-pricing/", "HappyWan API pricing: Standard vs Prime"],
      ["en/compare/best-ai-ugc-ad-tools/", "Best AI UGC ad tools compared"],
      ["en/compare/fal-ai-vs-replicate/", "fal.ai vs Replicate API price test"],
      ["en/tools/tongyi-wanxiang/", "Wan 3.0 & HappyWan tool profile"],
      ["en/pricing", "Full AI video pricing table"]
    ]
  }
];

function renderVideoGuide(g) {
  const checked = g.checked || CHECKED;
  const sections = g.sections.map(s => `<section id="${s.id}"><h2>${s.title}</h2>${s.html}</section>`).join("\n");
  const faq = `<section id="faq"><h2>FAQ</h2><div class="faq">${g.faq.map(([q, ans]) => `<details><summary>${q}</summary><p>${ans}</p></details>`).join("")}</div></section>`;
  const sources = `<section id="sources"><h2>Official pricing pages &amp; sources</h2><ul style="margin:8px 0;padding-left:18px;line-height:1.8">${g.sources.map(([name, url, noteText]) => {
    const link = url.indexOf("aff:") === 0 ? (affSource(url.slice(4), name) || a(url, name, true)) : a(url, name, true);
    return `<li>${link} — ${noteText}</li>`;
  }).join("")}</ul>${sourcesFoot(checked)}</section>`;
  const related = `<section><h2>Related guides</h2><div class="rel">${g.related.map(([href, label]) => `<a href="/${href}">${label}</a>`).join("")}</div></section>`;
  return `<nav class="crumb"><a href="/en/">Home</a> / <a href="${g.crumbUrl}">Guides</a> / <span>${g.crumb}</span></nav>
<header class="hero">
  <h1>${g.h1}</h1>
  <p class="lead">${g.lead}</p>
  <div class="meta"><span class="tag ac">Last checked: ${checked}</span><span class="tag">USD</span><span class="tag">$/sec · 1× &amp; 2.5× retries</span></div>
</header>
${sections}
${faq}
${sources}
${related}`;
}

function videoGuideJsonLd(g) {
  const pageUrl = "https://aividcost.com/" + g.path.replace(/index\.html$/, "");
  const iso = g.iso || ISO;
  return [
    { "@context": "https://schema.org", "@type": "Article", "headline": g.h1, "name": g.h1, "url": pageUrl, "inLanguage": "en", "datePublished": iso, "dateModified": iso, "isPartOf": { "@id": "https://aividcost.com/en/#website" }, "publisher": { "@id": "https://aividcost.com/#organization" } },
    { "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": g.faq.map(([q, ans]) => ({ "@type": "Question", "name": q, "acceptedAnswer": { "@type": "Answer", "text": ans } })) },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://aividcost.com/en/" },
      { "@type": "ListItem", "position": 2, "name": "Guides", "item": g.crumbUrl },
      { "@type": "ListItem", "position": 3, "name": g.crumb, "item": pageUrl }
    ] }
  ];
}

module.exports = { GUIDES, renderVideoGuide, videoGuideJsonLd, CHECKED, ISO };
