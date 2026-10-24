# Build: "Hold to Confirm" button

You are a senior front-end engineer. Build one reusable, production-ready component exactly as specified below. Do not add features that are not listed.

## Target stack
{{=stack}}

## Concept
A safer confirm button: instead of a confirm dialog, the user presses **and holds**. Color floods across the button and a ring traces the progress, while a subtle shake builds tension. Releasing early springs everything back. Completing it fires the callback, swaps the label{{#if particles}} and bursts confetti{{/if}}.

## API
Export `HoldToConfirm({ label, doneLabel, hint, onConfirm, holdSeconds, color, surface, text, shake, particles, resetAfter = 2200, icon: "trash" | "send" })`. The caller owns `onConfirm`. The button never performs the action itself.

## Demo content (use verbatim)
- Button 1: "{{=label}}" → "{{=doneLabel}}", trash icon, fill {{=danger}}.
- Button 2: "{{=secondLabel}}" → "{{=secondDoneLabel}}", paper-plane icon, fill {{=success}}.
- Hint (screen-reader description and a small monospace caption under the demo): "{{=hint}}"
- Stage {{=stage}}. The buttons sit side by side from ~448px container width and stack below that.

## Anatomy
- Pill, 56px tall, surface {{=surface}}, text {{=text}}, inset 1px border at 8% text alpha. Padding: 8px at the start and 24px at the end.
- Start slot: a 40px circle tinted with the fill at 15%, holding the icon and an SVG progress ring (r 18, stroke 2, round caps, starting at 12 o'clock).
- Label in an overflow-hidden slot so it can roll vertically.

## Motion
1. **Hold:** on pointer down (with pointer capture), Space or Enter keydown (ignore key repeat), animate `progress` 0 → 1 linearly over `{{=holdSeconds}}s × (1 − currentProgress)`, so resuming continues from where it was.
2. **Fill:** an absolute layer in the fill color, revealed with `clip-path: inset(0 (1−p)·100% 0 0)` from the inline start (mirror for RTL). The ring's `pathLength = p`.
3. **Press feedback:** scale 0.97 while held (spring stiffness 400, damping 25).
4. **Tension:** while held, `x = sin(t × 0.09) × p × {{=shake}}px`, so the shake grows as completion nears.
5. **Cancel:** on pointer up/cancel, key up or blur before completion, stop and spring progress back to 0 (stiffness 320, damping 30).
6. **Complete:** call `onConfirm` once, `navigator.vibrate?.(18)`, morph the icon into a check that draws its path (0.35s), make the ring fade, and roll the label (old exits to −110%, new enters from 110%, spring 360/28). After `resetAfter` ms, ease progress back to 0 over 0.4s and return to idle.
{{#if particles}}7. **Confetti:** 18 pieces (4–9px; squares, every third one round), alternating fill color and text color, fly from the center at evenly spaced angles plus jitter, 50–110px away (x stretched 1.6×), spinning, scaling 0 → 1.2 → 0 over 0.9s with ease `[0.16, 1, 0.3, 1]`.
{{/if}}
## Accessibility
- Real `<button type="button">`, `aria-describedby` pointing to the hint, a polite live region that announces the done label, and a visible focus ring.
- Prevent the context menu and use `touch-action: none` so a long press on touch doesn't open menus or scroll.
- `prefers-reduced-motion`: no shake and no confetti. The fill and ring still show progress, since they carry meaning.

## Deliverable
The `HoldToConfirm` component plus the two-button demo, self-contained, with the defaults above in one config object.
