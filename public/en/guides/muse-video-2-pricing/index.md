---
title: "Muse Video 2 Pricing 2026: $0.08/s API & Routes | aividcost"
canonical: https://aividcost.com/en/guides/muse-video-2-pricing/
lang: en
checked: 2026-12-19
---

# Muse Video 2 Pricing (2026): Meta API, fal and Consumer Access

**Direct answer (Last checked: Dec 30, 2026):** **Muse Video 2** is Meta Superintelligence Labs' 4–30-second, 720p/24fps video model with native synced audio, released **Dec 16, 2026** — not the older consumer "Muse" app or the still-image Muse Image 2. The Meta Model API lists **$0.08 per output second**, and **input video is also billed at $0.08/s on edits/extensions**. fal lists $0.08/s with a $0.04/s launch promotion through Jan 1, 2027; Treza lists $0.08/s on prepaid credits. Official sources: [Meta Model API](https://dev.meta.ai/) , [fal Muse Video 2](https://fal.ai/models/fal-ai/muse-video-2) , [Treza API pricing notes](https://www.trezalabs.com/blog/muse-video-2-api-pricing-through-a-pipeline) .

Last checked: Dec 30, 2026 · USD · $/sec · 1× & 2.5× retries

## Which Muse Video 2 are we talking about?

- **Muse Video 2 (this page):** Meta's video generation model launched Dec 16, 2026. 4–30s clips, 720p at 24fps, six aspect ratios, native dialogue/SFX/music, up to 20 images / 5 videos / 5 audio references, text-based editing and extension.
- **Muse Image 2:** Meta's still-image model ($0.01/image on the API). Different endpoint, different unit — do not mix its price into video budgets.
- **Muse App / Meta AI consumer plans:** Power $20/mo and Maximum $100/mo subscriptions with a free tier whose exact generation limits are unpublished. These are consumer app plans, not a developer API price.

Disambiguation matters because search results mix a legacy "Muse" AI video app with Meta's December 2026 release. Every rate below refers to Meta's Muse Video 2 model unless explicitly labelled otherwise. Checked Dec 30, 2026.

## Muse Video 2 API & third-party route prices

| Route | Output rate | Input video billing | 10s (1× / 2.5×) | 30s (1× / 2.5×) | 3-min (1× / 2.5×) | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| **Meta Model API (dev.meta.ai)** | $0.08/s | $0.08/s of input video too | $0.80 / $2.00 | $2.40 / $6.00 | $14.40 / $36.00 | Output-only 10/30/180s; edits with equal-length input double the bill |
| **fal.ai (standard)** | $0.08/s | $0.08/s on video-to-video input | $0.80 / $2.00 | $2.40 / $6.00 | $14.40 / $36.00 | One API key across video/image models |
| **fal.ai (launch promo)** | $0.04/s | Confirm promo scope on fal | $0.40 / $1.00 | $1.20 / $3.00 | $7.20 / $18.00 | Promotional rate through Jan 1, 2027; verify before scaling |
| **Treza** | $0.08/s | Reference images free in tests | $0.80 / $2.00 | $2.40 / $6.00 | $14.40 / $36.00 | Versioned HTTP endpoint; prepaid credits from $5, no expiry |
| **Nereo (consumer)** | 1.5 credits/s | Reference clip free on edit; billed on extension | 15 credits | 45 credits | 270 credits | 4s = 6 credits; new accounts get 12 free credits (~2 short tests) |

**Video-to-video trap:** on Meta's API and fal, editing or extending a clip bills **$0.08/s of input video plus $0.08/s of output video**. A 10s edit from a 10s source costs $1.60 at 1× and $4.00 at 2.5×, not $0.80 / $2.00. All figures are output-only unless stated. Checked Dec 30, 2026.

## Muse Video 2 API Availability & Cheaper Routes

Muse Video 2 is not limited to a single consumer app. As of **Dec 30, 2026**, three developer paths exist, plus multi-model studios that route the model inside a broader workflow:

- **Meta Model API (dev.meta.ai):** model ID `muse-video-2.0`, one key for Muse Image 2, Spark and Video 2; $0.08/s output and $0.08/s input video. Best if you want first-party access and control over 30-day server-side file deletion.
- **fal.ai:** Playground, API, Agent and MCP access at $0.08/s (promotional $0.04/s through Jan 1, 2027). One key also reaches Seedance, Wan, Kling and Veo — practical when you A/B models on the same brief.
- **Treza:** packages Muse Video 2 as a versioned HTTP endpoint with an OpenAI-compatible route; prepaid credits start at $5 and never expire. Useful if you want a stable pipeline API without writing fal/Meta SDK glue.
- **[WaveSpeedAI](https://wavespeed.ai/?ref=zhe) and [Pollo AI](https://pollo.ai?ref=mtnlnwe) :** approved multi-model partners on this site. If Muse Video 2's 720p-only output or input-video surcharge does not fit your workflow, compare their per-second and credit routing against Seedance 2.6, Wan 3.0 and Kling 4.5 in the same place.

**Cheaper route verdict:** for pure text-to-video, fal's $0.04/s launch rate is currently half the Meta API list price (confirm the promo end date). For video-to-video, keep source clips short — every input second is billed at the full $0.08/s — or render a fresh 4–8s take instead of editing a long source. [WaveSpeedAI](https://wavespeed.ai/?ref=zhe) is worth checking if you need per-second billing without a Meta account.

## Free tiers and billing labels

**Free-tier labels used on this site:** **Free web generation** = free generations inside the web app (usually with daily limits); **Free monthly credits** = recurring free credit grant each month; **Free API tier** = metered developer calls at $0; **Trial only** = one-off trial credits or a time-limited trial, no ongoing free allowance; **No API access** = no public developer API on any listed tier. Paid commercial rights are checked separately from free generation.

| Route | Free-tier label | Free allowance | Commercial use |
| --- | --- | --- | --- |
| **Muse App / Meta AI** | Free web generation | Free tier available; exact limits unpublished | App terms; paid Power/Maximum for higher volume |
| **Meta Model API** | No API access | No free API tier listed at $0.08/s | Paid API usage |
| **fal.ai** | No API access | Pay per generation; promo $0.04/s until Jan 1, 2027 | Paid usage |
| **Treza** | Trial only | $5 prepaid credit minimum, no expiry; no ongoing free grant | Paid credits |
| **Nereo** | Free web generation | 12 free credits for new accounts (6 credits per 4s clip) | Paid credits / app terms |

## FAQ

#### What is Muse Video 2?

Meta Superintelligence Labs' video model released Dec 16, 2026. It generates 4–30s clips at 720p/24fps with native synced audio, accepts up to 20 images, 5 videos and 5 audio references, and supports text editing and extension. It is distinct from Muse Image 2 (stills) and older consumer apps named Muse.

#### How much does the Muse Video 2 API cost?

$0.08 per output second on the Meta Model API and fal.ai standard rate (checked Dec 30, 2026): $0.32 for 4s, $0.80 for 10s, $2.40 for 30s. fal lists a $0.04/s launch rate through Jan 1, 2027; Treza lists $0.08/s on prepaid credits.

#### Why is my Muse Video 2 edit bill twice the expected rate?

Video-to-video edits and extensions bill input video seconds at the same $0.08/s as generated output seconds. A 10s edit from a 10s clip costs $1.60 at 1× ($4.00 at 2.5×), not $0.80 ($2.00). Reference images were not billed in Treza's tests.

#### Does Muse Video 2 support 1080p or 4K?

No. Every Muse Video 2 clip is 720p at 24fps with sound, across six aspect ratios. That single resolution is why its $0.08/s rate is simple to budget, but it is not a substitute for 1080p/4K models such as Seedance 2.6 or Veo 3.1 Fast/Standard.

#### Is there a free way to try Muse Video 2?

Nereo gives new accounts 12 free credits (6 credits for a 4s clip, 1.5 credits/s), enough for two short tests. Muse App / Meta AI has a free tier with unpublished limits. There is no free Meta Model API or fal API tier.

#### Which is cheaper for 30 seconds: Muse Video 2 or Seedance 2.6?

Muse Video 2 at $0.08/s costs $2.40 for 30s at 1× and $6.00 at 2.5× retries, versus Seedance 2.6 Flash ~$0.102/s ($3.06 / $7.65) or flagship 1080p ~$0.622/s ($18.66 / $46.65). Muse Video 2 is cheaper per second, but capped at 720p.

## Official pricing pages & sources

- [Meta Model API](https://dev.meta.ai/) — Muse Video 2 official developer API and $0.08/s list rate
- [Meta AI / Muse consumer](https://muse.ai/) — Consumer app, Power $20/mo and Maximum $100/mo
- [fal.ai — Muse Video 2](https://fal.ai/models/fal-ai/muse-video-2) — API rate, launch promo and input-video billing
- [Treza — Muse Video 2 API pricing](https://www.trezalabs.com/blog/muse-video-2-api-pricing-through-a-pipeline) — $0.08/s list, $5 prepaid credits, reference-image tests
- [Nereo — Muse Video 2 review](https://www.nereo.io/zh/blog/muse-video-2-review) — 1.5 credits/s, 12 free credits, fal promo window

**Last checked: Dec 30, 2026.** API rates and subscription limits change without notice; confirm the live numbers on the official pricing pages listed above before committing budget.

## Related guides

[Veo 3.1 pricing: Lite vs Fast](https://aividcost.com/en/guides/veo-3-1-pricing/) [OpenAI Sora alternatives](https://aividcost.com/en/alternatives/openai-sora/) [Seedance 2.6 pricing](https://aividcost.com/en/seedance/2-6/) [fal.ai vs Replicate price test](https://aividcost.com/en/compare/fal-ai-vs-replicate/) [Full AI video pricing table](https://aividcost.com/en/pricing)

- **Independent checks**: Pricing and free tiers are checked against official pages. Links carry three states: Verified / Unchecked / Pending. Ranking is not for sale.
- **Update cadence**: Version and price changes such as Seedance 2.6 / 3.0 are updated within 24 hours; check dates are stamped on every card and pricing table.
- **No fake codes**: No invented discount codes or fake countdowns. Every signup perk points to the destination's own official page.

**Affiliate disclosure (FTC):** Some outbound links on this site are affiliate links. If you sign up or purchase through them we may earn a commission, at no extra cost to you. The Recommended sort may place partner tools first; the Lowest price / Recently updated sorts, verification status, rates and Watch out notes stay independent.

Prices checked 2026-12-19 · Links checked 2026-12-19 · FX baseline 1 USD = 6.7 CNY · Listing is not an endorsement.

[About](https://aividcost.com/en/about) [Privacy](https://aividcost.com/en/privacy) [Disclaimer](https://aividcost.com/en/disclaimer) [Contact](https://aividcost.com/en/contact) [Submit](https://aividcost.com/en/submit)

Contact：[hello@aividcost.com](mailto:hello@aividcost.com) · [partners@aividcost.com](mailto:partners@aividcost.com)
