# Build: "Scroll Counters" stats section

You are a senior front-end engineer. Build one production-ready stats section exactly as specified below. Do not add features that are not listed.

## Target stack
{{=stack}}

## Concept
A dark band of four big metrics. The numbers count up in a staggered wave, {{#eq trigger "scroll"}}**scrubbed by scroll position** (scrolling back counts down){{else}}once, when the section first comes into view{{/eq}}. Each count drives a progress bar, and a small badge pops in as the number lands.

## Content (use verbatim)
- Eyebrow "{{=eyebrow}}" (in {{=accent2}}), heading (h2) "{{=headline}}".
- Stats, each formatted `value|suffix|label|badge`:
  1. {{=stat1}}
  2. {{=stat2}}
  3. {{=stat3}}
  4. {{=stat4}}
- Keep the value's decimal places while counting, and format with thousands separators.

## Layout
Max-width ~1150px. A `<dl>` grid with 1px dividers (gap-px over a 8% text background) and radius 24: 1 column, 2 from ~448px, 4 from ~896px. Each cell: number (~60px, weight 600, tracking −4%) with its suffix at half size in an accent, the label below, a 4px bar and the badge.

## Design tokens
Background {{=background}}, text {{=text}}, accents {{=accent}} / {{=accent2}} (alternating per cell). Numbers use a gradient text fill from the text color to the cell's accent. Bars use a gradient {{=accent}} → {{=accent2}}. A soft {{=accent}} glow sits behind the heading.

## Motion
1. **Single progress (0 → 1):** {{#eq trigger "scroll"}}`scrollYProgress` of the section with offset `["start end", "center 55%"]`, clamped{{else}}animate once over {{=durationSeconds}}s with ease `[0.16, 1, 0.3, 1]` when 35% of the section is visible{{/eq}}.
2. **Wave:** cell *i* maps the progress range `[i·0.08, 0.68 + i·0.08]` → 0–1, so later cells lag.
3. **Number** = value × local progress (rendered from the motion value, no React re-renders). **Bar** `scaleX` = local progress from the inline start.
4. **Badge:** fades in and rises 8px over the last 15% of the local progress.

## Accessibility
Each final value is in visually hidden text, and the animated digits are `aria-hidden`. `prefers-reduced-motion`: show final values immediately.

## Deliverable
One self-contained component, every value above in a single config object.
