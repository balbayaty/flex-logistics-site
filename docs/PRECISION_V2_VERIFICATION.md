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

Pending preview deployment and rendered checks. The review page is deliberately marked as in progress until these checks are complete.

## Scope of evidence

This is a design preview and interaction review. No physical Android/iOS device lab, field Core Web Vitals measurement, penetration test or independent accessibility certification has been performed. The site generates a user-reviewed enquiry for copy/email; it has no CRM submission, rate engine, booking backend or live shipment feed.
