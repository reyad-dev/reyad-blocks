# Build: "X-Ray Lens" hero section

You are a senior creative front-end engineer. Build one production-ready hero section exactly as specified below. Do not add sections, copy or features that are not listed.

## Target stack
{{=stack}}

## Concept
A warm, editorial hero. A circular lens follows the cursor and cuts through the finished design to show its **blueprint**: the same layout, pixel-aligned, drawn as outlined type, dashed boxes, wireframe shapes, measurements and a technical grid. The idea is "beautiful on the surface, precise underneath".

## Content (use verbatim)
- Eyebrow pill: "{{=eyebrow}}" with a small {{=accent}} dot.
- Headline (h1): "{{=headline}}"
- Subheadline: "{{=subheadline}}"
- Primary button: "{{=ctaLabel}}" plus a round {{=accent}} icon holding an arrow. On hover the icon rotates −45° (+45° in RTL).
- Toggle button: "{{=toggleLabel}}" with a crosshair icon. It is `aria-pressed` and expands the lens to cover the whole hero.
- Visual composition on the right: a gradient card, a glossy orb, a white stat pill reading "{{=stat}}" and a dark mini bar chart with five bars (one highlighted in the accent).

## Layout
- Min-height ~680px on desktop and ~620px on mobile, max-width ~1150px. Two columns (1.15fr / 1fr) from ~768px container width, stacked below that.
- Headline ~72px desktop / ~42px mobile, weight 600, line-height 1, tracking −3%. Subheadline max 34ch.
- The composition is a square box, max 460px. Card at insets top 10%, end 14%, bottom 22%, start 6%, radius 32. Orb 32% wide at the top-end corner. Pill at bottom-start. Chart 38% × 24% at bottom-end.

## Two pixel-aligned layers
Render the **same layout component twice** with an `xray` flag:
1. **Surface** (normal flow): paper {{=paper}}, ink {{=ink}}, card gradient {{=accent}} → {{=accent2}} at 135°, orb radial gradient white → {{=accent2}} → {{=accent}}.
2. **Blueprint** (absolute, inset 0, on top): background {{=blueprint}} with a 120px major grid (line color at 20%) and a 24px minor grid (7%). All colors become {{=line}}: the headline is transparent with a 1px text-stroke, boxes get 1px dashed outlines with a 6px offset, and shapes become 1px outlines on a faint fill. Add small monospace spec tags above elements ("h1 · 72 / 1.0 · −3%", "p · 18 / 1.6 · max 34ch", "button · h56 · r999", "badge · 12 / mono"), a "W 360" measure line above the card, "H 300" beside it, diagonals and a dashed circle inside the card, and a radius line labelled "r 74" in the orb.
- The blueprint layer is `aria-hidden` and `inert`, and its heading is a `div`, so the page has only one h1 and no duplicate focus stops.

## Lens motion
- The blueprint layer's `clip-path: circle(R at X Y)` is driven by springs: position (stiffness 380, damping 34, mass 0.6) and radius (stiffness 170, damping 22).
- Radius targets: hover = {{=lensSize}}px, pointer pressed = {{=lensSize}} × 1.7, toggle on = the section diagonal (covers everything), idle = {{#if autoOrbit}}{{=lensSize}} × 0.8 while orbiting{{else}}0 (hidden){{/if}}.
{{#if autoOrbit}}- **Idle orbit:** with no pointer present, the lens drifts along a figure-eight: `x = w/2 + sin(a)·0.32w`, `y = h/2 + sin(2a + 0.6)·0.24h`, where one loop of `a` takes {{=orbitSeconds}}s. The pointer takes over smoothly on enter.
{{/if}}- **Lens chrome** (hidden when the toggle is on): a 1px {{=line}} ring with a deep drop shadow, an inner dashed tick ring rotating once every 24s, a 24px crosshair at the center, and a monospace readout "X 0000 / Y 0000" offset diagonally by 0.72R + 10px. The readout updates live from the spring values without React re-renders.

## Entrance
- Headline words rise out of overflow-hidden masks (`y 105% → 0`, 0.9s, ease `[0.22, 1, 0.36, 1]`, 60ms stagger).
- Subheadline fades in at 0.6s and the buttons at 0.75s. The composition scales 0.94 → 1 over 1s, chart bars grow from 0 with an 80ms stagger.
- The four composition pieces float on y loops (7s, 5.5s, 6.5s, 8s) with identical timing in both layers so they stay aligned.

## Accessibility
- `prefers-reduced-motion`: no idle orbit, floats or entrance. The lens appears only while the pointer is over the hero, and the toggle still works.
- Visible focus rings. Arrow icons mirror in RTL, and spacing uses logical properties.

## Deliverable
One self-contained component with no external images or fonts, every value above editable from a single config object at the top of the file.
