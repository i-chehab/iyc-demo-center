# Release-gate prework (2026-12-04)

First-pass work on the open gates in `RELEASE_GATE_CHECKLIST.md`. Nothing here closes a gate: rights need the owner's evidence, names need counsel, Arabic needs a native reviewer, and every public gate stays closed. Line numbers refer to `fafa7db`.

## 0. Hosting: Cloudflare Pages + Access (owner decision 2026-12-04)

In the repo: `public/_headers` (X-Robots-Tag `noindex, nofollow`, nosniff, `X-Frame-Options: DENY`, Referrer-Policy, Permissions-Policy, immutable `/_next/static/*`), `tests/unit/headers.test.ts` (X-Robots-Tag must match `INDEXING_APPROVED`), `.env.example` (`NEXT_PUBLIC_SITE_URL=https://demos.iyc.global`). A build with that variable emits canonical/hreflang on `https://demos.iyc.global/...`; robots stays `noindex, nofollow`.

Not done (owner, in this order; nothing may be deployed before step 2):

1. Create the Pages project (Git integration or direct upload). Build `npm run build`, output `out`, Node from `.nvmrc` (22), build variable `NEXT_PUBLIC_SITE_URL=https://demos.iyc.global`. Do not deploy yet.
2. Zero Trust → Access → Applications → self-hosted app covering `demos.iyc.global`, `<project>.pages.dev` and `*.<project>.pages.dev`. Policy: Allow, named emails (or email domain), login by one-time PIN or the IdP. In the Pages project settings, also enable the access policy for preview deployments.
3. Deploy, then confirm from a signed-out browser that all three hostnames redirect to the Access login.
4. Pages → Custom domains → `demos.iyc.global` (the `iyc.global` zone is on Cloudflare, so the CNAME is created there). Re-check step 3 on the custom domain.
5. Check headers: `curl -sI https://demos.iyc.global/en/` behind an Access service token should show `x-robots-tag: noindex, nofollow`.

## 1. AI imagery rights (D01, D03–D06)

Demo Center files never name the generator. The demo repos (at the commits pinned in `MEDIA_PROVENANCE.json`) record all five as **ChatGPT image generation (OpenAI), 2026-11-30, owner-reported**. Not recorded for any item: account/plan, model version, prompts, input images.

| Item | Evidence | Gap | Verdict |
|---|---|---|---|
| D01 ILVANE | 3 PNGs, no metadata/C2PA | weakest: nothing corroborates tool or date | conditional; replace if no generation record |
| D03 NAWRA | C2PA manifest (ChatGPT/gpt-image, 2026-11-30), not cryptographically validated | was a Villa Rawda render used as input? | conditional (strongest) |
| D04 NERIVANE | owner statement only | no design-similarity check; watches are a crowded, design-protected field | conditional; replace if it resembles a real watch |
| D05 SAHN | owner statement only | repo `ASSET_LICENSES.md` contradicts itself; `room-gallery` artworks unchecked (not in thumbnail) | conditional |
| D06 AELVORA | owner statement only | no check against real hotels/coastlines; repo `docs/REPORT.md` says "all imagery is CGI" | conditional |

Terms read 2026-12-04: OpenAI Terms of Use (row, eff. 2026-01-01) assign output to the user on every tier, no commercial-use bar, output may not be unique, no OpenAI indemnity (a business user indemnifies OpenAI); Services Agreement (Business/API) indemnity excludes Output; Usage Policies (eff. 2026-11-20) bar passing output off as human-made, which the current labels satisfy. EU AI Act Art. 50(4) disclosure applies to deepfakes of real things; these are fictional and labelled, so exposure is low as long as every label stays. Purely AI images may not be copyrightable.

D02's thumbnail is CGI (out of this gate), but the D02 site carries 3 ChatGPT images: add D02 to this gate before any D02 launch URL. D07–D09 are non-AI.

Evidence to close the gate:
1. Which ChatGPT account and plan made each set (personal or IYC workspace).
2. ChatGPT data export or screenshots of the 20 generations with dates.
3. Zip SHA-256s in each repo match the files from that account.
4. `c2patool` (or contentcredentials.org/verify) on every original PNG, results recorded.
5. Prompts, and a statement that no third-party reference images were uploaded.
6. Confirmation no real brand, watch, hotel, coastline or artwork was prompted or imitated; reverse-image check on D04.
7. PDFs of the three OpenAI pages as of the generation date.
8. Fix upstream: D05 "no unresolved third-party rights", D06 "all imagery is CGI"; confirm which D04–D06 branch ships (working trees lack the AI section).

Cheap fallback: each of the five demos has an original CGI hero; re-capturing the thumbnails from those removes this gate for the Demo Center (not for the demo sites).

## 2. Arabic copy: AI first pass (not the native review)

Overall: fluent formal MSA, consistent register, correct number agreement, Western digits throughout, Arabic punctuation correct, `<bdi>` handles embedded Latin names.

Applied 2026-12-04 (disclosure-level errors; native reviewer to confirm):
- D05 caveat (C:340): "مولَّدة آليًا" dropped "AI" → names the "AI concept" label, says "مولَّدة بالذكاء الاصطناعي", "الفعلية".
- D08 caveat and caption (C:508, D:506): "نموذج ذكاء اصطناعي مباشر" read as "direct" → "فعلي"; "هذا محاكاة" → "هذه محاكاة".
- Home status lead (D:438): "موقعه" / "مُطلق" ambiguous → "وضعه الحالي" / "مُطبَّق لدى عميل".
- D07 context (C:421): "بيانات الاستشعار" implied real sensors → "بيانات شبيهة ببيانات الاستشعار".
- About page, EN and AR (D:349/562): stale "screenshots are placeholders" → only items in preparation show a placeholder.

Open for the native reviewer (should-fix; NRC = reviewer to confirm wording):

| Where | Issue | Proposal |
|---|---|---|
| alts C:129, 248, 300, 352, 402, 522 | period inside quoted English headline renders at the wrong end in RTL | drop the period or add U+200E (D07 alt already fixed) |
| D:497 | caption "صور بالذكاء الاصطناعي" vague | "صور مولَّدة بالذكاء الاصطناعي" (update `tests/e2e/media.spec.ts:10` with it) |
| C:389 (D06) | "لا توافر" reads "nothing available" | "الحجز محاكاة فقط: التوافر والدفع والحجز كلها غير حقيقية." |
| C:477, 481, 497 (D08) | "التجريبية" (trial) weakens "synthetic" | "مستندات خيالية مُعدّة لهذا العرض" (NRC) |
| C:434 | "منبّهات" = alarm clocks/notifications | "إنذارات" (C:417 already changed) |
| C:144, 156, 165, 175, 263, 271, 275, 293; D:399 | "أداة تهيئة" reads as technical setup | "أداة تخصيص" (NRC) |
| C:176, 188; D:494 | "render" translated two ways | "صور مُنشأة بالحاسوب" (NRC) |
| D:466, 469; C:591, 631, 666 | "النموذج" for "demo" collides with model | "العرض" |
| C:76 | wrong "replace X with Y" construction | "أن تستعيض عن الاستشارة داخل المتجر بالسرد…" |
| C:115 | "لا تتم معالجة" calque | "لا تُعالَج أي مدفوعات أو طلبات، ولا يُنفَّذ أي توصيل." |
| C:117 | "تفسير فني" | "تصوّر فني" (NRC) |
| C:203 | "موقع أعمال" = business site | "مفهوم لموقع يعرض أعمال استوديو معماري" |
| C:218 | "لفيلا Villa Rawda" redundant | "لفيلا روضة (Villa Rawda)" (NRC) |
| C:371 | "تجربتها كاملة" for "full offer" | "عرضها المتكامل — الإقامة والمطاعم والتجارب —" |
| C:402 | "مسبح لا متناهٍ" calque | "مسبح بلا حواف" (NRC) |
| C:536, D:510 | "إجرائية" opaque | "مولَّدة خوارزميًا" (NRC) |
| C:559 | "الكود" colloquial | "مولَّد برمجيًا" |
| C:631 | "النامية" evokes developing countries | "المتنامية" |
| D:419, 516 | drops "and AI" | add "وتجارب الذكاء الاصطناعي" |
| D:447 | "عنوان الصفحة" = page title | "رابط الصفحة" |
| D:518 | "كلٌّ منه" no antecedent | "كلٌّ منها" |
| D:543 | "الأنشطة" | "الشركات" |
| D:548 | adds "حقيقي", implies a real client | "من موقف تجاري، لا من تقنية بعينها." |
| D:549 | shaky accusative list | "حين يكون أي جزء محاكاةً، كالحجز أو بيانات القياس أو الاسترجاع، يوضح العرض ذلك صراحةً." (NRC) |
| `src/app/global-not-found.tsx:39` | "العنوان" ambiguous, "بشكل خاطئ" calque | "هذا الرابط غير موجود في مركز عروض IYC. ربما كُتب خطأً، أو أن المشروع غير منشور هنا." |

Nits: "علامة تجارية مفاهيمية" vs "علامة مفاهيمية" (C:114); dropped "can" (C:319); mixed agreement (C:448); "موسوم كصورة" calque (C:248, 300, 352, 402); diacritics مولّدة/مولَّدة; كنبة vs أريكة (C:352); "منحوتة خيوط محسوبة" (C:572); C:207 calques; "تخطَّ إلى المحتوى", "لديك مشروع في ذهنك؟", "أي حالة" (D:375, 439, 453); short label drops AI (D:398); button verb style mixed (D:430, 460, 568 vs 424, 478); "{n} من أصل {total} مشروعًا" only correct for 11–99 (D:455); "الموقع الرسمي لـ IYC" → "موقع IYC الرسمي" (D:567); "التخطيط" for layout (D:550).

Terminology to settle: demo → عرض توضيحي (not نموذج); configurator → أداة تخصيص; alarms → إنذارات; synthetic documents → مستندات خيالية; live AI model → نموذج ذكاء اصطناعي فعلي; fictional → خيالي (P02/P03 use افتراضي, NRC); showcase/gallery/exhibition all → معرض (NRC); deployment → نشر/تشغيل/مُطبَّق by context (NRC).

## 3. Names: preliminary web knockout (not clearance)

Web search and .com/.ae DNS/whois only. USPTO via mirrors; EUIPO/TMview, WIPO, UAE, KSA and Lebanon registries not searched.

| Name | Sector | Finding | Risk |
|---|---|---|---|
| ORRERY (D08) | enterprise AI assistant | active software studio ORRERY (orreryco.com, India) sells AI integration, RAG and MCP work: same name, same services | **high: renamed QUIRELL 2026-12-04** |
| HALATION (D09) | procedural-art exhibition | "Halation" exhibition, The Midway SF 2018; post-production and art-direction studios; descriptive word | medium |
| AELVORA (D06) | resort | several ELVORA users, incl. hotel amenities supply and a Dubai trading firm; aelvora.com for sale | medium-low |
| ILVANE (D01) | fragrance | no brand; ilvane.com registered 2026-01-11, points to Shopify | low (medium if not IYC's domain) |
| NERIVANE (D04) | watches | no brand; nerivane.com registered 2025-12-30, points to Shopify | low (medium if not IYC's domain) |
| TESSALINE (D07) | industrial digital twin | no use; tessaline.com registered 2025-12-10; Tesalin (pharma), Tessella (ex-analytics) not close | low |
| Norvale Components (D07) | fictional plant operator | no exact match; Northvale Korting (UK industrial) nearest | low |
| OSTREL, SAHN, NAWRA, ARC-01, Arc 39, Villa Rawda | | nothing close in the same field (Rawda is a common district name; Arc is crowded in watches) | low |

Counsel priority: ORRERY, HALATION, AELVORA; then confirm who registered ilvane.com, nerivane.com and tessaline.com. ORRERY alternatives with no exact web match (registry check still needed; all .com taken by third parties): QUIRELL, VELTRACE, SENNARY.

Owner decision 2026-12-04: D08 renamed **QUIRELL** in the Demo Center (copy, slug `/showcase/quirell/`). The D08 site (`i-chehab/iyc-demo-ai-experience`, `main` at `5a2de9d`) is renamed Quirell in English and Arabic (the Arabic brand «مدار» is replaced by the Latin name), and the thumbnail is recaptured from it. Open: registry check on QUIRELL (nearest web hits: Quire, Quirence; quirell.com is held by a third party).

## 4. D07 framing

Before: only the third caveat said TESSALINE is a fictional vendor; the card, hero lead, caption and alt did not, and "Norvale Components / Plant N4" (shown in the thumbnail) appeared nowhere. The screenshot's own EN/AR banner is unreadable at 480w.

Applied 2026-12-04: summary (card, hero lead, meta description) names TESSALINE as a fictional vendor; caption title "Concept demo · fictional vendor · simulated telemetry" and its note name the vendor; alt text quotes the in-image disclosure banner and names Plant N4 as fictional; caveat 3 names TESSALINE, Tessaline Twin and Norvale Components (Plant N4) as fictional; AR context no longer implies real sensors.

Still open (owner): confirm the wording; optionally move `conceptNote` into the detail hero for every item (it renders last in the aside, far below the claims on mobile); home featured lead (D:221/434) reads like three real organisations: "Concepts for a fragrance house, an industrial operation and a knowledge-heavy organisation — all fictional, …".
