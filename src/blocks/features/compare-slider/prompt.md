# Build: "Compare Slider" section

You are a senior front-end engineer. Build one production-ready before/after section exactly as specified below. Do not add features that are not listed.

## Target stack
{{=stack}}

## Concept
A before/after comparison that feels physical. A handle splits two pixel-aligned images, and the "after" layer is clipped from the handle's position. The handle follows input through a spring, so it glides rather than jitters. The first time the slider scrolls into view it sweeps once by itself to teach the gesture{{#unless hint}} (disabled in this configuration){{/unless}}.

## Content (use verbatim)
- Eyebrow "{{=eyebrow}}", heading (h2) "{{=headline}}", intro "{{=subheadline}}". Centered.
- Labels: "{{=beforeLabel}}" (dark glass pill, top-start) and "{{=afterLabel}}" (accent pill, top-end).
- Images: before {{#if beforeUrl}}`{{=beforeUrl}}`{{else}}a built-in grey wireframe of a landing page (logo box, dashed nav, placeholder heading, crossed image box){{/if}}; after {{#if afterUrl}}`{{=afterUrl}}`{{else}}the same layout finished with brand "{{=mockBrand}}", headline "{{=mockHeadline}}", links "{{=mockLinks}}", an accent CTA with glow, and a gradient art panel with the stat "{{=mockStat}}" and a sparkline{{/if}}.

## Export
`CompareSlider({ before, after, beforeLabel, afterLabel, label, start, hint, accent, text })` takes any two nodes.

## Layout
Max-width ~1024px, a 16:10 frame (radius 22) inside an 8px translucent mat (radius 28) with an {{=accent2}} drop glow. The frame stays LTR.

## Design tokens
Background {{=background}}, text/handle {{=text}}, accent {{=accent}}, accent 2 {{=accent2}}. Handle: 48px circle in the text color with ↔ chevrons, and a 2px line with an accent glow.

## Interaction & motion
1. **Input:** a transparent native `<input type="range">` (0–100, step 0.5) covers the whole frame. It provides drag, touch, click-to-jump and arrow keys for free. Its value feeds a spring (stiffness 300, damping 32), and the after layer uses `clip-path: inset(0 0 0 pos%)`.
2. **Starting split** {{=start}}%.
3. **Teaching sweep** (once, when 50% visible, after 0.4s): eased path start → −22 → +18 → start over 1.8s.
4. **Drag feedback:** the handle springs to scale 1.15 while pressed, and the cursor turns to grabbing.
5. **Labels** fade out as the handle nears their edge (before: 10–30%, after: 70–90%).
6. **Entrance:** the frame rises from y 30px at scale 0.97 over 0.9s.

## Accessibility
The range has an `aria-label` ("{{=sliderLabel}}") and `aria-valuetext` in percent. A visible focus ring is drawn around the frame when the input is focused. `prefers-reduced-motion`: no sweep or entrance, and the handle tracks directly.

## Deliverable
One self-contained component exporting the section and `CompareSlider`, every value above in a single config object.
