# Build: "Morph Cursor" component

You are a senior front-end engineer. Build one production-ready custom cursor component plus a small demo, exactly as specified below. Do not add features that are not listed.

## Target stack
{{=stack}}

## Concept
A cursor that reads the page. It is a spring ring with a fast center dot{{#if trail}} and a five-dot comet tail{{/if}}. Over buttons and links it snaps around the element as a magnetic outline; over media it swells into a filled bubble with a word; over body text it narrows into a caret the height of a line.

## API
`MorphCursor` wraps an area (position relative) and replaces the pointer only inside it. Targets opt in with attributes:
- `data-cursor-snap`: outline the element.
- `data-cursor="Label"`: label bubble.
- `data-cursor-text`: caret.
Props: color, labelColor, size, follow (ring stiffness), trail, blend, className, style.

## Content of the demo (use verbatim)
- A tiny brand mark, nav links Work / About / Contact (snap targets).
- Heading "{{=headline}}", paragraph (caret target) "{{=body}}".
- Buttons "{{=primaryLabel}}" (filled) and "{{=secondaryLabel}}" (outline), both snap targets.
- A 4:3 gradient media tile with label "{{=viewLabel}}", and a strip of swatches with label "{{=dragLabel}}".
- On touch devices show "{{=touchHint}}".

## Design tokens
Stage {{=stage}}, cards {{=surface}}, text {{=text}}, cursor {{=accent}}. Ring {{=size}}px, 1.5px border.{{#if blend}} The ring and dot are white with `mix-blend-mode: difference`, so they invert what is beneath.{{/if}}

## Motion
1. **Follow:** pointer position relative to the wrapper. Dot springs tight (stiffness 1400, damping 60); ring springs at stiffness {{=follow}}, damping 26, mass 0.7. On enter, all springs jump to the pointer (no fly-in from the corner).
2. **Snap:** ring center = element center + 12% of the pointer offset; size = element size + 14px; radius = the element's radius + 7px. Shape springs at stiffness 320, damping 28. The dot shrinks to 50%.
3. **Label:** ring grows to 3.4 × size, fills with the cursor color and shows the label (scale 0.4 → 1). The dot hides.
4. **Caret:** ring becomes 3px wide, one line-height tall, radius 2, filled.
5. **Press:** ring scales to 0.82 while the button is down.
{{#if trail}}6. **Comet:** five dots, each springing after the previous one (stiffness 380, damping 30), shrinking and fading toward the tail; shown only in the idle state.{{/if}}

## Accessibility
The cursor layers are `aria-hidden` and `pointer-events: none`. Only activate when `(pointer: fine)` matches; touch and keyboard keep native behavior and focus rings. `prefers-reduced-motion`: the ring follows instantly and the trail is off.

## Deliverable
One self-contained component exporting `MorphCursor` and the demo, every value above in a single config object.
