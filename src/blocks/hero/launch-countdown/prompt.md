# Build: "Launch Countdown" hero section

You are a senior creative front-end engineer. Build one production-ready hero section exactly as specified below. Do not add sections, copy or features that are not listed.

## Target stack
{{=stack}}

## Concept
A launch / coming-soon hero built around a **physical split-flap countdown**: every digit is a card split in half, and each change makes the old top half fall away while the new bottom half lands with a tiny bounce. Slow light rays turn behind the headline, and a waitlist form morphs into a confirmation. It works for product launches, events, sales and openings.

## Content (use verbatim)
- Eyebrow pill with a pinging dot: "{{=eyebrow}}"
- Headline (h1): "{{=headline}}"
- Subheadline: "{{=subheadline}}"
- Countdown units: "{{=daysLabel}}", "{{=hoursLabel}}", "{{=minutesLabel}}", "{{=secondsLabel}}"
- Target: {{#if targetDate}}`{{=targetDate}}`{{else}}no date set, so run a rolling demo that starts at 12 days 08:41:09 from page load{{/if}}. Clamp at zero.
- Email field placeholder (also the visually hidden label): "{{=emailPlaceholder}}". Button: "{{=ctaLabel}}". Success: "{{=successText}}"

## Layout
- Min-height ~700px, single centered column with max-width ~1024px. Headline ~72px desktop / ~38px mobile, weight 600, tracking −3.5%.
- Countdown font size `clamp(34px, 8.4cqw, 96px)`. Units sit in a row with accent-colored ":" separators and small uppercase labels under each unit. The countdown is always LTR, even on RTL pages.
- The form is a single pill (max 28rem): borderless input + accent submit button inside it.

## Design tokens
Background {{=background}}, text {{=text}}, accent {{=accent}}, flap cards {{=flap}} with radius 0.12em. Top halves get a 6% white top sheen, bottom halves a 25% black shade, and a thin dark seam crosses the middle.

## Motion
1. **Split flap (per character):** keep `{cur, prev}`. Static layers show the top of `cur` and the bottom of `prev`. On change, mount two flaps keyed by a counter:
   - Top flap (shows `prev` top) rotates `rotateX 0 → −90°` over 0.28s with ease-in `[0.55, 0, 1, 0.45]`.
   - Bottom flap (shows `cur` bottom) rotates `90° → 0` over 0.32s, delayed 0.28s, with overshoot ease `[0, 0.55, 0.45, 1.25]`.
   - Both rotate around the card's horizontal center, with `perspective: 400px` and hidden backfaces.
2. **Separators** pulse opacity 1 → 0.25 → 1 every second.
3. **Light rays:** a square 180% of the section width, centered above the top, filled with `repeating-conic-gradient` (1° accent rays at 12% every 15°), masked by a radial gradient, rotating 360° every {{=raysSeconds}}s. Add a soft accent glow at the top.
4. **Entrance:** eyebrow, headline, subheadline, countdown and form rise from y 18px, staggered 0.1s, over 0.8s with ease `[0.22, 1, 0.36, 1]`.
5. **Form → success:** on valid submit (native `type="email" required`), prevent default and crossfade to a pill with a check whose path draws (0.4s), springing in (stiffness 260, damping 20). The submit button has a light sheen on hover and scales to 0.95 on press.

## Accessibility
- `role="timer"` on the countdown with `aria-live="off"` (no announcement every second). Each unit has an aria-label like "12 Days".
- `role="status"` for the success message. Visible focus states.
- `prefers-reduced-motion`: digits change without flapping, rays stop, no entrance motion.

## Deliverable
One self-contained component exporting the section, `FlipDigit` and `useCountdown`. No external images or fonts, every value above editable from a single config object. The submit handler is a clearly marked placeholder for the real waitlist request.
