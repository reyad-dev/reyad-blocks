# Build: "Marquee Testimonial Wall" section

You are a senior front-end engineer. Build one production-ready testimonials section exactly as specified below. Do not add features that are not listed.

## Target stack
{{=stack}}

## Concept
A wall of love that keeps drifting. Review cards stack in masonry columns that scroll vertically in alternating directions. Hovering a column eases it to a stop and dims every other card, so the one you're reading comes forward. The key phrase of each review gets a highlighter stroke that sweeps across as the card enters view.

## Content (use verbatim)
- Eyebrow "{{=eyebrow}}", heading (h2) "{{=headline}}".
- Rating block: big "{{=rating}}" with caption "{{=ratingText}}".
- Pause/play toggle: "{{=pauseLabel}}" / "{{=playLabel}}".
- Reviews, one per line as `Name | Role | Quote`. Text between `*asterisks*` is the highlighted phrase:
```
{{=quotes}}
```

## Layout
Max-width ~1150px; header row with heading at the start and rating + toggle at the end. The wall is 560px tall (680px from ~768px), with a top/bottom fade mask (transparent → black 12% → black 88% → transparent). {{=columns}} columns: 1 below ~576px, 2 from ~576px, 3 from ~900px{{#eq columns "4"}}, 4 from ~1150px{{/eq}}. Reviews are dealt round-robin into columns; each column renders its list twice for a seamless loop.

## Design tokens
Background {{=background}}, card {{=surface}}, text {{=text}}, highlight {{=accent}}, stars {{=star}}. Cards: 24px radius, 24px padding, shadow `0 1px 0 text@5%, 0 18px 40px -30px text@33%`. Avatars are initials on a two-stop gradient whose hue is hashed from the name.

## Motion
1. **Columns:** a continuous frame loop per column moving {{=speed}}px/s (each next column 14% faster), odd columns downward. Wrap at half the content height.
2. **Hover stop:** while the pointer is over a column its rate eases toward 0 (rate += (target − rate) × 0.07 per frame) and back to 1 on leave. The pause toggle eases all columns the same way.
3. **Dim focus:** hovering the wall fades all cards to 55% except the hovered one, which lifts y −4px and scales 1.015 (spring 320/22).
4. **Marker sweep:** the highlighted phrase is a `<mark>` with a gradient background (45% tall, sitting at 85%) whose width animates 0% → 100% over 0.9s, ease `[0.65, 0, 0.35, 1]`, 0.35s delay, once, when fully in view. Clone box decoration so it wraps across lines.
5. **Stars:** pop from scale 0 / rotate −45° with a spring (420/14), staggered 60ms, once in view.

## Accessibility
Real `<figure>` / `<blockquote>` / `<figcaption>` markup; the duplicated copy of each column is `aria-hidden`. The pause button uses `aria-pressed` (WCAG 2.2.2). `prefers-reduced-motion`: columns stay still and the toggle is hidden.

## Deliverable
One self-contained component exporting the section, `ReviewCard` and `parseReviews`, every value above in a single config object.
