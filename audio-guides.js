/**
 * 英文 AI 音频 / 音乐高密度 SEO 专题页（6 页，目录页带尾斜杠）。
 * 数据口径与源码：data.js / price-data.js / content-en.js，核对日期 2026-12-21。
 * 渲染：build-site.js 调用 renderGuide(g) 写入 public/en/pricing|alternatives/<slug>/index.html
 */
const CHECKED = "Dec 21, 2026";

const a = (href, label, ext) => `<a href="${href}"${ext ? ' target="_blank" rel="noopener"' : ""}>${label}</a>`;
const tool = (slug, label) => a(`/en/tools/${slug}/`, label);
/* 已获批联盟外链统一从 data.js 读取，正文仅展示干净官方域名 */
const SITES = (global.window && global.window.SITES) || [];
function affCta(name) {
  const s = SITES.find(x => x.n === name);
  if (!s || !s.affUrl) return "";
  return `<a href="${s.affUrl}" target="_blank" rel="noopener nofollow sponsored">${s.u} ↗</a>`;
}
/* sources 条目可用 "aff:<工具名>" 引用 data.js 的正式联盟链接，避免在指南里硬编码 */
function affSource(name, label) {
  const s = SITES.find(x => x.n === name);
  if (!s || !s.affUrl) return null;
  return `<a href="${s.affUrl}" target="_blank" rel="noopener nofollow sponsored">${label}</a>`;
}
const guide = (path, label) => a(`/${String(path).replace(/^\/+|\/+$/g, "")}/`, label);
const tbl = (head, rows) => `<div class="tbl-wrap" style="overflow-x:auto;margin:8px 0 12px"><table><thead><tr>${head.map(h => `<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => i === 0 ? `<td><b>${c}</b></td>` : `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
const ul = arr => `<ul style="margin:8px 0;padding-left:18px;line-height:1.8">${arr.map(x => `<li>${x}</li>`).join("")}</ul>`;
const note = html => `<div class="note">${html}</div>`;
const FREE_LEGEND = `<div class="note"><b>Free-tier labels used on this site:</b> <b>Free web generation</b> = free generations inside the web app (usually with daily limits); <b>Free monthly credits</b> = recurring free credit grant each month; <b>Free API tier</b> = free quota available through the public API; <b>Trial only</b> = one-off trial or preview credits, not recurring; <b>No API access</b> = no free API access — paid API only.</div>`;
const METHOD = `<div class="note"><b>Method &amp; check date:</b> Prices and plan limits were checked against each vendor's official pricing page on <b>${CHECKED}</b>. Per-minute TTS estimates assume <b>750 characters per minute for English</b> and <b>240 characters per minute for Chinese</b>; TTS character counts exclude SSML. Music costs per usable song divide the monthly plan price by the number of <b>downloadable</b> tracks allowed on that plan, not by generations. Estimates are clearly marked and should be confirmed at checkout.</div>`;
const SOURCES_FOOT = `<p style="margin-top:10px"><b>Last checked: ${CHECKED}.</b> Figures may change; verify on the official pricing pages linked above before purchasing.</p>`;

const GUIDES = [
  /* ------------------------------------------------------------------ 1. ElevenLabs pricing */
  {
    key: "elevenlabs-pricing",
    path: "en/pricing/elevenlabs/index.html",
    crumb: "ElevenLabs pricing",
    title: "ElevenLabs Pricing 2026: Starter $6/mo, Credits & API | aividcost",
    desc: "ElevenLabs pricing checked Dec 21, 2026: Free 10k credits, Starter $6/mo ($5 annual) with commercial licence, Creator $22/mo, Pro $99/mo, Business $990; API $0.04-$0.08 per 1k chars.",
    h1: "ElevenLabs Pricing (2026): Plans, Credits and Cost per 1,000 Characters",
    lead: `<b>Direct answer:</b> ElevenLabs starts at <b>Free</b> (10,000 credits/month, non-commercial) and <b>Starter $6/mo</b> — $5/mo when billed yearly ($60/year) — which includes 30,000 credits and a commercial licence covering ElevenLabs Music commercial use. <b>Creator</b> is $22/mo (121,000 credits, professional voice cloning), <b>Pro</b> $99/mo (600,000), <b>Scale</b> $299/mo (1.8M) and <b>Business</b> $990/mo (6M). On the API, Flash/Turbo and v4 Turbo cost <b>$0.04 per 1,000 characters</b>, while v2 Multilingual, v3 and v4 cost <b>$0.08</b>; ElevenLabs Music is <b>$0.15/min</b>. Effective subscription cost is about <b>$0.17–$0.20 per 1,000 characters</b> and $0.18–$0.20/min.`,
    sections: [
      {
        id: "plans",
        title: "ElevenLabs plans at a glance (checked Dec 21, 2026)",
        html: tbl(
          ["Plan", "Monthly price", "Annual effective price", "Credits / month", "Approx. minutes (≈1,000 chars/min)", "Effective cost per 1,000 chars", "Commercial use", "Key unlocks"],
          [
            ["Free", "$0", "—", "10,000", "~10 min", "—", "No (non-commercial)", "Basic TTS, voice design, 3 Studio projects, 11 seats"],
            ["Starter", "$6/mo", "$5/mo ($60/yr)", "30,000", "~30 min", "$0.20 ($0.17 annual)", "Yes — incl. Music commercial use", "Instant Voice Cloning, dubbing, 20 Studio projects, commercial licence"],
            ["Creator", "$22/mo", "$18.33/mo ($220/yr)", "121,000", "~121 min", "$0.18 ($0.15 annual)", "Yes", "Professional Voice Cloning, additional credits"],
            ["Pro", "$99/mo", "$82.50/mo ($990/yr)", "600,000", "~600 min", "$0.165", "Yes", "44.1kHz PCM API output, 192kbps audio quality"],
            ["Scale", "$299/mo", "$249.17/mo ($2,990/yr)", "1,800,000", "~1,800 min", "$0.166", "Yes", "660 custom voice slots, service-account API keys, 3 professional clones"],
            ["Business", "$990/mo", "$825/mo ($9,900/yr)", "6,000,000", "~6,000 min", "$0.165", "Yes", "Low-latency TTS as low as 5¢/min, 10 professional clones"]
          ]
        ) + note(`Effective per-1,000-character cost = monthly plan price ÷ included credits × 1,000. ElevenLabs' own plan comparison page prices ~30k credits as ~30 minutes of audio, so 1,000 characters ≈ 1 minute. <b>Enterprise</b> is custom-priced (DPA/SLA, BAA, SSO, custom concurrency). Annual column prices are the effective monthly rates shown on the official page when billed yearly (2 months free).`) + FREE_LEGEND
      },
      {
        id: "api",
        title: "ElevenLabs API pricing: Flash/Turbo vs Multilingual (per 1,000 characters)",
        html: tbl(
          ["Model / endpoint", "Price per 1,000 characters", "Approx. per minute", "Best for / limits"],
          [
            ["v4 (Text to Speech)", "$0.08", "~$0.08/min", "Newest, most emotive model; 90+ languages; audio tags"],
            ["v4 Turbo", "$0.04", "~$0.04/min", "Realtime & agents; ~100ms latency; 90+ languages"],
            ["v3", "$0.08", "~$0.08/min", "Dramatic performances; 70+ languages; 5,000-character limit; multi-speaker dialogue"],
            ["v3 Conversational", "$0.04", "~$0.04/min", "Low-latency conversational TTS (~280ms); audio tags"],
            ["v2 Multilingual", "$0.08", "~$0.08/min", "Long-form, consistent quality; 29 languages; 10,000-character limit"],
            ["Flash / Turbo", "$0.04", "~$0.04/min", "Ultra-low latency (~75ms); 32 languages; 40,000-character limit"],
            ["Music", "$0.15 / minute", "$0.15/min", "Text-to-music, up to 5 minutes per track; commercial licensing confirmed on Starter+ plans"],
            ["Dubbing v1", "$0.33/min with watermark · $0.50/min without", "per minute", "Automatic video dubbing; 29 languages"],
            ["Dubbing v2.5 / v2", "$2.20 / minute", "per minute", "Voice- and emotion-preserving dubbing; 92 languages"]
          ]
        ) + note(`API prices come from ElevenLabs' API pricing page checked ${CHECKED}. Per-minute TTS approximations assume ~1,000 characters per minute (about 150 English words with spaces). Chinese narration is shorter per minute (~240 characters), so a per-character model costs roughly one-quarter as much per minute in Chinese while still being billed per character.`)
      },
      {
        id: "credits",
        title: "Credits, overage and what one character costs in practice",
        html: ul([
          `<b>Credit rule of thumb:</b> standard TTS models consume 1 credit per character, while Flash/Turbo-class models cost $0.04 vs $0.08 per 1,000 characters on the API list — effectively half the credit burn per character. Check the live usage meter in your workspace before forecasting.`,
          `<b>Subscription vs API:</b> at Starter, 30,000 credits for $6 works out to <b>$0.20 per 1,000 characters</b>; at Pro, 600,000 credits for $99 is <b>$0.165 per 1,000 characters</b>. The pay-as-you-go API at $0.04–$0.08 per 1,000 characters is cheaper per character for occasional users, while subscriptions also include Studio projects, dubbing, voice cloning and other products.`,
          `<b>Overage:</b> once monthly credits run out, extra usage is billed per credit; the official plan comparison lists extra-minute rates around <b>$0.20/min on Starter and ~$0.17/min on Pro and above</b>. Unused subscription credits reset each billing cycle — do not buy a tier larger than your monthly production.`,
          `<b>Voice generation and cloning thresholds:</b> Instant Voice Cloning starts on <b>Starter ($6/mo)</b>; Professional Voice Cloning starts on <b>Creator ($22/mo)</b>; Scale adds 660 custom voice slots and 3 professional voice clones; Business adds 10 professional clones.`,
          `<b>Commercial and licensing boundary:</b> Free is non-commercial. <b>Starter unlocks the commercial licence</b> for normal commercial projects and ElevenLabs Music commercial use. Pro adds 44.1kHz PCM API output and 192kbps audio quality. For broadcast, film/TV distribution or resale of voices at scale, confirm the licence scope and enterprise terms with ElevenLabs directly.`
        ])
      },
      {
        id: "monthly-cost",
        title: "Example monthly bills: 30, 120 and 500 minutes of audio",
        html: tbl(
          ["Workload (≈1,000 chars/min)", "Starter", "Creator", "Pro", "API v4 Turbo ($0.04/1k)", "API v4 / v3 ($0.08/1k)"],
          [
            ["30 min (30k chars)", "$6 (included)", "$22 (included)", "$99 (included)", "$1.20", "$2.40"],
            ["120 min (120k chars)", "$6 + 90 extra min ≈ $24", "$22 (included 121k)", "$99 (included)", "$4.80", "$9.60"],
            ["500 min (500k chars)", "~$100 (30k + 470 extra × $0.20)", "~$90 (121k + 379 extra × $0.18)", "$99 (600k included)", "$20.00", "$40.00"]
          ]
        ) + note(`Extra-minute rates are from the official plan comparison table ($0.20 Starter, $0.18 Creator, $0.17 Pro+). At 500 minutes, Creator overage totals about $90.22 (121k included + 379 extra minutes × $0.18 + $22) — slightly below Pro at $99; the crossover sits a little above 580 extra minutes. API pay-as-you-go is far cheaper for pure TTS because subscriptions bundle Studio, dubbing and cloning.`)
      },
      {
        id: "verdict",
        title: "Is ElevenLabs the best paid text to speech platform?",
        html: `<p>For <b>voice quality, multilingual expressiveness and voice cloning</b>, ElevenLabs remains the reference standard in 2026: 90+ languages on v4, 44.1kHz PCM on Pro+, instant cloning at $6/mo and professional cloning at $22/mo. If your workload is pure high-volume realtime TTS and you do not need Studio or dubbing, the API at <b>$0.04 per 1,000 characters (Flash/Turbo, v4 Turbo)</b> is competitive with Cartesia ($5/mo, ~$0.038/min) and Fish Audio ($0.015 per 1,000 English characters, $0.045 for Chinese). For a full multi-vendor cost-per-1,000-characters table, see ${guide("en/pricing/tts-api", "cheapest TTS API comparison")}.</p>`
      }
    ],
    faq: [
      ["How much does ElevenLabs cost?", "Starter is $6/mo ($5/mo when billed yearly, $60/year) for 30,000 credits and a commercial licence. Creator is $22/mo (121,000 credits), Pro $99/mo (600,000), Scale $299/mo (1.8M) and Business $990/mo (6M). Free includes 10,000 credits/month for non-commercial use."],
      ["Is there a free tier on ElevenLabs?", "Yes — Free monthly credits: 10,000 credits per month, non-commercial only, with limited features. Paid plans start at $6/mo. Checked Dec 21, 2026."],
      ["How much does ElevenLabs cost per 1,000 characters?", "Subscriptions work out to $0.20 per 1,000 characters on Starter ($0.17 annual), $0.18 on Creator ($0.15 annual) and about $0.165-$0.166 on Pro, Scale and Business. The API is billed separately: $0.04 per 1,000 characters on Flash/Turbo and v4 Turbo, and $0.08 on v2 Multilingual, v3 and v4."],
      ["Which ElevenLabs plan includes commercial use?", "Starter and above include the commercial licence, including commercial use of ElevenLabs Music. Free is non-commercial. Pro adds 44.1kHz PCM API output and 192kbps audio quality."],
      ["How much does ElevenLabs Music cost?", "ElevenLabs Music API is $0.15 per minute, with tracks up to 5 minutes. Commercial Music use is included on Starter and higher plans; Free is non-commercial."],
      ["Is there a cheaper ElevenLabs alternative?", "Yes. Fish Audio s2-pro costs $15 per 1M UTF-8 bytes ($0.015 per 1,000 English characters, $0.045 per 1,000 Chinese characters), while Cartesia starts at $5/mo for 100k credits (~133 minutes) with sub-90ms latency. See ElevenLabs alternatives for the full comparison."]
    ],
    sources: [
      ["ElevenLabs — Plans & pricing", "https://elevenlabs.io/pricing", "Plan prices, credits, commercial rights, cloning limits"],
      ["ElevenLabs — API pricing", "https://elevenlabs.io/pricing/api", "Per-1,000-character API rates, Music $0.15/min"]
    ],
    related: [
      ["en/pricing/tts-api/", "Cheapest TTS API comparison"],
      ["en/alternatives/elevenlabs/", "ElevenLabs alternatives"],
      ["en/tools/elevenlabs/", "ElevenLabs tool profile"],
      ["en/pricing/ai-music/", "AI music generator pricing"]
    ]
  },

  /* ------------------------------------------------------------------ 2. Cheapest TTS API */
  {
    key: "tts-api",
    partner: "Fish Audio",
    checked: "Dec 31, 2026",
    checkedIso: "2026-12-31",
    path: "en/pricing/tts-api/index.html",
    crumb: "Cheapest TTS API",
    title: "Cheapest TTS API 2026: Cost per 1,000 Characters | aividcost",
    desc: "Cheapest TTS API 2026: Fish Audio $0.015 per 1,000 English chars, ElevenLabs $0.04-$0.08, Cartesia $5/mo, MiniMax Audio $0.06-$0.10, Murf $0.01-$0.03; English vs Chinese costs.",
    h1: "Cheapest TTS API (2026): Cost per 1,000 Characters and per Minute",
    lead: `<b>Direct answer:</b> For English, <b>Fish Audio s2-pro</b> is the cheapest metered TTS API at <b>$15 per 1M UTF-8 bytes = $0.015 per 1,000 English characters</b> (~$0.011/min at 750 chars/min). For <b>Chinese</b>, each character is 3 UTF-8 bytes, so Fish Audio becomes <b>$0.045 per 1,000 Chinese characters</b> — almost 3× more — and the cheapest per-character options become <b>ElevenLabs Flash/Turbo or v4 Turbo at $0.04 per 1,000 characters</b>, then <b>Cartesia at ~$0.05 per 1,000 credits</b> and <b>MiniMax Audio Turbo at $0.06 per 1,000 characters</b> ($60 per 1M chars). Murf AI lists the lowest API headline at <b>$0.01-$0.03 per 1,000 characters</b>, but its free tier is a 10-minute trial only.`,
    sections: [
      {
        id: "comparison",
        title: "Cheapest TTS API comparison: per 1,000 characters and per minute",
        html: `<div class="tbl-wrap" style="overflow-x:auto;margin:8px 0 12px"><table style="min-width:980px"><thead><tr><th>Provider (model)</th><th>Subscription entry</th><th>API per 1,000 chars</th><th>Per 1,000 Chinese chars</th><th>Per minute — English (~750 chars)</th><th>Per minute — Chinese (~240 chars)</th><th>Free tier type</th><th>Streaming</th><th>Commercial use</th><th>Card required</th><th>Free permanent?</th></tr></thead><tbody>${[
          [`${tool("fish-audio", "Fish Audio")} (s2-pro)`, "Plus $15/mo (annual $11; ~200 min)", "$0.015 (=$15/M UTF-8 bytes)", "$0.045 (3 bytes/char)", "~$0.011", "~$0.011 (240 chars × 3 bytes)", "Free monthly credits (8,000 credits/mo, ~7 min)", "Yes", "Free tier lists commercial use (confirm)", "Paid only", "Yes (8,000/month)"],
          [`${tool("elevenlabs", "ElevenLabs")} (Flash/Turbo · v4 Turbo · v2/v3/v4)`, "Starter $6/mo (30k credits)", "$0.04 (Flash/Turbo, v4 Turbo) · $0.08 (v2/v3/v4)", "$0.04–$0.08 (billed per character, not bytes)", "~$0.03–$0.06", "~$0.010–$0.019", "Free monthly credits (10k/mo, non-commercial)", "Yes", "From Starter ($6/mo)", "No (paid billing needs card)", "Yes (10k/month, non-commercial)"],
          [`${tool("cartesia", "Cartesia")} (Sonic 3.6)`, "Pro $5/mo (100k credits ≈ 133 min)", "~$0.05 per 1,000 credits", "~$0.05 per 1,000 chars (no byte surcharge)", "~$0.038", "~$0.012", "Free monthly credits (20k ≈ 27 min; non-commercial, no cloning)", "Yes — <90ms first byte", "Paid plans; Free non-commercial", "No for Free", "Yes (20k/month, non-commercial)"],
          [`${tool("minimax-audio", "MiniMax Audio")} (API Turbo · HD)`, "Starter $5/mo (100k credits); Creator $17/mo (annual $13, 330k)", "$0.06 Turbo ($60/M) · $0.10 HD ($100/M)", "$0.06–$0.10 per 1,000 chars", "~$0.045 Turbo · ~$0.075 HD", "~$0.014 · ~$0.024", "Trial only (10,000 credits ≈ 12 min HD / ~33 songs)", "Yes", "Paid plans/API; free-period songs marked commercial-use", "No for free credits", "No (one-off credits)"],
          [`${tool("murf-ai", "Murf AI")} API`, "Creator $19/mo ($228/yr; 24 h/yr)", "$0.01–$0.03 (includes $10 API trial)", "$0.01–$0.03 per 1,000 chars", "~$0.008–$0.023", "~$0.002–$0.007", "Trial only (Free 10 min total; no download, no commercial)", "API generation (no realtime focus)", "Paid plans only; Free no commercial", "Paid yearly billing", "No (10 min total)"],
          [`${tool("speechify-studio", "Speechify Studio")}`, "$100/yr Starter (86,400 credits) · $300/yr Creator (345,600)", "Not published (annual credit pool)", "Not published", "Not published (credit-to-minute rate not on pricing page)", "Not published", "Trial only (Free 600 credits)", "Not published", "Starter includes commercial use, voiceover and dubbing", "Annual billing only", "No (600 trial credits)"]
        ].map(r => `<tr>${r.map((c, i) => i === 0 ? `<td><b>${c}</b></td>` : `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>` +
          note(`<b>Conversions and assumptions:</b> English = 750 characters/min (~150 words with spaces); Chinese = 240 characters/min. Fish Audio bills UTF-8 bytes ($15 per 1,000,000 bytes → $0.015 per 1,000 bytes); ASCII text is 1 byte per character, Chinese is 3 bytes per character. ElevenLabs' API page lists $0.04 per 1,000 characters for Flash/Turbo and v4 Turbo, $0.08 for v2/v3/v4. Cartesia Pro is $5 for 100,000 credits, quoted by Cartesia as ≈133 minutes → $0.0376/min. MiniMax Audio API is $60 per 1M chars (Turbo) and $100 per 1M (HD). Murf API is $0.01–$0.03 per 1,000 chars. Speechify Studio does not publish a credit-to-character/minute conversion on its pricing page, so no like-for-like rate is invented here. Fish Audio's official migration guide confirms that s1 requests are served by s3-pro after Dec 31, 2026, and that s3-pro keeps the same $15 / 1M UTF-8 bytes list price as s1. Checked ${CHECKED}.`)
      },
      {
        id: "english-vs-chinese",
        title: "English vs Chinese: why UTF-8 byte billing changes the winner",
        html: `<p>Fish Audio's API price is quoted in <b>UTF-8 bytes</b>, not characters. English letters, digits and spaces are usually 1 byte each, so 1,000 English characters cost <b>$0.015</b>. Chinese characters take <b>3 bytes each</b> in UTF-8, so 1,000 Chinese characters cost <b>$0.045</b> — three times as much per character. Per minute the gap looks smaller because Chinese speech packs more meaning into fewer characters (about 240 characters/min × 3 bytes = 720 bytes/min, close to English's 750 bytes/min), but if you buy on <b>characters</b> or your script mixes languages, the byte surcharge is real.</p>
          ${tbl(["Scenario", "Fish Audio s2-pro", "ElevenLabs Flash/Turbo", "Cartesia Pro", "MiniMax Audio Turbo"], [
            ["1,000 English characters", "$0.015", "$0.04", "~$0.05", "$0.06"],
            ["1,000 Chinese characters", "$0.045", "$0.04", "~$0.05", "$0.06"],
            ["1 minute English (~750 chars)", "~$0.011", "~$0.03", "~$0.038", "~$0.045"],
            ["1 minute Chinese (~240 chars)", "~$0.011", "~$0.010", "~$0.012", "~$0.014"]
          ])}
          ${note(`At the per-character level, ElevenLabs Flash/Turbo ($0.04) undercuts Fish Audio's Chinese rate ($0.045), while Fish Audio's English rate ($0.015) is less than half of ElevenLabs Flash/Turbo. Cartesia and MiniMax Audio bill per credit/character, so Chinese is not surcharged.`)}`
      },
      {
        id: "free-tier-types",
        title: "Free TTS: the 5 free-tier labels explained",
        html: `<p>Free tiers are not interchangeable. We label every provider with one of five categories: <b>Free web generation</b>, <b>Free monthly credits</b>, <b>Free API tier</b>, <b>Trial only</b> and <b>No API access</b>.</p>` +
          tbl(["Label", "Meaning", "Examples in this comparison"], [
            ["Free web generation", "Free generations in the web app, usually daily-limited; no free API promise", "Google Flow Music, Suno (web credits); not a TTS API free tier"],
            ["Free monthly credits", "A recurring monthly credit grant usable across app and/or API", "ElevenLabs Free 10,000 credits/mo (non-commercial); Cartesia Free 20,000 credits (~27 min, non-commercial); Fish Audio Free 8,000 credits/mo (~7 min)"],
            ["Free API tier", "A publicly documented free API quota that renews", "None of the six TTS providers publishes a permanent free API tier as of Dec 21, 2026 — verify upcoming changes on each pricing page"],
            ["Trial only", "One-off trial/signup credits or a capped demo; does not renew", "MiniMax Audio 10,000 credits; Murf AI 10 minutes total (no download); Speechify Studio 600 credits; Murf API $10 trial"],
            ["No API access", "No free API access; API is paid only", "ElevenLabs beyond Free credits; Speechify Studio API not published on the pricing page"]
          ]) +
          note(`<b>Card requirement and permanence:</b> ElevenLabs and Cartesia free tiers are recurring monthly credits but are non-commercial and limited; MiniMax Audio, Murf and Speechify free credits are trial pools that do not renew, while Fish Audio grants 8,000 credits every month. Paid plans require a card. Free credits on Cartesia exclude cloning and commercial use; Murf Free cannot download; Speechify Studio is annual-billing only.`)
      },
      {
        id: "use-cases",
        title: "Which TTS API is cheapest for your use case?",
        html: tbl(["Use case", "Cheapest sensible pick", "Why", "Watch out"], [
          ["High-volume English narration / audiobooks", `Fish Audio s2-pro ($0.015/1k chars) or Plus $15/mo ($11 annual, ~200 min)`, "Lowest English per-character price by a wide margin; paid plan includes ~200 min pool", "Chinese is 3× per character; s1 retirement date: Dec 31, 2026 (s1 requests then go to s3-pro) — migrate to s3-pro at the same $15 / 1M UTF-8 bytes"],
          ["High-volume Chinese TTS", `ElevenLabs Flash/Turbo ($0.04/1k) or Cartesia (~$0.05/1k)`, "No multi-byte surcharge; ElevenLabs has 90+ languages and expressive v4/v3 models", "ElevenLabs subscription effective cost is $0.17–$0.20/1k — use API pricing for pure TTS"],
          ["Realtime voice agents (<100ms)", `Cartesia Sonic 3.6 (Pro $5/mo, 100k credits ≈ 133 min)`, "Sub-90ms first byte, 44 languages, 800+ voices; cheapest entry $5/mo", "Free 20k credits non-commercial and no cloning; voice cloning on paid tiers"],
          ["One subscription for TTS + cloning + songs", `MiniMax Audio (Starter $5/mo 100k; Creator $17/mo annual $13 330k)`, "Voice, cloning and song generation in one account; free 10k credits", "API Turbo/HD billed separately at $60/$100 per 1M chars; credit reset rules to confirm"],
          ["Teams, training and courses", `Murf AI Creator $19/mo ($228/yr, 24 h/yr)`, "Team collaboration, many voices, $0.01–$0.03/1k API; annual hour pool", "Re-renders burn the same annual pool; Free 10 min cannot download"],
          ["Long-form narration with annual billing", "Speechify Studio Starter $100/yr (86,400 credits)", "Long-form voiceover, dubbing and commercial use in annual credits", "Annual only; credit-to-minute rate not published — verify before committing"],
          ["Free evaluation", "ElevenLabs Free (10k/mo) + Cartesia Free (20k/mo) + Murf API $10 trial", "Recurring free credits on two providers plus an API trial", "All non-commercial; no permanent free API tier among these six"]
        ])
      },
      {
        id: "method",
        title: "How these numbers were verified",
        html: `${METHOD}${FREE_LEGEND}`
      }
    ],
    faq: [
      ["What is the cheapest TTS API?", "For English, Fish Audio s2-pro at $15 per 1M UTF-8 bytes = $0.015 per 1,000 English characters (~$0.011/min). For Chinese, Fish Audio costs $0.045 per 1,000 characters (3 UTF-8 bytes each), so ElevenLabs Flash/Turbo or v4 Turbo at $0.04 per 1,000 characters is cheaper per character. Murf AI's API lists $0.01–$0.03 per 1,000 characters but is positioned for its annual studio plans."],
      ["Is there a free TTS API?", "None of the six providers compared here publishes a permanent free API tier as of Dec 21, 2026. Closest options: ElevenLabs Free monthly credits (10,000/mo, non-commercial), Cartesia Free monthly credits (20,000/mo ≈ 27 min, non-commercial), Fish Audio Free monthly credits (8,000/mo, ~7 min), MiniMax Audio 10,000 trial credits, Murf's $10 API trial and Speechify Studio's 600 trial credits."],
      ["Which TTS API is cheapest for Chinese?", "At list prices, ElevenLabs Flash/Turbo and v4 Turbo at $0.04 per 1,000 characters (no byte surcharge). Fish Audio charges per UTF-8 byte: Chinese characters are 3 bytes, so 1,000 Chinese characters cost $0.045. Cartesia is ~$0.05 per 1,000 credits and MiniMax Audio Turbo is $0.06 per 1,000 characters."],
      ["What is the difference between per-character and per-minute pricing?", "Per-character prices scale with script length; per-minute prices scale with audio duration. At 750 English characters/min, $0.04 per 1,000 characters ≈ $0.03/min. Chinese speech runs ~240 characters/min, so $0.04 per 1,000 characters ≈ $0.010/min. Always convert both before comparing."],
      ["Which TTS API is best for realtime voice agents?", "Cartesia Sonic 3.6 advertises a sub-90ms first byte at $5/mo for 100,000 credits (~133 minutes, ≈$0.038/min), with a free 20,000-credit tier (~27 min, non-commercial). ElevenLabs v4 Turbo at $0.04 per 1,000 characters and Flash/Turbo ($0.04) are also realtime-capable at ~75-100ms latency."],
      ["What is the best paid text to speech platform overall?", "ElevenLabs is the reference for expressiveness, 90+ languages and voice cloning (Starter $6/mo; Flash/Turbo API $0.04 per 1,000 characters). Fish Audio wins on English API cost, Cartesia on latency, and MiniMax Audio/Speechify/Murf on bundled studio workflows. See the ElevenLabs pricing guide for plan-level detail."]
    ],
    sources: [
      ["Fish Audio — Pricing", "https://fish.audio/pricing/", "Plus $15/mo (annual $11); API s2-pro and s3-pro $15 / 1M UTF-8 bytes"],
      ["Fish Audio — Migrate from S1", "https://docs.fish.audio/developer-guide/models-pricing/migrate-from-s1", "Official migration guide: s1 retirement date: Dec 31, 2026; s1 requests then served by s3-pro at the same $15 / 1M UTF-8 bytes"],
      ["ElevenLabs — API pricing", "https://elevenlabs.io/pricing/api", "$0.04–$0.08 per 1,000 characters"],
      ["Cartesia — Pricing", "https://cartesia.ai/pricing", "Pro $5/mo, 100k credits ≈ 133 min, Free 20k credits"],
      ["MiniMax Audio — Pricing", "https://www.minimax.io/audio", "Starter/Creator plans; API Turbo $60/M, HD $100/M"],
      ["Murf AI — Pricing", "https://murf.ai/pricing", "Creator $19/mo annual, API $0.01–$0.03/1k chars, $10 trial"],
      ["Speechify Studio — Pricing", "https://speechify.com/pricing-studio/", "Starter $100/yr 86,400 credits, Creator $300/yr"]
    ],
    related: [
      ["en/pricing/elevenlabs/", "ElevenLabs pricing guide"],
      ["en/alternatives/elevenlabs/", "ElevenLabs alternatives"],
      ["en/tools/fish-audio/", "Fish Audio profile"],
      ["en/tools/cartesia/", "Cartesia profile"]
    ]
  },

  /* ------------------------------------------------------------------ 3. AI music pricing */
  {
    key: "ai-music",
    partner: "Vocuno",
    path: "en/pricing/ai-music/index.html",
    crumb: "AI music pricing",
    title: "AI Music Generator Pricing 2026: Plans & Downloads | aividcost",
    desc: "AI music generator pricing checked Dec 21, 2026: Suno $10/mo (20 downloads = $0.50/song), Mureka $10/mo (~500 MP3), Google Flow Music $8/mo, Soundraw $11.04/mo annual, Stable Audio $12/mo and more.",
    h1: "AI Music Generator Pricing (2026): Cheapest Plans, Downloads and Cost per Song",
    lead: `<b>Direct answer:</b> The cheapest paid entry points in December 2026 are <b>Google Flow Music (Lyria) Starter $8/mo</b> ($6/mo annual), <b>Suno Pro $10/mo</b> ($8/mo annual), <b>Mureka Pro $10/mo</b> ($8/mo annual), <b>Soundraw Creator $11.04/mo</b> (annual; $16.99 monthly) and <b>Stable Audio Solo $12/mo</b>. But entry price is not cost per usable song: <b>Mureka Pro includes about 500 MP3 tracks (~$0.02 each)</b>, while <b>Suno Pro caps downloads at 20/month, making each downloadable song cost $0.50 ($0.40 annual)</b>. If you only need background instrumentals, Soundraw is unlimited MP3 from $11.04/mo; if you need an API, Google's <b>Lyria 3.5 is $0.08/song and Lyria 4 is $0.10/song, with every edit adding $0.10</b>, and there is no free Gemini API tier.`,
    sections: [
      {
        id: "plans",
        title: "AI music generator plans and cost per usable song",
        html: tbl(
          ["Platform", "Cheapest paid plan", "Monthly output / credits", "Download cap", "Cost per usable song", "Commercial rights", "Free tier type"],
          [
            [`${tool("suno", "Suno")}`, "Pro $10/mo (annual $8)", "Credits for generations; Pro caps downloads, not just generations", "20 downloads/mo (Premier $30 = 60/mo; Platinum $120 = 120/mo)", "$0.50 (annual $0.40); Premier $0.50; Platinum $1.00", "Paid plans (Pro+); Free non-commercial", "Free web generation: 50 credits/day, no monthly downloads since Sep 3, 2026 — 7 trial downloads total"],
            [`${tool("mureka", "Mureka")}`, "Pro $10/mo (annual $8)", "~500 MP3 tracks (Premier $30/mo, annual $24: ~2,000)", "Included in track count", "~$0.02 (annual ~$0.016); Premier ~$0.015", "Paid plans", "Free web generation: 4 songs/day on free V7.5 (listen-only, no downloads)"],
            [`${tool("google-flow-music", "Google Flow Music")} (Lyria)`, "Starter $8/mo (annual $6)", "Daily free credit refill; Starter/Plus $24/Member $64 tiers", "Not published on pricing page", "Depends on credits per song — verify in app", "Paid plans (confirm scope); API commercial terms per Gemini API", "Free web generation (daily credits); Gemini API has no free tier"],
            [`${tool("soundraw", "Soundraw")}`, "Creator $16.99/mo or $11.04/mo annual", "Unlimited instrumentals (no vocals)", "Unlimited MP3 downloads", "$0.00 marginal — fixed subscription", "Included for individuals and teams under 10", "Trial only (Free preview only, no downloads; checked Nov 2026)"],
            [`${tool("stable-audio", "Stable Audio")}`, "Solo $12/mo; Session $30, Producer $90, Studio $199", "660 credits ≈ 250 tracks up to 3 min (Solo)", "Included per credit plan", "~$0.048/song (Solo)", "Paid plans; instrumental & SFX focus", "No free tier published"],
            [`${tool("mubert", "Mubert")}`, "Creator $14/mo (100 generations / 50 downloads); Pro $39/mo commercial", "Pro: 500 generations, unlimited downloads", "Unlimited on Pro; 50/mo on Creator", "Pro: ~$0.078/song; Creator cannot monetise", "Pro $39/mo only; Creator $14 is non-commercial", "Trial only: Free 25 tracks / 5 downloads, watermarked, non-commercial"],
            [`${tool("aiva", "AIVA")}`, "Standard €11/mo annual (~$11.88); Pro €33/mo annual (~$35.64)", "Standard 15 downloads/mo; Pro 300 downloads/mo", "15/mo Standard; 300/mo Pro", "Standard ~$0.79/track; Pro ~$0.12/track", "Pro gives full copyright + WAV; Standard restricted monetisation", "Free monthly credits: 3 downloads/mo, AIVA keeps copyright"],
            [`${tool("udio", "Udio")}`, "From $10/mo", "Not usable for export", "Audio/video/stem downloads closed since Oct 29, 2025", "Not applicable — cannot export for release", "Transition deal blocks exporting for release", "Check site (free credits not reliably usable for downloads)"],
            [`${tool("vocuno", "Vocuno")}`, "Starter $15/mo annual ($19 monthly); Pro $49/mo (annual $34, WAV)", "4,000 credits ≈ 160 Suno tracks", "Credits limit generation; WAV on Pro+", "~$0.094/track on Starter annual", "Paid plans (models include Suno etc.)", "No free tier"],
            [`${tool("minimax-audio", "MiniMax Audio")}`, "Creator $17/mo (annual $13; 330k credits); Starter 100k", "Free 10k credits ≈ 33 songs; paid credit pools", "Included within credits", "~$0.05/hit credit-equivalent at Creator $13 annual / 330k", "Free-period songs marked commercial-use; paid commercial", "Trial only (10,000 credits ≈ 12 min HD or ~33 songs)"],
            [`${tool("minimax-music", "MiniMax Music 2.5/2.6")}`, "API only (no monthly subscription listed)", "Prepaid credits ~300/run (est. ~$0.075/song, verify in console)", "MP3 only (no WAV/FLAC)", "Venice ~$0.18/song; official est. ~$0.075/song", "Paid API credits", "No free tier (no permanent free credits)"]
          ]
        ) + note(`“Usable” means downloadable under the plan's licence. Cost per song divides the monthly price by the monthly download cap, not by generations. AIVA prices are in EUR; USD figures use a reference rate of 1 EUR ≈ 1.08 USD and are for comparison only. Checked ${CHECKED}.`)
      },
      {
        id: "api",
        title: "AI music API pricing: Lyria, MiniMax Music, Mureka and ElevenLabs Music",
        html: tbl(
          ["Route (fixed model)", "Price", "Unit", "What is included", "Free tier type", "Verified"],
          [
            ["Google Gemini API — Lyria 3.5", "$0.08", "per song", "Text-to-song; launched before Lyria 4; SynthID watermark + C2PA metadata", "No API access (no free Gemini API tier)", "Dec 21, 2026"],
            ["Google Gemini API — Lyria 4", "$0.10", "per song", "Launched Dec 15, 2026; 5-min max; output carries SynthID watermark + C2PA", "No API access", "Dec 21, 2026"],
            ["Google Gemini API — Lyria edits", "+$0.10", "per edit", "Every edit to a Lyria track is billed as an additional charge on top of generation", "No API access", "Dec 21, 2026"],
            ["MiniMax Music 2.5 / 2.6 — Venice API", "~$0.18", "per track", "2.6 up to ~6 min, 2.5 ~4 min; MP3 output", "No free API tier on Venice", "Dec 21, 2026"],
            ["MiniMax Music — official platform", "~300 credits/run (est. ~$0.075)", "per track (estimate)", "Prepaid credits; MP3 output; estimate awaiting console check", "No free tier", "Estimate — verify in console"],
            ["Mureka official API (platform.mureka.ai)", "$10 minimum recharge (1 concurrent request); $1,000 at 5 concurrent; tiers up to $30,000", "prepaid balance", "Official API for Mureka models; higher concurrency needs larger prepaid tiers", "No API access (paid from $10)", "Dec 31, 2026"],
            ["Mureka via AIMLAPI (V9.5)", "~$0.15", "per run", "Third-party API routing Mureka V9.5", "Third-party free credits vary", "Dec 21, 2026"],
            ["ElevenLabs Music API", "$0.15", "per minute", "Text-to-music up to 5 minutes; commercial use on Starter+ plans", "Free monthly credits (non-commercial) on ElevenLabs plan", "Dec 21, 2026"],
            ["Suno", "No self-serve API price published", "—", "Suno pricing is subscription + download-cap based", "Free web generation", "Dec 21, 2026"]
          ]
        ) + note(`All API rates above are per song or per minute as stated; none is converted into a fake “per second” price. For Lyria, repeated edits add up quickly: a song plus three edits at Lyria 4 costs $0.10 + 3 × $0.10 = $0.40.`)
      },
      {
        id: "lyria",
        title: "Google Lyria pricing and Flow Music (ProducerAI) explained",
        html: `<p><b>Google Flow Music</b> (formerly ProducerAI, from Google Labs) is the consumer studio around Google's Lyria music models. Plan pricing is <b>Starter $8/mo</b> ($6/mo annual), <b>Plus $24/mo</b> and <b>Member $64/mo</b>, with a free daily credit refill in the web app. The API path is different: <b>Gemini API has no free tier</b>, and developers pay <b>$0.08 per song on Lyria 3.5</b> and <b>$0.10 per song on Lyria 4</b> (released Dec 15, 2026). <b>Every edit is billed another $0.10</b>, and outputs carry SynthID watermark and C2PA metadata. Use Flow Music if you want a browser studio with Google's models and accept daily credits; use the Gemini API if you need programmatic generation and will pay per song.</p>` +
          tbl(["Google route", "Price", "Free option", "Notes"], [
            ["Flow Music Starter", "$8/mo ($6/mo annual)", "Daily free credit refill", "Lyria 4 access; browser studio"],
            ["Flow Music Plus", "$24/mo", "Daily free credit refill", "Higher credit volume for frequent edits"],
            ["Flow Music Member", "$64/mo", "Daily free credit refill", "Top consumer tier listed Dec 2026"],
            ["Gemini API — Lyria 3.5", "$0.08/song", "None (No API access on free tier)", "Per-song generation"],
            ["Gemini API — Lyria 4", "$0.10/song", "None", "Launched Dec 15, 2026; up to 5-min tracks"],
            ["Lyria edit", "+$0.10/edit", "None", "Charged per edit on top of the song price"]
          ])
      },
      {
        id: "download-reality",
        title: "Download limits, licensing and the real cost per song",
        html: ul([
          `<b>Suno:</b> Free gives 50 credits/day but since Sep 3, 2026 has <b>no monthly downloads</b> — only 7 trial downloads in total. Pro $10/mo allows <b>20 downloads/month</b> (≈$0.50/song; $0.40 annual), Premier $30/mo 60/month, Platinum $120/mo 120/month.`,
          `<b>Mureka:</b> Pro $10/mo ($8 annual) lists ~500 MP3 tracks; Premier $30/mo ($24 annual) ~2,000. The official API starts at a <b>$10 minimum recharge</b> (1 concurrent request); $1,000 is only the 5-concurrent tier, so small builders can test at $10 — third-party AIMLAPI lists V9.5 at ~$0.15/run.`,
          `<b>Udio:</b> since the Oct 29, 2025 UMG partnership, audio/video and stem downloads are closed (only a 48-hour reopening window in Nov 2025), and the transition agreement blocks exporting for release. A second suit was filed by Sony Music in Jul 2026. Do not budget on Udio exports.`,
          `<b>Soundraw and Stable Audio:</b> instrumental/SFX only, no vocals. Soundraw is unlimited MP3 from $11.04/mo annual ($16.99 monthly) under a licence for individuals and teams under 10; Stable Audio Solo is $12/mo for 660 credits (~250 tracks ≤3 min).`,
          `<b>Mubert:</b> Creator $14/mo is non-commercial; monetisation requires <b>Pro $39/mo</b> (500 generations, unlimited downloads). After cancellation, tracks cannot be used for new projects; streaming and Content ID are prohibited, and payments are non-refundable.`,
          `<b>AIVA:</b> Free grants 3 downloads/month but AIVA keeps copyright. Pro (€33/mo annual) includes WAV and lets the user own full copyright; Standard (€11/mo annual) is restricted.`,
          `<b>ElevenLabs Music:</b> priced per minute ($0.15/min API) rather than per song; commercial Music use is included from Starter ($6/mo, annual $5). See ${guide("en/pricing/elevenlabs/", "ElevenLabs pricing guide")}.`
        ])
      },
      {
        id: "cheapest",
        title: "What are the cheapest AI music routes?",
        html: tbl(["Budget / need", "Recommendation", "Monthly cost", "Real cost per usable song"], [
          ["Largest number of vocal tracks per dollar", "Mureka Pro ($10/mo; $8 annual)", "$10", "~$0.02 (~$0.016 annual) for ~500 MP3"],
          ["Best-known vocal songs with strict download cap", "Suno Pro ($10/mo; $8 annual)", "$10", "$0.50 ($0.40 annual) for 20 downloads"],
          ["Cheapest entry into a music studio", "Google Flow Music Starter", "$8 ($6 annual)", "Depends on daily credits / credit-to-song ratio"],
          ["Unlimited instrumental MP3s for video BGM", "Soundraw Creator", "$11.04 (annual)", "Fixed — unlimited downloads, no vocals"],
          ["Instrumentals + SFX with credit pool", "Stable Audio Solo", "$12", "~$0.048 for ~250 short tracks"],
          ["Commercial background music with unlimited downloads", "Mubert Pro", "$39", "~$0.078 for 500 generations"],
          ["API per-song generation", "Lyria 4 ($0.10/song) or Lyria 3.5 ($0.08/song); MiniMax Music via Venice ~$0.18", "Pay per song", "$0.08–$0.18 per generated song (+$0.10 per Lyria edit)"],
          ["Cheapest paid music + TTS bundle", "MiniMax Audio Creator ($17/mo; $13 annual)", "$13–17", "330k credits across voice and song generation"]
        ])
      },
      {
        id: "free",
        title: "Free tiers compared",
        html: `${FREE_LEGEND}` + tbl(["Platform", "Free tier type", "What you actually get", "Download?", "Commercial?"], [
          ["Suno", "Free web generation", "50 credits/day; since Sep 3, 2026 no monthly downloads; 7 trial downloads total", "7 trial only", "No"],
          ["Mureka", "Free web generation", "4 songs/day on free V7.5 model; listen-only, no downloads", "No", "Paid only"],
          ["Google Flow Music", "Free web generation", "Daily credit refill in app; API has no free tier", "Varies", "Paid plans"],
          ["Soundraw", "Trial only", "Preview only, no downloads", "No", "Paid only"],
          ["Stable Audio", "No API access / no free tier", "Paid plans from $12/mo", "No", "Paid only"],
          ["Mubert", "Trial only", "25 tracks / 5 downloads, watermarked", "5 downloads", "No"],
          ["AIVA", "Free monthly credits", "3 downloads/mo; AIVA keeps copyright", "3/mo", "No (AIVA owns)"],
          ["Udio", "Free credits vary — check site", "Downloads closed under UMG deal", "No", "Blocked for release"],
          ["MiniMax Audio", "Trial only", "10,000 credits (~12 min HD or ~33 songs)", "Credits", "Songs generated in free period marked commercial-use"],
          ["ElevenLabs (Music)", "Free monthly credits", "10,000 credits/mo, non-commercial", "Non-commercial only", "Starter+"]
        ])
      }
    ],
    faq: [
      ["What is the cheapest AI music generator?", "For the lowest entry price, Google Flow Music Starter is $8/mo ($6/mo annual), followed by Suno Pro and Mureka Pro at $10/mo ($8 annual). For the lowest cost per usable song, Mureka Pro lists ~500 MP3 tracks for $10 (~$0.02/song), versus Suno Pro's 20 downloads for $10 ($0.50/song). Soundraw is $11.04/mo annual for unlimited instrumental MP3s."],
      ["How much does AI music cost per song?", "At listed plans: Mureka Pro ~$0.02 per track (~$0.016 annual); Suno Pro $0.50 per download ($0.40 annual); Stable Audio Solo ~$0.048 per short instrumental; Mubert Pro ~$0.078 per generation; AIVA Pro €33 ($35.64) for 300 downloads ≈ $0.12. API rates: Google Lyria 3.5 $0.08/song, Lyria 4 $0.10/song (+$0.10 per edit), MiniMax Music via Venice ~$0.18/song."],
      ["Does Google Lyria have a free API tier?", "No. Flow Music has free daily credits in the web app, but the Gemini API for Lyria has no free tier: Lyria 3.5 is $0.08/song and Lyria 4 is $0.10/song, with each edit adding $0.10. Outputs carry SynthID watermark and C2PA metadata."],
      ["What are Suno's download limits?", "Suno Free since Sep 3, 2026 has 50 credits/day and no monthly downloads, only 7 trial downloads total. Pro $10/mo allows 20 downloads/month ($0.50/song; $0.40 annual), Premier $30/mo 60 downloads, and Platinum $120/mo 120 downloads."],
      ["Can I use free AI music commercially?", "Only where the vendor allows it. Suno Free, Mubert Free and AIVA Free are non-commercial (AIVA also keeps copyright). MiniMax Audio marks songs generated during the free period as commercial-use. Mureka, Stable Audio, Soundraw and Suno Pro require paid plans for commercial rights."],
      ["Is Udio a good choice for downloadable songs?", "No. Since the Oct 29, 2025 UMG partnership, Udio has closed audio, video and stem downloads (only a 48-hour window reopened in Nov 2025), and the transition deal prevents export for release. See the Udio alternatives guide."]
    ],
    sources: [
      ["Suno — Pricing", "https://suno.com/pricing", "Pro $10/mo (20 downloads), Premier $30, Platinum $120; Free 50 credits/day"],
      ["mureka.ai", "aff:Mureka", "Official site and pricing — Pro $10/mo ~500 MP3, Premier $30/mo ~2,000; Free 4 songs/day; API from $10"],
      ["Google Flow Music (ProducerAI)", "https://producer.ai/", "Starter $8/mo ($6 annual), Plus $24, Member $64; Lyria 4"],
      ["Google Gemini API pricing", "https://ai.google.dev/gemini-api/docs/pricing", "Lyria 3.5 $0.08/song, Lyria 4 $0.10/song, edits +$0.10"],
      ["Soundraw — Pricing", "https://soundraw.io/pricing", "Creator $16.99/mo, $11.04/mo annual"],
      ["Stable Audio — Pricing", "https://stableaudio.com/pricing", "Solo $12/mo, Session $30, Producer $90, Studio $199"],
      ["Mubert — Pricing", "https://mubert.com/pricing", "Creator $14/mo (non-commercial), Pro $39/mo commercial"],
      ["AIVA — Pricing", "https://www.aiva.ai/pricing", "Standard €11/mo, Pro €33/mo annual"],
      ["Udio", "https://www.udio.com/", "Downloads closed since Oct 29, 2025 UMG deal"],
      ["Vocuno — Pricing", "https://vocuno.com/pricing", "Starter $15/mo annual (4,000 credits), Pro $49/mo ($34 annual, 20,000 credits, WAV), Studio $99/mo ($69 annual, unlimited + 50,000 credits/mo); free signup first song free"],
      ["MiniMax Audio", "https://www.minimax.io/audio", "Free 10k credits; Creator $17/mo (annual $13, 330k)"]
    ],
    related: [
      ["en/alternatives/suno/", "Suno alternatives"],
      ["en/alternatives/udio/", "Udio alternatives"],
      ["en/pricing/elevenlabs/", "ElevenLabs pricing guide"],
      ["en/tools/suno/", "Suno profile"],
      ["en/tools/mureka/", "Mureka profile"]
    ]
  },

  /* ------------------------------------------------------------------ 4. ElevenLabs alternatives */
  {
    key: "elevenlabs-alternatives",
    partner: "Fish Audio",
    checked: "Dec 31, 2026",
    checkedIso: "2026-12-31",
    path: "en/alternatives/elevenlabs/index.html",
    crumb: "ElevenLabs alternatives",
    title: "ElevenLabs Alternatives 2026: Cheaper TTS & Voice Cloning | aividcost",
    desc: "Cheaper ElevenLabs alternatives: Fish Audio $15/mo ($0.015/1k English chars), Cartesia $5/mo (<90ms), MiniMax Audio $5/mo, Murf $19/mo. Compared by use case, checked Dec 31, 2026.",
    h1: "ElevenLabs Alternatives (2026): Cheaper TTS, Voice Cloning and Realtime APIs",
    lead: `<b>Direct answer:</b> If you primarily need <b>English narration or dubbing on a budget</b>, <b>Fish Audio</b> is the cheapest mainstream drop-in: s2-pro costs <b>$15 per 1M UTF-8 bytes = $0.015 per 1,000 English characters</b> (~$0.011/min), and Plus is $15/mo ($11/mo annual, ~200 min) versus ElevenLabs Starter at $6/mo for 30,000 credits (≈30 min). If you are building <b>realtime voice agents</b>, <b>Cartesia</b> is cheaper and faster: Pro is <b>$5/mo for 100,000 credits (~133 min, ≈$0.038/min)</b> with a sub-90ms first byte, versus ElevenLabs Starter $6/mo (~30 min, ~$0.20/min). But for <b>Chinese and other multi-byte languages</b>, Fish Audio's UTF-8 byte billing makes 1,000 Chinese characters cost <b>$0.045</b> — nearly three times English and above ElevenLabs Flash/Turbo at $0.04 per 1,000 characters — so the price gap narrows sharply.`,
    sections: [
      {
        id: "routing",
        title: "Quick routing table: which ElevenLabs alternative fits?",
        html: tbl(["Need", "Best alternative", "Entry price", "Why", "Catch"], [
          ["Cheapest English TTS API", tool("fish-audio", "Fish Audio"), "Plus $15/mo (annual $11); API $15/M bytes", "$0.015 per 1,000 English chars (~$0.011/min) vs ElevenLabs $0.04–$0.08", "Chinese / UTF-8 multi-byte chars cost 3× per character ($0.045/1k chars); s1 retirement date: Dec 31, 2026 (s1 requests then go to s3-pro)"],
          ["Realtime voice agents (<100ms)", tool("cartesia", "Cartesia"), "Pro $5/mo (100k credits ≈ 133 min)", "Sonic 3.6 <90ms first byte, 44 languages, 800+ voices; $0.038/min", "Free 20k credits non-commercial, no cloning; less expressive for long-form audiobooks"],
          ["Best free recurring credits", tool("cartesia", "Cartesia") + " / " + tool("elevenlabs", "ElevenLabs"), "$0", "Cartesia Free 20k credits (~27 min) + ElevenLabs Free 10k credits/mo", "Both non-commercial; cloning limited/excluded on free"],
          ["Chinese / multilingual volume", tool("elevenlabs", "ElevenLabs") + " or " + tool("minimax-audio", "MiniMax Audio"), "ElevenLabs $6/mo; MiniMax Starter $5/mo", "ElevenLabs Flash/Turbo $0.04/1k chars with no byte surcharge; MiniMax API Turbo $0.06/1k", "MiniMax HD is $0.10/1k; free credits are trial-only"],
          ["One subscription for voice + cloning + songs", tool("minimax-audio", "MiniMax Audio"), "Creator $17/mo (annual $13, 330k credits)", "TTS, cloning and song generation in one account; free 10k credits ≈ 33 songs", "API billed separately ($60/M Turbo, $100/M HD)"],
          ["Long-form narration and dubbing, annual budget", tool("speechify-studio", "Speechify Studio"), "Starter $100/yr (86,400 credits)", "Commercial use, voiceover and dubbing included; Creator $300/yr (345,600)", "Annual billing only; credit-to-minute conversion not published"],
          ["Team courses and training voiceover", tool("murf-ai", "Murf AI"), "Creator $19/mo ($228/yr, 24 h/yr)", "Many voices, collaboration, API $0.01–$0.03/1k chars with $10 trial", "Free 10 min cannot download; re-renders burn the annual hour pool"]
        ])
      },
      {
        id: "vs-fish-audio",
        title: "ElevenLabs vs Fish Audio: pricing at the same scale",
        html: `<p>Both are fixed-model comparisons: <b>ElevenLabs Starter / Creator</b> against <b>Fish Audio Plus ($15/mo, annual $11) and Pro ($100/mo, annual $75)</b> plus the <b>s2-pro API ($15 per 1M UTF-8 bytes)</b>.</p>` +
          tbl(["Metric", "ElevenLabs Starter / Creator", "Fish Audio Plus / Pro", "Cheaper for…"], [
            ["Monthly price", "$6/mo (annual $5, $60/yr) / $22/mo (annual $18.33)", "$15/mo (annual $11) / $100/mo (annual $75)", "ElevenLabs for entry, Fish Audio per minute"],
            ["Included volume", "30,000 credits ≈ 30 min / 121,000 credits ≈ 121 min", "~200 min / ~1,620 min", "Fish Audio gives 5–13× more minutes per dollar"],
            ["Effective subscription cost", "$0.20/1k chars ($0.17 annual) / $0.18 ($0.15 annual)", "~$0.10/1k chars ($0.073 annual) / ~$0.082 ($0.062 annual)", "Fish Audio, roughly half per character"],
            ["API price", "$0.04/1k chars (Flash/Turbo, v4 Turbo) · $0.08 (v2/v3/v4)", "$15/M UTF-8 bytes = $0.015/1k English chars · $0.045/1k Chinese chars", "Fish Audio in English; ElevenLabs slightly in Chinese"],
            ["Per minute — English", "~$0.03–$0.06 API; ~$0.17–$0.20 subscription", "~$0.011 API; ~$0.055–$0.075 subscription", "Fish Audio, 3–5× cheaper for English"],
            ["Per minute — Chinese", "~$0.010–$0.019 API (per-char billing)", "~$0.011 API (720 bytes at ~240 chars/min)", "Near parity per minute; Fish Audio still 3× per character"],
            ["Voice cloning", "Instant cloning from Starter; professional cloning from Creator", "Cloning and voice marketplace on paid plans", "ElevenLabs has clearer tier thresholds; both paid"],
            ["Free tier type", "Free monthly credits (10k/mo, non-commercial)", "Free monthly credits (8,000 credits/mo ≈ 7 min)", "Both recurring monthly; ElevenLabs non-commercial, Fish Audio lists commercial use (confirm)"],
            ["Deprecation risk", "Model versions update frequently; v3 capped at 5k chars", "s1 API retirement date: Dec 31, 2026 (s1 requests then go to s3-pro) — migrate to s3-pro at the same $15 / 1M UTF-8 bytes", "Both require migration planning"]
          ]) +
          note(`<b>Verdict:</b> For English at volume, Fish Audio is dramatically cheaper: English API $0.015 vs $0.04–$0.08 per 1,000 characters and ~$0.011/min vs ~$0.03–$0.06/min. The gap narrows for Chinese because 1,000 Chinese characters = 3,000 UTF-8 bytes = $0.045, which is slightly above ElevenLabs Flash/Turbo at $0.04 per 1,000 characters. Subscription-wise Fish Audio Plus ($11–15/mo for ~200 min) still undercuts ElevenLabs Starter ($6/mo for ~30 min, ~$0.20/min). If you need ElevenLabs' expressiveness models (v3/v4), professional cloning tiers or Music API ($0.15/min), stay on ElevenLabs. Fish Audio's official migration guide confirms that s1 requests are served by s3-pro after Dec 31, 2026, at the same $15 / 1M UTF-8 bytes list price. See ${guide("en/pricing/elevenlabs/", "ElevenLabs pricing guide")}.`)
      },
      {
        id: "vs-cartesia",
        title: "ElevenLabs vs Cartesia: expressiveness vs latency",
        html: tbl(["Metric", "ElevenLabs Starter / Creator", "Cartesia Sonic 3.6 (Pro / Free)", "Winner"], [
          ["Entry price", "Starter $6/mo (annual $5; 30,000 credits ≈ 30 min)", "Pro $5/mo (100,000 credits ≈ 133 min); Free 20,000 credits ≈ 27 min", "Cartesia on volume per dollar; ElevenLabs on entry tier breadth"],
          ["Effective cost", "$0.20/1k chars Starter ($0.17 annual); $0.18 Creator ($0.15 annual)", "~$0.05/1k credits; ~$0.038/min at 750 chars/min", "Cartesia (~4× cheaper per minute)"],
          ["API price", "$0.04/1k chars Flash/Turbo & v4 Turbo; $0.08 v2/v3/v4", "Credit-based; Pro 100k credits for $5", "Cartesia for realtime volume"],
          ["Latency", "Flash/Turbo ~75ms; v4 Turbo ~100ms; v3 ~280ms conversational", "<90ms first byte (Sonic 3.6)", "Both are realtime-grade; Cartesia leads on first-byte claim"],
          ["Languages & voices", "90+ languages (v4); extensive voice library; instant + professional cloning", "44 languages, 800+ voices", "ElevenLabs for language breadth and cloning"],
          ["Free tier", "Free monthly credits: 10k/mo, non-commercial", "Free monthly credits: 20k/mo (~27 min), non-commercial, no cloning", "Cartesia gives 2× free credits"],
          ["Commercial rights", "Commercial licence from Starter $6/mo", "Paid plans commercial; Free non-commercial", "Tie — both require paid entry"],
          ["Best for", "Audiobooks, dubbing, expressive dialogue, multilingual localisation, music", "Realtime agents, IVR, games, interactive characters", "Depends on use case"]
        ]) +
          note(`<b>Verdict:</b> Cartesia is cheaper for realtime voice agents: $5/mo for 100k credits (~133 min) versus ElevenLabs Starter's $6 for ~30 min, with <90ms first-byte streaming. ElevenLabs wins on expressive long-form narration, 90+ language coverage, professional voice cloning (Creator $22/mo) and the Music API. See ${guide("en/pricing/tts-api/", "cheapest TTS API comparison")} for per-minute English and Chinese maths.`)
      },
      {
        id: "others",
        title: "MiniMax Audio, Speechify Studio and Murf AI: who should switch?",
        html: tbl(["Tool", "Entry plan", "Strengths", "Best fit", "Watch-outs"], [
          [tool("minimax-audio", "MiniMax Audio"), "Free 10k credits; Starter $5/mo (100k); Creator $17/mo (annual $13, 330k); Standard $38; Pro $150", "Voice + cloning + song generation; API Turbo $60/M, HD $100/M; free-period songs marked commercial-use", "Teams wanting TTS and AI music in one account", "Free credits are trial-only; check credit reset and commercial terms"],
          [tool("speechify-studio", "Speechify Studio"), "Free 600 credits; Starter $100/yr (86,400 credits); Creator $300/yr (345,600 credits)", "Long-form voiceover, translation and video dubbing; commercial licence included", "Audiobooks, long videos and localisation on annual budgets", "Annual billing only; credit-to-minute conversion not published"],
          [tool("murf-ai", "Murf AI"), "Free 10 minutes; Creator $19/mo ($228/yr, 24 h/yr); Business $66/mo ($792/yr, 96 h/yr); API $10 trial, $0.01–$0.03/1k chars", "Team collaboration, many voices, course/training workflow, cheap API headline rate", "L&D teams and explainer/course voiceover", "Free is 10 min total with no download or commercial rights; re-renders burn the annual pool"],
          [tool("fish-audio", "Fish Audio"), "Free 8k credits (~7 min); Plus $15/mo (annual $11, ~200 min); Pro $100/mo (annual $75, ~1,620 min)", "Lowest English API cost; voice marketplace and cloning", "High-volume English narration, audiobooks, budget API pipelines", "3-byte Chinese UTF-8 surcharge; s1 retirement date: Dec 31, 2026 (s1 requests then go to s3-pro)"],
          [tool("cartesia", "Cartesia"), "Free 20k credits (~27 min); Pro $5/mo (100k); Startup $49/mo; Scale $299/mo", "Sub-90ms realtime streaming; Sonic 3.6, 44 languages, 800+ voices", "Voice agents and interactive apps", "Less suited for audiobook-style performance; Free has no cloning"]
        ])
      },
      {
        id: "free",
        title: "Free tiers — the five labels",
        html: `${FREE_LEGEND}` + tbl(["Provider", "Free tier type", "Free allowance", "Commercial?", "Permanent?"], [
          ["ElevenLabs", "Free monthly credits", "10,000 credits/mo (~10 min)", "No", "Yes (monthly, non-commercial)"],
          ["Fish Audio", "Free monthly credits", "8,000 credits/mo (~7 min)", "Free tier lists commercial use (confirm)", "Yes"],
          ["Cartesia", "Free monthly credits", "20,000 credits (~27 min), no cloning", "No", "Yes (monthly, non-commercial)"],
          ["MiniMax Audio", "Trial only", "10,000 credits (~12 min HD or ~33 songs)", "Free-period songs marked commercial-use", "No"],
          ["Murf AI", "Trial only", "10 minutes total, no download", "No", "No"],
          ["Speechify Studio", "Trial only", "600 credits", "No", "No"]
        ])
      }
    ],
    faq: [
      ["What is the cheapest alternative to ElevenLabs?", "For English TTS, Fish Audio s2-pro at $15 per 1M UTF-8 bytes — $0.015 per 1,000 English characters (~$0.011/min) — is the cheapest metered API among the alternatives. For realtime voice agents, Cartesia Pro is $5/mo for 100,000 credits (~133 min, ≈$0.038/min). For free usage, Cartesia (20k credits/mo) and ElevenLabs Free (10k credits/mo) are both non-commercial."],
      ["ElevenLabs vs Fish Audio — which is cheaper?", "Fish Audio is cheaper in English: $0.015 vs $0.04–$0.08 per 1,000 characters on the API, and $11–$15/mo for ~200 min versus ElevenLabs Starter $6/mo for ~30 min. In Chinese, Fish Audio bills $15/M UTF-8 bytes and Chinese characters are 3 bytes, so 1,000 Chinese characters cost $0.045 — slightly above ElevenLabs Flash/Turbo at $0.04 per 1,000 characters."],
      ["ElevenLabs vs Cartesia — which should I pick?", "Pick Cartesia for realtime agents: Sonic 3.6 advertises a sub-90ms first byte, Pro is $5/mo for 100k credits (~133 min) and 1,000 credits cost ~$0.05. Pick ElevenLabs for expressive long-form voiceover, 90+ languages, professional voice cloning (Creator $22/mo) and the Music API ($0.15/min)."],
      ["Is there a free alternative to ElevenLabs?", "Free recurring credits: Cartesia Free 20,000 credits/month (~27 min, non-commercial, no cloning) and ElevenLabs Free 10,000 credits/month (non-commercial). Free monthly credits: Fish Audio 8,000 credits/month (~7 min). Trial-only options: MiniMax Audio 10,000 credits (~12 min / ~33 songs) and Murf AI 10 minutes total without downloads."],
      ["What is the best ElevenLabs alternative for Chinese?", "ElevenLabs Flash/Turbo or v4 Turbo at $0.04 per 1,000 characters avoids any multi-byte surcharge, and MiniMax Audio API Turbo at $0.06 per 1,000 characters ($60/M) is the next cheapest per-character Chinese option. Fish Audio charges $0.045 per 1,000 Chinese characters because of UTF-8 byte billing."],
      ["Which alternative is best for a long-form audiobook?", "Score by cost per minute: Fish Audio Plus ($11 annual / $15 monthly, ~200 min) or ElevenLabs Starter ($6/mo, ~30 min, ~$0.20/min) for hourly flexibility; Speechify Studio Starter at $100/year with 86,400 credits covers long-form commercial narration and dubbing but is annual-only. Compare exact minutes before committing."]
    ],
    sources: [
      ["ElevenLabs — Pricing", "https://elevenlabs.io/pricing", "Starter $6/mo, Creator $22/mo, credits and cloning tiers"],
      ["ElevenLabs — API pricing", "https://elevenlabs.io/pricing/api", "$0.04–$0.08 per 1,000 characters; Music $0.15/min"],
      ["Fish Audio — Pricing", "https://fish.audio/pricing/", "Plus $15/mo (annual $11, ~200 min); API $15 / 1M UTF-8 bytes (s2-pro, s3-pro same list price)"],
      ["Fish Audio — Migrate from S1", "https://docs.fish.audio/developer-guide/models-pricing/migrate-from-s1", "Official migration guide: s1 retirement date: Dec 31, 2026; s1 requests then served by s3-pro at the same $15 / 1M UTF-8 bytes"],
      ["Cartesia — Pricing", "https://cartesia.ai/pricing", "Pro $5/mo (100k credits ≈ 133 min); Free 20k credits"],
      ["MiniMax Audio", "https://www.minimax.io/audio", "Starter $5/mo 100k; Creator $17/mo (annual $13, 330k)"],
      ["Speechify Studio — Pricing", "https://speechify.com/pricing-studio/", "Starter $100/yr (86,400 credits); Creator $300/yr"],
      ["Murf AI — Pricing", "https://murf.ai/pricing", "Creator $19/mo ($228/yr, 24 h/yr); API $0.01–$0.03/1k chars"]
    ],
    related: [
      ["en/pricing/elevenlabs/", "ElevenLabs pricing guide"],
      ["en/pricing/tts-api/", "Cheapest TTS API comparison"],
      ["en/tools/elevenlabs/", "ElevenLabs profile"],
      ["en/tools/fish-audio/", "Fish Audio profile"],
      ["en/tools/cartesia/", "Cartesia profile"]
    ]
  },

  /* ------------------------------------------------------------------ 5. Suno alternatives */
  {
    key: "suno-alternatives",
    partner: "Vocuno",
    path: "en/alternatives/suno/index.html",
    crumb: "Suno alternatives",
    title: "Suno Alternatives 2026: Mureka & Download Limits | aividcost",
    desc: "Suno alternatives 2026: Suno Pro $10/mo allows 20 downloads ($0.50/song), Mureka $10/mo ~500 MP3, Google Flow Music $8/mo, Stable Audio $12/mo. Download limits and free options checked Dec 21, 2026.",
    h1: "Suno Alternatives (2026): Suno vs Mureka, Download Limits and Cost per Song",
    lead: `<b>Direct answer:</b> Suno Pro is $10/mo ($8/mo annual) but caps downloads at <b>20 per month</b> — a real cost of <b>$0.50 per usable song</b> ($0.40 annual) — and since <b>September 3, 2026</b> the free tier has <b>no monthly downloads</b> (only 7 trial downloads total). If download volume is your bottleneck, the closest alternative is <b>Mureka Pro at $10/mo ($8 annual), which lists about 500 MP3 tracks (~$0.02 each)</b>, with WAV and studio-style exports on paid tiers and an official API. Other options: <b>Google Flow Music</b> from $8/mo ($6 annual, Lyria 4; API $0.08–$0.10/song), <b>Soundraw</b> from $11.04/mo annual for unlimited instrumental MP3s, <b>Stable Audio</b> $12/mo (~250 instrumental/SFX tracks) and <b>Vocuno</b> $15/mo annual (~160 Suno tracks in one aggregator).`,
    sections: [
      {
        id: "suno-limits",
        title: "Suno download limits in 2026: per month and per day",
        html: tbl(["Suno plan", "Monthly price (annual)", "Downloads per month", "Cost per download", "Free / trial details"], [
          ["Free", "$0", "0 monthly — only 7 trial downloads total", "—", "50 credits/day since Sep 3, 2026; no monthly downloads"],
          ["Pro", "$10/mo ($8 annual)", "20 downloads/mo", "$0.50 ($0.40 annual)", "Paid commercial use; credits for generations separate from download cap"],
          ["Premier", "$30/mo ($24 annual)", "60 downloads/mo", "$0.50 ($0.40 annual)", "Higher generation credits; still capped at 60 downloads"],
          ["Platinum", "$120/mo", "120 downloads/mo", "$1.00", "Largest consumer download allowance"]
        ]) +
          note(`Suno separates generation credits from download slots. Generating ten tracks does not grant ten downloads: the monthly cap is per plan. On Pro, if you download all 20 slots, each downloadable track costs $10/20 = $0.50 ($8/20 = $0.40 on annual). Verified ${CHECKED}.`)
      },
      {
        id: "vs-mureka",
        title: "Suno vs Mureka: same-condition comparison",
        html: `<p>Both Suno Pro and Mureka Pro are listed at <b>$10/mo monthly, $8/mo annual</b>. The difference is what that buys in downloadable music and studio outputs.</p>` +
          tbl(["Factor", "Suno Pro", "Mureka Pro", "Edge"], [
            ["Price", "$10/mo (annual $8)", "$10/mo (annual $8)", "Tie on price"],
            ["Included output", "20 downloads/mo (generation credits separate)", "~500 MP3 tracks/mo (Premier $30/mo annual $24: ~2,000)", "Mureka by ~25× in track volume"],
            ["Real cost per downloadable track", "$0.50 ($0.40 annual)", "~$0.02 (~$0.016 annual)", "Mureka"],
            ["Formats / exports", "Downloadable finished songs (MP3; WAV availability varies by plan)", "MP3 on Pro; WAV, 12-track stems and MIDI offered on paid/studio tiers — confirm tier at checkout", "Mureka for stems/MIDI production; verify plan"],
            ["Commercial rights", "Paid plans (Pro+) commercial use; Free non-commercial", "Paid plans commercial use", "Both require paid plans"],
            ["Free tier", "Free web generation: 50 credits/day, 7 trial downloads total", "Free web generation: 4 songs/day on free V7.5 (listen-only, no downloads)", "Suno gives more free songs; Mureka unlocks commercial rights on paid plans"],
            ["Official API", "No self-serve API price published on pricing page", "platform.mureka.ai: from $10 (1 concurrent request); $1,000 at 5 concurrent; AIMLAPI V9.5 ~$0.15/run", "Mureka offers an official route from $10; higher concurrency requires larger prepaid tiers"],
            ["Best fit", "Vocal-first songwriting where 20 downloads/mo is enough and you value Suno's vocal/lyric output", "High-volume generation, stem/MIDI workflows, batch catalogues", "Depends on volume"]
          ]) +
          note(`The number that matters for most creators is downloads per dollar: at $10/mo, Mureka Pro's ~500 MP3 allowance is ~25× Suno Pro's 20 downloads. If you need Suno's specific sound, Vocuno ($15/mo annual, 4,000 credits ≈160 Suno tracks) bundles Suno and other models under one subscription. Checked ${CHECKED}.`)
      },
      {
        id: "other-alternatives",
        title: "Other Suno alternatives compared",
        html: tbl(["Tool", "Entry price", "Output & download limits", "Formats", "Commercial rights", "Free tier type", "Best for"], [
          [`${tool("vocuno", "Vocuno")}`, "Starter $15/mo annual ($19 monthly); Pro $49/mo (annual $34); Studio $99/mo (annual $69)", "Starter 4,000 credits ≈160 Suno tracks; Pro 20,000 credits ≈800 tracks + WAV", "MP3; WAV on Pro+", "Paid plans (Starter+)", "Free signup: first song free (one-off)", "One subscription for Suno-like output and other models; WAV on Pro"],
          [`${tool("google-flow-music", "Google Flow Music")} (Lyria)`, "Starter $8/mo (annual $6); Plus $24; Member $64", "Daily free credits; credit-based generation; download cap not published", "Studio exports with SynthID watermark + C2PA", "Paid plans; API commercial terms per Google", "Free web generation (daily credits)", "Google ecosystem, editing, Lyria 4; API $0.10/song (+$0.10/edit)"],
          [`${tool("soundraw", "Soundraw")}`, "Creator $16.99/mo or $11.04/mo annual", "Unlimited instrumental downloads, no vocals", "MP3", "Included for individuals & teams under 10", "Trial only (preview only)", "Background music for video/streams without vocals"],
          [`${tool("stable-audio", "Stable Audio")}`, "Solo $12/mo; Session $30; Producer $90; Studio $199", "Solo: 660 credits ≈250 tracks ≤3 min", "Audio downloads per plan credit", "Paid plans", "No free tier", "Ambient, SFX and instrumental beds"],
          [`${tool("minimax-audio", "MiniMax Audio")}`, "Free 10k credits; Starter $5/mo; Creator $17/mo (annual $13, 330k)", "Free ≈33 songs or ~12 min HD; credit pool on paid", "Per audio platform features", "Free-period songs marked commercial-use; paid commercial", "Trial only (10,000 credits)", "Free trial songs plus TTS/cloning in one account"],
          [`${tool("mureka", "Mureka")}`, "$10/mo (annual $8); Premier $30/mo (annual $24)", "~500 MP3 / ~2,000 tracks", "MP3, WAV/stems/MIDI on paid tiers (confirm)", "Paid plans (Free: listen-only)", "Free web generation (4 songs/day, no downloads)", "Maximum tracks per dollar; studio exports"],
          [`${tool("udio", "Udio")}`, "From $10/mo", "Downloads closed since Oct 29, 2025 UMG deal", "Not exportable for release", "Transition deal blocks release", "Check site", "Not recommended as a Suno alternative for release"],
          [`${tool("elevenlabs", "ElevenLabs Music")}`, "Music API $0.15/min; Starter $6/mo (annual $5) includes Music commercial use", "Music API tracks up to 5 minutes; billed per minute, not per download slot", "Audio exports via API/studio", "Starter+ includes Music commercial use", "Free monthly credits (10k/mo, non-commercial)", "Teams already on ElevenLabs for voice/dubbing who want music in one subscription"]
        ])
      },
      {
        id: "choose",
        title: "Which Suno alternative should you pick?",
        html: ul([
          `<b>Maximum songs per dollar:</b> Mureka Pro at $10/mo ($8 annual) for ~500 MP3 tracks. Premier $30/mo ($24 annual) raises the pool to ~2,000.`,
          `<b>Unlimited instrumental background music:</b> Soundraw Creator at $11.04/mo annual ($16.99 monthly); no vocals, commercial licence for individuals and teams under 10.`,
          `<b>Google stack and API:</b> Flow Music Starter $8/mo ($6 annual) with daily free credits; Gemini API Lyria 3.5 $0.08/song and Lyria 4 $0.10/song, plus $0.10 per edit. No free API tier.`,
          `<b>Free vocal songs to test:</b> Suno Free (50 credits/day, 7 trial downloads total since Sep 3, 2026) or MiniMax Audio free 10,000 credits (≈33 songs, free-period songs marked commercial-use).`,
          `<b>Cheapest way to keep Suno's sound:</b> Vocuno Starter at $15/mo annual ($19 monthly), 4,000 credits ≈160 Suno tracks; WAV arrives on Pro ($49/mo, annual $34).`,
          `<b>Instrumental/SFX beds:</b> Stable Audio Solo $12/mo for ~250 tracks up to 3 minutes (instrumentals and sound effects, no vocals).`,
          `<b>Already using ElevenLabs for voice:</b> ElevenLabs Music API is $0.15/min (tracks up to 5 minutes) with Music commercial use included from Starter $6/mo ($5 annual) — see the ${guide("en/pricing/elevenlabs/", "ElevenLabs pricing guide")}.`
        ])
      },
      {
        id: "free",
        title: "Free tiers compared",
        html: `${FREE_LEGEND}` + tbl(["Platform", "Free tier type", "What you get", "Commercial?", "Renews?"], [
          ["Suno", "Free web generation", "50 credits/day; 7 trial downloads total; no monthly downloads since Sep 3, 2026", "No", "Credits daily; downloads not"],
          ["Mureka", "Free web generation", "4 songs/day on free V7.5; listen-only, no downloads", "Paid only", "Daily credits"],
          ["Google Flow Music", "Free web generation", "Daily credit refill; Gemini API has no free tier", "Paid plans", "Daily credits"],
          ["Soundraw", "Trial only", "Preview only, no downloads", "No", "No"],
          ["Stable Audio", "No free tier", "Paid only from $12/mo", "Paid only", "No"],
          ["MiniMax Audio", "Trial only", "10,000 credits (~12 min HD or ~33 songs)", "Free-period songs marked commercial-use", "No"],
          ["Vocuno", "Trial only", "Free signup includes 1 free song after onboarding", "Paid only", "No"]
        ])
      }
    ],
    faq: [
      ["Does Suno have a download limit per month?", "Yes. Suno Pro ($10/mo, $8 annual) allows 20 downloads per month, Premier ($30/mo) 60 per month and Platinum ($120/mo) 120 per month. On Pro that is $0.50 per downloadable song ($0.40 on annual). Since Sep 3, 2026, Suno Free has no monthly downloads — only 7 trial downloads total."],
      ["Does Suno have a daily download limit?", "Free has a daily credit allowance (50 credits/day) but not daily downloads; download access on paid tiers is counted monthly, not daily. Free trial downloads are capped at 7 in total."],
      ["Suno vs Mureka — which is better value?", "Both are $10/mo ($8 annual). Mureka Pro lists ~500 MP3 tracks per month (~$0.02 each) with WAV, stems and MIDI available on paid tiers, while Suno Pro allows 20 downloads/month ($0.50 each). Suno wins if you only need a few vocal tracks and prefer its output; Mureka wins on volume, exports and API access (official API from $10; high-concurrency tiers from $1,000; third-party AIMLAPI V9.5 ~$0.15/run)."],
      ["What is the best free alternative to Suno?", "Suno Free still offers 50 credits/day and 7 trial downloads total. For a larger free trial, MiniMax Audio gives 10,000 credits (~12 min HD or ~33 songs) and marks free-period songs as commercial-use. Google Flow Music offers a daily free credit refill in the web app (no free API)."],
      ["Is there a cheap Suno alternative for background music?", "Soundraw Creator is $16.99/mo or $11.04/mo annual for unlimited instrumental MP3 downloads, but it has no vocals. Stable Audio Solo is $12/mo for ~250 instrumental/SFX tracks up to 3 minutes."],
      ["Can I use Suno's free plan commercially?", "No. Suno Free is non-commercial and limited to 7 trial downloads; commercial use requires a paid plan (Pro or higher)."]
    ],
    sources: [
      ["Suno — Pricing", "https://suno.com/pricing", "Pro $10/mo (20 downloads), Premier $30, Platinum $120; Free 50 credits/day"],
      ["mureka.ai", "aff:Mureka", "Official site and pricing — Pro $10/mo (~500 MP3), Premier $30/mo (~2,000); Free 4 songs/day; API from $10"],
      ["Google Flow Music (ProducerAI)", "https://producer.ai/", "Starter $8/mo ($6 annual), Plus $24, Member $64; Lyria 4"],
      ["Google Gemini API pricing", "https://ai.google.dev/gemini-api/docs/pricing", "Lyria 3.5 $0.08/song, Lyria 4 $0.10/song, edits +$0.10"],
      ["Soundraw — Pricing", "https://soundraw.io/pricing", "Creator $16.99/mo or $11.04/mo annual, unlimited MP3"],
      ["Stable Audio — Pricing", "https://stableaudio.com/pricing", "Solo $12/mo (~250 tracks ≤3 min)"],
      ["Vocuno — Pricing", "https://vocuno.com/pricing", "Starter $15/mo annual, Pro $49/mo (annual $34, WAV)"],
      ["MiniMax Audio", "https://www.minimax.io/audio", "Free 10k credits (~33 songs); Creator $17/mo (annual $13)"],
      ["ElevenLabs — API pricing", "https://elevenlabs.io/pricing/api", "Music $0.15/min; commercial use on Starter+ plans"]
    ],
    related: [
      ["en/pricing/ai-music/", "AI music generator pricing"],
      ["en/alternatives/udio/", "Udio alternatives"],
      ["en/tools/suno/", "Suno profile"],
      ["en/tools/mureka/", "Mureka profile"],
      ["en/tools/vocuno/", "Vocuno profile"]
    ]
  },

  /* ------------------------------------------------------------------ 6. Udio alternatives */
  {
    key: "udio-alternatives",
    partner: "Vocuno",
    path: "en/alternatives/udio/index.html",
    crumb: "Udio alternatives",
    title: "Udio Alternatives 2026: Export-Safe Music Tools | aividcost",
    desc: "Udio exports remain blocked after the UMG deal. Export-safe alternatives checked Dec 21, 2026: Mureka (~500 MP3 for $10/mo), Suno (20 downloads), Google Flow Music ($8/mo) and Stable Audio ($12/mo).",
    h1: "Udio Alternatives (2026): Export-Safe AI Music Generators Compared",
    lead: `<b>Direct answer:</b> Udio is not a safe pick for projects that need downloadable, releasable tracks. Since <b>October 29, 2025</b>, when Udio announced its partnership with UMG, audio/video and stem downloads have been closed (apart from a brief 48-hour reopening window in November 2025), and the transition agreement blocks exporting music for release; Sony Music filed a second lawsuit in July 2026. Export-safe alternatives in December 2026: <b>Mureka Pro at $10/mo ($8 annual) for ~500 MP3 tracks (~$0.02 each)</b> with WAV/stems/MIDI on paid tiers; <b>Suno Pro at $10/mo ($8 annual) for 20 downloads/month ($0.50/song)</b>; <b>Google Flow Music Starter $8/mo ($6 annual)</b> with Lyria 4 and an API at $0.08–$0.10/song (+$0.10 per edit); <b>Stable Audio Solo $12/mo</b> (~250 instrumental/SFX tracks); <b>Soundraw $11.04/mo annual</b> (unlimited instrumental MP3s); and <b>Vocuno Starter $15/mo annual</b> (~160 Suno tracks, WAV on Pro).`,
    sections: [
      {
        id: "timeline",
        title: "What happened to Udio downloads? (timeline)",
        html: tickTimeline() + note(`Sources: public reporting on the UMG–Udio partnership and subsequent filings, checked ${CHECKED}. Udio still offers subscription plans from $10/mo for generation and listening, but do not pay for Udio expecting to export or release audio until the official terms change.`)
      },
      {
        id: "comparison",
        title: "Udio alternatives compared: quality, editing, exports and licensing",
        html: `<div class="tbl-wrap" style="overflow-x:auto;margin:8px 0 12px"><table style="min-width:1180px"><thead><tr><th>Tool</th><th>Entry price</th><th>Sound quality</th><th>Exports (MP3 / WAV / Stems)</th><th>Redraw / editing</th><th>Commercial rights</th><th>Free tier type</th><th>Best fit</th></tr></thead><tbody>${[
          [tool("mureka", "Mureka"), "$10/mo (annual $8); Premier $30/mo (annual $24)", "Clear vocal and instrumental tracks across multilingual styles; quality varies by model and prompt — audition before batch runs", "MP3 on Pro (~500 tracks); WAV, 12-track stems and MIDI offered on paid/studio tiers — confirm plan at checkout", "Regenerate tracks in studio; WAV, stems and MIDI enable local edits", "Paid plans (Free: listen-only)", "Free web generation (4 songs/day, no downloads)", "Highest track volume per dollar and studio exports"],
          [tool("suno", "Suno"), "$10/mo (annual $8)", "Vocal-first full songs with lyric-driven arrangements; the reference for sung vocals, not like-for-like with instrumentals", "MP3 downloads; WAV availability varies by plan; stems not on entry plan (confirm)", "Extend, cover and remix inside the app; capped by 20 downloads/mo on Pro", "Paid plans (Pro+); Free non-commercial", "Free web generation (50 credits/day; 7 trial downloads total)", "Vocal-first songwriting when 20 downloads/month is enough"],
          [tool("google-flow-music", "Google Flow Music (Lyria)"), "Starter $8/mo (annual $6); Plus $24; Member $64", "Lyria 4 (live Dec 15, 2026) aims at clean, editable studio tracks; SynthID watermark + C2PA on exports", "App exports carry SynthID watermark + C2PA; Gemini API $0.10/song (Lyria 4), $0.08 (Lyria 3.5)", "Lyria 4 iterative edit loop; every API edit billed +$0.10", "Paid plans; Google API terms", "Free web generation (daily credits); no free API tier", "Editing-heavy workflows and Google ecosystem"],
          [tool("stable-audio", "Stable Audio"), "Solo $12/mo; Session $30; Producer $90; Studio $199", "High-fidelity instrumentals, ambient beds and sound effects; no vocals", "Audio downloads per credit plan; Solo 660 credits ≈250 tracks ≤3 min", "Prompt-based variations and audio-to-audio workflows (per official docs)", "Paid plans", "No free tier", "Instrumentals, ambient beds and sound effects (no vocals)"],
          [tool("vocuno", "Vocuno"), "Starter $15/mo annual ($19 monthly); Pro $49/mo (annual $34); Studio $99/mo (annual $69)", "Tracks follow the chosen underlying model (Suno and others); WAV available on Pro+", "MP3; WAV on Pro+", "Aggregator controls with limited direct redraw; WAV on Pro for DAW edits", "Paid plans", "Free signup: first song free (one-off)", "One subscription with Suno-like output; WAV on Pro"],
          [tool("soundraw", "Soundraw"), "Creator $16.99/mo or $11.04/mo annual", "Clean instrumental BGM; no vocals", "Unlimited MP3 instrumental downloads", "Style, mood, length and arrangement controls", "Included for individuals and teams under 10", "Trial only (preview only)", "Unlimited vocal-free background music"],
          [tool("minimax-music", "MiniMax Music 2.5/2.6"), "API only: Venice ~$0.18/song; official ~300 credits/run (est. ~$0.075, verify)", "Vocal songs up to ~6 min (2.6) or ~4 min (2.5); MP3-only output", "MP3 only (no WAV/FLAC)", "Prompt/libretto input; no stem-level redraw", "Paid API credits", "No API access (no free tier)", "Programmatic MP3 generation at low per-track cost"],
          [tool("minimax-audio", "MiniMax Audio"), "Creator $17/mo (annual $13, 330k credits); Starter 100k", "TTS, cloning and songs in one studio; free-period songs marked commercial-use", "Credit-based voice and song generation", "Studio UI plus API; credit-based", "Free-period songs marked commercial-use; paid commercial", "Trial only (10,000 credits)", "Cheapest way to trial songs plus TTS/cloning"],
          [tool("elevenlabs", "ElevenLabs Music"), "API $0.15/min; Starter $6/mo includes Music commercial use", "Studio-grade 44.1kHz music up to 5 min per track, prompt-driven", "Music API up to 5 min per track", "Prompt-driven studio; commercial use from Starter", "Starter+ includes Music commercial use", "Free monthly credits (10k/mo, non-commercial)", "Music inside a broader voice/TTS subscription"]
        ].map(r => `<tr>${r.map((c, i) => i === 0 ? `<td><b>${c}</b></td>` : `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>` +
          note(`Formats and editing features vary by tier; where a vendor's pricing page does not publish a detail we mark it “confirm” rather than inventing it. Quality notes describe positioning, not a scored listening test. Checked ${CHECKED}.`)
      },
      {
        id: "quality-editing",
        title: "Vocal quality, editing and export-safe workflows",
        html: ul([
          `<b>Vocal songs:</b> Suno remains the best-known option for full vocal songs with lyrics; its constraint is 20 downloads/month on Pro ($0.50/song). Mureka Pro's ~500 MP3 tracks for the same $10/mo give far more download headroom for batch production and demos.`,
          `<b>Studio exports (${"MP3/WAV/Stems"}):</b> Look at Mureka's paid/studio tiers for WAV, 12-track stems and MIDI, and at Vocuno Pro ($49/mo, annual $34) for WAV. Suno's entry Pro plan is capped by downloads rather than offering unlimited stems; verify WAV/stem availability for the plan you buy.`,
          `<b>Editing and redraw:</b> Google Flow Music (Lyria 4, live Dec 15, 2026) is built around iterative edits — but on the Gemini API each edit adds $0.10, so a song with three edits costs $0.40 at Lyria 4. Stable Audio covers audio-to-audio variations for instrumentals and SFX; MiniMax Music outputs MP3 only.`,
          `<b>Instrumentals and sound effects:</b> Soundraw ($11.04/mo annual, unlimited MP3, no vocals) and Stable Audio ($12/mo Solo, ~250 tracks ≤3 min) are the export-safe choices for background music, YouTube and ambient beds.`,
          `<b>Free testing:</b> MiniMax Audio offers 10,000 free credits (~12 min HD or ~33 songs, free-period songs marked commercial-use); Suno offers 50 credits/day and 7 trial downloads total. Most others are paid-only or preview-only.`
        ])
      },
      {
        id: "can-you-still-use-udio",
        title: "Can you still use Udio at all?",
        html: `<p>Udio subscriptions still start at $10/mo and the generator remains usable for listening and ideas. The blocker is <b>export and release</b>: audio/video downloads and stem downloads are closed under the UMG partnership and its transition agreement, with only a 48-hour reopening window in November 2025. If a track must end up in a video, a streaming release or a client deliverable, pick an export-safe alternative above. If you only need references to guide a human producer, Udio can still serve as an ideation sketchpad — but check the current terms before paying, given the Sony Music suit filed in July 2026.</p>`
      },
      {
        id: "free",
        title: "Free tiers for Udio alternatives",
        html: `${FREE_LEGEND}` + tbl(["Platform", "Free tier type", "Free allowance", "Export allowed?", "Commercial?"], [
          ["Mureka", "Free web generation", "4 songs/day on free V7.5; listen-only, no downloads", "Paid only", "Paid only"],
          ["Suno", "Free web generation", "50 credits/day; 7 trial downloads total", "7 trial downloads", "No"],
          ["Google Flow Music", "Free web generation", "Daily credit refill; no free Gemini API tier", "App only (watermark)", "Paid plans"],
          ["Stable Audio", "No API access / no free tier", "None published", "No", "Paid only"],
          ["Soundraw", "Trial only", "Preview only, no downloads", "No", "Paid only"],
          ["Vocuno", "Trial only", "1 free song on signup (one-off)", "No", "Paid only"],
          ["MiniMax Audio", "Trial only", "10,000 credits (~12 min HD or ~33 songs)", "Yes within credits", "Free-period songs marked commercial-use"],
          ["ElevenLabs", "Free monthly credits", "10,000 credits/mo (non-commercial)", "Non-commercial only", "Starter+"]
        ])
      }
    ],
    faq: [
      ["Is Udio shutting down?", "Udio has not announced a shutdown; subscriptions continue from $10/mo. What changed is downloads: since the Oct 29, 2025 UMG partnership, audio/video and stem downloads have been closed (apart from a 48-hour window in Nov 2025), and the transition agreement blocks exporting for release. Sony Music filed a second suit in July 2026."],
      ["What is the best Udio alternative for downloadable songs?", "For volume, Mureka Pro at $10/mo ($8 annual) lists ~500 MP3 tracks (~$0.02 each) with WAV, stems and MIDI on paid tiers. For vocal-first songs with a cap of 20 downloads/month, Suno Pro is $10/mo ($8 annual; $0.50/song). For unlimited instrumental MP3s, Soundraw Creator is $11.04/mo annual."],
      ["Which Udio alternative exports WAV or stems?", "Mureka offers WAV, 12-track stems and MIDI on its paid studio tiers (confirm on the plan page), and Vocuno Pro ($49/mo, annual $34) includes WAV. Suno and other plans' WAV/stem availability changes by tier — verify at checkout. MiniMax Music is MP3 only."],
      ["Is there a free AI music generator like Udio?", "MiniMax Audio gives 10,000 trial credits (~12 min HD or ~33 songs, free-period songs marked commercial-use). Suno Free gives 50 credits/day but only 7 trial downloads total since Sep 3, 2026. Google Flow Music has daily free web credits but no free API tier."],
      ["How much does Google Lyria cost if I replace Udio?", "Flow Music Starter is $8/mo ($6/mo annual). On the Gemini API, Lyria 3.5 is $0.08/song and Lyria 4 is $0.10/song, with every edit adding $0.10; there is no free API tier, and outputs carry SynthID watermark and C2PA metadata."],
      ["Can I still use music I generated on Udio before October 2025?", "That depends on the terms in force when you generated it and on Udio's transition agreement; we cannot determine your rights from here. Check Udio's current terms and any notices in your account before releasing older tracks."]
    ],
    sources: [
      ["Udio — Official site", "https://www.udio.com/", "Plans from $10/mo; download and UMG transition status"],
      ["mureka.ai", "aff:Mureka", "Official site and pricing — Pro $10/mo (~500 MP3); Premier $30/mo (~2,000)"],
      ["Suno — Pricing", "https://suno.com/pricing", "Pro $10/mo (20 downloads); Free 50 credits/day"],
      ["Google Flow Music (ProducerAI)", "https://producer.ai/", "Starter $8/mo ($6 annual); Lyria 4"],
      ["Google Gemini API pricing", "https://ai.google.dev/gemini-api/docs/pricing", "Lyria 3.5 $0.08/song, Lyria 4 $0.10/song; edits +$0.10"],
      ["Stable Audio — Pricing", "https://stableaudio.com/pricing", "Solo $12/mo; Session $30; Producer $90; Studio $199"],
      ["Soundraw — Pricing", "https://soundraw.io/pricing", "Creator $16.99/mo or $11.04/mo annual, unlimited MP3"],
      ["Vocuno — Pricing", "https://vocuno.com/pricing", "Starter $15/mo annual; Pro $49/mo (annual $34, WAV)"],
      ["MiniMax Audio", "https://www.minimax.io/audio", "Free 10k credits; Creator $17/mo (annual $13)"],
      ["ElevenLabs — API pricing", "https://elevenlabs.io/pricing/api", "Music $0.15/min; commercial use on Starter+"]
    ],
    related: [
      ["en/pricing/ai-music/", "AI music generator pricing"],
      ["en/alternatives/suno/", "Suno alternatives"],
      ["en/tools/udio/", "Udio profile"],
      ["en/tools/mureka/", "Mureka profile"],
      ["en/tools/google-flow-music/", "Google Flow Music profile"]
    ]
  }
];

function tickTimeline() {
  return `<div class="tbl-wrap" style="overflow-x:auto;margin:8px 0 12px"><table><thead><tr><th>Date</th><th>Event</th><th>What it means for exports</th></tr></thead><tbody>
<tr><td><b>Oct 29, 2025</b></td><td>Udio announces partnership with UMG and download freeze</td><td>Audio/video and stem downloads closed</td></tr>
<tr><td><b>Nov 2025</b></td><td>Brief 48-hour reopening window</td><td>Only short historical window for exports</td></tr>
<tr><td><b>2025–2026</b></td><td>Transition agreement takes effect</td><td>Exporting tracks for release is blocked</td></tr>
<tr><td><b>Jul 2026</b></td><td>Sony Music files a second lawsuit</td><td>Legal uncertainty continues; terms may change</td></tr>
<tr><td><b>Dec 21, 2026</b></td><td>Plans still listed from $10/mo on udio.com</td><td>Usable for listening/ideas, not for export-dependent production (status checked ${CHECKED})</td></tr>
</tbody></table></div>`;
}

function renderGuide(g) {
  const sections = g.sections.map(s => `<section id="${s.id}"><h2>${s.title}</h2>${s.html}</section>`).join("\n");
  const faq = `<section id="faq"><h2>FAQ</h2><div class="faq">${g.faq.map(([q, ans]) => `<details><summary>${q}</summary><p>${ans}</p></details>`).join("")}</div></section>`;
  const sources = `<section id="sources"><h2>Official pricing pages &amp; sources</h2><ul style="margin:8px 0;padding-left:18px;line-height:1.8">${g.sources.map(([name, url, noteText]) => {
    const link = url.indexOf("aff:") === 0 ? (affSource(url.slice(4), name) || a(url, name, true)) : a(url, name, true);
    return `<li>${link} — ${noteText}</li>`;
  }).join("")}</ul>${SOURCES_FOOT}</section>`;
  const partnerSec = g.partner && affCta(g.partner)
    ? `<section id="partner-route"><h2>Official route</h2><p><b>${g.partner}:</b> ${affCta(g.partner)} <span class="tag">Sponsored</span> — official pricing and signup, at no extra cost to you.</p></section>`
    : "";
  const related = `<section><h2>Related guides</h2><div class="rel">${g.related.map(([href, label]) => `<a href="/${href}">${label}</a>`).join("")}</div><div class="note" style="margin-top:12px"><b>Last checked: ${CHECKED}.</b> This page is part of aividcost's audio pricing series. FX baseline for reference only: 1 USD = 6.7 CNY; AIVA EUR figures use a reference 1 EUR ≈ 1.08 USD. Nothing here is purchase advice — confirm current prices and licence terms on the official sites.</div></section>`;
  const html = `<nav class="crumb"><a href="/en/">Home</a> / <a href="${(g.key === "elevenlabs-pricing" || g.key === "tts-api" || g.key === "ai-music") ? "/en/pricing" : "/en/#guides"}">${(g.key === "elevenlabs-pricing" || g.key === "tts-api" || g.key === "ai-music") ? "Pricing" : "Guides"}</a> / <span>${g.crumb}</span></nav>
<header class="hero">
  <h1>${g.h1}</h1>
  <p class="lead">${g.lead}</p>
  <div class="meta"><span class="tag ac">Last checked: ${g.checked || CHECKED}</span><span class="tag">USD</span><span class="tag">${g.key === "ai-music" || g.key === "suno-alternatives" || g.key === "udio-alternatives" ? "Music &amp; downloads" : "TTS &amp; voice"}</span></div>
</header>
${sections}
${faq}
${sources}
${partnerSec}
${related}`;
  /* 单页核对日期覆盖：该页所有 CHECKED / "Dec 21, 2026" 文案统一替换为页面专属日期 */
  return g.checked && g.checked !== CHECKED ? html.split(CHECKED).join(g.checked) : html;
}

module.exports = { GUIDES, renderGuide, CHECKED };
