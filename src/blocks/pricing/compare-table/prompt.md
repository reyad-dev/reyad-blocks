# Build: "Compare Table Pricing" section

You are a senior front-end engineer. Build one production-ready pricing comparison section exactly as specified below. Do not add features that are not listed.

## Target stack
{{=stack}}

## Concept
A comparison table that feels like a product, not a spreadsheet. One lifted white column rests on the featured plan and glides to whichever plan you hover. Prices roll digit by digit when billing flips, checkmarks draw themselves as rows enter view, and one toggle collapses every row the plans have in common.

## Content (use verbatim)
- Eyebrow "{{=eyebrow}}", heading (h2) "{{=headline}}", intro "{{=subheadline}}".
- Billing pill: "{{=monthlyLabel}}" / "{{=yearlyLabel}}" (with badge "{{=saveLabel}}"). Yearly prices are the monthly price × (1 − {{=yearlyDiscount}}%), rounded.
- Switch: "{{=diffLabel}}". Feature column title "{{=featureLabel}}".
- Plans (currency "{{=currency}}", suffix "{{=perLabel}}", button "{{=ctaLabel}}"):
  1. {{=plan1Name}}: {{=plan1Desc}}, {{=plan1Price}} monthly
  2. {{=plan2Name}}: {{=plan2Desc}}, {{=plan2Price}} monthly
  3. {{=plan3Name}}: {{=plan3Desc}}, {{=plan3Price}} monthly
- Featured plan: #{{=featured}}, with badge "{{=featuredLabel}}".
- Rows. `# Name` starts a group; `Feature | plan 1 | plan 2 | plan 3` is a row; `yes` renders a checkmark, `no` a short dash, anything else as text:
```
{{=features}}
```

## Layout
Max-width ~1150px. Header with heading at the start, billing pill + switch at the end. A real `<table>` (table-layout fixed, feature column 31%). Plan header cells hold name + badge, description, big price and a full-width pill button (filled accent on the active column, outlined otherwise). Rows have a 6% top border and a faint hover tint. Below ~670px: a segmented plan picker, and only the feature column plus the picked plan show (with a plain card behind the plan column).

## Design tokens
Background {{=background}}, highlight column {{=surface}}, text {{=text}}, accent {{=accent}}, radius {{=radius}}px.

## Motion (one spring: `{ type: "spring", bounce: {{=bounce}}, duration: 0.55 }`)
1. **Gliding column:** measure the plan header cells; an absolutely positioned card (full table height, surface color, soft shadow, 3px accent bar at the top) animates `left`/`width` to the hovered column, returning to the featured column when the pointer leaves the table.
2. **Billing pill:** the dark selected background is a shared-layout element that slides between the two options.
3. **Rolling price:** each digit is a vertical 0–9 strip translated by −digit × 10% (spring 220/24), keyed from the right.
4. **Checkmarks:** path length 0 → 1 over 0.45s, staggered 30ms per row, once in view.
5. **Differences:** rows whose values are identical across plans exit (fade + y −6px, 0.25s); groups left empty disappear too.
6. **Switch thumb** uses layout animation to slide to the end.

## Accessibility
Caption (visually hidden), `scope="col"` plan headers, `scope="row"` feature names, `scope="colgroup"` groups. Checks and dashes have `aria-label` "Included" / "Not included". The billing control is a radiogroup; the switch is a native checkbox. `prefers-reduced-motion`: no glide or roll, values swap instantly.

## Deliverable
One self-contained component exporting the section, `RollingNumber` and `parseRows`, every value above in a single config object.
