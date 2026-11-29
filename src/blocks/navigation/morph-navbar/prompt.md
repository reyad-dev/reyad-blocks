# Build: "Morph Navbar"

You are a senior front-end engineer. Build one reusable, production-ready navigation component exactly as specified below. Do not add features that are not listed.

## Target stack
{{=stack}}

## Concept
A floating, glassy pill navbar that is always aware of the page. It slims down once the page scrolls, slides away while the user reads downward, and returns the moment they scroll up. On wide screens a soft highlight glides between links on hover and a dot marks the current page. On narrow screens the pill itself morphs into a rounded panel holding big, staggered links.

## API
Export `MorphNavbar({ brand, items: {label, href}[], active, onNavigate(href, event), ctaLabel, onCta, compact, hidden, menuLabel, bar, text, accent, bounce })`. Scroll logic stays with the caller, which passes `compact` and `hidden`. The demo shows the recommended rule.

## Demo content (use verbatim)
- Brand: "{{=brand}}" with its first letter in a round {{=accent}} badge.
- Links: {{=links}}
- Button: "{{=ctaLabel}}". Menu toggle label: "{{=menuLabel}}"
- The demo is a 480px stage with its own scroll area. The title is "{{=pageTitle}}" and the description is "{{=pageDescription}}". Each link has a corresponding section. Selecting a link scrolls to its section and marks it active. The CTA opens the first section, and the brand returns to the top.

## Design tokens
Page {{=stage}}, bar {{=bar}} at 90% with `backdrop-filter: blur(24px)` and an 8% text-colored border, text {{=text}}, accent {{=accent}}. One spring for everything: `{ type: "spring", bounce: {{=bounce}}, duration: 0.6 }`.

## Layout
- Header fixed at the top with 12px inset, centered. Pill max width 880px (720px when compact), height 56px (48px when compact).
- Row: brand → links centered (from ~672px container width) → CTA (from ~448px) → menu toggle (below ~672px only).

## Motion
1. **Scroll rule (demo):** `compact = scrollY > 40`, `hidden = scrollY > 180 && scrolling down`. The header animates y to −96px when hidden (never while the menu is open). In compact mode the brand badge scales to 0.88 and a deep shadow fades in.
2. **Size morphs** use layout animation on the `<nav>`, with the inner row as `layout="position"` so text never stretches.
3. **Hover pill:** one shared-layout element (8% text-colored fill) glides to the hovered or focused link and disappears when the pointer leaves the list.
4. **Active dot:** a 6px accent dot under the active link, also shared-layout, so it slides when the page changes. Mark the link `aria-current="page"`.
5. **CTA:** an accent fill slides up from the bottom on hover (300ms). Press scales to 0.95.
6. **Menu morph (narrow):** the nav's border-radius animates 32 → 26 and its height grows to fit the panel. The hamburger's two lines (±3px) rotate to ±45° to form an X. Panel links (24px semibold) rise from y 14px with a 50ms stagger, followed by a full-width accent CTA when the bar has no room for it.
7. **Entrance:** the header drops in from y −80px.

## Accessibility
- `<nav aria-label>`, a real list of links, the toggle with `aria-expanded` and `aria-controls`.
- Opening the menu focuses the first link. Escape closes it and returns focus to the toggle, and choosing a link closes it.
- Visible focus states mirror hover. `prefers-reduced-motion` turns movement into instant state changes. Use logical properties so the bar mirrors in RTL.

## Deliverable
The `MorphNavbar` component plus the scrolling demo, self-contained, with defaults in one config object.
