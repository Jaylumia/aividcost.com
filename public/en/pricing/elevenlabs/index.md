---
title: "ElevenLabs Pricing 2026: Plans, Credits, Cost per 1,000 Characters & API | aividcost"
canonical: https://aividcost.com/en/pricing/elevenlabs/
lang: en
checked: 2026-12-19
---

# ElevenLabs Pricing (2026): Plans, Credits and Cost per 1,000 Characters

**Direct answer:** ElevenLabs starts at **Free** (10,000 credits/month, non-commercial) and **Starter $6/mo** — $5/mo when billed yearly ($60/year) — which includes 30,000 credits and a commercial licence covering ElevenLabs Music commercial use. **Creator** is $22/mo (121,000 credits, professional voice cloning), **Pro** $99/mo (600,000), **Scale** $299/mo (1.8M) and **Business** $990/mo (6M). On the API, Flash/Turbo and v4 Turbo cost **$0.04 per 1,000 characters**, while v2 Multilingual, v3 and v4 cost **$0.08**; ElevenLabs Music is **$0.15/min**. Effective subscription cost is about **$0.17–$0.20 per 1,000 characters** and $0.18–$0.20/min.

Last checked: Dec 21, 2026 · USD · TTS & voice

## ElevenLabs plans at a glance (checked Dec 21, 2026)

| Plan | Monthly price | Annual effective price | Credits / month | Approx. minutes (≈1,000 chars/min) | Effective cost per 1,000 chars | Commercial use | Key unlocks |
| --- | --- | --- | --- | --- | --- | --- | --- |
| **Free** | $0 | — | 10,000 | ~10 min | — | No (non-commercial) | Basic TTS, voice design, 3 Studio projects, 11 seats |
| **Starter** | $6/mo | $5/mo ($60/yr) | 30,000 | ~30 min | $0.20 ($0.17 annual) | Yes — incl. Music commercial use | Instant Voice Cloning, dubbing, 20 Studio projects, commercial licence |
| **Creator** | $22/mo | $18.33/mo ($220/yr) | 121,000 | ~121 min | $0.18 ($0.15 annual) | Yes | Professional Voice Cloning, additional credits |
| **Pro** | $99/mo | $82.50/mo ($990/yr) | 600,000 | ~600 min | $0.165 | Yes | 44.1kHz PCM API output, 192kbps audio quality |
| **Scale** | $299/mo | $249.17/mo ($2,990/yr) | 1,800,000 | ~1,800 min | $0.166 | Yes | 660 custom voice slots, service-account API keys, 3 professional clones |
| **Business** | $990/mo | $825/mo ($9,900/yr) | 6,000,000 | ~6,000 min | $0.165 | Yes | Low-latency TTS as low as 5¢/min, 10 professional clones |

Effective per-1,000-character cost = monthly plan price ÷ included credits × 1,000. ElevenLabs' own plan comparison page prices ~30k credits as ~30 minutes of audio, so 1,000 characters ≈ 1 minute. **Enterprise** is custom-priced (DPA/SLA, BAA, SSO, custom concurrency). Annual column prices are the effective monthly rates shown on the official page when billed yearly (2 months free).

**Free-tier labels used on this site:** **Free web generation** = free generations inside the web app (usually with daily limits); **Free monthly credits** = recurring free credit grant each month; **Free API tier** = free quota available through the public API; **Trial only** = one-off trial or preview credits, not recurring; **No API access** = no free API access — paid API only.

## ElevenLabs API pricing: Flash/Turbo vs Multilingual (per 1,000 characters)

| Model / endpoint | Price per 1,000 characters | Approx. per minute | Best for / limits |
| --- | --- | --- | --- |
| **v4 (Text to Speech)** | $0.08 | ~$0.08/min | Newest, most emotive model; 90+ languages; audio tags |
| **v4 Turbo** | $0.04 | ~$0.04/min | Realtime & agents; ~100ms latency; 90+ languages |
| **v3** | $0.08 | ~$0.08/min | Dramatic performances; 70+ languages; 5,000-character limit; multi-speaker dialogue |
| **v3 Conversational** | $0.04 | ~$0.04/min | Low-latency conversational TTS (~280ms); audio tags |
| **v2 Multilingual** | $0.08 | ~$0.08/min | Long-form, consistent quality; 29 languages; 10,000-character limit |
| **Flash / Turbo** | $0.04 | ~$0.04/min | Ultra-low latency (~75ms); 32 languages; 40,000-character limit |
| **Music** | $0.15 / minute | $0.15/min | Text-to-music, up to 5 minutes per track; commercial licensing confirmed on Starter+ plans |
| **Dubbing v1** | $0.33/min with watermark · $0.50/min without | per minute | Automatic video dubbing; 29 languages |
| **Dubbing v2.5 / v2** | $2.20 / minute | per minute | Voice- and emotion-preserving dubbing; 92 languages |

API prices come from ElevenLabs' API pricing page checked Dec 21, 2026. Per-minute TTS approximations assume ~1,000 characters per minute (about 150 English words with spaces). Chinese narration is shorter per minute (~240 characters), so a per-character model costs roughly one-quarter as much per minute in Chinese while still being billed per character.

## Credits, overage and what one character costs in practice

- **Credit rule of thumb:** standard TTS models consume 1 credit per character, while Flash/Turbo-class models cost $0.04 vs $0.08 per 1,000 characters on the API list — effectively half the credit burn per character. Check the live usage meter in your workspace before forecasting.
- **Subscription vs API:** at Starter, 30,000 credits for $6 works out to **$0.20 per 1,000 characters**; at Pro, 600,000 credits for $99 is **$0.165 per 1,000 characters**. The pay-as-you-go API at $0.04–$0.08 per 1,000 characters is cheaper per character for occasional users, while subscriptions also include Studio projects, dubbing, voice cloning and other products.
- **Overage:** once monthly credits run out, extra usage is billed per credit; the official plan comparison lists extra-minute rates around **$0.20/min on Starter and ~$0.17/min on Pro and above**. Unused subscription credits reset each billing cycle — do not buy a tier larger than your monthly production.
- **Voice generation and cloning thresholds:** Instant Voice Cloning starts on **Starter ($6/mo)**; Professional Voice Cloning starts on **Creator ($22/mo)**; Scale adds 660 custom voice slots and 3 professional voice clones; Business adds 10 professional clones.
- **Commercial and licensing boundary:** Free is non-commercial. **Starter unlocks the commercial licence** for normal commercial projects and ElevenLabs Music commercial use. Pro adds 44.1kHz PCM API output and 192kbps audio quality. For broadcast, film/TV distribution or resale of voices at scale, confirm the licence scope and enterprise terms with ElevenLabs directly.

## Example monthly bills: 30, 120 and 500 minutes of audio

| Workload (≈1,000 chars/min) | Starter | Creator | Pro | API v4 Turbo ($0.04/1k) | API v4 / v3 ($0.08/1k) |
| --- | --- | --- | --- | --- | --- |
| **30 min (30k chars)** | $6 (included) | $22 (included) | $99 (included) | $1.20 | $2.40 |
| **120 min (120k chars)** | $6 + 90 extra min ≈ $24 | $22 (included 121k) | $99 (included) | $4.80 | $9.60 |
| **500 min (500k chars)** | ~$100 (30k + 470 extra × $0.20) | ~$90 (121k + 379 extra × $0.18) | $99 (600k included) | $20.00 | $40.00 |

Extra-minute rates are from the official plan comparison table ($0.20 Starter, $0.18 Creator, $0.17 Pro+). At 500 minutes, Creator overage totals about $90.22 (121k included + 379 extra minutes × $0.18 + $22) — slightly below Pro at $99; the crossover sits a little above 580 extra minutes. API pay-as-you-go is far cheaper for pure TTS because subscriptions bundle Studio, dubbing and cloning.

## Is ElevenLabs the best paid text to speech platform?

For **voice quality, multilingual expressiveness and voice cloning**, ElevenLabs remains the reference standard in 2026: 90+ languages on v4, 44.1kHz PCM on Pro+, instant cloning at $6/mo and professional cloning at $22/mo. If your workload is pure high-volume realtime TTS and you do not need Studio or dubbing, the API at **$0.04 per 1,000 characters (Flash/Turbo, v4 Turbo)** is competitive with Cartesia ($5/mo, ~$0.038/min) and Fish Audio ($0.015 per 1,000 English characters, $0.045 for Chinese). For a full multi-vendor cost-per-1,000-characters table, see [cheapest TTS API comparison](https://aividcost.com/en/pricing/tts-api/) .

## FAQ

#### How much does ElevenLabs cost?

Starter is $6/mo ($5/mo when billed yearly, $60/year) for 30,000 credits and a commercial licence. Creator is $22/mo (121,000 credits), Pro $99/mo (600,000), Scale $299/mo (1.8M) and Business $990/mo (6M). Free includes 10,000 credits/month for non-commercial use.

#### Is there a free tier on ElevenLabs?

Yes — Free monthly credits: 10,000 credits per month, non-commercial only, with limited features. Paid plans start at $6/mo. Checked Dec 21, 2026.

#### How much does ElevenLabs cost per 1,000 characters?

Subscriptions work out to $0.20 per 1,000 characters on Starter ($0.17 annual), $0.18 on Creator ($0.15 annual) and about $0.165-$0.166 on Pro, Scale and Business. The API is billed separately: $0.04 per 1,000 characters on Flash/Turbo and v4 Turbo, and $0.08 on v2 Multilingual, v3 and v4.

#### Which ElevenLabs plan includes commercial use?

Starter and above include the commercial licence, including commercial use of ElevenLabs Music. Free is non-commercial. Pro adds 44.1kHz PCM API output and 192kbps audio quality.

#### How much does ElevenLabs Music cost?

ElevenLabs Music API is $0.15 per minute, with tracks up to 5 minutes. Commercial Music use is included on Starter and higher plans; Free is non-commercial.

#### Is there a cheaper ElevenLabs alternative?

Yes. Fish Audio s2-pro costs $15 per 1M UTF-8 bytes ($0.015 per 1,000 English characters, $0.045 per 1,000 Chinese characters), while Cartesia starts at $5/mo for 100k credits (~133 minutes) with sub-90ms latency. See ElevenLabs alternatives for the full comparison.

## Official pricing pages & sources

- [ElevenLabs — Plans & pricing](https://elevenlabs.io/pricing) — Plan prices, credits, commercial rights, cloning limits
- [ElevenLabs — API pricing](https://elevenlabs.io/pricing/api) — Per-1,000-character API rates, Music $0.15/min

**Last checked: Dec 21, 2026.** Figures may change; verify on the official pricing pages linked above before purchasing.

## Related guides

[Cheapest TTS API comparison](https://aividcost.com/en/pricing/tts-api/) [ElevenLabs alternatives](https://aividcost.com/en/alternatives/elevenlabs/) [ElevenLabs tool profile](https://aividcost.com/en/tools/elevenlabs/) [AI music generator pricing](https://aividcost.com/en/pricing/ai-music/)

**Last checked: Dec 21, 2026.** This page is part of aividcost's audio pricing series. FX baseline for reference only: 1 USD = 6.7 CNY; AIVA EUR figures use a reference 1 EUR ≈ 1.08 USD. Nothing here is purchase advice — confirm current prices and licence terms on the official sites.

- **Independent checks**: Pricing and free tiers are checked against official pages. Links carry three states: Verified / Unchecked / Pending. Ranking is not for sale.
- **Update cadence**: Version and price changes such as Seedance 2.6 / 3.0 are updated within 24 hours; check dates are stamped on every card and pricing table.
- **No fake codes**: No invented discount codes or fake countdowns. Every signup perk points to the destination's own official page.

**Affiliate disclosure (FTC):** Some outbound links on this site are affiliate links. If you sign up or purchase through them we may earn a commission, at no extra cost to you. The Recommended sort may place partner tools first; the Lowest price / Recently updated sorts, verification status, rates and Watch out notes stay independent.

Prices checked 2026-12-19 · Links checked 2026-12-19 · FX baseline 1 USD = 6.7 CNY · Listing is not an endorsement.

[About](https://aividcost.com/en/about) [Privacy](https://aividcost.com/en/privacy) [Disclaimer](https://aividcost.com/en/disclaimer) [Contact](https://aividcost.com/en/contact) [Submit](https://aividcost.com/en/submit)

Contact：[hello@aividcost.com](mailto:hello@aividcost.com) · [partners@aividcost.com](mailto:partners@aividcost.com)
