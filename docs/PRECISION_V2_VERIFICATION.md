# FLEX Precision Edition: release verification

Date: 28 November 2026. Preview revision; production promotion is outside this release.

## Why this revision exists

The user supplied mobile screenshots demonstrating oversized regional map labels, overly simple service diagrams and weak hierarchy. The earlier 84/100 assessment did not expose the map failure under deployed Content Security Policy and should not be used as acceptance evidence.

## Preserved versions

1. Original concept source: `cfd1b467d360a2db407aaba95f3524c7e95e18d0`, branch `backup/continuity-before-global-redesign-2026-11-28`.
2. First global redesign source: `0a77c40208eaa7b7e34acbf80fb51df8b492a567`, branch `backup/global-edition-v1-2026-11-28`.
3. Precision Edition: new commits on `concept/saudi-global-trade-2026-11-28`, reviewed through a separate preview deployment.

## Corrections implemented

- Screen-sized HTML map labels replace scale-dependent SVG labels. SVG geometry uses presentation attributes; the strict CSP is retained.
- Keyed market controls preserve keyboard focus. Route details and direction feed the enquiry and planner.
- New generated road and port concept visuals accompany the authentic warehouse archive. Clear captions distinguish their provenance.
- Logistics service names, English and Arabic copy, dangerous goods acceptance language and optional Incoterms fields define scope without invented service guarantees.
- Import, export and domestic shipment planning includes cargo profile, six stages, information requirements, responsible parties and confirmation points. Playback starts only after a user action.
- Transport, storage and project enquiries have separate drafts. A newly selected map route, planner context or service clears unsupplied fields rather than silently merging an old shipment. Project enquiries do not require freight endpoints.
- The warehouse image opens a three-image gallery. Document workflow tabs have distinct content and keyboard navigation.
- Motion shares global pause/reduced-motion controls and offscreen/hidden-page management.

## Automated verification

31 focused integrated checks pass against unchanged source, with both partials and all four scripts loaded; zero runtime errors in the DOM harness. Coverage includes draft separation, fresh-plan clearing, project validation, optional fields, EN/AR enquiry payloads, summary invalidation/copy, gallery, document tabs, hero direction and motion.

The map layout harness covers 992 combinations of width (360/390/768/1280), language, direction, scope, transport mode and eligible market. This is DOM/projection evidence rather than proof of physical-device rendering. Browser verification is required before acceptance.

## Live browser acceptance

Browser checks completed against preview commit `44dcb3f66e01bafd54a4c0dda39d4e890c981d24` at https://flex-continuity-in-motion-ivyox22s2-basheers-projects-f8162050.vercel.app/.

- The exact Road → GCC & Middle East → Kuwait case renders at 360 px in both languages. Computed label size is 12 px, and no SVG country text remains.
- EN and AR page widths 360/390/768/1280 have equal client and scroll widths. The desktop browser uses a 15 px scrollbar; these are CSS viewport checks, not device emulation.
- Brazil → Saudi import details correctly populate a new freight enquiry. Optional trade terms and classification are included in the prepared brief. Native clipboard output equals the visible brief; edits disable copy/email until regeneration.
- Switching freight to storage clears the required location and cargo rather than leaking the earlier Brazil route. Project enquiries submit a local brief without freight endpoints.
- The planner advances from stage 2 to stage 6 after explicit Play. Scenario, cargo profile, stage and considerations transfer into EN and AR briefs. DG notes are 675 characters, within the existing 1,000-character field limit.
- Warehouse gallery opens all three existing photographs; keyboard arrows change the photograph, Escape closes it and focus returns to the initiating image button.
- Document tabs respond to keyboard End and show the matching content. Global pause sets the decorative scene animation state to paused, updates the map and disables planner playback.
- Main and review page browser logs contain zero application errors or CSP violations; extension logs are excluded.
- Visual inspection includes desktop hero, warehouse and document workflow, mobile road/port service panels, regional map, enquiry dialog and Arabic planner/hero.

Final polish after this inspection standardizes “Sea freight”, localizes the decorative hero index, corrects the Arabic FMCG translation, gives the planner counter an isolated LTR numeric sequence and aligns the map heading with the sans-serif design system. The final deployment receives a targeted smoke check after publication.

## Deployment and recovery checks

- The preview responds HTTP 200 and retains `style-src 'self'` with no inline-style exception, self-hosted scripts/fonts and noindex headers.
- Both new WebP assets respond HTTP 200 (84,602 and 161,408 bytes). The internal audit document returns HTTP 404 from the preview; repository documentation is outside the public build allowlist.
- The original concept alias still responds HTTP 200 with exact unchanged HTML SHA-256 `fe3950a5bbad7f6f6f568504b54703a12dc796291712e0198cbfc3f012f69132`.

## Scope of evidence

This is a design preview and interaction review. No physical Android/iOS device lab, field Core Web Vitals measurement, penetration test or independent accessibility certification has been performed. The site generates a user-reviewed enquiry for copy/email; it has no CRM submission, rate engine, booking backend or live shipment feed.
