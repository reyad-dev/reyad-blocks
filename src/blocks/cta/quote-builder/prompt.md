# Build: "Quote Builder" section

You are a senior front-end engineer. Build one production-ready estimate calculator section exactly as specified below. Do not add features that are not listed.

## Target stack
{{=stack}}

## Concept
An instant quote that feels tactile: every choice visibly changes the price. The total and the quantity roll like an **odometer**, the selected service is wrapped by a ring that glides between cards, add-on checks draw themselves, and line items slide into the summary.

## Content (use verbatim)
- Eyebrow "{{=eyebrow}}", heading (h2) "{{=headline}}", intro "{{=subheadline}}".
- Step 1 "{{=serviceLabel}}": services from `{{=services}}` (format `name:price`, comma-separated). Each card shows "from {{=currency}}price".
- Step 2 "{{=unitLabel}}": a range slider from 1 to {{=unitMax}}, {{=currency}}{{=unitPrice}} per unit, starting at 5.
- Step 3 "{{=addonsLabel}}": checkbox chips from `{{=addons}}`, plus a switch "{{=rushLabel}}" that adds 25% to the subtotal.
- Summary: "{{=totalLabel}}", the rolling total, line items (service, `{{=unitLabel}} × n`, each add-on, rush surcharge), submit "{{=ctaLabel}}", success "{{=successText}}", small print "{{=note}}".

## Layout
Max-width ~1150px. From ~768px: three stacked step cards (1.6fr) beside a sticky inverted summary card (1fr). Cards have radius 24 on {{=surface}}. Service cards sit in 3 columns from ~448px.

## Design tokens
Background {{=background}}, surface {{=surface}}, text {{=text}}, accent {{=accent}}, accent 2 {{=accent2}}. The summary card uses the text color as its background. The slider fill is a gradient {{=accent}} → {{=accent2}}.

## Motion
1. **Odometer:** format the number with thousands separators. Each digit is a 0–9 column in a 1em mask, sprung to `y = −digit × 10%` (stiffness {{=spring}}, damping 24). Columns are keyed from the right so they stay stable as the number grows. Separators and the currency are static.
2. **Service ring:** native radios (visually hidden). One shared-layout 2px accent ring with a 5% tint moves to the checked card (spring 400/32).
3. **Slider:** the fill width springs (400/40). The native thumb is a 24px accent circle with a white border that grows to 1.25× while pressed.
4. **Add-on chips:** native checkboxes. The check path draws `pathLength 0 ↔ 1` (0.25s), the chip tints accent, and it presses to 0.95.
5. **Rush switch:** the thumb slides with a layout spring (600/32) and the bolt icon wiggles (rotate 0 → −12° → 12° → 0).
6. **Line items:** enter and exit with height and opacity (0.3s, ease `[0.22, 1, 0.36, 1]`) and reflow with layout animation.
7. **Submit:** prevent default, then crossfade the button into a success note whose check draws. Leave a clearly marked placeholder for the real request.

## Accessibility
Real form controls with labels, a fieldset/legend for services, a `role="switch"` checkbox for rush, and `role="status"` on success. Odometers expose the plain number via `aria-label`. `prefers-reduced-motion`: numbers jump without rolling and the rings jump without gliding.

## Deliverable
One self-contained component exporting the section and `RollingNumber`, every value above in a single config object.
