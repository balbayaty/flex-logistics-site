# Precision Edition visual assets

Created 28 November 2026 for the separately deployed FLEX design preview.

## Provenance and usage

- `assets/visuals/road-freight-v2.webp`: AI-generated road freight concept, 1280 × 853. It does not document a FLEX-owned vehicle or an operating lane.
- `assets/visuals/port-freight-v2.webp`: AI-generated international forwarding concept, 1280 × 853. It does not document a FLEX-owned terminal or an operating lane.
- Generation used the built-in ImageGen tool. Website assets were resized and encoded to WebP with Sharp after visual review; no factual labels or logistics diagrams were generated into the images.
- Both images carry visible “CONCEPT VISUAL” captions (localized in Arabic). The review page explains their provenance.
- Existing FLEX WH36 photographs retain their archive captions and are displayed in a functional three-image gallery. They are not represented as newly taken photographs.
- Maps use the existing Natural Earth geometry. All map labels, lanes, directions and selection states are rendered in code rather than baked into imagery.

## Road freight prompt

Use case: ads-marketing. Asset type: cinematic road-freight website visual for a premium Saudi logistics company. Create a meticulously realistic wide 3:2 editorial image of one full-size modern European-style heavy tractor pulling a long standard enclosed semitrailer on a clean divided industrial highway in a Saudi desert landscape at blue hour. Three-quarter front-side view, the complete vehicle elegantly occupies the center-right and lower two-thirds; subtle sweeping road geometry creates depth. The truck has an off-white cab and a graphite trailer with one restrained amber-orange detail, no logos and no text. Realistic wheel counts, axles, trailer proportions, mirrors, guardrails and lane widths. Distant industrial silhouettes, understated sodium lights, fine dusty atmosphere, warm headlights, navy-charcoal shadows, subtle orange #ff9e00 accents. Premium automotive campaign photography, refined physical materials, high dynamic range without oversaturation. Plenty of quiet dark sky in upper quarter for HTML overlays. No diagrams, no toy miniature, no cartoon, no floating box, no fantasy technology, no overlaid UI, no watermarks. This will be labelled a concept visual, not an actual FLEX-owned truck.

## Port freight prompt

Use case: ads-marketing. Asset type: premium international freight-forwarding website visual, matching a cinematic Saudi logistics campaign. Create an exceptionally detailed wide 3:2 photorealistic aerial oblique view of a modern seaport container terminal at blue hour, one large containership moored along a quay with correctly proportioned ship-to-shore cranes, coherent rows of shipping containers, small terminal trucks, dark calm water. Sophisticated composition with the ship across the lower right and a strong diagonal quay leading into depth. Restrained amber floodlights and orange #ff9e00 highlights against charcoal, deep teal and slate, realistic steel, corrugations and water reflections, premium architectural/editorial photography. Upper quarter offers quiet dark atmosphere for HTML overlays. No readable text or logos, no branding, no invented numeric dashboards, no floating cargo, no cartoon or toy scale, no distorted cranes, no gratuitous neon, no watermarks. Illustrative concept visualization; do not depict an identifiable owned FLEX facility.

## Motion and performance treatment

Photographic scenes use restrained CSS image movement, a thin scan line and a directional signal. Motion pauses when the scene is outside the viewport, the page is hidden, the global pause control is active or reduced motion is requested. No video downloads, external animation libraries or additional runtime dependencies are introduced.
