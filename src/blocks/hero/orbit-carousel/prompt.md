# Build: "Orbit Carousel" hero section

You are a senior creative front-end engineer. Build one production-ready hero section exactly as specified below. Do not add sections, copy or features that are not listed.

## Target stack
{{=stack}}

## Concept
A dark hero whose visual is a tilted **3D ring of art cards** spinning slowly in real perspective. Users can grab the ring and fling it, the spin eases back to its idle drift, and cards turned away from the viewer dim, so the ring reads as true depth.

## Content (use verbatim)
- Eyebrow: "{{=eyebrow}}" (uppercase, letter-spacing animates 0.5em → 0.22em on load).
- Headline (h1): "{{=headline}}". The phrase "{{=highlight}}" gets a gradient fill {{=primary}} → {{=secondary}} → {{=tertiary}}. If the phrase isn't found, render the plain headline.
- Subheadline: "{{=subheadline}}"
- Button: "{{=ctaLabel}}" with an arrow. White pill. On hover a gradient ({{=primary}} → {{=secondary}}) wipes in from the start side and the label turns white.
- Cards (one per item, 3–12): {{=cardLabels}}. Each card shows a generated art panel (top 72%), its label and a two-digit index.
- Caption under the ring: "{{=facingLabel}}" followed by the index and label of the card facing the viewer. The value rolls vertically when it changes.
- Two round icon buttons (Previous / Next) under the ring.

## Layout
- Min-height ~680px desktop / ~640px mobile, max-width ~1150px. Two columns (1fr / 1.15fr) from ~768px container width: copy at the start, ring at the end. Stacked and centered below that.
- Ring stage: 460px tall × max(scale, 0.62), so it shrinks with the ring, with `perspective: 1100px`. Cards are 140 × 196px.
- Ring radius = `(cardWidth / 2) / tan(π / n) × 1.4`. Scale the whole ring down to fit narrow containers: `scale = min(1, stageWidth / (2·radius + cardWidth + 24))`.

## Design tokens
- Background {{=background}}, text {{=text}}. Ambient glows: {{=secondary}} at 18% near the ring, {{=primary}} at 12% bottom-start. Glowing elliptical floor shadow under the ring in {{=secondary}}.
- Cards: 6% white glass, 12% text-colored border, radius 16, shadow `0 30px 60px -30px {{=secondary}}`. Back faces show diagonal hatching.
- Card art, cycling through 8 CSS-only patterns made from {{=primary}}, {{=secondary}}, {{=tertiary}} and the background: glossy orb, diagonal stripes, dot grid, concentric arcs, conic sweep, scan lines, checkerboard, and a gradient with the label's first letter set huge. Each has a white 25% sheen at 160°.

## Motion
1. **Structure:** a `preserve-3d` container is rotated `rotateX(−{{=tilt}}°)` then `rotateY(rotation)`. Card i sits at `rotateY(i × 360/n) translateZ(radius)`. Front and back faces use `backface-visibility: hidden`.
2. **Idle spin:** one full turn every {{=spinSeconds}}s. While hovered, the spin slows to 20% speed.
3. **Single physics loop:** each frame, `velocity += (idleVelocity − velocity) × min(1, dt / 700ms)`, then `rotation += velocity × dt` (dt capped at 50ms). Drag and auto-spin share this loop, so a fling decays naturally into the drift.
4. **Drag:** pointer capture, `rotation += dx × 0.35 / scale`, velocity measured from the last move and clamped to ±1.2°/ms. Use `touch-action: pan-y` so vertical page scrolling still works.
5. **Previous / Next:** spring the rotation to the nearest step ± 1 (stiffness 110, damping 20), pausing the loop until it settles.
6. **Depth shading:** each card has a black overlay with opacity `(1 − cos(rotation + i × step)) × 0.38`.
7. **Facing index** = `round(−rotation / step) mod n`. Update the caption only when the index changes.
8. **Entrance:** the ring scales 0.6 → 1 and fades in over 1.2s with ease `[0.22, 1, 0.36, 1]`. Headline parts un-blur in sequence, then the subheadline and button rise in.

## Accessibility
- `prefers-reduced-motion`: no idle spin and no fling inertia. Drag and the Previous/Next buttons still work.
- The ring itself is decorative (`aria-hidden`). The Previous/Next buttons have labels and focus rings. Arrows mirror in RTL. Don't make the auto-changing caption a live region.

## Deliverable
One self-contained component with no external images or fonts, every value above editable from a single config object at the top of the file.
