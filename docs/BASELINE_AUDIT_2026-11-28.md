# FLEX Continuity in Motion — independent baseline audit

Audit date: 28 November 2026. Baseline source: `cfd1b467d360a2db407aaba95f3524c7e95e18d0` in `balbayaty/flex-logistics-site`. Live URL: https://flex-continuity-in-motion.vercel.app/ .

## Scope and confidence

Read-only inspection of deployed HTML, CSS, JavaScript, Vercel configuration, and selected publicly accessible legacy paths. Live HTTP checks succeeded through the authenticated Vercel fetch tool. The parent subsequently inspected the live baseline through the cloud browser and reported a cluttered warehouse-panorama hero, a small low-contrast side note over the photograph, flat regional map polygons, oversized surrounding headings and small route-detail fonts. This supports the visual rating below. The audit agent did not independently render the site; full responsive and interaction tests remain pending. No Lighthouse, penetration-test, WCAG conformance, or field-analytics claim is made.

## Initial reviewer score: 56/100

This is a weighted reviewer assessment against the user's revised brief: an impressive Saudi logistics brand website that clearly communicates global imports and exports. It is not a measured performance score or a certification. A 90+ score requires coherent visual direction, complete working interactions, strong readability and responsiveness, honest content, and evidence from rendering/tests.

| Criterion | Weight | Baseline | Evidence / interpretation |
|---|---:|---:|---|
| Visual direction and hierarchy | 12% | 56 | Consistent brand palette, but repeated dark gradients, stock-card modules, and tiny labels diminish distinction. Parent's live browser inspection supports the assessment. |
| Photography and graphic composition | 8% | 50 | Authentic WH36 photos are valuable; repeated crops and heavy overlays reduce visual character. Illustrative stock transport/port assets do not form a unified art direction. |
| Global trade map and directional meaning | 15% | 28 | Nine regional route choices only. One Dammam-origin path; no imports toggle, global reach, direction comparison, or market filtering. This score measures fit to the revised global brief. |
| Value proposition and storytelling | 10% | 68 | Clear range of logistics services and sensible commodity acceptance language. Hero emphasizes disruption/continuity more than Saudi-to-world capability. Little verified commercial proof. |
| Navigation and interaction quality | 8% | 65 | Real service dialogs, language switch, mobile menu, route selection and enquiry builder. Enquiry can copy stale content after edits; motion reveal bug verified in code. |
| Responsive and mobile execution | 8% | 72 | Several thoughtful breakpoints and tablet containment fixes are present. Dense small labels and a tall stacked map/details block remain concerns. Provisional pending rendering. |
| Accessibility | 8% | 58 | Native dialogs, form labels, skip link, focus treatments, reduced-motion support. Small text colors fail ordinary text contrast; persistent motion lacks a visible pause control. Full keyboard/screen-reader testing pending. |
| Arabic / localization completeness | 6% | 62 | Main copy and RTL layout supported, but map destination labels, generated enquiry, several ARIA labels and panel labels remain English. |
| Performance and animation efficiency | 6% | 70 | Static HTML/CSS/JS avoids framework overhead. Four Google font families, external stock images, no-store assets, and persistent off-screen animation are avoidable costs. No field/Core Web Vitals measurements. |
| Security / privacy architecture | 5% | 74 | Restrictive CSP and security headers; no telemetry or form backend. Repository root is served publicly; preview is not access controlled. No secret exposure established. This is not a security certification. |
| Commercial conversion | 5% | 48 | Clear CTA and an enquiry builder, but only copy/mailto output; no lead delivery, validation, acknowledgement or tracking. That is acceptable for a prototype but incomplete for launch. |
| Content governance / publication hygiene | 5% | 35 | Live legacy files carry unverified capabilities and unrelated-company domain/contact information. Noindex prevents intended indexing, not public access. |
| Maintainability / recovery | 4% | 60 | Small static codebase and Git history are strengths. Long compressed CSS/JS, patch layers, stale README and whole-repository publish output weaken upkeep. Parent is establishing a durable backup and isolated branch. |

Weighted raw result: 55.69; rounded result: **56/100**.

## Highest-priority verified findings

### 1. Public legacy material contaminates the otherwise cautious concept

On 28 November 2026 all of these returned HTTP 200:

- https://flex-continuity-in-motion.vercel.app/README.md
- https://flex-continuity-in-motion.vercel.app/privacy.html
- https://flex-continuity-in-motion.vercel.app/llms.txt

`llms.txt` presents claims including 200,000+ sqm, 10,000+ vetted carriers, SFDA pharmaceutical cold-chain capability, Class 2–9 authorization, 99.9% temperature compliance, and 15+ countries. This audit has not verified them, and they conflict with the careful homepage review framing. It also identifies `flexlogistics.com` and `info@flexlogistics.com`, the unrelated-company identity already flagged in prior PR notes. The legacy privacy page points to `flexlogistics.com/privacy.html` and `dpo@flexlogistics.com`.

Cause: `vercel.json` publishes `outputDirectory: "."`, exposing the repository rather than a reviewed distributable.

Remedy: build an allowlisted `dist/` containing only the redesigned website, required assets and intentional public metadata. Keep README, internal audit/backup material, raw photography, tests, old legal pages and legacy AI descriptions out of the deployment output. Verify the legacy URLs return 404 on the new preview. This recommendation does not authorize modifying the old live preview.

### 2. Enquiry output can become stale

`createBrief()` stores the prepared text in `state.briefText`. No `input` or `change` listener invalidates that result. Changing fields or switching transport/storage mode after preparation leaves Copy/Open email using the previous summary.

Remedy: invalidate/rebuild on every relevant edit and mode/market/direction change; show the exact preview summary; keep origin/destination consistent with import/export direction. Generate the summary in the chosen interface language.

### 3. Entrance motion is accidentally disabled

JavaScript adds `js-ready` to `document.documentElement` (`<html>`), while CSS's fallback is `body:not(.js-ready) .appear`. The body never receives the class, so the fallback always wins and sets all reveal elements visible/untransformed.

Remedy: use `html:not(.js-ready) .appear` or apply the class consistently. Retain a no-JS visible fallback and respect reduced motion.

### 4. Typography and color contrast need correction

Calculated directly from the declared sRGB tokens:

| Text / background | Contrast |
|---|---:|
| `#d88500` on white | 2.89:1 |
| `#d88500` on `#f7f7f5` | 2.69:1 |
| Footnote `#8e989f` on `#f7f7f5` | 2.74:1 |
| Main muted `#657281` on `#f7f7f5` | 4.58:1 |

The CSS uses many 6–11 px labels. Use orange as a graphical accent or on dark backgrounds; use a darker amber/brown for small text on light surfaces. Aim for legible 12–14 px supporting labels and 16–18 px main body copy where practical.

WCAG primary references:

- Contrast minimum: https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum
- Pause/stop/hide: https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide

Search result references available to parent (must open before citing): `turn640278638search2` and `turn640278638search0`.

### 5. Map animation never stops off-screen

`startCargoAnimation()` continually queues `requestAnimationFrame`. Hidden-document logic skips updates but still queues frames; being off-screen does not stop it. Reduced motion is read at animation start, not dynamically reflected if the preference changes during the session. The information is nonessential and loops without a visible pause control.

Remedy: pause when off-screen or document hidden, expose Motion On/Off, respond to the media query's change event, and freeze paths/markers meaningfully in reduced-motion mode.

## Recommended visual/functional direction

1. **Make Saudi Arabia the anchor of a global trade story.** A properly projected world map, Saudi outline/hub emphasis, and clearly directional paths should communicate the requested capability immediately.
2. **Provide Exports / Imports / Both.** Export direction is Saudi → market; import direction is market → Saudi. Use arrows and labels as well as separate colors. Avoid fake shipment volumes or implying actual offices/operated routes.
3. **Offer a usable market list and context panel.** Selected market, movement direction, illustrative gateway/mode, route-review context, and an enquiry CTA should work on keyboard/mobile even when the map is not useful to the visitor.
4. **Keep regional road detail as a layer.** The earlier Gulf/Levant/Egypt corridor concept is useful; extend the global view rather than discarding all local context.
5. **Give the page a coherent graphic language.** Strong typography, disciplined spacing, fewer repetitive cards, composed authentic imagery, custom operational illustrations, and a restrained two-color route grammar.
6. **Use authentic photos intelligently.** Preserve the official FLEX logo and real WH36 archive assets. Avoid generating fake FLEX facilities or inventing operational scale. Clearly distinguish illustrative visuals where material.
7. **Bring the interaction to the commercial task.** Map choices should prefill a current, editable enquiry; the visitor should see exactly what gets copied or emailed.

## Baseline source links

- HTML: https://github.com/balbayaty/flex-logistics-site/blob/cfd1b467d360a2db407aaba95f3524c7e95e18d0/index.html
- CSS: https://github.com/balbayaty/flex-logistics-site/blob/cfd1b467d360a2db407aaba95f3524c7e95e18d0/assets/continuity.css
- JavaScript: https://github.com/balbayaty/flex-logistics-site/blob/cfd1b467d360a2db407aaba95f3524c7e95e18d0/assets/continuity.js
- Deploy configuration: https://github.com/balbayaty/flex-logistics-site/blob/cfd1b467d360a2db407aaba95f3524c7e95e18d0/vercel.json

## Checks still required before the redesigned preview is called verified

- Desktop and mobile screenshots, including Arabic.
- No horizontal overflow at 360, 393, 768, 1024 and 1440 px.
- Map import/export/both controls, market filtering, keyboard operation, reduced-motion and pause.
- Enquiry regeneration after edits, mode/direction changes, Arabic output, copy behavior and email URI.
- No console/page errors or failed required asset requests.
- Legacy paths excluded from the new preview and no production alias changes.
- Backup branch/commit/deployment links, with a concrete restoration route.

