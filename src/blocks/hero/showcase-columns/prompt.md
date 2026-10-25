# Build: "Showcase Columns" hero section

You are a senior creative front-end engineer. Build one production-ready hero section exactly as specified below. Do not add sections, copy or features that are not listed.

## Target stack
{{=stack}}

## Concept
A warm, light hero for studios, portfolios and products. On the end side, columns of work cards glide endlessly, alternating up and down. Hovering a column eases it to a crawl so a card can be read, and the hovered card lifts and tilts. On the start side, a bold headline has one word underlined by a hand-drawn stroke.

## Content (use verbatim)
- Eyebrow: "{{=eyebrow}}"
- Headline (h1): "{{=headline}}". The word "{{=underline}}" gets the drawn underline.
- Subheadline: "{{=subheadline}}"
- Primary button: "{{=ctaPrimary}}" (dark pill with a round {{=color1}} arrow chip that rotates 45° on hover). Secondary link: "{{=ctaSecondary}}" (underline in {{=color1}} whose offset grows on hover).
- Social proof: 4 overlapping gradient avatar dots, 5 stars and "{{=proof}}".
- Cards: titles {{=cardTitles}}, tags cycling through {{=cardTags}}. Each card is white with 10px padding, a generated art panel (aspect ratios cycling 4:5, 1:1, 3:4) and a row with the title and a tinted tag pill.

## Layout
- Min-height ~700px desktop, max-width ~1150px, two columns (1fr / 1.05fr) from ~768px container width. Stacked below that, with the card area 460px tall.
- Card area: 3 columns (2 below ~672px), 16px gap, masked top and bottom with `linear-gradient(transparent, black 14%, black 86%, transparent)`.

## Design tokens
Background {{=background}}, text {{=text}}, palette {{=color1}}, {{=color2}}, {{=color3}}, {{=color4}}. Art panels are CSS only and rotate through: mesh radial blobs, diagonal stripes, conic sweep, concentric arcs, a big white initial on a gradient, and a dot grid over a gradient, each with a white 22% sheen. Cards have radius 24 and shadow `0 18px 40px -24px rgba(0,0,0,.35)`.

## Motion
1. **Columns:** each column renders its cards twice and drives `translateY` from a per-frame loop: `y += ±speed × rate × dt`, wrapping at half the content height for a seamless loop. Base speed {{=speed}}px/s, ×1.18 per column. Odd columns move down, even columns up.
2. **Hover easing:** pointer enter sets the target rate to 0.15, leave sets it to 1, and `rate += (target − rate) × 0.06` each frame, so speed eases instead of jumping.
3. **Card hover:** spring (stiffness 300, damping 20) to `y −6px`, rotate ±1.2° (alternating) and scale 1.02.
4. **Underline:** a hand-drawn SVG curve (stroke 7, round caps) draws via `pathLength 0 → 1` over 0.9s at 0.7s delay, with ease `[0.65, 0, 0.35, 1]`.
5. **Entrance:** copy rises from y 20px, staggered 80ms, with ease `[0.22, 1, 0.36, 1]`. Stars spring in from scale 0 / −40° with a 70ms stagger, and the card area fades in over 1.2s.

## Accessibility
- The card area is decorative (`aria-hidden`). Real links have focus rings, and arrows mirror in RTL.
- `prefers-reduced-motion`: columns stand still, no entrance or underline draw.

## Deliverable
One self-contained component, no external images or fonts, with every value above in a single config object.
