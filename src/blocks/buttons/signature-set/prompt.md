# Build: "Signature Button Set" (six animated buttons)

You are a senior front-end engineer. Build six reusable, production-ready button components exactly as specified below, plus a demo grid. Do not add variants that are not listed.

## Target stack
{{=stack}}

## Shared API
Each button is a separate export. It renders a native `<button type="button">`, forwards native attributes (onClick, disabled, aria-*), takes its label as `children` and accepts color props `surface`, `text`, `primary`, `secondary`. Never pass color props through to the DOM. Every button has a visible focus ring and presses to scale 0.95 unless noted.

Tokens: stage {{=stage}}, surface {{=surface}}, text {{=text}}, primary {{=primary}}, secondary {{=secondary}}.

## 1. BeamButton: "{{=beamLabel}}"
- Pill with a 1.5px padding "border" at 10% text alpha. Behind it, a square layer 160% of the button width, centered, filled with `conic-gradient(from 0deg, transparent 0 62%, secondary 78%, primary 92%, transparent 100%)` and rotating 360° linearly every {{=beamSeconds}}s. The inner pill (48px tall, surface fill) masks everything except the border.
- Hover: a primary radial glow rises from the bottom inside the pill.

## 2. ShimmerButton: "{{=shimmerLabel}}"
- 48px, radius 12, surface gradient (surface mixed 25% toward primary → surface), 40% primary border, a 4px primary halo at 8% and a glow shadow.
- Label with a 4-point sparkle icon in secondary. The text is clipped to `linear-gradient(110deg, text 35%, secondary 50%, text 65%)` at size 250%, and its background-position sweeps 100% → −150%.
- A skewed (−20°) light band sweeps across the surface (left −60% → 130%). Both loops last 2.4s with a 0.8s pause and ease `[0.4, 0, 0.2, 1]`, so they move together.

## 3. PushButton: "{{=pushLabel}}"
- Three stacked layers: a blurred shadow, an "edge" (primary darkened 40–60%, darker at the ends) and a "front" (primary fill, white text, 1px inner top highlight).
- Front rests at −6px. Hover: −8px over 250ms. Active: −2px over 75ms. Release springs back over 600ms with `cubic-bezier(.3,.7,.4,1.5)`. The shadow moves the opposite way (3px → 5px on hover → 1px pressed). No scale on press.

## 4. GlowTrackButton: "{{=glowLabel}}"
- 1px border made from `radial-gradient(90px circle at var(--x) var(--y), secondary, primary 40%, text@12% 75%)`. The inner rounded-2xl surface hides all but the edge, so the border lights up around the pointer.
- Pointer move writes `--x/--y` straight to the element's style (no re-render). On hover, a soft 120px primary spotlight also fades in inside.

## 5. ArrowFillButton: "{{=arrowLabel}}"
- 56px pill, surface with a 10% inset border. A 44px primary circle sits at the inline end, holding an arrow.
- Hover or focus: the circle's width grows to `100% − 12px` over 0.5s with ease `[0.22, 1, 0.36, 1]`, flooding the button. The label color animates to white. The arrow exits 28px forward while a second arrow enters from 28px behind (0.12s delay). In RTL, mirror the whole chip.

## 6. TextRollButton: "{{=rollLabel}}"
- Transparent, uppercase, letter-spacing 0.12em, followed by a 1px line.
- Each letter is a column of two copies (text color, then primary) inside a 1.4em overflow-hidden row. Hover or focus moves every column to −50%, staggered {{=rollStagger}}s per letter over 0.45s with ease `[0.65, 0, 0.35, 1]`. The trailing line grows 14 → 32px and turns primary.
- For Arabic or any joined script, roll **word by word** so letters stay connected. Put the full label in `aria-label` and hide the letter columns from assistive tech.

## Demo
A rounded 24px grid with 1px dividers: 1 column, 2 from ~512px container width, 3 from ~768px. Each cell is 170px tall with the button centered and the export name in tiny monospace at the bottom start. Cells fade up in sequence (70ms stagger).

## Accessibility
`prefers-reduced-motion`: the infinite loops (beam, shimmer) stop and the text roll doesn't move. Color and hover-state changes still apply. Every button is reachable by keyboard and the focus states mirror hover.

## Deliverable
One file exporting `BeamButton`, `ShimmerButton`, `PushButton`, `GlowTrackButton`, `ArrowFillButton`, `TextRollButton` and the demo, with no dependencies beyond the animation library.
