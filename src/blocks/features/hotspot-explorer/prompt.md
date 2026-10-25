# Build: "Hotspot Explorer" features section

You are a senior creative front-end engineer. Build one production-ready section exactly as specified below. Do not add features that are not listed.

## Target stack
{{=stack}}

## Concept
A guided product tour. Numbered hotspots pulse over a product visual. Selecting one glides a dimming spotlight onto it, springs an annotation card out beside it and expands the matching item in a feature list. An auto-tour advances on its own until the visitor clicks or hovers, then hands over control. It works for app screenshots, physical products and plans.

## Content (use verbatim)
- Eyebrow "{{=eyebrow}}", heading (h2) "{{=headline}}", intro "{{=subheadline}}".
- Points:
  1. "{{=title1}}": {{=text1}}
  2. "{{=title2}}": {{=text2}}
  3. "{{=title3}}": {{=text3}}
  4. "{{=title4}}": {{=text4}}
- Positions (x,y %): {{=positions}}
- Visual: {{#if imageUrl}}`<img src="{{=imageUrl}}">` (object-cover, 16:10){{else}}a built-in app mock drawn with divs: sidebar, search field, avatar stack, a bar chart that grows into view, three stat cards and an accent export button{{/if}}.

## Layout
- Max-width ~1150px. From ~768px container width: list (0.8fr) at the start, visual (2fr) at the end. Below that, the visual sits above the list.
- Visual frame: white card, 8px padding, radius 28, deep soft shadow. Inner 16:10 area with radius 22.

## Design tokens
Background {{=background}}, surface {{=surface}}, text {{=text}}, accent {{=accent}}. The annotation card is inverted (text color background, light text).

## Motion
1. **Spotlight:** an overlay `radial-gradient(circle at X% Y%, transparent 64px, text @36% 96px)`. X and Y are springs (stiffness 120, damping 20) that glide between hotspots.
2. **Hotspots:** 28px numbered rings. Inactive ones emit a ping (scale 0.6 → 1.5, fading, 1.8s loop, staggered 0.3s). The active one fills with the accent and scales to 1.15.
3. **Annotation card** (from ~672px): positioned beside the hotspot, flipping to the other side past x 56% and above it past y 60%. It springs in from scale 0.9 / y 8px (stiffness 320, damping 26), with a transform origin facing the hotspot.
4. **List:** the active item gets a surface background and shadow, its description expands from height 0 (0.4s, ease `[0.22, 1, 0.36, 1]`), and during the tour a 2px accent bar fills over {{=tourSeconds}}s.
5. **Auto-tour:** advances every {{=tourSeconds}}s. Any click or hotspot hover stops it for good.

## Accessibility
Hotspots and list items are real buttons. The list uses `aria-current`, and the annotation is a polite live region. `prefers-reduced-motion`: no tour, pings or entrance, and the spotlight jumps. The visual stays LTR so positions hold in RTL pages.

## Deliverable
One self-contained component, every value above in a single config object.
