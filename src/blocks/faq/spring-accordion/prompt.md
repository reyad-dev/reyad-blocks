# Build: "Spring FAQ" section

You are a senior front-end engineer. Build one production-ready FAQ section exactly as specified below. Do not add features that are not listed.

## Target stack
{{=stack}}

## Concept
An FAQ that feels alive without getting in the way. Answers open on a soft spring, the plus icon rotates into a minus, and open items lift onto a white card. A live search filters the questions (the list reflows) and highlights every match.

## Content (use verbatim)
- Eyebrow "{{=eyebrow}}", heading (h2) "{{=headline}}", intro "{{=subheadline}}".
- Search placeholder (and visually hidden label) "{{=searchPlaceholder}}". Empty state: "{{=emptyText}}".
- Contact card: "{{=contactTitle}}", "{{=contactText}}", link "{{=contactLabel}}" with an arrow.
- Q&A:
  1. {{=q1}}: {{=a1}}
  2. {{=q2}}: {{=a2}}
  3. {{=q3}}: {{=a3}}
  4. {{=q4}}: {{=a4}}
  5. {{=q5}}: {{=a5}}
- {{#if multiple}}Several items may be open at once.{{else}}Only one item is open at a time.{{/if}} The first starts open.

## Layout
Max-width ~1150px. From ~768px: a sticky intro column (0.9fr) with the search and an inverted contact card, beside the accordion (1.4fr). Stacked below that, with the contact card hidden.

## Design tokens
Background {{=background}}, open card {{=surface}}, text {{=text}}, accent {{=accent}}. Closed items: transparent with an 8% border. Open items: surface background, no border, soft shadow `0 20px 40px -28px text@40%`.

## Motion (one spring everywhere: `{ type: "spring", bounce: {{=bounce}}, duration: 0.55 }`)
1. **Answer:** height 0 → auto with opacity, and the paragraph slides from y −8px.
2. **Icon:** a 36px circle whose background goes from 5% text to the accent. It rotates 180°, and its vertical bar collapses (`scaleY 1 → 0`) so the plus becomes a minus. Bars turn white when open.
3. **Lift:** the item animates its background and shadow when it opens.
4. **Search:** filter by question + answer text. Items use layout animation with pop-layout exits (scale 0.97 + fade). Matches are wrapped in `<mark>` with the accent at 20%. Items whose answer matches open automatically while searching.
5. **Contact card** lifts 3px on hover, and its arrow nudges toward the reading direction.

## Accessibility
Each question is a `<button>` inside an `<h3>` with `aria-expanded` / `aria-controls`, and the answer is a `role="region"` labelled by its button. The search is `type="search"` with a label, and the empty state is a status. `prefers-reduced-motion`: instant open/close.

## Deliverable
One self-contained component exporting the section and `SpringAccordion`, every value above in a single config object.
