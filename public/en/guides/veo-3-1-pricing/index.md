---
title: "Veo 3.1 Pricing 2026: Lite vs Fast & Standard $/sec | aividcost"
canonical: https://aividcost.com/en/guides/veo-3-1-pricing/
lang: en
checked: 2026-12-30
---

# Veo 3.1 Pricing (2026): Lite, Fast and Standard Cost per Second

**Direct answer (Last checked: Dec 30, 2026):** On the Gemini API, Veo 3.1 with native audio bills per output second: **Lite $0.05/s (720p) or $0.08/s (1080p)** — 8-second cap, no 4K — **Fast $0.10/s (720p), $0.12/s (1080p), $0.30/s (4K)**, and **Standard $0.40/s at 720p–1080p, $0.60/s at 4K**. Audio is always on. Official source: [Google Gemini API pricing](https://ai.google.dev/gemini-api/docs/pricing) . Because Veo 3.1 generates 4/6/8-second takes, a 10s, 30s or 3-minute deliverable must be stitched from multiple 8s clips — budget **16 / 32 / 184 billable seconds** before retries, then multiply by 2.5× for typical re-rolls.

Last checked: Dec 30, 2026 · USD · $/sec · 1× & 2.5× retries

## Gemini API Veo 3.1 rates by tier and resolution (USD)

| Tier | 720p (audio on) | 1080p (audio on) | 4K (audio on) | Max clip | 8s one-take cost |
| --- | --- | --- | --- | --- | --- |
| **Veo 3.1 Lite** | $0.05/s | $0.08/s | Not offered | 8s | $0.40 (720p) · $0.64 (1080p) |
| **Veo 3.1 Fast** | $0.10/s | $0.12/s | $0.30/s | 8s at 1080p/4K | $0.80 (720p) · $0.96 (1080p) · $2.40 (4K) |
| **Veo 3.1 Standard** | $0.40/s | $0.40/s | $0.60/s | 8s at 1080p/4K | $3.20 (720p/1080p) · $4.80 (4K) |

Rates are Google's published Gemini API prices for video with audio, checked Dec 30, 2026. Vertex AI lists separate silent-output SKUs (lower per-second rates); Flow and Google AI subscription plans bill credits rather than dollars per second, so never compare a Flow credit allowance directly with a Gemini API $/sec figure.

## What 10s, 30s and 3-minute videos actually cost (1× vs 2.5× retries)

Veo 3.1 clips are generated in 4, 6 or 8-second takes, and 1080p/4K with audio is capped at 8 seconds. To deliver a **10s** edit you need two 8s takes (**16 billable seconds**); **30s** needs four (**32s**); a **3-minute (180s)** timeline needs 23 takes (**184s**). Every failed or discarded take is billed at the same rate, so a **2.5× retry multiplier** is the realistic planning figure.

| Tier / route | $/sec | 10s → 16s billed (1× / 2.5×) | 30s → 32s billed (1× / 2.5×) | 3-min → 184s billed (1× / 2.5×) | Planning note |
| --- | --- | --- | --- | --- | --- |
| **Lite 720p** | $0.050/s | $0.80 / $2.00 | $1.60 / $4.00 | $9.20 / $23.00 | Cheapest audio-native drafts; no 4K |
| **Lite 1080p** | $0.080/s | $1.28 / $3.20 | $2.56 / $6.40 | $14.72 / $36.80 | 1080p draft floor on Gemini API |
| **Fast 720p** | $0.100/s | $1.60 / $4.00 | $3.20 / $8.00 | $18.40 / $46.00 | Good balance for social batches |
| **Fast 1080p** | $0.120/s | $1.92 / $4.80 | $3.84 / $9.60 | $22.08 / $55.20 | Default shipping tier under $0.15/s |
| **Fast 4K** | $0.300/s | $4.80 / $12.00 | $9.60 / $24.00 | $55.20 / $138.00 | 4K without Standard's $0.60/s |
| **Standard 1080p** | $0.400/s | $6.40 / $16.00 | $12.80 / $32.00 | $73.60 / $184.00 | Best physics/dialogue; 5× Fast 1080p |
| **Standard 4K** | $0.600/s | $9.60 / $24.00 | $19.20 / $48.00 | $110.40 / $276.00 | Only for hero shots |

If you compare against a model that generates continuous 10s/30s takes (for example [Seedance 2.6](https://aividcost.com/en/seedance/2-6/) at 4–30s), Veo's 8s ceiling adds roughly 60% billable seconds on a 10s deliverable (16s vs 10s). Factor that stitch overhead in before calling Lite "cheaper per second".

## Veo 3.1 Lite vs Fast: Which Should You Pick?

- **Pick Lite 720p ($0.05/s) for throwaway drafts.** An 8s audio-native Lite clip is $0.40; ten losing concepts cost $4.00. At 2.5× retries that is still $10.00 — less than a single 8s Standard 1080p take ($3.20 × 2.5 = $8.00 for one approved shot plus drafts).
- **Pick Lite 1080p ($0.08/s) when framing or lip-sync must be judged at final resolution.** It costs $0.64 per 8s take, 40% more than Lite 720p, but 33% less than Fast 1080p ($0.12/s).
- **Pick Fast 1080p ($0.12/s) as the shipping default.** It is the lowest 1080p tier with a practical quality margin for paid social and ads; $0.96 per 8s clip, or $2.40 at 2.5× retries.
- **Pick Fast 4K ($0.30/s) instead of Standard 4K ($0.60/s)** when you need a 4K master but not the top-tier physics pass — exactly half the price at the same 8s limit.
- **Reserve Standard ($0.40/s, 4K $0.60/s) for final hero shots.** One 8s 1080p Standard take equals 3.3 Fast 1080p takes or 5 Lite 720p takes; spend it only after the storyboard is locked.

**Cost-control pattern:** draft 8s concepts on Lite 720p, approve composition on Lite 1080p or Fast 1080p, then render only the winning shots on Standard. For longer continuous takes (beyond 8s), compare [Seedance 2.6](https://aividcost.com/en/seedance/2-6/) , [Kling 4.5 Preview](https://aividcost.com/en/tools/kling-ai/) or [Muse Video 2](https://aividcost.com/en/guides/muse-video-2-pricing/) before stitching Veo clips.

## Cheaper Veo 3.1 routes: aggregators and direct API

The Gemini API is the cheapest direct Veo 3.1 route, but it requires a developer key and code. If you want one credit balance across Veo 3.1, Kling, Seedance and Wan without building an integration, compare these two approved partners (affiliate links):

| Route | Entry price | Veo 3.1 access | Best for | Free-tier label |
| --- | --- | --- | --- | --- |
| **[getimg.ai](https://refer.getimg.ai/zhe-li)** | Entry $15/mo (selected models); Core $35/mo (all models) | Veo 3.1, Kling, Seedance, Wan, MiniMax H3 in one credit pool | Image-first teams mixing models in a web UI | Trial only (free trial credits) |
| **[WaveSpeedAI](https://wavespeed.ai/?ref=zhe)** | Pay-as-you-go, no subscription | Per-second API calls across Veo-class, Wan, MAGI-2.5 and Seedance models | Developers who want one API key and no monthly floor | No API access (paid metered API) |
| **Google AI plans / Flow** | AI Plus $4.99/mo (200 credits); AI Pro $19.99/mo (1,000 credits) | Flow credit metering (Lite 10, Fast 20, Quality 100 credits per generation) | Existing Google subscribers; no-code shot direction | Free web generation (limited by region/plan) |

Flow credit costs are not interchangeable with Gemini API $/sec. Check the live allowance in your region on Google's subscription page, and check model availability in AI Studio before production builds — Google rotates preview model access.

## Free tiers and API availability

**Free-tier labels used on this site:** **Free web generation** = free generations inside the web app (usually with daily limits); **Free monthly credits** = recurring free credit grant each month; **Free API tier** = metered developer calls at $0; **Trial only** = one-off trial credits or a time-limited trial, no ongoing free allowance; **No API access** = no public developer API on any listed tier. Paid commercial rights are checked separately from free generation.

| Provider | Free-tier label | What you actually get | Commercial use |
| --- | --- | --- | --- |
| **Gemini API (Veo 3.1)** | No API access | No free Veo 3.1 API tier in Google's published pricing; every output second is billed | Paid API calls |
| **Google AI / Flow** | Free web generation | Small, region-dependent free credit allowance; paid Plus/Pro plans add credits | Follow plan terms; confirm commercial rights |
| **getimg.ai** | Trial only | Free trial credits to test the web workbench | Paid plans |
| **WaveSpeedAI** | No API access | Pay-per-use API, no recurring free credit pool | Paid usage |

## FAQ

#### How much does Veo 3.1 cost per second?

On the Gemini API with audio (checked Dec 30, 2026): Lite $0.05/s at 720p and $0.08/s at 1080p (no 4K, 8s cap); Fast $0.10/s (720p), $0.12/s (1080p) and $0.30/s (4K); Standard $0.40/s at 720p/1080p and $0.60/s at 4K. Audio is always enabled.

#### Is Veo 3.1 Lite or Fast better for drafts?

Lite 720p at $0.05/s is the cheapest audio-native draft: $0.40 for an 8s take. Use Fast 1080p at $0.12/s ($0.96 per 8s) when you need final-resolution framing or lip-sync checks. Upgrade to Standard $0.40/s only for approved hero shots.

#### Why does a 10-second Veo 3.1 video cost more than 10 × $/sec?

Veo 3.1 outputs 4, 6 or 8-second takes and caps 1080p/4K with audio at 8 seconds. A 10s deliverable needs two 8s takes = 16 billable seconds; 30s needs 32s; 3 minutes needs 184s. Multiply by 2.5 for typical retries.

#### Does Veo 3.1 have a free API tier?

No. Google's published Gemini API pricing lists no free Veo 3.1 tier; every generated output second is billed. Google AI / Flow subscriptions include a limited, region-dependent web allowance measured in credits, not dollars per second.

#### Can I run Veo 3.1 without writing code?

Yes. Google Flow, getimg.ai (Core $35/mo for all models) and other multi-model studios expose Veo 3.1 in a web UI. Expect a credit or subscription markup versus the raw Gemini API $/sec rate.

#### What is cheaper than Veo 3.1 for long, continuous shots?

For 4–30s takes with native audio, compare Seedance 2.6 Flash (~$0.102/s at 720p, ~$0.204/s at 1080p on BytePlus) or Kling 4.5 Preview API (~$0.065–$0.18/s). See the Seedance vs Kling comparison and the Sora alternatives guide.

## Official pricing pages & sources

- [Google Gemini API pricing](https://ai.google.dev/gemini-api/docs/pricing) — Veo 3.1 Lite / Fast / Standard per-second rates with audio
- [Google AI subscription plans](https://one.google.com/about/google-ai-plans/) — AI Plus / Pro credit allowances for Flow
- [getimg.ai pricing](https://getimg.ai/pricing) — Entry $15/mo, Core $35/mo all-model access
- [WaveSpeedAI pricing](https://wavespeed.ai/pricing) — Pay-per-second API billing

**Last checked: Dec 30, 2026.** API rates and subscription limits change without notice; confirm the live numbers on the official pricing pages listed above before committing budget.

## Related guides

[Muse Video 2 pricing & API routes](https://aividcost.com/en/guides/muse-video-2-pricing/) [OpenAI Sora alternatives](https://aividcost.com/en/alternatives/openai-sora/) [fal.ai vs Replicate API price test](https://aividcost.com/en/compare/fal-ai-vs-replicate/) [Seedance 2.6 pricing](https://aividcost.com/en/seedance/2-6/) [Kling 4.5 Preview pricing](https://aividcost.com/en/tools/kling-ai/) [Full AI video pricing table](https://aividcost.com/en/pricing)

- **Independent checks**: Pricing and free tiers are checked against official pages. Links carry three states: Verified / Unchecked / Pending. Ranking is not for sale.
- **Update cadence**: Version and price changes such as Seedance 2.6 / 3.0 are updated within 24 hours; check dates are stamped on every card and pricing table.
- **No fake codes**: No invented discount codes or fake countdowns. Every signup perk points to the destination's own official page.

**Affiliate disclosure (FTC):** Some outbound links on this site are affiliate links. If you sign up or purchase through them we may earn a commission, at no extra cost to you. The Recommended sort may place partner tools first; the Lowest price / Recently updated sorts, verification status, rates and Watch out notes stay independent.

Prices checked 2026-12-19 · Links checked 2026-12-19 · FX baseline 1 USD = 6.7 CNY · Listing is not an endorsement.

[About](https://aividcost.com/en/about) [Privacy](https://aividcost.com/en/privacy) [Disclaimer](https://aividcost.com/en/disclaimer) [Contact](https://aividcost.com/en/contact) [Submit](https://aividcost.com/en/submit)

Contact：[hello@aividcost.com](mailto:hello@aividcost.com) · [partners@aividcost.com](mailto:partners@aividcost.com)
