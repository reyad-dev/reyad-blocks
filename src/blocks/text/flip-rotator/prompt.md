# Build: "Flip Word Rotator" headline

You are a senior front-end engineer. Build one reusable, production-ready component exactly as specified below. Do not add features that are not listed.

## Target stack
{{=stack}}

## Concept
A big headline with one word that keeps changing. The outgoing word's letters flip up and away in 3D one after another while the new word's letters flip in from below. The slot smoothly resizes to the new word's width, so the surrounding text glides instead of jumping. Each word gets its own color, and an underline fills like a countdown to the next swap.

## API
Export `WordRotator({ words, interval, stagger, colors, paused, showProgress })`, an inline element meant to sit inside any heading.

## Demo content (use verbatim)
- Line 1: "{{=prefix}}" + rotating word. Line 2: "{{=suffix}}"
- Words: {{=words}}
- Pause/play toggle under the headline: "{{=pauseLabel}}" / "{{=playLabel}}", with icons, `aria-pressed`.
- A visually hidden `<h2>` holds the full sentence with all words. The animated version is `aria-hidden`.

## Design tokens
Stage {{=stage}} with a faint 22px dot grid in the text color at 8%. Text {{=text}}. Word colors cycle {{=color1}}, {{=color2}}, {{=color3}}. Headline ~72px desktop / ~34px mobile, weight 600, tracking −3.5%, line-height 1.15, centered.

## Motion
1. **Timer:** advance every {{=intervalSeconds}}s. Stop while paused or when there is only one word.
2. **Letter flip:** each letter is an inline-block with `transform-origin: 50% 50% −0.45em` (so it rotates like a drum) and the parent has `perspective: 700px`.
   - Enter: `rotateX −95° → 0`, `y 0.25em → 0`, opacity 0 → 1.
   - Exit: `rotateX 0 → 95°`, `y → −0.25em`, opacity → 0.
   - 0.6s, ease `[0.22, 1, 0.36, 1]`, delay = letter index × {{=stagger}}s. Old and new words overlap (exiting word taken out of flow).
3. **Width morph:** the slot uses a layout animation (spring stiffness 260, damping 30). The prefix and suffix are also layout-animated, so centered text slides into place.
4. **Countdown underline:** a 0.07em track in the word color at 20% sits under the word. A fill scales 0 → 1 from the inline start over the interval, linearly. It restarts each word and empties quickly when paused.
5. **Entrance:** the headline fades up from y 20px with blur 8px → 0 over 0.9s.

## Joined scripts
For Arabic (or any script whose letters join), flip the **whole word** as one unit instead of per letter, so the shaping stays intact. The underline grows from the right in RTL.

## Accessibility
- `prefers-reduced-motion`: words still change, but with an opacity crossfade only.
- The pause control satisfies WCAG 2.2.2 for auto-updating content. Keep a visible focus ring.

## Deliverable
The `WordRotator` component plus the demo, self-contained, with defaults in one config object.
