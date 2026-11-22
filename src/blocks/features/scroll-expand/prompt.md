# Build: "Scroll Expand Media" section

You are a senior creative front-end engineer. Build this section exactly as specified.

## Target stack
{{=stack}}

## Concept
A scroll-driven media section inspired by `@react-bits/ScrollExpand`. A media frame starts as an inset, rounded card displaying an initial title and scroll hint. As the user scrolls through the track, the frame expands outwards via `clip-path` to fill the entire stage (from `startWidth`/`startHeight` to 100%), the media unzooms smoothly (counter-scale from `mediaZoom` to 1), the initial title fades out, and an overlay content block (`headline` + `subline`) fades in with high-contrast scrim.

## Content (use verbatim)
- Initial title: "{{=title}}"
- Revealed headline: "{{=headline}}"
- Revealed subline: "{{=subline}}"
- Scroll hint: "{{=scrollHint}}"

## Design tokens
- Background: {{=background}}
- Accent: {{=accent}}
- Text: {{=text}}
- Start width: {{=startWidth}}%
- Start height: {{=startHeight}}%
- Start radius: {{=startRadius}}px
- Media zoom: {{=mediaZoom}}

## Motion & Scroll Mechanics
1. **Clip-path expansion**: `clip-path: inset(iy% ix% iy% ix% round r px)` driven by smoothstep interpolation from `0` to `1`.
2. **Media unzoom**: Counter-scale `mediaZoom + (1 - mediaZoom) * progress` gives parallax depth to the image.
3. **Staggered title transition**: The initial title translates up and fades out around progress `0.4 → 0.88`.
4. **Overlay content entrance**: The rich content fades in and slides up around progress `0.68 → 1.0`.
5. **Interactive container**: Supports container-based scrolling with hidden scrollbars and smooth inertia, as well as full-window scroll.

## Accessibility
- Respects `prefers-reduced-motion` by snapping immediately to expanded or unexpanded without dizzying zoom.
- Clean semantic heading hierarchy (`h2`, `p`).

## Deliverable
A fully reusable component `ScrollExpand` and a default export `ScrollExpandDemo`.
