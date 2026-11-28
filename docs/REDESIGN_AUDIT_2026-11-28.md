# FLEX Saudi global redesign — independent source / DOM review

Date: 28 November 2026. Working tree: `/workspace/scratch/72d0effbd2b6/flex-site` on `concept/saudi-global-trade-2026-11-28`.

## Scope

Reviewed the replacement homepage, `assets/global.css`, `assets/global.js`, map implementation, build allowlist and recovery/configuration documents. Ran a combined-page JSDOM regression script at `/workspace/scratch/72d0effbd2b6/map-test/test-integrated.cjs`. Native dialogs, observers, clipboard and canvas were stubbed for DOM logic checks. These tests do not establish rendered layout, real browser focus trapping, Canvas appearance, network performance, clipboard permissions or email-client behavior. Parent handles live cloud-browser validation.

## Integrated test result

The audit agent's initial run produced **22 passed, 1 failed**, with no captured runtime errors. The parent then fixed the receiver, translation and control-state findings and reran the same combined harness: **23/23 passed**, with an empty untranslated-static-text report. The parent handles cloud-browser validation separately.

Passing coverage:

- Local world geometry renders 176 country features and the world market list.
- Map export/import origin and destination flow correctly into enquiry fields.
- A prepared enquiry is visible and the copied text exactly equals that summary.
- Field edits invalidate the old summary and disable Copy/Open email.
- Regeneration uses the edited values.
- Switching to storage excludes the destination from validation and output.
- Switching back to transport requires the destination.
- Whitespace-only required values are rejected.
- Language changes invalidate previous summaries and apply RTL.
- Arabic headings and map-prefilled locations are Arabic.
- Arabic service dialog and service-enquiry notes are localized.
- Capability tabs support ArrowRight, End and reversed RTL arrow order with roving focus and panel visibility.
- Following the map agent's integration fix, global pause/resume reaches map state.
- Every declared `data-i18n` string has an Arabic translation.

Resolved failing case: the receiver previously used raw `mode`, `market` and `direction` IDs. The map now supplies localized `modeLabel`, `marketLabel` and `directionLabel`, and the main receiver uses them.

## Priority integration issues reported

1. Site-wide motion initially did not reach the map/globe. Map agent fixed the map listener and canvas response. Reverse sync still needs the main UI to listen without re-emitting: map Pause should update body animation class and footer control label/state as well.
2. Use localized map payload labels in enquiry notes.
3. Translate remaining static illustrations and labels: ORIGIN/DESTINATION; DOCUMENTS/FREIGHT/CUSTOMS/DISTRIBUTION; four process stage labels; ROAD FREIGHT / INTEGRATED LOGISTICS / INDUSTRIAL & CHEMICAL section captions.
4. Translate navigation/group ARIA labels and photograph alternative text where appropriate.
5. `closeMenu()` should also reset its localized accessible label; language changes should reflect whether it is open.
6. Verify the font pass resolves the referenced `manrope-latin.woff2` and `arabic.woff2` paths. At first review only TTF downloads were present. This is in-progress work, not a conclusion that the completed deployment will fail.
7. If the review page adds separate CSS/JS, add those files to the explicit build allowlist.

## Content/publication boundary

The new build uses an explicit reviewed `dist/` output rather than serving the repository root. The audit agent inspected the actual built tree: **17 public files, no forbidden legacy/source/restore files, and all four local WOFF references resolve**. Only three explicitly listed WH36 photos are copied. The sole missing local reference at that point was the in-progress `/review.html`; rebuild after it is added. Deployed 404s still need confirmation in the live preview.

The parent reports the earlier integration findings resolved: localized map payloads, bidirectional motion state, static diagram/process labels, ARIA and photo alternate text, menu label state and local fonts. No further source-level showstopper was identified after those corrections. Optional tests were stopped once the specific risks were covered.

## Provisional post-change scorecard

The same baseline rubric produces **83.72/100, rounded to 84/100**, as a source/DOM-stage estimate after the integration fixes. It remains conditional on live rendering checks and the completed review-page build. Do not report this as a measured score, a completed browser audit or a 90+ enterprise certification. Visual/mobile scores are provisional because this audit agent has not rendered the new site. Conversion remains below other categories because enquiry delivery is still copy/mailto rather than an integrated lead pipeline.

| Dimension | Weight | Baseline | Provisional redesign |
|---|---:|---:|---:|
| Visual direction and hierarchy | 12% | 56 | 82 |
| Photography and graphic composition | 8% | 50 | 79 |
| Global trade map and directional meaning | 15% | 28 | 87 |
| Value proposition and storytelling | 10% | 68 | 84 |
| Navigation and interaction quality | 8% | 65 | 90 |
| Responsive/mobile execution | 8% | 72 | 80 |
| Accessibility | 8% | 58 | 83 |
| Arabic/localization | 6% | 62 | 88 |
| Performance/animation efficiency | 6% | 70 | 85 |
| Security/privacy architecture | 5% | 74 | 87 |
| Commercial conversion | 5% | 48 | 64 |
| Content governance/publication hygiene | 5% | 35 | 90 |
| Maintainability/recovery | 4% | 60 | 86 |

Main gains: world geography and reversible Saudi-centric direction, a coherent graphics system, locally prepared enquiry integrity, local assets, explicit output boundary and durable recovery. Remaining score limits: concept-level commercial proof, no enquiry backend, no field performance data, no independent screen-reader conformance review, map labels still relatively small, and no completed launch approval.

