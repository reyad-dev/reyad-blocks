# Build: "Bottom Border Stroke Pulse" component

You are a senior creative front-end engineer. Build this component exactly as specified.

## Target stack
{{=stack}}

## Concept
A tactile, dark-themed button with a dedicated animated bottom border stroke. Instead of cheap full-border rotations or expanding rings, the button features a clean, high-precision laser pulse traveling across the bottom edge, casting a subtle downward ambient glow reflection onto the stage. Hover lifts the button slightly and intensifies the light bloom.

## Content (use verbatim)
- Primary label: "{{=label}}"
- Second label: "{{=secondLabel}}"
- Third label: "{{=thirdLabel}}"

## Design tokens
- Stage: {{=stage}}
- Surface: {{=surface}}
- Text: {{=text}}
- Accent / Pulse color: {{=accent}}
- Pulse duration: {{=duration}}s

## Motion
1. **Bottom Border Stroke Pulse**: An ultra-thin 1.5px gradient stroke (`transparent → accent → white → accent → transparent`) sweeps smoothly along the bottom border with an ambient box-shadow glow.
2. **Ambient Downward Bloom**: A soft blurred reflection below the button breathes in tandem with the stroke.
3. **Interactive Lift**: On hover, the inner radial glow brightens and the button provides tactile micro-feedback (`scale: 0.98` on tap).
4. Respects `prefers-reduced-motion`.

## Accessibility
- Respects `prefers-reduced-motion` with static luminous highlights.
- Clear `focus-visible` styling with accent outline.
- Fully accessible button element with keyboard focus.

## Deliverable
One self-contained component `BottomBorderPulseButton` and demo `BorderPulseDemo`.
