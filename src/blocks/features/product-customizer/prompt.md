# Build: "Product Customizer" section

You are a senior creative front-end engineer. Build one production-ready product configurator exactly as specified below. Do not add features that are not listed.

## Target stack
{{=stack}}

## Concept
A shop section where customizing feels physical. Picking a color **pours** the new color into the product from the bottom, with a moving wave surface. The finish changes the material sheen, the size stretches the product on a spring, a typed name appears engraved, and the add-to-cart button takes on the chosen color.

## Content (use verbatim)
- Product (h2) "{{=productName}}", tagline "{{=tagline}}", live price ({{=currency}} + size price, +5 when an engraving is entered).
- "{{=colorLabel}}": names `{{=colorNames}}` paired with hex codes `{{=colorHexes}}`. The label shows the selected name.
- "{{=finishLabel}}": `{{=finishes}}` (first = matte, second = gloss, third = metallic sheen).
- "{{=sizeLabel}}": `{{=sizes}}` (format `name:price`).
- "{{=engraveLabel}}": text input, max 12 characters, placeholder "{{=engravePlaceholder}}", with a live "n/12" counter.
- Button "{{=addLabel}}" → "{{=addedLabel}}" for 1.8s.
- A small pill on the stage summarising color · finish · size.

## Layout
Max-width ~1150px. Two columns from ~768px: the product stage (square, radius 32, surface with a soft radial glow in the selected color) and the options column.

## Product (SVG, 200 × 400 viewBox)
A bottle drawn as a rounded body path, a cap and a top knob in the text color. The body is a clip-path holding the color layers, plus a finish overlay gradient: matte = soft shading, gloss = a sharp white highlight band at 22%, metallic = several alternating light and dark bands.

## Motion
1. **Liquid pour:** every pick appends a layer (keep the last 3). Each layer is a wide wavy path (period 50) whose group rises from y 300 → 0 over {{=fillSeconds}}s with ease `[0.22, 1, 0.36, 1]`, while the wave scrolls horizontally on a loop (100px / 1.6s).
2. **Size:** the bottle group springs `scaleY` 0.82 / 1 / 1.14 from its base (stiffness 160, damping 16), and the ground shadow widens with it.
3. **Tilt:** pointer x over the stage maps to ±8° rotation through a spring (120/14), pivoting at the base.
4. **Swatches:** a shared-layout ring glides to the selected swatch (spring 500/34). Swatches scale 1.12 on hover and 0.9 on press.
5. **Segmented controls:** a white pill glides between options (spring 500/36).
6. **Engraving:** uppercase, letter-spaced white text with an overlay blend on the body. It fades and rises in.
7. **Price:** rolls vertically when it changes. The cart button background animates to the selected color, and its icon drops in with a bouncy spring when switching to the added state.

## Accessibility
Radio groups with `role="radio"` / `aria-checked`, a labelled input and a polite price region. The product art is `aria-hidden`. `prefers-reduced-motion`: colors swap without pouring, with no wave or tilt.

## Deliverable
One self-contained component, every value above in a single config object.
