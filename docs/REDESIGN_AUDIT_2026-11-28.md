# FLEX Saudi global redesign — assessment and verification

Date: 28 November 2026 (Saudi Arabia). Branch: `concept/saudi-global-trade-2026-11-28`.

## Assessment

The original concept scores **56/100** against the revised worldwide import/export and graphics brief. The redesign scores **84/100**, rounded from **83.72**, using the same 13 weighted dimensions. These are professional reviewer judgments, not Lighthouse results, measured conversion uplift, a penetration test or a WCAG certificate.

An independent source/DOM review established the rubric. The parent then verified the deployed design and interactions in Chromium. Performance, accessibility and commercial ratings remain conservative because field measurements, physical-device tests, independent screen-reader checks and an operational lead pipeline are outside the completed preview.

| Dimension | Weight | Original | Redesign |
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

## Completed browser checks

The initial deployed revision was `d7bedfa77d1f781e63fea58f424d675ba7f48965`, at `https://flex-continuity-in-motion-c1lwf4dt6-basheers-projects-f8162050.vercel.app/`. The final polish revision supersedes it on the same redesign branch; obtain the latest preview from its pull request or Vercel deployment metadata.

- Inspected the desktop hero, world map, warehouse composition, service illustrations, digital concept and enquiry dialogs.
- Used the actual page in same-origin responsive frames at **360, 390, 768 and 1280 CSS pixels**. Document scroll width equaled client width at every checked width: 345, 375, 753 and 1265 pixels respectively, after browser scrollbar space. No horizontal document overflow was observed. These are browser frame checks, not physical-phone emulation.
- At 360 pixels, mobile menu opened and its anchor action closed it correctly. Arabic changed both `lang` and `dir`; the page remained within its viewport.
- Selected **Imports**, **Brazil** and **Plan this connection**. Verified origin Brazil and destination Saudi Arabia in both English and Arabic.
- Prepared a test enquiry, copied the real browser clipboard result and verified it matched the displayed summary. Editing the cargo invalidated that summary and disabled the stale copy/email actions.
- Verified a fully Arabic brief on the narrow layout, including Arabic route names and planning context. The dialog itself had no horizontal overflow.
- Selected the Move and Connect service tabs, opened transport and digital detail dialogs, and closed them with Escape. Warehouse enquiry selected storage and hid the destination requirement.
- Road filtering showed UAE, Kuwait, Bahrain, Qatar, Oman, Jordan and Iraq; it did not imply a road route to overseas markets.
- Footer Pause synchronized the map Pause state. Local fonts loaded, and no broken images were observed. No site-origin warning/error appeared in the inspected log sample; unrelated browser-extension metadata errors were excluded.

## Defects caught and corrected

- The globe originally closed horizon-crossing polygon fragments with a chord, causing a wedge over northern Eurasia. Geography now uses a cached inverse-orthographic projection from the same local Natural Earth polygons. Animated routes are separate. The map agent checked projection round-trips over 8,019 visible points; final browser review confirms the rendered outcome separately.
- Local font files do not include every decorative Unicode arrow/pause character. Interface arrows now use SVG paths or CSS geometry. Translated text stays outside icon markup so language replacement cannot delete the icon.
- Earlier integration findings were resolved: localized map enquiry payloads, bidirectional motion state, Arabic illustration/process labels, alternate text and menu-state labels, and stale-summary invalidation.
- The explicit root cache rule now matches `/`; local-only font/style policy removes unused Google font origins.

## DOM and build checks

**14 map checks** and **23 integrated checks** passed. JSDOM substitutes observers, native dialogs, canvas and clipboard for logic checks; actual browser checks above complement those substitutes. Tests cover market selection, reversal of route fields, required-field validation, storage/transport switching, regenerated summaries, translation coverage, keyboard tab order and motion synchronization. No untranslated declared static strings or captured initialization errors remained.

`npm run build` assembles two pages and 15 allowlisted assets, plus robots instructions. It requires no runtime framework or third-party build dependency. All four WOFF references resolve.

## Deployed output and recovery verification

The HTTP check covered **18 intended URLs**, all returning 200, including pages, fonts, geography, logo, scripts/styles and the three archive photographs. Six legacy/internal paths returned **404**, independently checked with HTTP and the Vercel connector:

- `/README.md`
- `/privacy.html`
- `/llms.txt`
- `/GLOBAL_RESTORE.md`
- `/docs/BASELINE_AUDIT_2026-11-28.md`
- `/scripts/build-global.mjs`

Observed headers include CSP, noindex, HSTS, nosniff, referrer policy and permissions policy. Review-page cache policy is no-store; assets cache for one hour. A minor root no-store mismatch found in the first deployment was corrected before the final release.

The original alias and immutable original deployment returned identical HTML, SHA-256 `fe3950a5bbad7f6f6f568504b54703a12dc796291712e0198cbfc3f012f69132`. Both retained the original continuity script. The backup branch resolves exactly to `cfd1b467d360a2db407aaba95f3524c7e95e18d0`. The redesign is deployed separately; the original concept alias and official FLEX domain remain unchanged.

## Remaining commercial limits

The map illustrates planning connections, not live traffic, published carrier schedules or overseas FLEX offices. Enquiries are prepared locally for user-controlled copy/email; no CRM, live rate, booking or tracking backend is connected. Photos remain archive material showing historical site conditions. Current photography and commercial proof, confirmed service coverage, an owned enquiry pipeline and field experience measurements are the next improvements that would justify a higher score.
