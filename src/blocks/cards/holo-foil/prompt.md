# Build: "Holo Foil Card"

You are a senior creative front-end engineer. Build one reusable, production-ready component exactly as specified below. Do not add features that are not listed.

## Target stack
{{=stack}}

## Concept
A collectible, credit-card-shaped pass (aspect ratio 1.586) that feels like real holographic print. It tilts toward the cursor in 3D, a rainbow foil and sparkle texture shift with the angle, a glare hotspot follows the light, and a click flips it with a spring to show its back.

## API
Export `HoloCard({ front, back, label, tilt, foil, radius, base, base2 })`. `front` and `back` are arbitrary content. The card is a `<button>` with `aria-pressed` reflecting the flip and `aria-label = label`.

## Demo content (use verbatim)
- Front, top row: a concentric-circle logo in {{=accent}} + "{{=tier}}" (uppercase, tracking 0.2em) on the start side, "{{=serial}}" in monospace on the end side.
- Front, center: "{{=title}}" ~32px bold, with a soft {{=accent}} text glow.
- Front, bottom: "{{=holderLabel}}" (tiny uppercase) above "{{=holder}}", plus a gold EMV-style chip drawn in SVG on the end side.
- Back: a dark magnetic stripe near the top, then a 9×9 QR-like grid on white (three finder corners) and "{{=backText}}" with the serial.
- Caption under the stage: "{{=flipHint}}" (also used as the button label).

## Design tokens
Stage {{=stage}} with a {{=base2}} radial glow. Card gradient 135°: {{=base}} → {{=base2}} → {{=base}}. Text {{=text}}. Radius {{=radius}}px. 1px inner white border at 14% plus a 25% top highlight.

## Layers (each face, bottom to top)
1. Content, which shifts up to ±5px opposite the tilt (parallax).
2. **Foil:** `repeating-linear-gradient(115deg, #ff6ec4, #ffd56e 7%, #7dffb0 14%, #6ed3ff 21%, #b18cff 28%, #ff6ec4 35%)` at `background-size 300%`, `mix-blend-mode: color-dodge`, background-position = pointer % position.
3. **Sparkles:** two offset dot grids (9px and 13px) in white, `mix-blend-mode: overlay`.
4. **Glare:** `radial-gradient(farthest-corner circle at pointer, white 60% → white 14% at 22% → transparent 52%)`, overlay blend.
- Foil and sparkle opacity = `{{=foil}} × (0.35 + distanceFromCenter × 1.6)`, so the effect peaks at steep angles.

## Motion
- Pointer position (0–1) feeds springs (stiffness 170, damping 18). `rotateX = (0.5 − y) × 2 × {{=tilt}}°`, `rotateY = (x − 0.5) × 2 × {{=tilt}}° + flipAngle`. Perspective 1000px, `transform-style: preserve-3d`, both faces `backface-visibility: hidden`, back face pre-rotated 180°.
- **Idle sway** (no pointer): x = 0.5 + sin(t/1400)·0.2, y = 0.5 + cos(t/1900)·0.16, so the foil keeps catching light on touch devices.
- **Flip:** click toggles a spring (stiffness 110, damping 15) between 0° and 180°. Tap scales to 0.97.
- **Ground shadow:** a blurred black ellipse under the card, offset opposite the tilt (x ±18px, y 26 ± 10px).
- **Entrance:** the card rises from y 30px, rotateX 30°, opacity 0 over 1s with ease `[0.22, 1, 0.36, 1]`.

## Accessibility
- `prefers-reduced-motion`: no idle sway and no entrance. Tilt and flip still respond to direct input.
- Visible focus ring. All decorative layers `aria-hidden`. Use logical alignment so Arabic copy sits on the right.

## Deliverable
The `HoloCard` component plus the pass demo, self-contained, with no external images or fonts and the defaults above in one config object.
