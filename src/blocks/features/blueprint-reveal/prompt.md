# Blueprint Reveal

## Target stack
Build a complete, reusable section in {{=stack}}.

## Concept
A precise comparison of one pavilion in two treatments: a technical blueprint and a material illustration. Both layers must use the exact same structural paths and viewport. Sliding a divider reveals a finished material expression without changing the silhouette or perspective. It is an illustration, not a photograph or a real construction comparison.

## Content
- Heading: {{=headline}}
- Introduction: {{=subheadline}}
- Drawing badge: {{=drawingLabel}}
- Material badge: {{=finishLabel}}
- Range accessible name: {{=sliderLabel}}
- Initial drawing split position: {{=initialReveal}} percent, clamped to 0–100.
- Enable annotations: {{=showAnnotations}}.
- Helper: Drag to compare · Arrow keys for precision.
- Buttons: Design notes, Reset view.
- Notes: Floating canopy (continuous inner light channel); Layered transparency (glazed partitions and open sightlines); Central gathering point (warm metallic hospitality counter).
- Show a conceptual-dimensions disclaimer. Fixed technical notes stay English when configurable copy switches to Arabic.

## Layout
Use container queries, 24px mobile and 48px desktop gutters, with a 1400px content boundary. At 760px container width, place the introduction beside the heading. Stack on smaller containers. A full-width viewport uses viewBox 0 0 1000 560 with two perfectly aligned SVG layers. The blueprint has a blue grid, dimension lines, outlines and structural registration marks; the material view has satin metal, glass, warm light channels, planters and a central counter. IDs for gradients and patterns must be unique per layer and component instance.

Use clip-path inset(0 0 0 SPLIT%) on the material layer. Draw the vertical handle at SPLIT%, with a visible 46px circular grab cue. A transparent native range input overlays the viewport and preserves pointer, touch, arrow, Home and End interactions. Keep horizontal comparison physically left-to-right even when the surrounding copy is RTL. Native annotation buttons sit above the slider with pressed states and an inline description below. A notes toggle hides markers and clears selected notes. Reset returns to the configured split and closes the selected note. Keep interactive content usable at 320px.

Keep both drawings and the annotation coordinate frame at the same 1000:560 aspect ratio, vertically centered in a minimum 260px viewport. At container widths below 450px, extend the drawing frame 30% beyond each side to preserve readable detail. Clip the material layer at the viewport level so the split still follows the handle. Put the annotation frame above the range input; disable pointer events on the frame and re-enable them on its buttons.

## Design tokens
Canvas {{=background}}, text {{=text}}, divider and detail accent {{=accent}}, blueprint ink {{=secondary}}. Inherit typography. Use 32–58px lightweight headings, small quiet badges, thin borders, a restrained 4px viewport radius and no decorative background animation. Dark blueprint and rendered artwork retain suitable local contrast.

## Motion
The clipping and handle follow the range immediately with no easing delay. Note changes fade in over {{=motionDuration}} seconds. Use zero duration for reduced motion. Respect prefers-reduced-motion for CSS and animation APIs. Do not animate layout on every range step or announce every movement through a separate live region.

## Accessibility
Label the native range with the configurable accessible name and provide aria-valuetext as the material percentage (100 minus split) plus the material label. Connect keyboard help using aria-describedby. Give the viewport a visible focus-within ring. Mark both SVGs as decorative; comparison labels and text describe the content. Use labelled annotation buttons with aria-pressed and aria-controls, unique IDs and a polite description region. Render annotation controls only when the option is enabled. Use logical layout and RTL text support.

## Deliverable
Self-contained component, React imports only react and framer-motion. All split, reset and annotation controls must work. Playground changes to initial position must update the preview after prior interaction. No external assets or extra packages.
