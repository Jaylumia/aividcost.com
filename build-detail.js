function clipMeta(s, max) {
  const t = String(s || "").trim();
  if (t.length <= max) return t;
  const cut = t.slice(0, max);
  const sp = cut.lastIndexOf(" ");
  return (sp > max * 0.7 ? cut.slice(0, sp) : cut).replace(/[,;:\-–—\s]+$/, "");
}
/**
 * 双语详情页：node build-detail.js
 * 输出 tools/<slug>/index.html（zh）与 en/tools/<slug>/index.html（en），共 70 页。
 * 数据：data.js + detail-data.js + price-data.js + content-en.js（EN.detail / EN.price / EN.tools）+ detail-overrides.js。
 * 本轮：修复 ${CHK} 泄露、动态 CTR 标题（2026 + 起步价 + 卖点）、Direct Answer、数据驱动 FAQ、跨语言专题导流、构建熔断。
 */
const fs = require("fs");
const path = require("path");
const dir = __dirname;
global.window = {};
require(path.join(dir, "data.js"));
require(path.join(dir, "detail-data.js"));
require(path.join(dir, "content-en.js"));
require(path.join(dir, "detail-overrides.js"));
const OV = window.DETAIL_PRICING || {};
const SITES = window.SITES, CATS = window.CATS, DETAIL = window.DETAIL, EN = window.EN;
const DOM = "https://aividcost.com";

const PRICE = require(path.join(dir, "price-data.js"));
const { cleanHtml } = require(path.join(dir, "clean-urls.js"));
const { assertClean } = require(path.join(dir, "guard.js"));
const wb = require(path.join(dir, "workbench-lib.js"));

const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const catName = Object.fromEntries(CATS.map(c => [c.id, c.name]));
const CAT_SLUG = { model: "models", onestop: "all-in-one", industrial: "pipeline", light: "lightweight", single: "specialized", audio: "audio-music" };
const NAMES = Object.keys(DETAIL);
const byName = Object.fromEntries(SITES.map(s => [s.n, s]));
const CHK_DEFAULT = "2026-12-19";

const LOGO_SVG = `<svg class="brand-icon" width="28" height="28" viewBox="0 0 32 32" fill="none" aria-hidden="true"><rect x="1" y="1" width="30" height="30" rx="8" fill="#111113" stroke="rgba(255,255,255,0.14)" stroke-width="1"/><path d="M11.2 8.4C11.2 7.3 12.4 6.6 13.3 7.2L23.2 13.4C24.1 14 24.1 15.2 23.2 15.8L13.3 22C12.4 22.6 11.2 21.9 11.2 20.8V8.4Z" fill="#FAFAFA"/><rect x="6.5" y="17" width="19" height="5" rx="1" fill="#111113"/><rect x="7.5" y="18" width="17" height="3.2" rx="0.8" fill="#10B981"/><path d="M10 18V19.5M12.5 18V19M15 18V19.7M17.5 18V19M20 18V19.5M22.5 18V19" stroke="#111113" stroke-width="1.1" stroke-linecap="square"/></svg>`;
const MAG_SVG = `<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="7" cy="7" r="4.6"/><path d="M10.4 10.4L14 14"/></svg>`;

const AUDIO_GUIDE_DEF = {
  "elevenlabs-pricing": ["en/pricing/elevenlabs/", "ElevenLabs pricing guide"],
  "tts-api": ["en/pricing/tts-api/", "cheapest TTS API comparison"],
  "ai-music": ["en/pricing/ai-music/", "AI music generator pricing"],
  "elevenlabs-alternatives": ["en/alternatives/elevenlabs/", "ElevenLabs alternatives"],
  "suno-alternatives": ["en/alternatives/suno/", "Suno alternatives"],
  "udio-alternatives": ["en/alternatives/udio/", "Udio alternatives"]
};
const AUDIO_GUIDE_MAP = {
  "ElevenLabs": ["elevenlabs-pricing", "elevenlabs-alternatives", "tts-api"],
  "Fish Audio": ["tts-api", "elevenlabs-alternatives"],
  "Cartesia": ["tts-api", "elevenlabs-alternatives"],
  "MiniMax Audio": ["tts-api", "elevenlabs-alternatives", "ai-music"],
  "Murf AI": ["tts-api", "elevenlabs-alternatives"],
  "Speechify Studio": ["tts-api", "elevenlabs-alternatives"],
  "Suno": ["suno-alternatives", "ai-music"],
  "Mureka": ["ai-music", "suno-alternatives", "udio-alternatives"],
  "Google Flow Music": ["ai-music", "suno-alternatives", "udio-alternatives"],
  "Soundraw": ["ai-music", "suno-alternatives", "udio-alternatives"],
  "Stable Audio": ["ai-music", "udio-alternatives"],
  "Mubert": ["ai-music"],
  "AIVA": ["ai-music"],
  "Udio": ["udio-alternatives", "ai-music"],
  "MiniMax Music 2.5 / 2.6": ["ai-music", "suno-alternatives", "tts-api"],
  "Vocuno": ["ai-music", "suno-alternatives", "udio-alternatives"],
  "Sonilo": ["ai-music", "tts-api"],
  "海绵音乐": ["ai-music"],
  "天工 AI 音乐": ["ai-music"],
  "魔音工坊": ["ai-music"]
};

/* 中文工具页顶部的英文专题导流（对应英文高密度专题/详情页） */
const ZH_GUIDE_LINKS = {
  "即梦": [["en/seedance/2-6/", "Seedance 2.6 英文定价专题"], ["en/tools/jimeng/", "Jimeng 英文详情页"]],
  "可灵 AI": [["en/vs/seedance-vs-kling", "Seedance vs Kling 英文定价对比"], ["en/tools/kling-ai/", "Kling 4.5 Preview 英文详情页"]],
  "ElevenLabs": [["en/pricing/elevenlabs/", "ElevenLabs 英文定价指南"], ["en/alternatives/elevenlabs/", "ElevenLabs 英文平替对比"]],
  "Suno": [["en/alternatives/suno/", "Suno 英文平替对比"], ["en/pricing/ai-music/", "AI 音乐英文定价专题"]],
  "Udio": [["en/alternatives/udio/", "Udio 英文平替对比"]],
  "Runway": [["en/alternatives/runway-alternatives", "Runway 英文平替成本对比"]],
  "Higgsfield": [["en/tools/higgsfield/", "Higgsfield 英文详情页"]],
  "Creatify": [["en/tools/creatify/", "Creatify 英文详情页"]],
  "通义万相": [["en/guides/happywan-pricing/", "HappyWan API 英文定价专题"]],
  "Canva（可画）": [["en/alternatives/canva-video/", "Canva AI 视频英文平替对比"]]
};

/* 英文标题的短卖点（与 data.js 标签同义，控制长度避免截断） */
const EN_POINT = {
  "即梦": "Seedance 2.6",
  "智谱清影": "Free basic video generation",
  "Vidu": "Reference-to-video",
  "PixVerse": "V6 effects & canvas",
  "SkyReels": "V4 with native audio",
  "海螺 AI": "H3 native stereo audio",
  "Runway": "Gen-4.5, Aleph 2.0",
  "HeyGen": "Avatars & dubbing",
  "Higgsfield": "30+ models, Soul ID",
  "WaveSpeedAI": "Per-second model API",
  "OpenArt": "Image & video studio",
  "getimg.ai": "Multi-model workbench",
  "Creatify": "URL-to-UGC video ads",
  "Suno": "Full songs with vocals",
  "Mureka": "Vocal songs & API",
  "Google Flow Music": "Lyria 4 music studio",
  "Soundraw": "Royalty-free instrumentals",
  "Stable Audio": "Instrumental & SFX",
  "Mubert": "Background music",
  "AIVA": "Film-score composition",
  "Udio": "High-fidelity vocal songs",
  "MiniMax Music 2.5 / 2.6": "Music API, ~$0.18/track",
  "Vocuno": "Suno & more, one bill",
  "Fish Audio": "Voice cloning & TTS API",
  "Cartesia": "Realtime TTS API",
  "MiniMax Audio": "TTS & voice cloning",
  "Speechify Studio": "Long-form TTS",
  "Murf AI": "Voiceover for courses",
  "Sonilo": "Video-to-music API",
  "海绵音乐": "Free web songs, licence req.",
  "天工 AI 音乐": "China-only music site",
  "魔音工坊": "Short-video voiceover"
};

/* 显式标题覆盖（与用户指定一致；其余按规则动态生成） */
const TITLE_OVERRIDE = {
  "ElevenLabs": {
    en: "ElevenLabs Pricing & Free Tier: From $6/mo | aividcost"
  },
  "天工 AI 音乐": {
    en: "Tiangong AI Music (2026): Plans & Mureka | aividcost"
  }
};

/* 直接答案（Direct Answer）：关键页显式核验口径，其余按价格/免费额度数据动态生成 */
const DIRECT_OVERRIDE = {
  "AKOOL": {
    zh: CHK => `AKOOL 按席位计费，Starter $12/席位/月起（200 积分、1080p、去水印）；API 自 Pro Max 年付 $41.30/席位/月解锁，商用授权自 Business 年付 $174.30/席位/月起步；Free $0 档全屏水印、慢速队列且无商用（核对日期：${CHK}）。`,
    en: CHK => `AKOOL bills per seat from Starter $12/seat/mo (200 credits, 1080p, watermark removed); API access unlocks at Pro Max ($41.30/seat/mo annual) and the commercial licence starts at Business ($174.30/seat/mo annual). The $0 Free tier has a full-screen watermark, slow queue, no commercial use and no API (checked ${CHK}).`
  },
  "ElevenLabs": {
    zh: CHK => `ElevenLabs 起步价为 Starter $6/月（年付 $5/月），免费档每月 10,000 积分但不可商用（核对日期：${CHK}）。`,
    en: CHK => `ElevenLabs starts at Starter $6/mo ($5/mo annual); the free tier includes 10,000 credits per month but is non-commercial (checked ${CHK}).`
  },
  "Canva（可画）": {
    zh: CHK => `Canva 可画分两个独立站点：canva.cn 国内版免费版 ¥0/月每人、高级版 ¥30/月每人（首月半价）、商业版 ¥49/月每人；canva.com 国际版 Free $0、Pro $18/月每人、Business $25/月每人，年付标注 Save from 16%。Magic Studio / Magic Media 提供按档位限量的 AI 图像与视频生成（含 Image to Video），但没有公开 AI 视频生成 API，商用版权与 AI 输出赔偿跟企业版、最少席位绑定，不是免费档买断（核对日期：${CHK}）。`,
    en: CHK => `Canva runs two separate regional plans: canva.com bills Free $0, Pro $18/mo for one person and Business $25/mo per person, with annual billing advertised as Save from 16%; canva.cn is a separate CNY-denominated plan with different tiers and allowances and is not a USD equivalent. Magic Studio / Magic Media offers tier-limited AI image and video generation including Image to Video, but Canva publishes no public AI video generation API with a per-second rate. Commercial indemnity is tied to enterprise-style plans and seat minimums rather than the free tier (checked ${CHK}).`
  }
};

/* 价格短语：把数据文件里的原始价签转成标题/直接答案可读文本 */
function zhPriceHead(raw) {
  let s = String(raw || "").trim();
  if (!s) return "定价与免费额度";
  if (/待.*核验/.test(s)) return "订阅与免费额度";
  if (s === "免费") return "免费起步";
  if (/^免费/.test(s)) return s;
  if (s === "按积分" || s === "按量") return s + "计费";
  s = s.replace(/按秒\s*\$\s*([\d.]+)\s*起/, "$$$1/秒起");
  s = s.replace(/API\s*~\s*/, "API 约 ");
  s = s.replace(/¥\s*([\d.,]+)\s*\/\s*月(起?)/g, (m, n, q) => `${n} 元/月${q || ""}`);
  s = s.replace(/\$\s*([\d.,]+)\s*\/\s*月(起?)/g, (m, n, q) => `${n} 美元/月${q || ""}`);
  return s.trim();
}
function enPriceHead(raw) {
  let s = String(raw || "").trim();
  if (!s) return "plans";
  if (/^free/i.test(s)) return "Free";
  if (/^credits$/i.test(s)) return "credits";
  if (/^verify/i.test(s)) return "plans";
  s = s.replace(/^API\s+from\s+/i, "API ").replace(/^From\s+/i, "");
  s = s.replace(/\s*\((?:annual|yearly)[^)]*\)/i, "").trim();
  return s;
}

function enPointFor(n, enTool) {
  if (EN_POINT[n]) return EN_POINT[n];
  const t = String(enTool.t || "").split(/[:;,(]/)[0].trim().replace(/\.$/, "");
  return t;
}

/* 英文标题 ≤60 字符：优先保留 Pricing 与完整卖点，再逐步降级；不截断单词 */
function trimPoint(point, budget) {
  if (!point || point.length <= budget) return point || "";
  const words = point.split(/\s+/);
  let out = "";
  for (const w of words) {
    const next = out ? out + " " + w : w;
    if (next.length > budget) break;
    out = next;
  }
  out = out.replace(/[\s,&:;/+-]+$/, "").replace(/\b(?:and|with|for|the|a|an|to|of|in|on)$/i, "").replace(/[\s,&:;/+-]+$/, "");
  return out.length >= 4 ? out : "";
}
function enToolTitle(n, name, price, point) {
  const suffix = " | aividcost";
  const limit = 60;
  const c = (s) => s.length;
  // 免费档：直接用卖点句作标题，避免 "Free, Free ..." 叠词
  if (/^Free/i.test(price) && /^Free\b/i.test(point)) {
    const a = `${name} Pricing 2026: ${point}${suffix}`;
    if (c(a) <= limit) return a;
    const b = `${name} 2026: ${point}${suffix}`;
    if (c(b) <= limit) return b;
  }
  const full1 = `${name} Pricing 2026: ${price}, ${point}${suffix}`;
  if (point && c(full1) <= limit) return full1;
  const full2 = `${name} 2026: ${price}, ${point}${suffix}`;
  if (point && c(full2) <= limit) return full2;
  const base1 = `${name} Pricing 2026: ${price}`;
  const budget = limit - c(base1) - 2 - c(suffix);
  const trimmed = trimPoint(point, budget);
  if (trimmed.length >= 6) return `${base1}, ${trimmed}${suffix}`;
  if (c(base1 + suffix) <= limit) return base1 + suffix;
  const shortPrice = price.replace(/^API\s+/, "");
  const full3 = `${name} 2026: ${shortPrice}, ${point}${suffix}`;
  if (point && c(full3) <= limit) return full3;
  const base2 = `${name} 2026: ${shortPrice}`;
  const t2 = trimPoint(point, limit - c(base2) - 2 - c(suffix));
  if (t2) return `${base2}, ${t2}${suffix}`;
  return base2 + suffix;
}

/* 中文标题：名称 + 价格 + 免费额度/卖点；即梦按核验价动态生成指定标题 */
function zhToolTitle(s, n, name, pr) {
  if (s.n === "即梦") {
    const m = /¥\s*([\d,.]+)\s*\/\s*月/.exec(pr.s || "");
    const price = m ? `会员 ${m[1]} 元/月起` : zhPriceHead(pr.s);
    const feat = (s.t || []).find(x => /^Seedance/.test(x)) || "Seedance";
    return `即梦价格 2026：${price}、免费积分与 ${feat}｜aividcost`;
  }
  const suffix = "｜aividcost";
  const limit = 48;
  const price = zhPriceHead(pr.s);
  const tags = (s.t || []).filter(x => x && x !== "免费" && !/[¥$€]|美元|元\/|月|\/首|\/秒|^API$/i.test(x));
  const feat = tags[0] || "";
  const freeTxt = `${pr.f || ""} ${(s.of && s.of.zh) || ""}`;
  const hasFree = !!s.of || (!/无免费|无永久|以官网为准|--/.test(freeTxt) && /免费|赠送|试用/.test(freeTxt));
  const isFree = /^免费/.test(pr.s || "");
  const sep = /[A-Za-z0-9]$/.test(name) ? " " : "";
  const sp = (x) => /^[A-Za-z0-9]/.test(x) ? " " + x : x;
  const base = `${name}${sep}价格 2026：`;
  if (/待.*核验/.test(pr.s || "")) return `${base}订阅与免费额度${suffix}`;
  const cands = [];
  if (isFree) {
    if (feat) cands.push(`${price}、${price === "免费起步" ? "免费额度与" : ""}${feat}`);
    cands.push(`${price}、免费与付费档`);
  } else if (hasFree && feat) {
    cands.push(`${price}、免费额度与${sp(feat)}`);
    cands.push(`${price}、${feat}`);
  } else if (feat) {
    cands.push(`${price}、${feat}与替代选择`);
    cands.push(`${price}、${feat}`);
  } else {
    cands.push(`${price}、${hasFree ? "免费额度" : "定价与替代"}`);
  }
  cands.push(price);
  for (const c of cands) {
    if ((base + c + suffix).length <= limit) return base + c + suffix;
  }
  return base + price + suffix;
}

/* 免费档文本：去掉 Free:/免费: 前缀，避免“免费额度：Free：…”叠词 */
function stripFree(t) {
  return String(t || "").trim().replace(/^(?:免费|free)\s*[：:]\s*/i, "").trim();
}

/* FAQ 辅助：把数据文件里与 API 有关的短句抽出来（按 <br> 与句末标点切分，去重，过长截取） */
function apiClauses(list, lang) {
  const out = [];
  const seen = new Set();
  for (const raw of list) {
    if (!raw) continue;
    const s = String(raw).replace(/<br\s*\/?>/gi, "；").replace(/\s+/g, " ");
    const parts = s.split(lang === "zh" ? /[。；;]/ : /[。；;]|\.(?!\d)/);
    for (let p of parts) {
      p = p.trim();
      if (!/\bAPI\b|接口/.test(p)) continue;
      if (p.length < 10) continue;
      if (p.length > 150) {
        const idx = p.search(/\bAPI\b|接口/);
        p = p.slice(Math.max(0, idx - 50), Math.min(p.length, idx + 100)).trim();
      }
      const key = p.toLowerCase().replace(/[\s，。；;,.$≈~约]/g, "");
      if (seen.has(key)) continue;
      seen.add(key);
      out.push(p);
      if (out.length >= 2) return out;
    }
  }
  return out;
}

/* 动态 FAQ：价格、免费版商用、免费额度、API、避坑、适合人群（与 FAQPage JSON-LD 同步） */
function buildFaqs(s, d, enD, pr, freeTxt, enTool, isZh, name, CHK) {
  const q = [];
  const freeRaw = stripFree(isZh ? ((s.of && s.of.zh) || freeTxt || "") : ((s.of && s.of.en) || freeTxt || ""));
  const freePit = isZh ? ((s.bt && s.bt.zh) || "") : ((s.bt && s.bt.en) || "");
  const freeSrc = `${freeRaw} ${pr.f || ""} ${pr.s || ""} ${freePit}`;
  const noFree = /无免费|无永久免费|no free tier|no permanent free|^no free/i.test(`${freeRaw} ${pr.f || ""}`.trim());
  const nonCommercial = /非商用|不可商用|non-commercial/i.test(freeSrc);
  const licenceReq = /商用需|需授权|需获授权|licen[cs]e req|requires? (?:a )?licen[cs]e/i.test(freeSrc);
  const limited = /水印|试用|试听|体验|每日|每月|watermark|trial|preview|daily|credits/i.test(`${freeRaw} ${pr.f || ""}`);

  if (isZh) {
    const sp = /[A-Za-z0-9]$/.test(name) ? " " : "";
    q.push([`${name}${sp}多少钱？`, `${pr.p}。${freeRaw ? "免费额度：" + freeRaw + "。" : ""}（核对日期：${CHK}）`]);
    const freeQ = `${name}${sp}免费版能商用吗？`;
    let freeA;
    if (noFree) freeA = `目前没有免费档（${freeRaw || "仅提供付费订阅"}）；商业使用需订阅对应付费档，并遵循官网授权条款。`;
    else if (licenceReq) freeA = `免费档：${freeRaw || "见官网"}，但商用需另行获得平台授权；正式发布前请按官网流程确认或申请授权。`;
    else if (nonCommercial) freeA = `免费档：${freeRaw || "见官网"}，不可商用；需要商业发布请升级到含商用授权的付费档。`;
    else if (limited) freeA = `免费档：${freeRaw || "见官网"}，通常带水印或额度限制；商用前请确认官网授权条款，或升级付费档。`;
    else freeA = `免费档：${freeRaw || "以官网为准"}；是否可商用及导出限制以官网当前条款为准。`;
    q.push([freeQ, `${freeA}（核对日期：${CHK}）`]);

    const freeQuotaQ = `${name}${sp}免费额度有多少？`;
    const freeQuotaA = noFree
      ? `目前没有永久免费档${freeRaw && !/^无/.test(freeRaw) ? "：" + freeRaw : ""}；可按需选择付费档。`
      : `免费额度：${freeRaw || "以官网为准"}。${(s.of && s.of.verifiedAt) ? "核对日期：" + s.of.verifiedAt + "。" : ""}`;
    q.push([freeQuotaQ, freeQuotaA]);

    const apiQ = `${name}${sp}有公开 API 吗、怎么计费？`;
    const clauses = apiClauses([pr.p, d.note, freePit, s.k, d.models], "zh");
    const apiA = clauses.length
      ? `公开信息：${clauses.join("；")}。批量接入与结算以官网开发者页为准（核对日期：${CHK}）。`
      : `官方公开页未单列 API 价目，当前主要按订阅 / 积分计费；如需批量接入，请向官网确认开发者 API 或商务报价（核对日期：${CHK}）。`;
    q.push([apiQ, apiA]);

    const pitQ = `使用${sp}${name}需要注意什么？`;
    const pitA = (freePit || d.notFor || "以官网条款为准") + `（核对日期：${CHK}）`;
    q.push([pitQ, pitA]);

    q.push([`${name}${sp}适合做什么，不适合什么？`, `适合：${d.fit}。不适合：${d.notFor}。`]);
  } else {
    q.push([`How much does ${name} cost?`, `${pr.p}.${freeRaw ? " Free tier: " + freeRaw + "." : ""} (checked ${CHK})`]);
    const freeQ = `Can I use ${name} commercially on the free tier?`;
    let freeA;
    if (noFree) freeA = `There is no free tier (${freeRaw || "paid plans only"}); commercial use requires a paid plan under the vendor's licence terms.`;
    else if (licenceReq) freeA = `The free tier (${freeRaw || "see the official site"}) exists, but commercial use needs a separate platform licence — confirm or apply for one on the official site before publishing.`;
    else if (nonCommercial) freeA = `Free-tier allowance: ${freeRaw || "see the official site"} — non-commercial; upgrade to a paid plan with a commercial licence before publishing commercially.`;
    else if (limited) freeA = `The free tier (${freeRaw || "see the official site"}) is capped, watermarked or preview-only in practice; confirm commercial terms on the official site or upgrade to a paid plan.`;
    else freeA = `Free tier: ${freeRaw || "check the official site"}. Commercial rights and export limits follow the vendor's current terms.`;
    q.push([freeQ, `${freeA} (checked ${CHK})`]);

    const freeQuotaQ = `How much can I use ${name} for free?`;
    const freeQuotaA = noFree
      ? `There is no permanent free tier${freeRaw && !/^no free/i.test(freeRaw) ? ": " + freeRaw : ""}. Choose a paid plan for regular use.`
      : `Free allowance: ${freeRaw || "check the official site"}.${(s.of && s.of.verifiedAt) ? " Checked " + s.of.verifiedAt + "." : ""}`;
    q.push([freeQuotaQ, freeQuotaA]);

    const apiQ = `Does ${name} have a public API, and how is it billed?`;
    const clauses = apiClauses([pr.p, (enTool && enTool.t), (enD && enD.note), freePit, (EN.skill || {})[s.n]], "en");
    const apiA = clauses.length
      ? `Public details: ${clauses.join("; ")}. Confirm volume tiers and billing on the vendor's developer page (checked ${CHK}).`
      : `No standalone public API price is listed; billing runs through subscriptions or credits. Confirm developer or enterprise API terms with the vendor (checked ${CHK}).`;
    q.push([apiQ, apiA]);

    const pitQ = `What should I watch out for with ${name}?`;
    const pitA = (freePit || d.notFor || "Check the vendor's current terms") + ` (checked ${CHK})`;
    q.push([pitQ, pitA]);

    q.push([`What is ${name} best for, and what is it not for?`, `Best for: ${enD.fit}. Not for: ${enD.notFor}.`]);
  }
  return q;
}

function buildPage(s, d, lang) {
  const isZh = lang === "zh";
  const slug = d.slug;
  const CHK = s.vd || CHK_DEFAULT;
  const cat = catName[s.c];
  const catEn = EN.cats[s.c].name;
  const en = EN.detail[s.n];
  const pr = isZh ? (PRICE[s.n] || { s: "未公开", p: "未公开报价", f: "" }) : (EN.price[s.n] || { s: "—", p: "—", f: "" });
  const freeTxt = stripFree(pr.f || "");
  const enTool = EN.tools[s.n] || {};
  const ov = (OV[s.n] && OV[s.n][lang]) || null;
  const name = isZh ? s.n : (enTool.n || s.n);
  const tagline = isZh ? s.d : (enTool.t || s.d);
  const models = isZh ? d.models : en.models;
  const cap = isZh ? (d.cap || "") : en.cap;
  const cons = isZh ? d.cons : en.cons;
  const fit = isZh ? d.fit : en.fit;
  const notFor = isZh ? d.notFor : en.notFor;
  const note = isZh ? d.note : en.note;
  const ORG = isZh ? s.o : ((EN.orgs || {})[s.o] || s.o);

  const depth = isZh ? 2 : 3;
  const pre = "../".repeat(depth);
  const otherPre = isZh ? pre + "en/tools/" + slug + "/" : pre + "tools/" + slug + "/";
  const zhPath = `tools/${slug}/`, enPath = `en/tools/${slug}/`;
  const canonical = `${DOM}/${isZh ? zhPath : enPath}`;
  const ogImg = `${DOM}/assets/og/default-${lang}.png`;

  const statusBadge = isZh
    ? (s.v === "unchecked" ? `<span class="tag warn">未检测</span>` : (s.u ? `<span class="tag ok">已核验</span>` : `<span class="tag warn">待核验</span>`))
    : (s.v === "unchecked" ? `<span class="tag warn">Unchecked</span>` : (s.u ? `<span class="tag ok">Verified</span>` : `<span class="tag warn">Pending</span>`));

  /* 直接答案（Direct Answer）：正文最上方，含核对日期；英文页为 USD/EUR 原币口径（EUR 附 USD 参考） */
  const directBody = (DIRECT_OVERRIDE[s.n] && DIRECT_OVERRIDE[s.n][lang])
    ? DIRECT_OVERRIDE[s.n][lang](CHK)
    : (() => {
        const priceLabel = isZh ? zhPriceHead(pr.s) : enPriceHead(pr.s);
        const freeRaw = stripFree(isZh ? ((s.of && s.of.zh) || freeTxt || "") : ((s.of && s.of.en) || freeTxt || ""));
        const noFree = /无免费|无永久免费|no free tier|no permanent free|^no free/i.test(`${freeRaw} ${pr.f || ""}`.trim());
        const freePart = freeRaw
          ? (noFree ? (isZh ? `暂无永久免费档（${freeRaw}）` : `no permanent free tier (${freeRaw})`) : (isZh ? `免费额度：${freeRaw}` : `free tier: ${freeRaw}`))
          : "";
        const fitFirst = String(fit).split(isZh ? /[、；;]/ : /[,;]/)[0].trim();
        if (isZh) {
          const pricePart = /^免费/.test(priceLabel) ? `基础使用${priceLabel}` : (/[¥$€]|\d/.test(priceLabel) ? `起步价 ${priceLabel}` : `定价：${priceLabel}`);
          const sp = /[A-Za-z0-9]$/.test(name) ? " " : "";
          return `${name}${sp}${pricePart}${freePart ? "，" + freePart : ""}，适合${fitFirst}（核对日期：${CHK}）。`;
        }
        let label = priceLabel;
        const eur = /€\s*([\d.]+)/.exec(label);
        if (eur) label = `${label} (≈$${(parseFloat(eur[1]) * 1.08).toFixed(2).replace(/0$/, "")}/mo)`;
        const pricePart = /^Free/i.test(label) ? `has a ${label} tier` : (/[€$]|\d/.test(label) ? `starts at ${label}` : `pricing is listed as ${label}`);
        return `${name} ${pricePart}${freePart ? "; " + freePart : ""}; best for ${fitFirst.toLowerCase()} (checked ${CHK}).`;
      })();

  const faqs = buildFaqs(s, d, en, pr, freeTxt, enTool, isZh, name, CHK);
  const finalFaqs = ov && ov.faq
    ? [...ov.faq, ...faqs.filter(f => !ov.faq.some(x => x[0] === f[0]))]
    : faqs;
  const plainBr = t => String(t).replace(/<br\s*\/?>/gi, " ");
  const htmlBr = t => esc(t).replace(/&lt;br\s*\/?&gt;/gi, "<br>");
  const faqHtml = finalFaqs.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${htmlBr(a)}</p></details>`).join("\n    ");

  const rel = NAMES.filter(n => n !== s.n && byName[n].c === s.c).map(n => ({ slug: DETAIL[n].slug, name: isZh ? n : ((EN.tools[n] || {}).n || n) }));
  const relHtml = `<div class="rel">${rel.map(r => `<a href="../${r.slug}/">${esc(r.name)}</a>`).join("")}<a href="${pre}${isZh ? "category/" + CAT_SLUG[s.c] + ".html" : "en/category/" + CAT_SLUG[s.c] + ".html"}">${isZh ? "全部" + esc(cat) + " →" : "All " + esc(catEn) + " →"}</a></div>`;
  const guideKeys = AUDIO_GUIDE_MAP[s.n] || [];
  const guideHtml = guideKeys.length ? `<div class="rel">${guideKeys.map(k => { const g = AUDIO_GUIDE_DEF[k]; return `<a href="${pre}${g[0]}">${esc(g[1])}</a>`; }).join("")}</div>` : "";

  /* 跨语言专题导流：中文工具页 → 英文高密度专题/详情；英文工具页 → 对应英文专题 */
  const zhTopGuides = (isZh && ZH_GUIDE_LINKS[s.n])
    ? `<p class="note" data-en-guide><b>英文深度对比：</b>${ZH_GUIDE_LINKS[s.n].map(([h, label]) => `<a href="${pre}${h}">${esc(label)}</a>（英文深度对比）`).join(" · ")}</p>`
    : "";
  let enTopGuide = "";
  if (!isZh && s.n === "ElevenLabs") {
    enTopGuide = `<p class="note" data-pricing-guide><b>Full pricing breakdown:</b> <a href="${pre}en/pricing/elevenlabs/">ElevenLabs pricing guide</a> — plans, credits, API rates per 1,000 characters and Music API at $0.15/min (checked Dec 21, 2026).</p>`;
  }
  if (!isZh && s.n === "可灵 AI") {
    enTopGuide = `<p class="note" data-vs-link>Choosing between the two model families? <a href="${pre}en/vs/seedance-vs-kling">See the full Seedance vs Kling price comparison →</a></p>`;
  }
  if (!isZh && s.n === "通义万相") {
    enTopGuide = `<p class="note" data-pricing-guide><b>Full HappyWan pricing guide:</b> <a href="${pre}en/guides/happywan-pricing/">Standard vs Prime $/s, 5s/10s/30s/45s cost tables and input-video billing →</a></p>`;
  }
  if (!isZh && s.n === "Canva（可画）") {
    enTopGuide = `<p class="note" data-vs-link>Looking beyond templates? <a href="${pre}en/alternatives/canva-video/">See the Canva alternatives for AI video comparison →</a></p>`;
  }

  /* 标题：覆盖 > 动态生成（2026 + 起步价 + 卖点，控制长度） */
  const autoZh = zhToolTitle(s, s.n, s.n, pr);
  const autoEn = enToolTitle(s.n, name, enPriceHead(pr.s), enPointFor(s.n, enTool));
  const title = (ov && ov.title) || (TITLE_OVERRIDE[s.n] && TITLE_OVERRIDE[s.n][lang]) || (isZh ? autoZh : autoEn);
  const orgPart = (ORG && ORG !== name && !name.includes(ORG)) ? (isZh ? `（${ORG}）` : ` (${ORG})`) : "";
  const desc = (ov && ov.desc) || (isZh
    ? `${name}${orgPart}：${tagline} 定价、免费额度与同类对比（${CHK}核验）。`
    : `${name}${orgPart}: ${tagline} Pricing and free tier checked ${CHK}.`);
  const ogTitle = String(title).replace(/\s*[｜|]\s*aividcost$/, "");

  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      Object.assign({
        "@type": "SoftwareApplication", "name": name, "alternateName": ORG,
        "applicationCategory": "MultimediaApplication", "operatingSystem": "Web",
        "description": (ov && ov.lead) || tagline,
        "dateModified": CHK,
        "isPartOf": { "@type": "WebSite", "name": isZh ? "aividcost" : "aividcost", "url": DOM + (isZh ? "/" : "/en/") }
      }, s.u ? { url: /^https?:\/\//i.test(s.u) ? s.u : "https://" + s.u } : {}),
      { "@type": "BreadcrumbList", "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": isZh ? "aividcost" : "aividcost", "item": DOM + (isZh ? "/" : "/en/") },
        { "@type": "ListItem", "position": 2, "name": isZh ? cat : catEn, "item": `${DOM}/${isZh ? "category/" + CAT_SLUG[s.c] : "en/category/" + CAT_SLUG[s.c]}.html` },
        { "@type": "ListItem", "position": 3, "name": name }
      ] },
      { "@type": "FAQPage", "mainEntity": finalFaqs.map(([q, a]) => ({ "@type": "Question", "name": plainBr(q), "acceptedAnswer": { "@type": "Answer", "text": plainBr(a) } })) }
    ]
  };

  const L = isZh ? {
    brand: "aividcost", nav: [["index.html", "站点收录"], ["pricing.html", "模型与价格"], ["seedance/index.html", "Seedance"], ["workflows/free-stack.html", "工作流"]],
    crumbHome: "首页", cat,
    h1: `${name} 是什么？`,
    priceLabel: `定价 ${pr.s}`, dateLabel: `最后核对 ${CHK}`,
    k: [["定价", pr.s], ["免费额度", (stripFree((s.of && s.of.zh) || "") || freeTxt || "—")], ["最适合", fit.split(/[、；;]/)[0]], ["不适合", notFor.split(/[；;]/)[0]]],
    sec1: `${name} 详细介绍`, more: `${name} 属于「${cat}」一类，适合：${fit}。若需求为「${notFor.split(/[；;]/)[0]}」，则不适合。`,
    sec2: "关键参数",
    rows: [["厂商", ORG, true], ["定位", cat], ["擅长", s.k || "—"], ["支持模型 / 能力", models], ["时长 / 上限", cap], ["一致性 / 控制", cons], ["定价", pr.p], ["免费额度", (stripFree((s.of && s.of.zh) || "") || freeTxt || "未公开")], ["适合谁", fit], ["不适合谁", notFor]]
      .concat(s.u ? [["官网", s.u]] : []).concat([["最后核对", CHK]]),
    cta: s.u ? [s.affApproved ? s.u + " ↗" : "访问官网 ↗", (s.affUrl || s.a) || (/^https?:\/\//i.test(s.u) ? s.u : `https://${esc(s.u)}`), (s.affUrl || s.a) ? "sponsored noopener" : "noopener"] : null, ghost: "看单价对照 →",
    sec3: "同类对比", sec4: "常见问题",
    foot: `数据整理自官方发布、公开报道与第三方评测，最后核对 ${CHK}。报价与权益随时会变，以官网为准。收录不等于推荐。`,
    priv: "隐私政策", disc: "免责声明"
  } : {
    brand: "aividcost", nav: [["en/index.html", "Tools"], ["en/pricing.html", "Pricing"], ["en/seedance/index.html", "Seedance"], ["en/workflows/free-stack.html", "Workflows"]],
    crumbHome: "Home", cat: catEn,
    h1: `What is ${name}?`,
    priceLabel: `Price ${pr.s}`, dateLabel: `Checked ${CHK}`,
    k: [["Pricing", pr.s], ["Free tier", (stripFree((s.of && s.of.en) || "") || freeTxt || "—")], ["Best for", fit.split(/[,;]/)[0]], ["Not for", notFor.split(/[;]/)[0]]],
    sec1: `${name} in detail`, more: `${name} sits in the "${catEn}" layer: ${fit}. If your need is "${notFor.split(/[;]/)[0]}", it is not the right fit.`,
    sec2: "Key specs",
    rows: [["Vendor", ORG, true], ["Layer", catEn], ["Strength", (EN.skill || {})[s.n] || "—"], ["Models / capability", models], ["Length / cap", cap], ["Consistency / control", cons], ["Pricing", pr.p], ["Free tier", (stripFree((s.of && s.of.en) || "") || freeTxt || "—")], ["Best for", fit], ["Not for", notFor]]
      .concat(s.u ? [["Official site", s.u]] : []).concat([["Last checked", CHK]]),
    cta: s.u ? [s.affApproved ? s.u + " ↗" : "Visit official site ↗", (s.affUrl || s.a) || (/^https?:\/\//i.test(s.u) ? s.u : `https://${esc(s.u)}`), (s.affUrl || s.a) ? "sponsored noopener" : "noopener"] : null, ghost: "Compare per-second cost →",
    sec3: "Same category", sec4: "FAQ",
    foot: `Compiled from official announcements, public reporting and third-party reviews; last checked ${CHK}. Prices change — verify on the official site. Listing is not endorsement.`,
    priv: "Privacy", disc: "Disclaimer"
  };

  const br = v => esc(v).replace(/&lt;br\s*\/?&gt;/gi, "<br>");
  const tableRows = L.rows.map(r => `<tr><td>${r[0]}</td><td>${r[2] ? `<b>${br(r[1])}</b>` : br(r[1])}</td></tr>`).join("\n      ");

  return `<!DOCTYPE html>
<html lang="${isZh ? "zh-CN" : "en"}">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(clipMeta(title, 65))}</title>
<meta name="description" content="${esc(clipMeta(desc, 160))}">
<meta http-equiv="content-language" content="${isZh ? "zh-CN" : "en"}">
<link rel="canonical" href="${canonical}">
<link rel="alternate" hreflang="zh-CN" href="${DOM}/${zhPath}">
<link rel="alternate" hreflang="en" href="${DOM}/${enPath}">
<link rel="alternate" hreflang="x-default" href="${DOM}/${enPath}">
<meta name="robots" content="index,follow,max-image-preview:large">
<meta name="theme-color" content="#F3F3F5">
<link rel="icon" type="image/svg+xml" href="/favicon.svg">
<meta property="og:type" content="article">
<meta property="og:site_name" content="aividcost">
<meta property="og:locale" content="${isZh ? "zh_CN" : "en_US"}">
<meta property="og:title" content="${esc(ogTitle)}">
<meta property="og:description" content="${esc(isZh ? `${name}（${ORG}）：${tagline}` : `${name} (${ORG}): ${tagline}`)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${ogImg}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="${ogImg}">
<script type="application/ld+json">
${JSON.stringify(ld, null, 1)}
</script>
<link rel="stylesheet" href="/assets/css/ds.css?v=14">
</head>
<body>
<header class="hd"><div class="wrap hd-in">
  <a class="brand-logo" href="${pre}${isZh ? "index.html" : "en/index.html"}" aria-label="aividcost home">${LOGO_SVG}<span class="brand-wordmark">aivid<span class="brand-accent">cost</span></span></a>
  <nav class="nav" aria-label="${isZh ? "主导航" : "Primary"}">
    <a href="${pre}${isZh ? "pricing.html" : "en/pricing.html"}">${isZh ? "比价" : "Pricing"}</a>
    <a href="${pre}${isZh ? "seedance/index.html" : "en/seedance/index.html"}">Seedance</a>
  </nav>
  <span class="sp"></span>
  <button type="button" class="cmdk-btn" data-cmdk aria-label="${isZh ? "打开搜索面板" : "Open command palette"}">${MAG_SVG}<span class="ct">${isZh ? "搜索 " + SITES.length + " 个平台…" : "Search " + SITES.length + " tools…"}</span><kbd data-cmdk-kbd>Ctrl K</kbd></button>
  <a class="lng" href="${otherPre}" data-lang-switch>${isZh ? "EN" : "中文"}</a>
</div></header>

<main class="wrap narrow">
  <nav class="crumb" aria-label="Breadcrumb"><a href="${pre}${isZh ? "index.html" : "en/index.html"}">${L.crumbHome}</a><span>/</span><a href="${pre}${isZh ? "category/" + CAT_SLUG[s.c] + ".html" : "en/category/" + CAT_SLUG[s.c] + ".html"}">${esc(L.cat)}</a><span>/</span><span>${esc(name)}</span></nav>

  <h1>${esc((ov && ov.h1) || L.h1)}</h1>
  <p class="lead">${esc((ov && ov.lead) || tagline)}</p>

  <p class="note direct-answer" data-direct-answer><b>${isZh ? "直接答案：" : "Direct answer: "}</b>${esc(directBody)}</p>
  ${zhTopGuides}
  ${enTopGuide}

  <div class="meta">
    <span class="tag ac">${esc(L.cat)}</span>
    <span class="tag">${esc(ORG)}</span>
    <span class="tag ok">${esc(L.priceLabel)}</span>
    ${statusBadge}
    <span class="tag">${L.dateLabel}</span>
  </div>

  <div class="grid4">
    <div class="k"><b>${L.k[0][0]}</b><span>${esc(L.k[0][1])}</span></div>
    <div class="k"><b>${L.k[1][0]}</b><span>${esc(L.k[1][1])}</span></div>
    <div class="k"><b>${L.k[2][0]}</b><span>${esc(L.k[2][1])}</span></div>
    <div class="k"><b>${L.k[3][0]}</b><span>${esc(L.k[3][1])}</span></div>
  </div>

  ${(ov && ov.extraHtml) || ""}

  <section>
    <h2>${esc(L.sec1)}</h2>
    <p>${esc(note)}</p>
    <p>${esc(L.more)}</p>
  </section>

  <section>
    <h2>${esc(L.sec2)}</h2>
    <table>
      ${tableRows}
    </table>
    <div class="cta">
      ${L.cta ? `<a class="btn" href="${L.cta[1]}" target="_blank" rel="noopener nofollow sponsored" data-track-out>${L.cta[0]}</a>` : ""}
      <a class="btn ghost" href="${pre}${isZh ? "pricing.html" : "en/pricing.html"}">${L.ghost}</a>
    </div>
  </section>

  <section>
    <h2>${esc(L.sec3)}</h2>
    ${relHtml}
  </section>

  ${guideHtml ? `<section data-en-guide>
    <h2>${isZh ? "英文深度对比：音频定价专题" : "Audio pricing guides"}</h2>
    ${isZh ? `<p class="note">以下英文专题按同一口径核对定价与免费额度（英文深度对比）。</p>` : ""}
    ${guideHtml}
  </section>` : ""}

  <section>
    <h2>${esc(L.sec4)}</h2>
    <div class="faq">
    ${faqHtml}
    </div>
  </section>

  <footer class="ft">
    <div class="ft-note">
      <div class="fn"><b>${isZh ? "独立人工核验" : "Independent checks"}</b><span>${isZh ? "价格与免费额度按官网公开页逐项核对，链接分「已核验 / 未检测 / 待核验」三态，不售卖排名。" : "Pricing and free tiers are checked against official pages. Links carry three states: Verified / Unchecked / Pending. Ranking is not for sale."}</span></div>
      <div class="fn"><b>${isZh ? "更新节奏" : "Update cadence"}</b><span>${isZh ? "Seedance 2.6 / 3.0 等版本变动 24 小时内更新；价格核对日期标注在每张卡片与价格页。" : "Version and price changes such as Seedance 2.6 / 3.0 are updated within 24 hours; check dates are stamped on every card and pricing table."}</span></div>
      <div class="fn"><b>${isZh ? "零折扣码" : "No fake codes"}</b><span>${isZh ? "本站不放任何伪造折扣码或倒计时，所有新人福利均指向目标官网官方活动页。" : "No invented discount codes or fake countdowns. Every signup perk points to the destination's own official page."}</span></div>
    </div>
    <p class="ft-disc">${isZh ? "<b>联盟披露（FTC）：</b>本站部分外链为联盟推广链接。您通过链接注册或购买，我们可能获得佣金，不影响您的支付价格；「推荐」排序会优先展示已合作工具，「最低价 / 最近更新」排序、核验状态、单价与「避坑」说明保持独立。" : "<b>Affiliate disclosure (FTC):</b> Some outbound links on this site are affiliate links. If you sign up or purchase through them we may earn a commission, at no extra cost to you. The Recommended sort may place partner tools first; the Lowest price / Recently updated sorts, verification status, rates and Watch out notes stay independent."}</p>
    <p>${esc(L.foot)} <a href="${pre}${isZh ? "privacy.html" : "en/privacy.html"}">${L.priv}</a> · <a href="${pre}${isZh ? "disclaimer.html" : "en/disclaimer.html"}">${L.disc}</a></p>
    <p class="ft-mail"><span>${isZh ? "联络" : "Contact"}：</span><a href="mailto:hello@aividcost.com">hello@aividcost.com</a><span>·</span><a href="mailto:partners@aividcost.com">partners@aividcost.com</a><span>·</span><a href="${pre}${isZh ? "pricing.html" : "en/pricing.html"}">${isZh ? "模型与价格" : "Pricing"}</a></p>
  </footer>
</main>

${wb.sponsorDialogHTML(lang)}
<div id="geobanner" class="geo-banner" hidden data-lang="${isZh ? "zh" : "en"}" data-msg="${isZh ? "检测到您的浏览器语言为英文，是否切换至英文版？" : "It looks like your browser is in Chinese. Switch to 中文?"}" data-btn="${isZh ? "Switch to English" : "切换到中文"}" data-no="×"></div>
<script src="${pre}data.js" defer></script>
<script src="${pre}assets/js/search-index.js" defer></script>
<script src="${pre}assets/js/app.js" defer></script>
</body>
</html>`;
}

let n = 0;
const titleAudit = [];
for (const nm of NAMES) {
  const s = byName[nm];
  const d = DETAIL[nm];
  const zhHtml = cleanHtml(buildPage(s, d, "zh"));
  assertClean(`tools/${d.slug}/index.html`, zhHtml);
  fs.mkdirSync(path.join(dir, "public", "tools", d.slug), { recursive: true });
  fs.writeFileSync(path.join(dir, "public", "tools", d.slug, "index.html"), zhHtml, "utf8");
  const enHtml = cleanHtml(buildPage(s, d, "en"));
  assertClean(`en/tools/${d.slug}/index.html`, enHtml);
  fs.mkdirSync(path.join(dir, "public", "en", "tools", d.slug), { recursive: true });
  fs.writeFileSync(path.join(dir, "public", "en", "tools", d.slug, "index.html"), enHtml, "utf8");
  titleAudit.push({ slug: d.slug, zh: (zhHtml.match(/<title>([^<]*)<\/title>/) || [])[1], en: (enHtml.match(/<title>([^<]*)<\/title>/) || [])[1] });
  n += 2;
}
console.log("detail pages:", n);
if (process.env.PRINT_TITLES) for (const t of titleAudit) console.log(t.slug, "|", t.zh.length, t.zh, "|", t.en.length, t.en);
