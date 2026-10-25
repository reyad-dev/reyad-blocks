# Build: "Live Bento" features section

You are a senior creative front-end engineer. Build one production-ready features section exactly as specified below. Do not add tiles, copy or features that are not listed.

## Target stack
{{=stack}}

## Concept
A dark bento grid where **every tile is a working mini-demo**, not a static illustration. Visitors understand each feature by playing with it. Each tile's 1px border also glows under the cursor.

## Content (use verbatim)
- Eyebrow "{{=eyebrow}}" (in {{=accent2}}), heading (h2) "{{=headline}}", intro "{{=subheadline}}".
- Tiles (title / text):
  1. "{{=t1}}" / "{{=d1}}" (wide)
  2. "{{=t2}}" / "{{=d2}}"
  3. "{{=t3}}" / "{{=d3}}"
  4. "{{=t4}}" / "{{=d4}}"
  5. "{{=t5}}" / "{{=d5}}"
  6. "{{=t6}}" / "{{=d6}}" (full-width strip with the copy beside the demo)

## Layout
Max-width ~1150px. Grid: 1 column, 2 from ~448px container width, 3 from ~768px, 16px gap. Tile 1 spans 2 columns and tile 6 spans the full row. Tiles have radius 24, the demo area (min 190px) above the copy, and 24px padding.

## Design tokens
Background {{=background}}, tile surface {{=surface}}, text {{=text}}, accent {{=accent}}, accent 2 {{=accent2}}. Tile border: a 1px wrapper whose background is `radial-gradient(260px circle at pointer, accent @67%, text @8% 60%)`, with the pointer written to CSS variables (no re-render).

## Tile demos
1. **Live chart:** 12-point area chart (SVG, non-scaling 2.5px stroke, accent fill fading to 0). Every {{=refreshSeconds}}s while visible (paused while hovered), new data morphs the path `d` over 0.9s with ease `[0.22, 1, 0.36, 1]`. Pointer move snaps to the nearest point: a dashed vertical guide, a ringed dot and a dark-on-light value tooltip.
2. **Speed gauge:** semicircle track + {{=accent2}} arc (`pathLength = 1 − value/120`). On first view, and again on hover, the number animates 120 → 38 "ms" over 1.6s with ease `[0.16, 1, 0.3, 1]`.
3. **Automation flow:** three nodes (Trigger → Filter → Action) joined by dashed lines. A real `role="switch"` toggles it. When on, the nodes fill in sequence (0.12s stagger), the dashes flow (`strokeDashoffset 0 → −20`, 0.6s loop) and a dot travels along the path. When off, everything dims. The status label reads "Running"/"Paused".
4. **Globe:** 150px circle of drifting dots (background-position loop, 6s), an inner shadow for volume, an accent halo and 5 pinging locations (scale 0.2 → 1.6, fading, staggered 0.4s).
5. **Security scan:** a shield button. Click → a conic sweep rotates (1s loop) while three checklist items ("Encryption", "Access rules", "Dependencies") tick every 550ms with a pop, then the shield draws a check and the status reads "All clear". Announce politely.
6. **Integrations orbit:** a gradient hub with two rings of colored app tiles (3 on r = 62 turning every 18s, 5 on r = 108 every 30s). Each tile counter-rotates so its letter stays upright.

## Entrance
Tiles rise from y 24px, staggered 60ms, once in view.

## Accessibility
Decorative demos are `aria-hidden` except the switch and scan button, which are real controls with labels and focus rings. `prefers-reduced-motion`: no chart refresh, orbit, drift or pings. Interactions still respond.

## Deliverable
One self-contained component, no external images or fonts, every value above in a single config object.
