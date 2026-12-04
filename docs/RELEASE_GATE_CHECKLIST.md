# Release-gate checklist: Demo Center

State on branch `worktree-content-integration` with the content closure committed on top of `33e353a`, re-verified on 2026-12-01 (`docs/CONTENT_CLOSURE_REPORT.md`). Every gate is **closed**. Ticking a box here does not open anything: each gate is opened only by the owner, in code or on the host.

## Closed by code (re-verified on the final build)

- [x] Indexing off: `INDEXING_APPROVED = false`, `noindex, nofollow` on all 36 exported HTML files, `robots.txt` → `Disallow: /`. Config unchanged from `c0027d8`.
- [x] No launch URL on any item (`url: null`, `publicLaunchApproved: false` on all 12), `APPROVED_LAUNCH_HOSTS` empty, every detail page shows a non-clickable status.
- [x] No canonical/hreflang (no `SITE_URL`), no external requests, only off-site link is `https://iyc.global/`.
- [x] P01–P03 cannot be approved for launch (`in-preparation`).
- [x] P01–P03 and D08 keep the placeholder; only D01–D07 and D09 show images (named in tests).

## Open: owner decisions before any public release

Each item is a separate decision. Clearing one says nothing about the others.

- [ ] **Owner public-release approval.** Nothing on this branch is approved for public release. That covers the hub, the catalogue copy and the D01–D07 and D09 thumbnails. Showing the thumbnails in the owner-review preview is all that was authorized, and preview approval is not publication approval.
- [ ] **Access control on the host.** `noindex` is not access control. Decided 2026-12-04: Cloudflare Access in front of Cloudflare Pages. Not configured yet. It must cover `demos.iyc.global`, the project's `*.pages.dev` production hostname and every preview deployment **before the first deploy**.
- [ ] **Hosting, domain and `NEXT_PUBLIC_SITE_URL`.** Decided 2026-12-04: Cloudflare Pages, `https://demos.iyc.global` (the `iyc.global` zone is already on Cloudflare). `NEXT_PUBLIC_SITE_URL` goes in as a Pages build variable (`.env.example`). `public/_headers` sends `X-Robots-Tag: noindex, nofollow`. Pages project, custom domain and DNS record not created yet.
- [ ] **AI imagery rights: D01, D03, D04, D05, D06.** The thumbnails show AI-generated editorial images. Generator terms and provenance are owner-reported and unreviewed. First-pass review 2026-12-04: all five recorded as ChatGPT image generation, verdict conditional on the evidence listed in `docs/RELEASE_GATE_PREWORK_20261204.md` §1. D02's own site also carries AI images; add D02 here before any D02 launch URL.
- [ ] **Native Arabic review** of the catalogue copy, disclosure captions and alt text. No evidence of a review exists. An AI first pass (2026-12-04) fixed 4 disclosure-level errors; 22 should-fix and 14 nit items wait for the native reviewer (`docs/RELEASE_GATE_PREWORK_20261204.md` §2).
- [ ] **Name clearance (trademark) for all concept names.**
  - D01–D09 brand names: ILVANE, OSTREL, NAWRA / Atelier Nawra, NERIVANE, SAHN / Sahn Atelier, AELVORA, TESSALINE / Tessaline Twin, QUIRELL, HALATION.
  - The model and place names in the copy and alt text: ARC-01, Arc 39, Villa Rawda.
  - Norvale Components / Plant N4 (fictional plant operator, visible in the D07 thumbnail).
  - Preliminary web knockout 2026-12-04 (not clearance): ORRERY high risk, so D08 was renamed QUIRELL (owner decision 2026-12-04); QUIRELL still needs a registry check. HALATION and AELVORA medium (`docs/RELEASE_GATE_PREWORK_20261204.md` §3).
  - The D08 demo site (`i-chehab/iyc-demo-ai-experience`) still uses ORRERY; rename it and supply a QUIRELL screenshot before D08 gets a thumbnail or launch URL.
  - P01–P03 use generic descriptors.
- [ ] **D07 fictional-vendor framing review.** The plant, the vendor and the telemetry are fictional or simulated. Copy updated 2026-12-04 so the card, hero, caption, alt text and caveats all name the vendor as fictional (`docs/RELEASE_GATE_PREWORK_20261204.md` §4); owner to confirm.
- [ ] **Launch URLs.** Per item: `url`, `publicLaunchApproved`, `approvalReference`, plus the host in `APPROVED_LAUNCH_HOSTS` (`docs/CATALOGUE.md` §3).
- [ ] **Indexing decision**, last, after all of the above.

## Resolved for the internal preview (owner decisions 2026-12-01)

These items do not open any public-release gate.

- [x] **D04 and D06 thumbnails are final for internal preview use.** Evidence: `docs/MEDIA_ADDENDUM_20261201.json` (SHA-256 in `docs/MEDIA_ADDENDUM_20261201.json.sha256`). The `provisional` flag is removed.
- [x] **Responsive thumbnails.** 480w, 960w and 1200w variants were derived from the verified originals; 1080w was rejected by the measurement rule.
- [x] **Project-card links and detail-page prev/next links no longer prefetch.** Detail-route preloads of the neighbouring 1440w heroes no longer fire. Navigation and the page's own hero loading are unchanged.
