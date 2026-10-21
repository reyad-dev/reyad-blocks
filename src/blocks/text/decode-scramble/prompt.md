# Build: "Decode Scramble" text effect

You are a senior creative front-end engineer. Build this reusable text effect exactly as specified.

## Target stack
{{=stack}}

## Concept
A headline that looks like it is being decoded. Every character cycles through random glyphs and then locks into the real letter. Characters lock at different moments, so the line resolves unevenly from roughly left to right. It plays when the headline scrolls into view{{#if hoverReplay}} and again whenever the pointer enters it{{/if}}.

## Content
- Text: "{{=text}}"
- Glyph set: {{=charset}}{{#eq charset "letters"}} (A–Z, a–z){{/eq}}{{#eq charset "binary"}} (0 and 1){{/eq}}{{#eq charset "symbols"}} (`!<>-_\/[]{}—=+*^?#%&@$`){{/eq}}{{#eq charset "blocks"}} (`░▒▓█▚▞▙▟`){{/eq}}

## Design tokens
- Background: {{=stage}} (demo stage, centered, min-height 380px)
- Resolved text: {{=color}}
- Scrambling glyphs: {{=scrambleColor}} with a `0 0 12px` glow in the same color
- Font: {{#eq font "mono"}}a monospace font{{else}}a sans-serif font{{/eq}}, semibold, line-height 1.1, size `min({{=size}}px, 11cqw)`, centered, max-width ~56rem

## Algorithm
1. For each character i, choose `start = rand(0, {{=spread}}/2) + floor(i/3)` and `end = start + rand(0, {{=spread}}) + 4`, measured in frames.
2. Run a timer every {{=tick}}ms and increase `frame` each tick:
   - Spaces, and any character where `frame ≥ end`, show the real character in the resolved color.
   - Before `start`, show a non-breaking space.
   - Otherwise, show a random glyph in the scramble color.
3. Stop the timer once every character is resolved. Restarting cancels any run in progress.
4. Trigger the run when 60% of the element is in view{{#if hoverReplay}}, and on pointer enter{{/if}}.

## Accessibility
- The heading carries the real text in `aria-label`. The per-character spans are `aria-hidden`.
- Under `prefers-reduced-motion`, render the final text immediately and never scramble.
- Clear the timer on unmount.
