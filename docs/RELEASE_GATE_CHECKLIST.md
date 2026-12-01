# Release-gate checklist: Demo Center

State on branch `worktree-content-integration` (2026-12-01). Every gate is **closed**. Ticking a box here does not open anything: each gate is opened only by the owner, in code or on the host.

## Closed by code (verified by tests on this branch)

- [x] Indexing off: `INDEXING_APPROVED = false`, `noindex, nofollow` on every page, `robots.txt` → `Disallow: /`. Unchanged from `c0027d8`.
- [x] No launch URL on any item, `APPROVED_LAUNCH_HOSTS` empty, every detail page shows a non-clickable status.
- [x] No canonical/hreflang (no `SITE_URL`), no external requests, only off-site link is `https://iyc.global/`.
- [x] P01–P03 cannot be approved for launch (`in-preparation`).
- [x] P01–P03 keep the placeholder; only D01–D09 show images (named in tests).

## Open: owner decisions before any public release

- [ ] **Access control on the host.** `noindex` is not access control. Password, SSO or IP allow-list must exist before the URL is shared.
- [ ] **Hosting, domain and `NEXT_PUBLIC_SITE_URL`.** None is defined. Do not invent one.
- [ ] **Media for public release.** Display in the preview was owner-instructed; public publication of the D01–D09 thumbnails is not approved.
- [ ] **AI imagery rights (D01, D03–D06).** Generator terms and provenance are owner-reported and unreviewed.
- [ ] **D04 and D06 media are provisional.** Refresh them from the final-corrections handoff once it is published (steps in `docs/MEDIA_PROVENANCE.json`).
- [ ] **Native Arabic review** of the catalogue copy, disclosure captions and alt text.
- [ ] **Trademark clearance** of all concept names. D07 fictional-vendor framing review.
- [ ] **Launch URLs.** Per item: `url`, `publicLaunchApproved`, `approvalReference`, plus the host in `APPROVED_LAUNCH_HOSTS` (`docs/CATALOGUE.md` §3).
- [ ] **Indexing decision**, last, after all of the above.
