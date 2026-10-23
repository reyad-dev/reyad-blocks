# Spatial Project Reel

## Target stack
Build a self-contained, production-quality section in {{=stack}}.

## Concept
A curated architectural portfolio with three original vector-built worlds. Each selection replaces the architecture itself, not just a title. Use a suspended circular pavilion, a folded angular gallery and layered arched portals. All content is explicitly an illustrative concept collection, not a delivered-project claim.

## Content
- Heading: {{=headline}}
- Introduction: {{=subheadline}}
- Expand button: {{=exploreLabel}}
- Collapse button: {{=closeLabel}}
- The Meridian: flagship pavilion, Dubai, conceptual footprint 480 m², circular language. Suspended light canopy, open hospitality lounge, integrated media wall.
- Prism House: brand experience, Riyadh, 320 m², angular language. Faceted architectural fins, immersive product gallery, private meeting suite.
- Nocturne: immersive launch, Abu Dhabi, 650 m², layered language. Layered arrival portals, central performance stage, programmable light scenes.
- Explain that locations, sizes and architecture are original illustrative design studies. Keep the fixed project dataset in English in the Arabic version; localize all configurable copy.

## Layout
At a 720px container, use an asymmetrical heading/introduction row, a large full-width architectural scene, project title with previous/next controls and an expandable dossier. Three equal navigation buttons have an active top border and concise project subtitles. At smaller container widths, stack the heading and navigation controls. Use 24px mobile and 48px desktop gutters, a 1400px boundary and responsive SVGs with viewBox 0 0 1000 590. At 320px all controls must wrap without overflow.

The scene contains a perspective tiled floor, metal architecture, inset screens and human-scale silhouettes. Use distinct local gradient IDs for every SVG instance. Create all assets in code; do not fetch images or fonts. Detail content includes a paragraph, footprint, spatial language and three feature chips. Clicking a project updates all those fields. Previous/next wraps at both ends. Do not autoplay.

## Design tokens
Canvas {{=background}}, text {{=text}}, champagne accent {{=accent}}, silver-blue light {{=secondary}}. Use inherited typography, fine structural borders, oversized lightweight headings with -0.05em tracking and a maximum 680px heading width. Architectural metallic gradients should feel spatial, rather than flat icon illustrations. Keep ambient effects inside the SVG.

## Motion
Base transition duration is {{=motionDuration}} seconds. On project selection, exit the scene to opacity 0 and scale 1.03, then enter from opacity 0 and scale 0.96 to opacity 1 and scale 1, with each phase lasting base duration × 0.55. Ease [0.22, 1, 0.36, 1]. Fade dossier content over base duration × 0.5. Under reduced motion, eliminate scale changes and use zero-duration transitions. Do not add ambient loops or automatic transitions.

## Accessibility
Use native buttons, aria-pressed for project choices, explicit previous/next names, aria-expanded and aria-controls for the dossier, and a polite atomic region for the selected project name. Hidden details must not remain keyboard-focusable. Decorative SVGs are aria-hidden; textual metadata communicates the concept. Visible keyboard focus uses the accent. Use logical text alignment and support RTL. Every instance needs unique control and gradient IDs.

## Deliverable
Complete component with working project selection and details. React imports only react and framer-motion. Match the live preview and exported code. No inert links, placeholders, external assets or added runtime packages.
