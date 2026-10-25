# Build: "Gallery Lightbox" section

You are a senior front-end engineer. Build one production-ready gallery section exactly as specified below. Do not add features that are not listed.

## Target stack
{{=stack}}

## Concept
A filterable gallery where tiles reflow smoothly when the filter changes, and clicking a tile **grows it in place into a lightbox** (a shared-element transition). Inside, items slide left and right by button, arrow key or swipe. Closing flies the lightbox back to whichever tile is currently showing.

## Content (use verbatim)
- Eyebrow "{{=eyebrow}}", heading (h2) "{{=headline}}".
- Items (`Title|Category`): {{=items}}
- Filter chips: "{{=allLabel}}" plus each unique category.
- Images: {{#if imageUrls}}`{{=imageUrls}}` in item order{{else}}generated CSS art (mesh blobs, target rings, tri-color bands, conic sweep, dot grid, bar code stripes, corner glows, soft gradient) from {{=accent}}, {{=accent2}}, {{=accent3}} and the background{{/if}}.
- Lightbox buttons: "{{=prevLabel}}", "{{=nextLabel}}", "{{=closeLabel}}".

## Layout
Max-width ~1150px. Header row: heading at the start, segmented filter at the end (stacked on narrow). Grid: 2 / 3 / 4 columns, fixed row height (150px, 190px on wide), every fifth tile spanning 2 rows. Tiles have radius 16 and show a bottom gradient plus a title that rises in on hover or focus.
Lightbox: fixed overlay with a blurred 85% background, a 16:10 media area (max 56rem, radius 24), then category, title and controls.

## Design tokens
Background {{=background}}, text {{=text}}, accents {{=accent}}, {{=accent2}}, {{=accent3}}. The selected filter chip is a text-colored pill that glides (shared layout).

## Motion
1. **Filter reflow:** tiles use layout animation, enter and exit with scale 0.85 + fade, and the list pops removed tiles out of flow. Spring stiffness 300, damping {{=spring}}.
2. **Open:** the tile and the lightbox card share one layout id, so the card grows from the tile's exact rect (same spring). The caption fades in 0.2s later.
3. **Navigate:** the media slides in from ±100% according to direction (spring 260/30). Dragging horizontally past 80px changes the item, with elastic resistance (0.4).
4. **Close:** first swap the shared id to the current item, then unmount, so the card returns to the tile that's showing. Return focus to the tile that opened it.

## Accessibility
Tiles are buttons labelled "Title, Category". The lightbox has `role="dialog"` and `aria-modal`, the close button gets focus on open, Escape closes and ← / → navigate. `prefers-reduced-motion`: open and close crossfade without the grow, and the slides become fades.

## Deliverable
One self-contained component, every value above in a single config object.
