# Build: "Giant Wordmark Footer"

You are a senior creative front-end engineer. Build one production-ready site footer exactly as specified below. Do not add features that are not listed.

## Target stack
{{=stack}}

## Concept
A complete, practical footer (links, newsletter, legal, back to top) that ends with a **wordmark as wide as the page**. Its letters rise out of a mask when the footer scrolls in. As the cursor moves across, nearby letters lift and stretch in a wave, and a warm color spotlight travels through the letterforms.

## Content (use verbatim)
- Tagline "{{=tagline}}". Newsletter: "{{=newsletterTitle}}", email placeholder/label "{{=emailPlaceholder}}", button "{{=subscribeLabel}}", success "{{=subscribedText}}".
- Columns: "{{=col1Title}}": {{=col1Links}} · "{{=col2Title}}": {{=col2Links}} · "{{=col3Title}}": {{=col3Links}}
- Wordmark: "{{=wordmark}}"
- Bottom bar: "{{=copyright}}", legal links {{=legalLinks}}, and "{{=backToTop}}" with a round accent arrow chip.

## Layout
- Max-width ~1150px. Top area: intro + newsletter (1.3fr) and link columns (2fr, 3 columns from ~448px).
- Wordmark: weight 900, line-height 0.8, tracking −6%. Measure its natural width and set `fontSize = current × containerWidth / naturalWidth` (re-fit on resize and after fonts load) so it spans exactly edge to edge, capped at 24% of the container width so very short words don’t balloon.
- Bottom bar with a 10% top border, small text.

## Design tokens
Background {{=background}}, text {{=text}}, accent {{=accent}}, accent 2 {{=accent2}}. Wordmark fill: `radial-gradient(260px circle at pointer, accent, accent2 35%, text 70%)`, clipped to the text.

## Motion
1. **Reveal:** each letter sits in an overflow-hidden slot and rises `translateY 105% → 0` over 1s with ease `[0.22, 1, 0.36, 1]`, staggered 50ms, when 30% of the wordmark is visible.
2. **Lift wave:** pointer x is sprung (200/30). For each letter, `near = max(0, 1 − |x − letterCenter| / 220)`, giving `y = −near × {{=lift}}em` and `scaleY = 1 + near × {{=lift}} × 1.2` from the baseline.
3. **Spotlight:** each letter paints the same gradient offset by its own left edge, so the light reads as one continuous glow across separate letters.
4. **Links:** an accent underline grows from the inline start on hover.
5. **Back to top:** on hover the arrow exits upward and re-enters from below (0.45s).
6. **Newsletter:** a native email form. On submit, prevent default and swap to a success line with a drawn check. Leave a clearly marked placeholder for the real provider.

## Joined scripts
For Arabic and other joined scripts, animate the wordmark as **one unit** instead of per letter.

## Accessibility
`<footer>`, a `<nav>` for the columns, a labelled email input and a status message for success. The giant wordmark is decorative (`aria-hidden`). `prefers-reduced-motion`: letters are visible at once and don't lift.

## Deliverable
One self-contained component, every value above in a single config object.
