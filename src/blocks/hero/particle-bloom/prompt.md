# Build: "Particle Bloom" hero section

You are a senior creative front-end engineer. Build one production-ready hero section exactly as specified below. Do not add sections, copy or features that are not listed.

## Target stack
{{=stack}}

## Concept
A dark hero whose headline is not text but thousands of tiny particles. On load they fly in from random positions and assemble into the word. The cursor acts as a force field that pushes them away, and a click blasts them outward before they spring back into the word.

## Content (use verbatim)
- Eyebrow pill: "{{=eyebrow}}", with a small glowing dot in {{=secondary}}.
- Particle word: "{{=word}}". Also render it as a visually hidden `<h1>` so screen readers and SEO get the real headline.
- Subheadline: "{{=subheadline}}"
- Primary button: "{{=ctaPrimary}}" with a right arrow (mirrored in RTL).
- Secondary button: "{{=ctaSecondary}}"
- Small monospace hint under the buttons: "{{=hint}}"

## Layout
- Section min-height ~680px on desktop and ~560px on mobile. Single centered column with max-width ~1150px.
- Between the eyebrow and the subheadline sits an empty "word slot": full width, height `30cqw` clamped to 120–300px. The particle word is fitted inside this slot (96% of its width or 92% of its height, whichever is smaller).
- A `<canvas>` covers the **whole section** (absolute, inset 0, pointer-events none), so particles can fly anywhere in the hero, not only inside the slot.

## Design tokens
- Background {{=background}}, text {{=text}}, particle gradient {{=primary}} → {{=secondary}} (left to right).
- Background glows: `radial-gradient(60% 45% at 50% 42%, {{=primary}} @13%, transparent 70%)` plus a smaller {{=secondary}} glow at 70% 60%.
- Primary button: gradient {{=primary}} → {{=secondary}} at 120°, text in the background color, glow shadow `0 12px 40px -12px {{=primary}}`, light sheen that sweeps across on hover.
- Secondary button: transparent with a 15% text-colored border and glass blur.

## Particle system (canvas 2D)
1. **Sampling:** draw the word off-screen with weight 900 in the section's font, centered in the slot, then read pixels with `getImageData`. Every {{=density}}px on a grid, any pixel with alpha > 140 becomes a particle with a home position (hx, hy).
2. **Color:** split the gradient into 14 buckets by x position. Draw each bucket in one `fillStyle` + one path of `rect()` calls, as squares of {{=particleSize}}px. Scale the canvas for devicePixelRatio (max 2).
3. **Physics per frame:**
   - Spring to home: `a = (home − pos) × {{=springiness}}`.
   - Repulsion: within {{=repelRadius}}px of the pointer, add `(1 − d / {{=repelRadius}}) × 7` along the direction away from the pointer.
   - `v = (v + a) × 0.86`, then `pos += v`.
4. **Entrance:** particles start at random positions across the section and assemble on their own.
5. **Click burst:** on pointer down (not on links or buttons), give every particle an impulse of 14–36px/frame directly away from the click point. They then spring back home.
6. **Force-field ring:** a circle of diameter 2 × {{=repelRadius}}px with a 12%-alpha border and faint {{=secondary}} fill follows the pointer through a spring (stiffness 260, damping 28). It scales in on pointer move and out on leave.
7. **Resizing:** on resize or word change, resample but reuse existing particle positions, so the word morphs instead of resetting. Wait for `document.fonts.ready` and resample once.
8. **Performance:** pause the loop when the section is off-screen (IntersectionObserver).

## Copy motion
Eyebrow, subheadline, buttons and hint fade in from `opacity 0, y 14px, blur 8px` over 0.8s with ease `[0.22, 1, 0.36, 1]`, at delays 0.1s, 0.9s, 1.05s and 1.4s, so the copy lands just as the word finishes forming.

## Responsiveness
Use container queries, or breakpoints if the stack lacks them. Particle spacing stays fixed, so smaller screens use fewer particles automatically.

## Accessibility
- `prefers-reduced-motion`: place particles at home instantly, draw one static frame, and disable the burst and the copy entrance.
- Canvas, glows and ring are `aria-hidden`. The real word lives in the visually hidden `<h1>`.
- Buttons have visible focus rings. RTL mirrors the arrow, and the canvas text uses the element's `direction`.

## Deliverable
One self-contained component with no external images or fonts, every value above editable from a single config object at the top of the file.
