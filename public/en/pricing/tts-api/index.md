---
title: "Cheapest TTS API 2026: Cost per 1,000 Characters | aividcost"
canonical: https://aividcost.com/en/pricing/tts-api/
lang: en
checked: 2026-12-31
---

# Cheapest TTS API (2026): Cost per 1,000 Characters and per Minute

**Direct answer:** For English, **Fish Audio s2-pro** is the cheapest metered TTS API at **$15 per 1M UTF-8 bytes = $0.015 per 1,000 English characters** (~$0.011/min at 750 chars/min). For **Chinese**, each character is 3 UTF-8 bytes, so Fish Audio becomes **$0.045 per 1,000 Chinese characters** — almost 3× more — and the cheapest per-character options become **ElevenLabs Flash/Turbo or v4 Turbo at $0.04 per 1,000 characters**, then **Cartesia at ~$0.05 per 1,000 credits** and **MiniMax Audio Turbo at $0.06 per 1,000 characters** ($60 per 1M chars). Murf AI lists the lowest API headline at **$0.01-$0.03 per 1,000 characters**, but its free tier is a 10-minute trial only.

Last checked: Dec 31, 2026 · USD · TTS & voice

## Cheapest TTS API comparison: per 1,000 characters and per minute

- Provider (model) | Subscription entry | API per 1,000 chars | Per 1,000 Chinese chars | Per minute — English (~750 chars) | Per minute — Chinese (~240 chars) | Free tier type | Streaming | Commercial use | Card required | Free permanent?
- **[Fish Audio](https://aividcost.com/en/tools/fish-audio/) (s2-pro)** | Plus $15/mo (annual $11; ~200 min) | $0.015 (=$15/M UTF-8 bytes) | $0.045 (3 bytes/char) | ~$0.011 | ~$0.011 (240 chars × 3 bytes) | Free monthly credits (8,000 credits/mo, ~7 min) | Yes | Free tier lists commercial use (confirm) | Paid only | Yes (8,000/month)
- **[ElevenLabs](https://aividcost.com/en/tools/elevenlabs/) (Flash/Turbo · v4 Turbo · v2/v3/v4)** | Starter $6/mo (30k credits) | $0.04 (Flash/Turbo, v4 Turbo) · $0.08 (v2/v3/v4) | $0.04–$0.08 (billed per character, not bytes) | ~$0.03–$0.06 | ~$0.010–$0.019 | Free monthly credits (10k/mo, non-commercial) | Yes | From Starter ($6/mo) | No (paid billing needs card) | Yes (10k/month, non-commercial)
- **[Cartesia](https://aividcost.com/en/tools/cartesia/) (Sonic 3.6)** | Pro $5/mo (100k credits ≈ 133 min) | ~$0.05 per 1,000 credits | ~$0.05 per 1,000 chars (no byte surcharge) | ~$0.038 | ~$0.012 | Free monthly credits (20k ≈ 27 min; non-commercial, no cloning) | Yes — Paid plans; Free non-commercialNo for FreeYes (20k/month, non-commercial)
- **[MiniMax Audio](https://aividcost.com/en/tools/minimax-audio/) (API Turbo · HD)** | Starter $5/mo (100k credits); Creator $17/mo (annual $13, 330k) | $0.06 Turbo ($60/M) · $0.10 HD ($100/M) | $0.06–$0.10 per 1,000 chars | ~$0.045 Turbo · ~$0.075 HD | ~$0.014 · ~$0.024 | Trial only (10,000 credits ≈ 12 min HD / ~33 songs) | Yes | Paid plans/API; free-period songs marked commercial-use | No for free credits | No (one-off credits)
- **[Murf AI](https://aividcost.com/en/tools/murf-ai/) API** | Creator $19/mo ($228/yr; 24 h/yr) | $0.01–$0.03 (includes $10 API trial) | $0.01–$0.03 per 1,000 chars | ~$0.008–$0.023 | ~$0.002–$0.007 | Trial only (Free 10 min total; no download, no commercial) | API generation (no realtime focus) | Paid plans only; Free no commercial | Paid yearly billing | No (10 min total)
- **[Speechify Studio](https://aividcost.com/en/tools/speechify-studio/)** | $100/yr Starter (86,400 credits) · $300/yr Creator (345,600) | Not published (annual credit pool) | Not published | Not published (credit-to-minute rate not on pricing page) | Not published | Trial only (Free 600 credits) | Not published | Starter includes commercial use, voiceover and dubbing | Annual billing only | No (600 trial credits)

**Conversions and assumptions:** English = 750 characters/min (~150 words with spaces); Chinese = 240 characters/min. Fish Audio bills UTF-8 bytes ($15 per 1,000,000 bytes → $0.015 per 1,000 bytes); ASCII text is 1 byte per character, Chinese is 3 bytes per character. ElevenLabs' API page lists $0.04 per 1,000 characters for Flash/Turbo and v4 Turbo, $0.08 for v2/v3/v4. Cartesia Pro is $5 for 100,000 credits, quoted by Cartesia as ≈133 minutes → $0.0376/min. MiniMax Audio API is $60 per 1M chars (Turbo) and $100 per 1M (HD). Murf API is $0.01–$0.03 per 1,000 chars. Speechify Studio does not publish a credit-to-character/minute conversion on its pricing page, so no like-for-like rate is invented here. Fish Audio's official migration guide confirms that s1 requests are served by s3-pro after Dec 31, 2026, and that s3-pro keeps the same $15 / 1M UTF-8 bytes list price as s1. Checked Dec 31, 2026.

## English vs Chinese: why UTF-8 byte billing changes the winner

Fish Audio's API price is quoted in **UTF-8 bytes**, not characters. English letters, digits and spaces are usually 1 byte each, so 1,000 English characters cost **$0.015**. Chinese characters take **3 bytes each** in UTF-8, so 1,000 Chinese characters cost **$0.045** — three times as much per character. Per minute the gap looks smaller because Chinese speech packs more meaning into fewer characters (about 240 characters/min × 3 bytes = 720 bytes/min, close to English's 750 bytes/min), but if you buy on **characters** or your script mixes languages, the byte surcharge is real.

| Scenario | Fish Audio s2-pro | ElevenLabs Flash/Turbo | Cartesia Pro | MiniMax Audio Turbo |
| --- | --- | --- | --- | --- |
| **1,000 English characters** | $0.015 | $0.04 | ~$0.05 | $0.06 |
| **1,000 Chinese characters** | $0.045 | $0.04 | ~$0.05 | $0.06 |
| **1 minute English (~750 chars)** | ~$0.011 | ~$0.03 | ~$0.038 | ~$0.045 |
| **1 minute Chinese (~240 chars)** | ~$0.011 | ~$0.010 | ~$0.012 | ~$0.014 |

At the per-character level, ElevenLabs Flash/Turbo ($0.04) undercuts Fish Audio's Chinese rate ($0.045), while Fish Audio's English rate ($0.015) is less than half of ElevenLabs Flash/Turbo. Cartesia and MiniMax Audio bill per credit/character, so Chinese is not surcharged.

## Free TTS: the 5 free-tier labels explained

Free tiers are not interchangeable. We label every provider with one of five categories: **Free web generation**, **Free monthly credits**, **Free API tier**, **Trial only** and **No API access**.

| Label | Meaning | Examples in this comparison |
| --- | --- | --- |
| **Free web generation** | Free generations in the web app, usually daily-limited; no free API promise | Google Flow Music, Suno (web credits); not a TTS API free tier |
| **Free monthly credits** | A recurring monthly credit grant usable across app and/or API | ElevenLabs Free 10,000 credits/mo (non-commercial); Cartesia Free 20,000 credits (~27 min, non-commercial); Fish Audio Free 8,000 credits/mo (~7 min) |
| **Free API tier** | A publicly documented free API quota that renews | None of the six TTS providers publishes a permanent free API tier as of Dec 31, 2026 — verify upcoming changes on each pricing page |
| **Trial only** | One-off trial/signup credits or a capped demo; does not renew | MiniMax Audio 10,000 credits; Murf AI 10 minutes total (no download); Speechify Studio 600 credits; Murf API $10 trial |
| **No API access** | No free API access; API is paid only | ElevenLabs beyond Free credits; Speechify Studio API not published on the pricing page |

**Card requirement and permanence:** ElevenLabs and Cartesia free tiers are recurring monthly credits but are non-commercial and limited; MiniMax Audio, Murf and Speechify free credits are trial pools that do not renew, while Fish Audio grants 8,000 credits every month. Paid plans require a card. Free credits on Cartesia exclude cloning and commercial use; Murf Free cannot download; Speechify Studio is annual-billing only.

## Which TTS API is cheapest for your use case?

| Use case | Cheapest sensible pick | Why | Watch out |
| --- | --- | --- | --- |
| **High-volume English narration / audiobooks** | Fish Audio s2-pro ($0.015/1k chars) or Plus $15/mo ($11 annual, ~200 min) | Lowest English per-character price by a wide margin; paid plan includes ~200 min pool | Chinese is 3× per character; s1 retirement date: Dec 31, 2026 (s1 requests then go to s3-pro) — migrate to s3-pro at the same $15 / 1M UTF-8 bytes |
| **High-volume Chinese TTS** | ElevenLabs Flash/Turbo ($0.04/1k) or Cartesia (~$0.05/1k) | No multi-byte surcharge; ElevenLabs has 90+ languages and expressive v4/v3 models | ElevenLabs subscription effective cost is $0.17–$0.20/1k — use API pricing for pure TTS |
| **Realtime voice agents (** | Cartesia Sonic 3.6 (Pro $5/mo, 100k credits ≈ 133 min) | Sub-90ms first byte, 44 languages, 800+ voices; cheapest entry $5/mo | Free 20k credits non-commercial and no cloning; voice cloning on paid tiers |
| **One subscription for TTS + cloning + songs** | MiniMax Audio (Starter $5/mo 100k; Creator $17/mo annual $13 330k) | Voice, cloning and song generation in one account; free 10k credits | API Turbo/HD billed separately at $60/$100 per 1M chars; credit reset rules to confirm |
| **Teams, training and courses** | Murf AI Creator $19/mo ($228/yr, 24 h/yr) | Team collaboration, many voices, $0.01–$0.03/1k API; annual hour pool | Re-renders burn the same annual pool; Free 10 min cannot download |
| **Long-form narration with annual billing** | Speechify Studio Starter $100/yr (86,400 credits) | Long-form voiceover, dubbing and commercial use in annual credits | Annual only; credit-to-minute rate not published — verify before committing |
| **Free evaluation** | ElevenLabs Free (10k/mo) + Cartesia Free (20k/mo) + Murf API $10 trial | Recurring free credits on two providers plus an API trial | All non-commercial; no permanent free API tier among these six |

## How these numbers were verified

**Method & check date:** Prices and plan limits were checked against each vendor's official pricing page on **Dec 31, 2026**. Per-minute TTS estimates assume **750 characters per minute for English** and **240 characters per minute for Chinese**; TTS character counts exclude SSML. Music costs per usable song divide the monthly plan price by the number of **downloadable** tracks allowed on that plan, not by generations. Estimates are clearly marked and should be confirmed at checkout.

**Free-tier labels used on this site:** **Free web generation** = free generations inside the web app (usually with daily limits); **Free monthly credits** = recurring free credit grant each month; **Free API tier** = free quota available through the public API; **Trial only** = one-off trial or preview credits, not recurring; **No API access** = no free API access — paid API only.

## FAQ

#### What is the cheapest TTS API?

For English, Fish Audio s2-pro at $15 per 1M UTF-8 bytes = $0.015 per 1,000 English characters (~$0.011/min). For Chinese, Fish Audio costs $0.045 per 1,000 characters (3 UTF-8 bytes each), so ElevenLabs Flash/Turbo or v4 Turbo at $0.04 per 1,000 characters is cheaper per character. Murf AI's API lists $0.01–$0.03 per 1,000 characters but is positioned for its annual studio plans.

#### Is there a free TTS API?

None of the six providers compared here publishes a permanent free API tier as of Dec 31, 2026. Closest options: ElevenLabs Free monthly credits (10,000/mo, non-commercial), Cartesia Free monthly credits (20,000/mo ≈ 27 min, non-commercial), Fish Audio Free monthly credits (8,000/mo, ~7 min), MiniMax Audio 10,000 trial credits, Murf's $10 API trial and Speechify Studio's 600 trial credits.

#### Which TTS API is cheapest for Chinese?

At list prices, ElevenLabs Flash/Turbo and v4 Turbo at $0.04 per 1,000 characters (no byte surcharge). Fish Audio charges per UTF-8 byte: Chinese characters are 3 bytes, so 1,000 Chinese characters cost $0.045. Cartesia is ~$0.05 per 1,000 credits and MiniMax Audio Turbo is $0.06 per 1,000 characters.

#### What is the difference between per-character and per-minute pricing?

Per-character prices scale with script length; per-minute prices scale with audio duration. At 750 English characters/min, $0.04 per 1,000 characters ≈ $0.03/min. Chinese speech runs ~240 characters/min, so $0.04 per 1,000 characters ≈ $0.010/min. Always convert both before comparing.

#### Which TTS API is best for realtime voice agents?

Cartesia Sonic 3.6 advertises a sub-90ms first byte at $5/mo for 100,000 credits (~133 minutes, ≈$0.038/min), with a free 20,000-credit tier (~27 min, non-commercial). ElevenLabs v4 Turbo at $0.04 per 1,000 characters and Flash/Turbo ($0.04) are also realtime-capable at ~75-100ms latency.

#### What is the best paid text to speech platform overall?

ElevenLabs is the reference for expressiveness, 90+ languages and voice cloning (Starter $6/mo; Flash/Turbo API $0.04 per 1,000 characters). Fish Audio wins on English API cost, Cartesia on latency, and MiniMax Audio/Speechify/Murf on bundled studio workflows. See the ElevenLabs pricing guide for plan-level detail.

## Official pricing pages & sources

- [Fish Audio — Pricing](https://fish.audio/pricing/) — Plus $15/mo (annual $11); API s2-pro and s3-pro $15 / 1M UTF-8 bytes
- [Fish Audio — Migrate from S1](https://docs.fish.audio/developer-guide/models-pricing/migrate-from-s1) — Official migration guide: s1 retirement date: Dec 31, 2026; s1 requests then served by s3-pro at the same $15 / 1M UTF-8 bytes
- [ElevenLabs — API pricing](https://elevenlabs.io/pricing/api) — $0.04–$0.08 per 1,000 characters
- [Cartesia — Pricing](https://cartesia.ai/pricing) — Pro $5/mo, 100k credits ≈ 133 min, Free 20k credits
- [MiniMax Audio — Pricing](https://www.minimax.io/audio) — Starter/Creator plans; API Turbo $60/M, HD $100/M
- [Murf AI — Pricing](https://murf.ai/pricing) — Creator $19/mo annual, API $0.01–$0.03/1k chars, $10 trial
- [Speechify Studio — Pricing](https://speechify.com/pricing-studio/) — Starter $100/yr 86,400 credits, Creator $300/yr

**Last checked: Dec 31, 2026.** Figures may change; verify on the official pricing pages linked above before purchasing.

## Official route

**Fish Audio:** [fish.audio ↗](https://fish.audio/?fpr=2zt6ye) Sponsored — official pricing and signup, at no extra cost to you.

## Related guides

[ElevenLabs pricing guide](https://aividcost.com/en/pricing/elevenlabs/) [ElevenLabs alternatives](https://aividcost.com/en/alternatives/elevenlabs/) [Fish Audio profile](https://aividcost.com/en/tools/fish-audio/) [Cartesia profile](https://aividcost.com/en/tools/cartesia/)

**Last checked: Dec 31, 2026.** This page is part of aividcost's audio pricing series. FX baseline for reference only: 1 USD = 6.7 CNY; AIVA EUR figures use a reference 1 EUR ≈ 1.08 USD. Nothing here is purchase advice — confirm current prices and licence terms on the official sites.

- **Independent checks**: Pricing and free tiers are checked against official pages. Links carry three states: Verified / Unchecked / Pending. Ranking is not for sale.
- **Update cadence**: Version and price changes such as Seedance 2.6 / 3.0 are updated within 24 hours; check dates are stamped on every card and pricing table.
- **No fake codes**: No invented discount codes or fake countdowns. Every signup perk points to the destination's own official page.

**Affiliate disclosure (FTC):** Some outbound links on this site are affiliate links. If you sign up or purchase through them we may earn a commission, at no extra cost to you. The Recommended sort may place partner tools first; the Lowest price / Recently updated sorts, verification status, rates and Watch out notes stay independent.

Prices checked 2026-12-19 · Links checked 2026-12-19 · FX baseline 1 USD = 6.7 CNY · Listing is not an endorsement.

[About](https://aividcost.com/en/about) [Privacy](https://aividcost.com/en/privacy) [Disclaimer](https://aividcost.com/en/disclaimer) [Contact](https://aividcost.com/en/contact) [Submit](https://aividcost.com/en/submit)

Contact：[hello@aividcost.com](mailto:hello@aividcost.com) · [partners@aividcost.com](mailto:partners@aividcost.com)
