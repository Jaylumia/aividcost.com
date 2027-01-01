---
title: "MiniMax H3 & Hailuo 2.3 Pricing: $/sec & Per Clip | aividcost"
canonical: https://aividcost.com/en/tools/hailuo-ai/
lang: en
checked: 2027-01-01
---

# MiniMax H3 & Hailuo 2.3 Pricing (2026): Cost per Second, per Clip and Input Billing

MiniMax splits its video line in two: the H3 family bills per output second on the API (H3 768p $0.08/s and 2K $0.13/s; H3-Max 480p $0.05/s; H3-Lite 480p $0.025/s and 768p $0.04/s), while Hailuo 2.3 / 2.3 Fast bills per clip (2.3 Fast 768p: $0.19 for 6s, $0.32 for 10s). On the input side the first five reference images are free, audio input is free, and video input is billed at the same per-second rate as the output resolution. China app membership uses a separate CNY-denominated shell plan; do not mix it with these USD API rates. Checked 2027-01-01.

**Direct answer:**Hailuo AI starts at $9.99/mo; free tier: Daily free quota + starter credit pack; best for dialogue (checked 2027-01-01).

Video Generation Models · MiniMax · Price From $9.99/mo · Verified · Checked 2027-01-01

- **Pricing**: From $9.99/mo
- **Free tier**: Daily free quota + starter credit pack
- **Best for**: Dialogue
- **Not for**: Projects needing a longer single take or a free permanent API tier

## MiniMax H3 family API rates (USD per second)

| Model | 480p | 768p | 2K | Notes |
| --- | --- | --- | --- | --- |
| **H3** | — | $0.08/s | $0.13/s | Native dual-channel stereo audio; H3 is open-sourced |
| **H3-Max** | $0.05/s | — | — | Higher-quality tier; only a 480p rate is published |
| **H3-Lite** | $0.025/s | $0.04/s | — | Lowest unit rate; drafts and batch tests |

Per-second rates count output seconds only; add the video-input charge described in the input-billing section. Checked 2027-01-01; confirm live rates and regional currency on the official MiniMax platform page.

## Hailuo 2.3 / 2.3 Fast per-clip pricing

| Model / spec | 6s clip | 10s clip | Billing basis |
| --- | --- | --- | --- |
| **Hailuo 2.3 Fast (768p)** | $0.19 | $0.32 | Priced per clip, not a linear $/sec conversion |

**Hailuo 2.3 (standard)** Check the official rate card Same per-clip product line; no published unit price confirmed here for a like-for-like row

The 6s $0.19 and 10s $0.32 quotes are not one flat rate: about $0.0317/s and $0.032/s respectively, rounded per clip. Do not divide the 10s price by ten and extrapolate unpublished durations.

## Input billing rules (H3 family)

- ****Reference images****: The first five reference images are free; extras follow the official input rate card
- ****Audio input****: Audio input is free
- ****Video input****: Billed at the same per-second rate as the output resolution: edit / extend jobs pay for both input video seconds and output seconds

Example: extending a 10s input video by 5s at H3 768p ($0.08/s) bills (10 + 5) × $0.08 = **$1.20**, with the first five reference images and audio input free. This is the line most often missed when comparing H3 against the [HappyWan Prime input rate](https://aividcost.com/en/guides/happywan-pricing/) .

## H3 family vs Hailuo 2.3: which to pick

| Need | Pick | Why |
| --- | --- | --- |
| Batch drafts with a controllable unit rate | H3-Lite 480p $0.025/s | Lowest rate in the family; a 10s output is $0.25 |
| 768p delivery with native audio | H3 768p $0.08/s | Native stereo audio and picture in one pass; 10s is $0.80 |
| 2K delivery | H3 2K $0.13/s | The only published 2K rate in the H3 family |
| Fixed 6s / 10s social clips | Hailuo 2.3 Fast | $0.19 / $0.32 per clip; the budget is fixed up front |

## Hailuo AI in detail

hailuoai.com. H3 launched Jul 31, 2026 and was open-sourced in August; text, image, video and audio share one context, so character, background, line or voice can be changed in plain language. H3 family API rates (USD per output second): H3 768p $0.08/s and 2K $0.13/s; H3-Max 480p $0.05/s; H3-Lite 480p $0.025/s and 768p $0.04/s. Hailuo 2.3 Fast bills per clip (768p 6s $0.19, 10s $0.32), not a linear $/s rate. Input rules: first five reference images free, audio input free, video input billed at the output resolution's per-second rate. Global plans (USD): Standard $9.99/mo, Pro $34.99, Master $79.99, Ultra $124.99, Max $199.99; the China app uses a separate shell-based plan (Basic ~$15.7/mo list, promo ~$8.2 for 1,000 shells; Standard ~$57.5; Master ~$119.3 at FX 1 USD = 6.7 CNY). Checked 2027-01-01.

Hailuo AI sits in the "Video Generation Models" layer: Dialogue, voice and lip-sync together; stylized mood pieces; per-second API budgeting. If your need is "Projects needing a longer single take or a free permanent API tier", it is not the right fit.

## Key specs

- **Vendor**: **MiniMax**
- **Layer**: Video Generation Models
- **Strength**: high-motion action and native stereo audio
- **Models / capability**: MiniMax H3 / H3-Max / H3-Lite (H3 open-sourced); Hailuo 2.3 / 2.3 Fast
- **Length / cap**: 4–15s / 24fps (H3); 6s and 10s clips (2.3 Fast)
- **Consistency / control**: 12 references · native dual-channel stereo · lip-sync · first 5 reference images free · audio input free
- **Pricing**: Global: Standard $9.99 · Pro $34.99 · Master $79.99 · Ultra $124.99 · Max $199.99 per month (China app bills in shells from ~$15.7/mo list) / H3 API: 768p $0.08/s · 2K $0.13/s; H3-Max 480p $0.05/s; H3-Lite 480p $0.025/s · 768p $0.04/s / Hailuo 2.3 Fast (768p): $0.19 per 6s clip · $0.32 per 10s clip; first 5 reference images and audio input free, video input billed at the output $/s
- **Free tier**: Daily free quota + starter credit pack
- **Best for**: Dialogue, voice and lip-sync together; stylized mood pieces; per-second API budgeting
- **Not for**: Projects needing a longer single take or a free permanent API tier
- **Official site**: hailuoai.com
- **Last checked**: 2027-01-01

[Visit official site ↗](https://hailuoai.com) [Compare per-second cost →](https://aividcost.com/en/pricing)

## Same category

[Jimeng (Dreamina)](https://aividcost.com/en/tools/jimeng/) [Kling AI](https://aividcost.com/en/tools/kling-ai/) [Zhipu Qingying](https://aividcost.com/en/tools/zhipu-qingying/) [Tongyi Wanxiang](https://aividcost.com/en/tools/tongyi-wanxiang/) [Vidu](https://aividcost.com/en/tools/vidu/) [PixVerse](https://aividcost.com/en/tools/pixverse/) [SkyReels](https://aividcost.com/en/tools/skyreels/) [Runway](https://aividcost.com/en/tools/runway/) [Higgsfield](https://aividcost.com/en/tools/higgsfield/) [WaveSpeedAI](https://aividcost.com/en/tools/wavespeed-ai/) [OpenArt](https://aividcost.com/en/tools/openart/) [getimg.ai](https://aividcost.com/en/tools/getimg-ai/) [All Video Generation Models →](https://aividcost.com/en/category/models)

## FAQ

#### How much does the MiniMax H3 API cost per second?

H3 is $0.08/s at 768p and $0.13/s at 2K; H3-Max is $0.05/s at 480p; H3-Lite is $0.025/s at 480p and $0.04/s at 768p. Rates count output seconds, with video input charged on top at the same per-second rate. Checked 2027-01-01.

#### How much does a 6-second Hailuo 2.3 Fast clip cost?

At 768p a 6s clip is $0.19 and a 10s clip is $0.32, billed per clip rather than as a linear $/sec rate. No published unit price for the standard Hailuo 2.3 tier was confirmed here, so check the official rate card.

#### Are the first five reference images free on MiniMax H3?

Yes. The first five reference images are free and audio input is free. Video input is billed at the output resolution's per-second rate, so edit and extend jobs pay for both sides of the timeline.

#### How is video input billed on MiniMax H3?

At the same per-second rate as the output resolution. For example, extending a 10s input by 5s at H3 768p ($0.08/s) costs (10 + 5) × $0.08 = $1.20.

#### Is MiniMax H3 billed the same way as Hailuo 2.3?

No. The H3 family uses per-second API billing; Hailuo 2.3 / 2.3 Fast uses per-clip billing. The China app also runs a separate CNY-denominated shell membership, which is not interchangeable with the USD API rates.

#### Does MiniMax H3 have a free API tier?

No permanent free API tier is published; usage is billed per second or per clip. The China web app offers a daily free quota and a starter credit pack, which are separate from the developer API.

#### How much does Hailuo AI cost?

Global: Standard $9.99 · Pro $34.99 · Master $79.99 · Ultra $124.99 · Max $199.99 per month (China app bills in shells from ~$15.7/mo list) H3 API: 768p $0.08/s · 2K $0.13/s; H3-Max 480p $0.05/s; H3-Lite 480p $0.025/s · 768p $0.04/s Hailuo 2.3 Fast (768p): $0.19 per 6s clip · $0.32 per 10s clip; first 5 reference images and audio input free, video input billed at the output $/s. Free tier: Daily free quota + starter credit pack. (checked 2027-01-01)

#### Can I use Hailuo AI commercially on the free tier?

The free tier (Daily free quota + starter credit pack) is capped, watermarked or preview-only in practice; confirm commercial terms on the official site or upgrade to a paid plan. (checked 2027-01-01)

#### How much can I use Hailuo AI for free?

Free allowance: Daily free quota + starter credit pack. Checked 2026-12-19.

#### Does Hailuo AI have a public API, and how is it billed?

Public details: H3 API: 768p $0.08/s · 2K $0.13/s; MiniMax H3 / H3-Max / H3-Lite API from $0.025/s, Hailuo 2.3 Fast per-clip video. Confirm volume tiers and billing on the vendor's developer page (checked 2027-01-01).

#### What should I watch out for with Hailuo AI?

Audio is a relative weak spot; video input is billed at the output resolution per-second rate (checked 2027-01-01)

#### What is Hailuo AI best for, and what is it not for?

Best for: Dialogue, voice and lip-sync together; stylized mood pieces; per-second API budgeting. Not for: Projects needing a longer single take or a free permanent API tier.

- **Independent checks**: Pricing and free tiers are checked against official pages. Links carry three states: Verified / Unchecked / Pending. Ranking is not for sale.
- **Update cadence**: Version and price changes such as Seedance 2.6 / 3.0 are updated within 24 hours; check dates are stamped on every card and pricing table.
- **No fake codes**: No invented discount codes or fake countdowns. Every signup perk points to the destination's own official page.

**Affiliate disclosure (FTC):** Some outbound links on this site are affiliate links. If you sign up or purchase through them we may earn a commission, at no extra cost to you. The Recommended sort may place partner tools first; the Lowest price / Recently updated sorts, verification status, rates and Watch out notes stay independent.

Compiled from official announcements, public reporting and third-party reviews; last checked 2027-01-01. Prices change — verify on the official site. Listing is not endorsement. [Privacy](https://aividcost.com/en/privacy) · [Disclaimer](https://aividcost.com/en/disclaimer)

Contact：[hello@aividcost.com](mailto:hello@aividcost.com) · [partners@aividcost.com](mailto:partners@aividcost.com) · [Pricing](https://aividcost.com/en/pricing)
