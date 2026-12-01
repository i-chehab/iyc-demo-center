# Release-gate checklist: Demo Center

State on branch `worktree-content-integration` with the content closure committed on top of `33e353a`, re-verified on 2026-12-01 (`docs/CONTENT_CLOSURE_REPORT.md`). Every gate is **closed**. Ticking a box here does not open anything: each gate is opened only by the owner, in code or on the host.

## Closed by code (re-verified on the final build)

- [x] Indexing off: `INDEXING_APPROVED = false`, `noindex, nofollow` on all 36 exported HTML files, `robots.txt` → `Disallow: /`. Config unchanged from `c0027d8`.
- [x] No launch URL on any item (`url: null`, `publicLaunchApproved: false` on all 12), `APPROVED_LAUNCH_HOSTS` empty, every detail page shows a non-clickable status.
- [x] No canonical/hreflang (no `SITE_URL`), no external requests, only off-site link is `https://iyc.global/`.
- [x] P01–P03 cannot be approved for launch (`in-preparation`).
- [x] P01–P03 keep the placeholder; only D01–D09 show images (named in tests).

## Open: owner decisions before any public release

Each item is a separate decision. Clearing one says nothing about the others.

- [ ] **Owner public-release approval.** Nothing on this branch is approved for public release. That covers the hub, the catalogue copy and the D01–D09 thumbnails. Showing the thumbnails in the owner-review preview is all that was authorized, and preview approval is not publication approval.
- [ ] **Access control on the host.** `noindex` is not access control. Password, SSO or IP allow-list must exist before the URL is shared.
- [ ] **Hosting, domain and `NEXT_PUBLIC_SITE_URL`.** None is defined. Do not invent one.
- [ ] **AI imagery rights: D01, D03, D04, D05, D06.** The thumbnails show AI-generated editorial images. Generator terms and provenance are owner-reported and unreviewed.
- [ ] **Native Arabic review** of the catalogue copy, disclosure captions and alt text. No evidence of a review exists.
- [ ] **Name clearance (trademark) for all concept names.**
  - D01–D09 brand names: ILVANE, OSTREL, NAWRA / Atelier Nawra, NERIVANE, SAHN / Sahn Atelier, AELVORA, TESSALINE / Tessaline Twin, ORRERY, HALATION.
  - The model and place names in the copy and alt text: ARC-01, Arc 39, Villa Rawda.
  - P01–P03 use generic descriptors.
- [ ] **D07 fictional-vendor framing review.** The plant, the vendor and the telemetry are fictional or simulated.
- [ ] **Launch URLs.** Per item: `url`, `publicLaunchApproved`, `approvalReference`, plus the host in `APPROVED_LAUNCH_HOSTS` (`docs/CATALOGUE.md` §3).
- [ ] **Indexing decision**, last, after all of the above.

## Resolved for the internal preview (owner decisions 2026-12-01)

These items do not open any public-release gate.

- [x] **D04 and D06 thumbnails are final for internal preview use.** Evidence: `docs/MEDIA_ADDENDUM_20261201.json` (SHA-256 in `docs/MEDIA_ADDENDUM_20261201.json.sha256`). The `provisional` flag is removed.
- [x] **Responsive thumbnails.** 480w, 960w and 1200w variants were derived from the verified originals; 1080w was rejected by the measurement rule.
- [x] **Project-card links and detail-page prev/next links no longer prefetch.** Detail-route preloads of the neighbouring 1440w heroes no longer fire. Navigation and the page's own hero loading are unchanged.
