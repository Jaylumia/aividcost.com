---
title: "HappyWan API Pricing: Standard vs Prime $/s | aividcost"
canonical: https://aividcost.com/en/guides/happywan-pricing/
lang: en
checked: 2027-01-01
---

# HappyWan API Pricing (2027): Standard vs Prime Cost per Second

**Direct answer (Last checked: Jan 1, 2027):** HappyWan is Alibaba Cloud's hosted video API on Model Studio (Singapore). The **Standard** edition bills **$0.05/s at 480p, $0.10/s at 720p and $0.20/s at 1080p**; the **Prime** edition bills **$0.068/s, $0.14/s and $0.28/s**. Prime buys priority capacity and up to **45-second, 24fps** single takes. Input video is billed on both editions, and the Prime 1080p input rate is **$0.168/s** — below Standard's $0.20/s — so a long reference clip can make Prime the cheaper route. Official source: [Alibaba Cloud Model Studio model pricing](https://www.alibabacloud.com/help/en/model-studio/models) .

Last checked: Jan 1, 2027 · USD · $/sec · 1× & 2.5× retries

## Singapore API rates: Standard vs Prime (USD per second)

| Edition | 480p | 720p | 1080p | Max take | Billing basis |
| --- | --- | --- | --- | --- | --- |
| **HappyWan Standard** | $0.05/s | $0.10/s | $0.20/s | 45s at 24fps | Output seconds; input video billed separately |
| **HappyWan Prime** | $0.068/s | $0.14/s | $0.28/s | 45s at 24fps | Priority capacity; lower 1080p input rate |

Prime is **36% more** than Standard on 480p output, **40% more** on 720p and **40% more** on 1080p. There is no 720p surcharge hidden inside a 1080p request — pick the resolution explicitly. Rates above are the Singapore region list prices checked Jan 1, 2027; US East and Beijing regions publish separate regional rates, so confirm the live number in the Model Studio console before budgeting.

## What 5s, 10s, 30s and 45s HappyWan clips actually cost

HappyWan bills by output second, so a clip's cost is simply rate × duration. The table below gives the 1× ideal bill and the realistic **2.5× retry** bill for the four durations teams actually request. Only output seconds are counted here — see the input-video section for edit/extend jobs.

| Duration | Std 480p (1× / 2.5×) | Std 720p (1× / 2.5×) | Std 1080p (1× / 2.5×) | Prime 1080p (1× / 2.5×) |
| --- | --- | --- | --- | --- |
| **5s** | $0.25 / $0.63 | $0.50 / $1.25 | $1.00 / $2.50 | $1.40 / $3.50 |
| **10s** | $0.50 / $1.25 | $1.00 / $2.50 | $2.00 / $5.00 | $2.80 / $7.00 |
| **30s** | $1.50 / $3.75 | $3.00 / $7.50 | $6.00 / $15.00 | $8.40 / $21.00 |
| **45s (max take)** | $2.25 / $5.63 | $4.50 / $11.25 | $9.00 / $22.50 | $12.60 / $31.50 |

A 45-second 1080p Standard take is **$9.00** ideal and **$22.50** at 2.5× retries. Compare that with [Wan 3.0](https://aividcost.com/en/tools/tongyi-wanxiang/) (30s ceiling) before stitching clips: one 45s HappyWan take avoids the seam and the extra billed seconds of a 30s + 15s two-take edit.

## Input-video billing: when Prime is actually cheaper

This is the non-obvious part of HappyWan pricing. On edit and extend jobs the **input video is billed per second** at the same resolution rate as output on Standard. Prime uses a lower 1080p input rate of **$0.168/s**, while its 1080p output rate is $0.28/s. Standard charges $0.20/s for both input and output at 1080p.

| 1080p job | Standard | Prime | Cheaper |
| --- | --- | --- | --- |
| **5s output, no input** | 5 × $0.20 = $1.00 | 5 × $0.28 = $1.40 | Standard by $0.40 |
| **15s input + 5s output** | 20 × $0.20 = $4.00 | 15 × $0.168 + 5 × $0.28 = $3.92 | Prime by $0.08 |
| **20s input + 5s output** | 25 × $0.20 = $5.00 | 20 × $0.168 + 5 × $0.28 = $4.76 | Prime by $0.24 |
| **30s input + 5s output** | 35 × $0.20 = $7.00 | 30 × $0.168 + 5 × $0.28 = $6.44 | Prime by $0.56 |

**The crossover is 12.5 seconds of 1080p reference video when extending by 5 seconds.** Solve 0.168I + 5 × 0.28 < 0.20(I + 5): the inequality holds for I > 12.5s. If your reference clip is at least 15s and you only extend by 5s, Prime wins despite its higher output rate. Shortening the reference or extending longer flips the result back to Standard — run the arithmetic on your own durations.

## Direct API vs aggregator routing (WaveSpeedAI, getimg.ai)

The direct Model Studio API is the reference price, but it needs a cloud account, a key and code. If you want one balance across HappyWan, Wan 3.0, Seedance and Kling, these approved partners (affiliate links) expose multi-model routes:

| Route | Published rate | What you get | Free-tier label |
| --- | --- | --- | --- |
| **[WaveSpeedAI](https://wavespeed.ai/?ref=zhe)** | HappyWan $0.0475/s; Wan 3.0 $0.045/s; Seedance 2.6 Flash $0.072/s | Pay-per-second API across Wan-family, MAGI and Seedance models; no subscription | No API access (paid metered API); free tools without sign-up |
| **[getimg.ai](https://refer.getimg.ai/zhe-li)** | Entry $15/mo (selected models); Core $35/mo (all models) | Web workbench with Veo 3.1, Kling, Seedance, Wan and MiniMax H3 in one credit pool | Trial only (free trial credits) |
| **Alibaba Cloud Model Studio (direct)** | Standard $0.05 / $0.10 / $0.20 per second | Official HappyWan endpoint, 45s / 24fps, regional rate cards, 30s of free generation for 90 days on new accounts | Trial only (one-off free seconds) |

WaveSpeedAI's published HappyWan route is $0.0475/s, marginally below the direct Standard 480p rate of $0.05/s, but its rate card does not restate the resolution tier — confirm the live tier in its console before treating it as a like-for-like discount. Aggregator web studios add a subscription or credit markup over raw per-second API pricing; the trade-off is a UI and one bill rather than a lower unit rate.

## Free tiers and API availability

**Free-tier labels used on this site:** **Free web generation** = free generations inside the web app (usually with daily limits); **Free monthly credits** = recurring free credit grant each month; **Free API tier** = metered developer calls at $0; **Trial only** = one-off trial credits or a time-limited trial, no ongoing free allowance; **No API access** = no public developer API on any listed tier. Paid commercial rights are checked separately from free generation.

| Provider | Free-tier label | What you actually get | Commercial use |
| --- | --- | --- | --- |
| **Alibaba Cloud Model Studio (HappyWan)** | Trial only | 30 seconds of free generation valid 90 days for new accounts; after that every output second is billed | Paid API calls; confirm output terms |
| **WaveSpeedAI** | No API access | Paid per-second API with no recurring free credit pool; some free browser tools without sign-up | Paid usage |
| **getimg.ai** | Trial only | Free trial credits to test the web workbench | Paid plans |
| **Alibaba Cloud (China region)** | Trial only | Separate CNY regional rate card; free quota follows the regional console | Paid usage / regional terms |

## When HappyWan is (and is not) the right pick

- **Pick Standard 480p ($0.05/s) for drafts and high-volume batch tests.** A 45s take is $2.25; ten losing concepts at 2.5× retries still cost under $6.
- **Pick Standard 1080p ($0.20/s) for shipping 45s masters.** It is the lowest 1080p rate with the full 45s / 24fps ceiling, and $9.00 for one ideal 45s take.
- **Pick Prime when you extend long 1080p references.** The $0.168/s input rate beats Standard's $0.20/s once the reference exceeds 12.5s for a 5s extension.
- **Do not pick HappyWan for a no-code editor or a timeline.** It is an API; for a web UI compare [Canva video alternatives](https://aividcost.com/en/alternatives/canva-video/) or a multi-model studio such as [getimg.ai](https://refer.getimg.ai/zhe-li) .
- **Do not pick HappyWan for open-weights or on-prem inference.** It is a hosted API. If you need deployable weights or private deployment, see the [Wan 3.0 & HappyWan tool profile](https://aividcost.com/en/tools/tongyi-wanxiang/) and confirm the licensing directly.
- **Do not compare a Flow-style credit allowance with a $/s rate.** Subscription credits and per-second API calls are different units; convert one to the other before drawing a conclusion.

## FAQ

#### How much does the HappyWan API cost per second?

On Alibaba Cloud Model Studio in Singapore (checked Jan 1, 2027): Standard is $0.05/s at 480p, $0.10/s at 720p and $0.20/s at 1080p; Prime is $0.068/s, $0.14/s and $0.28/s. US East and Beijing publish separate regional rates.

#### How much does a 45-second HappyWan video cost?

At the 45s maximum take: Standard 480p $2.25, 720p $4.50, 1080p $9.00; Prime 1080p $12.60. Multiply by 2.5 for a realistic retry budget — $22.50 on Standard 1080p.

#### Is HappyWan Prime cheaper than Standard?

Not for plain generation: Prime is 36–40% more per output second. It becomes cheaper on 1080p edit/extend jobs because its input-video rate is $0.168/s versus Standard's $0.20/s. For a 5s extension the crossover is 12.5s of reference video; at 15s input Prime costs $3.92 versus $4.00 on Standard.

#### Is input video billed on HappyWan?

Yes. On edit and extension jobs the input video is billed per second at the output resolution rate. Standard 1080p charges $0.20/s for both; Prime 1080p charges $0.168/s for input and $0.28/s for output. Audio and image references are handled separately from video input.

#### How long can a single HappyWan generation be?

Up to 45 seconds at 24fps on the Prime edition, which is the main reason to choose HappyWan over Wan 3.0's 30s ceiling. Longer deliverables need multiple takes stitched together.

#### Is there a free tier or free API for HappyWan?

No permanent free API tier. New Model Studio accounts get 30 seconds of free generation valid for 90 days (Trial only), after which every output second is billed. WaveSpeedAI and getimg.ai offer metered or trial access through their own routes.

#### Is HappyWan cheaper through WaveSpeedAI?

For raw per-second calls WaveSpeedAI publishes HappyWan at $0.0475/s, slightly below the direct Standard 480p rate of $0.05/s, but the tier is not restated on its rate card. Ask for the live resolution tier in the console before assuming a like-for-like saving; subscription-based studios generally add a markup.

#### Does HappyWan have open weights or a public video API for no-code teams?

It is a hosted API on Alibaba Cloud Model Studio, not an open-weights download. There is a public developer API, but no no-code timeline editor; for that, use a web studio or a template-based tool and compare the Canva video alternatives guide.

## Official pricing pages & sources

- [Alibaba Cloud Model Studio model pricing](https://www.alibabacloud.com/help/en/model-studio/models) — HappyWan Standard / Prime per-second rates, 45s / 24fps ceiling, input-video billing and regional rate cards
- [Wan 3.0 & HappyWan tool profile](https://aividcost.com/en/tools/tongyi-wanxiang/) — Model comparison, 30s vs 45s ceiling and Singapore standard rates
- [wavespeed.ai](https://wavespeed.ai/?ref=zhe) — Published per-second route rates for HappyWan, Wan 3.0 and Seedance 2.6 Flash
- [getimg.ai pricing](https://getimg.ai/pricing) — Entry $15/mo and Core $35/mo all-model access

**Last checked: Jan 1, 2027.** API rates and subscription limits change without notice; confirm the live numbers on the official pricing pages listed above before committing budget.

## Related guides

[Wan 3.0 & HappyWan tool profile](https://aividcost.com/en/tools/tongyi-wanxiang/) [Veo 3.1 pricing: Lite vs Fast](https://aividcost.com/en/guides/veo-3-1-pricing/) [fal.ai vs Replicate API price test](https://aividcost.com/en/compare/fal-ai-vs-replicate/) [Seedance 2.6 pricing](https://aividcost.com/en/seedance/2-6/) [Canva alternatives for AI video](https://aividcost.com/en/alternatives/canva-video/) [Full AI video pricing table](https://aividcost.com/en/pricing)

- **Independent checks**: Pricing and free tiers are checked against official pages. Links carry three states: Verified / Unchecked / Pending. Ranking is not for sale.
- **Update cadence**: Version and price changes such as Seedance 2.6 / 3.0 are updated within 24 hours; check dates are stamped on every card and pricing table.
- **No fake codes**: No invented discount codes or fake countdowns. Every signup perk points to the destination's own official page.

**Affiliate disclosure (FTC):** Some outbound links on this site are affiliate links. If you sign up or purchase through them we may earn a commission, at no extra cost to you. The Recommended sort may place partner tools first; the Lowest price / Recently updated sorts, verification status, rates and Watch out notes stay independent.

Prices checked 2026-12-19 · Links checked 2026-12-19 · FX baseline 1 USD = 6.7 CNY · Listing is not an endorsement.

[About](https://aividcost.com/en/about) [Privacy](https://aividcost.com/en/privacy) [Disclaimer](https://aividcost.com/en/disclaimer) [Contact](https://aividcost.com/en/contact) [Submit](https://aividcost.com/en/submit)

Contact：[hello@aividcost.com](mailto:hello@aividcost.com) · [partners@aividcost.com](mailto:partners@aividcost.com)
