# Build: "Reelmark Video Hero" section

You are a senior creative front-end engineer. Build this section exactly as specified.

## Target stack
{{=stack}}

## Concept
A single-screen landing hero for Reelmark, a short-form video creator marketplace ("Captivate Crowds with Snackable Reels"). The design is a warm soft-mint studio aesthetic (`#F5F8EF`), deep forest-green accents (`#08482D`), mint badge (`#DAE7C7`), bold dark headline (`#101410`), and an arched row of tall video cards playing product clips in a continuous, draggable carousel with cylindrical curve projection and hand-drawn green notes.

## Content (use verbatim)
- Brand: "{{=brand}}"
- Badge: "{{=badge}}"
- Headline: "{{=headline}}"
- Subline: "{{=subline}}"
- CTA Button: "{{=ctaLabel}}"
- Top bar: {{#if showNav}}render the hero's own top bar (logo, links, Log in / Sign up) as a separate `ReelmarkNav` component{{else}}no top bar; the page provides its own header{{/if}}

## Design tokens
- Background: {{=background}}
- Forest accent: {{=accent}}
- Mint tint: {{=mint}}
- Text ink: {{=text}}
- Drift speed: {{=speed}}

## Motion & Interactions
1. **Curved Carousel**: Ten tall video cards scroll continuously from right to left, looping seamlessly.
2. **Cylindrical Projection**: Cards near the center are upright rectangles (170×280); cards near screen edges scale up in height (up to ~370px) with their outer vertical edge taller than the inner edge, simulating the inside of a cylinder.
3. **Draggable with Coasting**: User can drag the card row with mouse or touch. On release, the carousel coasts with momentum and decelerates back into smooth auto-scroll.
4. **Shared 5×2 Video Grid**: All cards share a single 5×2 grid video asset (`04fd3d5f-99d7-476e-98a4-46c08518ffb3.mp4`) with synchronized offsets.
5. **Hand-drawn Annotations**: Green doodle notes ("//", "Be seen with clips" with curved arrow, "Zero cost" pointing to CTA).
6. **Responsive**: Use container queries (`@container` on the section), not viewport breakpoints, so it adapts to whatever column it is placed in.
7. **Performance**: Write card transforms directly to the DOM from one `requestAnimationFrame` loop (no React state per frame). Pause the loop and the videos with an `IntersectionObserver` while the reel is off-screen; videos use `preload="none"`.

## Isolation
- Self-contained: no global CSS, no `<style>` tags, no global class names. Load the Caveat / Inter Tight fonts with a hoisted `<link rel="stylesheet" precedence="default">` and apply them with inline `font-family`.
- The top bar is a plain in-flow element inside the section (not `fixed`/`sticky`), so it never collides with the host site's header.

## Accessibility
- Respects `prefers-reduced-motion` by disabling carousel auto-motion.
- Accessible focus outlines and descriptive labels.

## Deliverable
A fully interactive React component with Framer Motion, self-contained and exported as default.
