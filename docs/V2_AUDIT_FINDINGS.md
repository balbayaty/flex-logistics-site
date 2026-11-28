# FLEX v2 — independent critical audit and release criteria

**Reviewed baseline:** Git commit `0a77c402` in `balbayaty/flex-logistics-site`.
**Evidence:** source/configuration at that exact commit; four user-supplied Android screenshots; focused JSDOM reproductions of two state/focus bugs. The final section records a subsequent review of the new working source. This audit agent made no application-source edits, browser calls, deployments or commits; only its report and scratch test harness were written.

**Conclusion:** The previous 84/100 was too confident as a design decision aid. Passing DOM behavior checks did not establish acceptable Android rendering or premium art direction. The supplied screenshots demonstrate a release-blocking map defect and a substantial mismatch between the requested visual standard and the delivered truck/box illustrations. Do not defend the earlier score or replace it with another optimistic number before correcting and visually verifying these issues.

## Evidence files

- `upload/378768.jpg`: regional road map on Android, with map-covering Saudi Arabia and Kuwait labels.
- `upload/378772.jpg`: toy-like truck illustration occupying most of a mobile viewport.
- `upload/378774.jpg`: generic box/network illustration with little informational value.
- `upload/378770.jpg`: authentic warehouse image; useful visual evidence, but paired with oversized introductory copy and a misleading decorative action arrow.

## Prioritized issue register

| Priority | Finding | Evidence and consequence | Required correction |
|---|---|---|---|
| P0 | Regional map labels cover the geography | Screenshot 378768. `renderMap()` changes the SVG viewBox from width 1080 to 124. Text becomes enormous in the delivered Android render. | Keep labels in screen-space HTML/CSS pixels, bound them to the map viewport, and test both world and regional modes. Geography must remain visible. |
| P0 | Map styling conflicts with deployed CSP | `el()` applies all attributes with `setAttribute`; route/text definitions pass a `style` attribute. Deployed CSP is `style-src 'self'`. Restrictive CSP blocks `setAttribute('style', ...)`, while individual style-property assignments are permitted. The intended regional scale factor is `.14`; ignoring those inline font sizes leaves the CSS 15–16 SVG-unit text to enlarge with the regional viewBox. This is a strong technical explanation of the screenshot, pending a deployed browser confirmation. | Eliminate generated inline style attributes and `cssText`; use external classes, presentation attributes where appropriate, or individual style properties. Preserve the strict CSP. Check route widths/dashes as well as labels. |
| P1 | Market selection destroys keyboard focus | Focus a market button and activate it. `selectMarket()` calls `renderList()`, which runs `replaceChildren()`. Reproduction: focused market button becomes disconnected and `document.activeElement` becomes `BODY`. | Keyed updates or in-place pressed-state updates; preserve focus without scrolling. Test the complete keyboard sequence, not only a mouse click. |
| P1 | Transport context leaks into warehouse enquiries | Reproduction: Brazil import → Plan this connection → close → Warehousing service → Discuss this solution. Storage required location remains **Brazil**, with destination hidden. One generic origin field is reused across unrelated modes. | Separate storage/transport draft state or explicitly reset/derive fields on context changes. Provide a deliberate new-brief/reset action. Preserve manually entered data only when the visitor can understand that choice. |
| P1 | Digital consultation is forced into a freight form | `serviceData.intelligence.type` is `transport`, so a Hazalyze/BlueDXP discussion requires an origin and destination. Those fields are irrelevant to a digital-workflow request. | Add a general consultation type, use a suitable contact action, or remove this misleading conversion route. Do not force visitors to invent freight endpoints. |
| P1 | Graphics consume screen area without communicating operations | Truck and box screenshots show simplistic geometry, weak realism and large surrounding space. The panels communicate neither handling requirements nor a useful logistics decision. | Replace them with a coherent, high-quality visual system and a useful interactive shipment storyboard. Use images as operational context, not as empty decoration. |
| P1 | Content hierarchy delays capability comprehension | Abstract tabs Store / Move / Connect, repeated broad promises and oversized italic headings make visitors infer the actual service. Mobile service art is 300–340 px high, before substantive service details. | Name capabilities directly; reduce mobile heading scale and image height; put a concrete service summary beside or immediately above each visual. |
| P2 | Warehouse photo implies an action that does not exist | The photo caption has an outward arrow; the image/caption has no link or button handler. | Remove the arrow or provide a real accessible gallery/detail action with captions. |
| P2 | Regional detail panel is inefficient on a phone | The screenshot shows a narrow two-column detail layout with repetitive narrative wrapping into many lines, leaving uneven empty areas. | Use a compact selected-connection card: origin/destination, mode/gateway, concise planning requirement, full-width CTA. Put longer material behind an optional detail disclosure. |
| P2 | One confirmed secondary contrast failure remains | Review table headers use `#657167` on `#e8ebe1` at 10 px: calculated ratio **4.23:1**. Main body `#58625f` and rust `#9a4a00` on paper are both about **5.6:1**, so broad recoloring is unnecessary. | Use a darker existing text token for the table headers; verify final states rather than assuming a brand color is accessible everywhere. |
| Test gap | Header occlusion is not established by these screenshots | The serif heading begins immediately below the sticky header, but a screenshot at an arbitrary scroll position cannot prove anchor/focus obstruction. | Test actual navigation anchors, keyboard-focused controls and the mobile menu at portrait/landscape and enlarged text. Keep this as a test requirement, not an invented confirmed bug. |

## CSP explanation and primary reference

Source/configuration checks found:

- `vercel.json`: `style-src 'self'`.
- Map helper: `for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v)`.
- Route and label construction passes `style: 'font-size:...;stroke-width:...'`.
- The map already attempts `sf() === .14` in regional scope. With this factor applied, text should be roughly ordinary screen size; the huge Android text matches a fallback to the unscaled stylesheet font size.

MDN confirms that a restrictive style policy blocks styles applied with `setAttribute('style', ...)` or `style.cssText`, while direct `element.style.property` assignments are allowed. Its `style-src-attr` directive falls back to `style-src` when absent.

Reference: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy/style-src-attr . Retrieval ID for parent to open before citing: `turn683553934view0`.

JSDOM does not enforce the deployed HTTP CSP. That is why DOM data tests could pass while the real browser rendered the wrong styles. The new release must be verified under its actual headers.

## Changes with the greatest commercial and visual value

### 1. Give the site a clear operational identity

“FLEX / Precision in Motion” can be a useful brand direction if the visual system explains the precision. Show controlled handovers, cargo-specific review, warehouse-to-distribution coordination and clear responsibilities. Avoid turning the page into another generic futuristic dashboard.

Keep the authentic FLEX logo and orange identity. Use premium industrial imagery and diagrams consistently. A generated port or transport image must remain contextual imagery; do not imply FLEX owns the illustrated fleet, terminals or foreign offices.

### 2. Make category labels intelligible without interpretation

Prefer explicit capability labels such as **Warehousing**, **Road freight**, and **Freight & customs**. Industry choices can add context—chemicals, industrial goods, FMCG, projects—but should not obscure the actual service.

Examples of more useful copy:

| Current broad wording | More informative direction |
|---|---|
| A place for your cargo. A plan for everything around it. | Industrial and chemical warehousing, with cargo-specific handling. |
| The right equipment. The right next step. | Domestic and regional road freight. |
| Make the interfaces work as one. | International freight and customs coordination. |
| Many moving parts. One view. | Identify the document, carrier and receiving handovers for this movement. |

These are copy directions, not new operational or licensing claims. Keep acceptance and service scope qualified where necessary.

### 3. Replace the static process grid with a useful shipment storyboard

The storyboard should change with **Import / Export / Storage** and, where relevant, **Sea / Air / Road**. Each selected stage should show:

- What happens at that stage.
- Who typically owns the handover.
- What information or document must be ready.
- What the next stage depends on.

The same selected context should feed the enquiry. A visitor should finish with a clearer brief, not just watch an animated object move.

Use the animation to explain stage progression, direction or handover. Do not show fake live status, rates, SLA clocks, shipment volumes, regulatory approval or owned assets. Keep the explanatory stage labels visible when motion is off. Manual progression is preferable to unsolicited autoplay for a task-oriented storyboard.

### 4. Reduce the mobile visual tax

Suggested design constraints for the next review—not claims already achieved:

- Mobile section headings around 30–36 CSS px, with deliberate line breaks and Arabic verification.
- Main body around 15–17 CSS px; critical instructions should not become miniature captions.
- A compact header around 64–72 CSS px, while retaining comfortable controls.
- Service art around 210–260 CSS px on narrow phones unless it is the principal interactive experience.
- Selected connection details in one compact card rather than a narrow, prose-heavy two-column panel.
- Keep map labels roughly 11–14 CSS px in every geographic scope; reserve space for captions and controls.

Do not simply shrink everything. Preserve readable buttons, field labels, hit areas and key route information. The goal is faster comprehension, not higher density at any cost.

### 5. Make evidence stronger than slogans

The authentic warehouse archive is more persuasive than the box graphic. Use a real image gallery or a deliberate close-up composition, with accurate historical captions. Provide specific process evidence where available. Do not add current capacity, performance, certification, customer-logo or worldwide-office claims merely to make the page look established.

## QA strategy for the rebuilt version

### A. Focused DOM/state tests

1. Market activation retains keyboard focus, and the next key proceeds logically.
2. Import/export direction, region and transport filters update map, visible context and enquiry consistently.
3. Map import → warehouse request does not carry the foreign origin into the required storage location.
4. Digital consultation has relevant required fields.
5. New brief/reset clears intended user data while preserving language and interface settings.
6. Storyboard stage changes update both explanation and accessible selected state; keyboard operation follows visual order in English and Arabic.
7. Editing values, changing service type, changing context or language invalidates a previously generated summary.
8. Motion preference remains coordinated across globe, map, storyboard and other illustrations, including reduced-motion changes.

### B. Actual rendered checks under deployed headers

Minimum useful matrix:

| State | Narrow phone | Tablet | Desktop |
|---|---|---|---|
| World export, selected distant market | 360/390 px, EN + AR | 768 px | 1280+ px |
| Regional road import, Kuwait or UAE | 360/390 px, EN + AR | 768 px | 1280+ px |
| Long Arabic service label / modal | 360 px | 768 px | One desktop check |
| Shipment storyboard, each content state | 360 px | One tablet check | One desktop check |

Acceptance is not merely “no horizontal overflow.” Confirm that labels do not cover the geography, captions do not collide with controls, buttons remain visible, headings do not dominate the task, selected-state copy is legible, and there are no missing glyphs or images.

Check actual server CSP behavior, required asset responses, console errors if the available browser tooling exposes them, and the built-output boundary. Do not claim those checks were performed if the tool cannot show them.

Viewport-width checks in desktop Chromium are valuable but are not the same as testing the user's Android browser, font-size setting, browser chrome or device keyboard. Be explicit about that remaining coverage limit. The supplied Android screenshots are concrete regression evidence and should be compared with the same states after the fix.

### C. Form and navigation behavior

- Test anchors from the real mobile menu, not only direct scrolling.
- Open the form with the on-screen keyboard; ensure the focused field and actions can be reached.
- Verify Escape/backdrop/close behavior and focus restoration.
- Exercise actual copy and the no-clipboard fallback.
- Confirm the email action creates a draft route only; it must not imply submission.
- Test a no-email-client situation through the copy fallback.

### D. Performance and content guardrails

- Keep generated imagery responsive and compressed; do not load multiple high-resolution panels before they are needed.
- Preserve locally hosted fonts, geometry and scripts; avoid a new framework just for decoration.
- Pause expensive drawing when off-screen/hidden and honor reduced motion.
- Verify all deployed pages use the same reviewed scope and do not expose legacy claims/source documentation.
- Do not infer field Core Web Vitals from a fast local render. Report only measurements actually obtained.

## Backup and reporting

Retain both the original `cfd1b467...` baseline and this `0a77c402` first-redesign baseline as identifiable source versions before the new design is published. A retained Vercel URL is a convenient comparison; the exact source commit is the recovery asset.

For the next user-facing outcome, lead with the working preview and the specific defects corrected. Show verified behavior and remaining limitations. Do not label the result “industry grade,” “fully tested” or 90+ simply because the code compiles or the controls respond. The visual judgment needs the rendered site and the user's actual brief.

## V2 implementation review — focused source and DOM QA

**Scope:** current working source, with both `GLOBAL_MAP` and `SHIPMENT_PLANNER` partials injected. The focused harness loads `global.js`, `global-map.js`, `shipment-planner.js` and `precision.js`. It is at `map-test/test-v2-forms.cjs`. No repository source was edited by this audit agent.

### Defects found and corrected during implementation

1. **Enquiry opening blocker — resolved:** generated `setType()` used `$('[data-form-type]').forEach`, calling `forEach` on one element. A subsequent global text fix introduced `$$$('[data-form-type]')` in setup, causing a startup `ReferenceError`. Both were reported and corrected. The unchanged-source rerun initializes and opens enquiries without runtime errors. A syntax check alone cannot find either runtime failure.
2. **Incompatible prior shipment data — resolved:** a previous Brazil spare-parts enquiry with `12 pallets`, `FCA Santos`, and `Non-dangerous goods` initially contaminated a new planner **Dangerous goods** request. `openEnquiry(..., fresh=true)` now clears the new context before applying supplied values. Map, planner and explicit service selections use fresh context; generic reopening and intentional type switching preserve separate drafts. The regression test confirms the new planner context has no old quantity, dates, terms or classification.

### Final unchanged-source result: 31 / 31 checks passed

After the owner applied the corrections, the ordinary command `node /workspace/scratch/72d0effbd2b6/map-test/test-v2-forms.cjs` passed **31 of 31** focused behavior checks with **zero runtime errors**. This final run read the actual source files without monkey-patching, substitutions or implementation changes. The meaningful passing behavior includes:

- Brazil freight details no longer become the storage location. Independent storage and freight drafts survive intentional type switching.
- Digital workflow and 4PL enquiries use a project form. Origin is optional and destination validation is removed; a useful requirement can be prepared without inventing freight endpoints.
- Dates, agreed trade terms and classification are included when relevant. Storage omits disabled Incoterm/destination fields; project output excludes shipment-only details.
- Field edits and language changes invalidate the prepared summary and sharing actions.
- Planner scenario, cargo and detailed stage considerations reach the enquiry, including localized Arabic data.
- Clipboard contents match the visible prepared summary.
- Reset clears the active type's fields and generated state, while the other type's draft remains separate.
- Warehouse photo opens a working gallery, next/close controls work, and image alternative text localizes.
- Document workflow keyboard tabs maintain selected state, focus and panel labeling; RTL direction is respected.
- Hero import/export selection reaches the map. Global pause reaches the map, planner and decorative scenes.

### Copy assessment and remaining evidence limits

The explicit **Warehousing / Road Freight / Freight Forwarding** categories are materially clearer than Store / Move / Connect. Shipment-planner stages now explain required information, responsible parties and confirmation points, which gives the interaction practical value. The project form removes an obvious irrelevant hurdle for digital and management enquiries.

The project brief's closing request was also corrected: it now refers to project scope, responsibilities, integration requirements and proposal assumptions, rather than cargo acceptance.

One visual precaution was passed to the implementation owner: the shipment planner's previous/next controls still used raw Unicode arrow glyphs at this review. Existing SVG arrows or CSS shapes are preferable because the prior cloud browser exposed missing glyphs with the local font. This small change must be visually verified alongside the rebuilt page.

These checks do not establish Android layout, real CSP enforcement, font rendering, native dialog focus return, clipboard permission behavior or email-client handoff. Parent's deployed CUA testing and the user's actual Android states remain the evidence for those outcomes. No new numerical quality score is justified from this source/DOM work alone.

