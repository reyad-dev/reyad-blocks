# Build: "Cycling Logo Wall" section

You are a senior front-end engineer. Build one production-ready logo cloud section exactly as specified below. Do not add features that are not listed.

## Target stack
{{=stack}}

## Concept
A social-proof logo wall that never sits still but never shouts. Logos live on a hairline grid; every few seconds a cell swaps its brand, the new one rising out of a blur. A cursor spotlight sits *under* the cells, so only the 1px grid lines light up around the pointer.

## Content (use verbatim)
- Eyebrow "{{=eyebrow}}" with a pulsing dot, heading (h2) "{{=headline}}", stat line "{{=stat}}" (monospace, aligned to the end on wide screens).
- Brand names (comma separated): {{=logos}}
- No image files: each name becomes a generated wordmark. Hash the name to pick one of 8 simple SVG glyphs (ring, triangle, two squares, half disc, wave, 4-point star, rotated rounded square, M-stroke) and one of 4 type treatments (bold tight, uppercase spaced, heavy italic, lowercase medium).

## Layout
Max-width ~1150px. Grid of {{=columns}} columns × {{=rows}} rows inside a 24px-radius frame (2 columns and at most 6 cells below ~670px). Cells are 96px tall (128px from ~768px). Grid lines are a 1px gap showing the frame background (text color at 8%).

## Design tokens
Background {{=background}}, cell {{=cell}}, text {{=text}}, accent {{=accent}}.

## Motion
1. **Swap ({{#eq pattern "wave"}}wave{{else}}random{{/eq}}):** {{#eq pattern "wave"}}every {{=interval}}s × 2 the whole grid advances to the next page of brands, staggered diagonally by 70ms per (column + row).{{else}}every {{=interval}}s one random cell (never the same cell twice in a row) swaps to a brand that is not on screen.{{/eq}} The old logo exits to y −28px with blur 8px and fade; the new one enters from y +28px out of blur. 0.7s, ease `[0.22, 1, 0.36, 1]`. A 1px accent line under the new logo grows from the center and fades over 1s.
2. **Spotlight:** a 240px radial gradient of the accent follows the pointer under the cells; it disappears on leave.
3. **Hover focus:** hovering the wall dims every cell to 50% except the hovered one, whose logo turns accent.
4. **Pauses:** swapping stops while the pointer is over the wall and while the wall is off-screen.

## Accessibility
The animated wall is `aria-hidden`; a visually hidden `<ul>` lists every brand once. `prefers-reduced-motion`: no swapping, static grid.

## Deliverable
One self-contained component exporting the section and a reusable `Wordmark`, every value above in a single config object.
