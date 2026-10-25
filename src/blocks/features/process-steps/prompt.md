# Build: "Process Steps" section

You are a senior creative front-end engineer. Build one production-ready "how it works" section exactly as specified below. Do not add features that are not listed.

## Target stack
{{=stack}}

## Concept
Four steps told one at a time. A gradient shape **morphs** into a new form for each step (circle → flower → square → star) while turning 45°. The giant step number rolls up, the copy blurs across, and the step tabs below fill like a timer{{#if autoplay}} while the section autoplays{{/if}}.

## Content (use verbatim)
- Eyebrow "{{=eyebrow}}", heading (h2) "{{=headline}}".
- Steps:
  1. "{{=title1}}": {{=text1}}
  2. "{{=title2}}": {{=text2}}
  3. "{{=title3}}": {{=text3}}
  4. "{{=title4}}": {{=text4}}

## Layout
- Max-width ~1150px. Two columns from ~768px (copy 1.1fr / visual 1fr). Below them, the tab row (4 columns, 2 on narrow).
- Copy column: the number "01"–"04" at 140px (96px mobile) in the accent, followed by a small "/ 04", then the step title (~36px) and text (max 28rem).
- Visual: square, max 380px. A slowly rotating dashed circle (60s) carries four marker dots at 90° steps, and the active marker glows.

## Design tokens
Background {{=background}}, text {{=text}}, accent {{=accent}}, gradient {{=accent}} → {{=accent2}}.

## Motion
1. **Shape morph:** sample every shape with the **same 72 points** around the center (polar radius functions): circle r = 1; flower r = 0.82 + 0.18·cos 6t; square via 1 / max(|cos|, |sin|) rotated 45°; 5-point star from a sharpened triangle wave. Animate the path `d` with a spring (stiffness 70, damping 13). A thin 25%-alpha outline copy at 1.14× scale follows with a softer spring (50/12, 0.06s delay). The group rotates to `step × 45°` on a spring (60/14).
2. **Number:** rolls vertically inside a 1em mask (`y 100% → 0`, old one exits to −100%, 0.6s, ease `[0.22, 1, 0.36, 1]`).
3. **Copy:** crossfades with blur 6px and y 16px → 0 (0.45s).
4. **Tabs:** a 3px track per step. Completed steps are full and the active one fills{{#if autoplay}} linearly over {{=stepSeconds}}s, then advances{{/if}}. Autoplay runs only while 40% of the section is in view and stops for good on any click or key.

## Accessibility
`role="tablist"` / `tab` / `tabpanel` with `aria-selected` and roving tabindex. Arrow keys move between steps (mirrored in RTL). The visual is `aria-hidden`. `prefers-reduced-motion`: no autoplay or rotation, and changes are instant.

## Deliverable
One self-contained component, every value above in a single config object.
