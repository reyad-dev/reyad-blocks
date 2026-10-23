# Exhibition Configurator

## Target stack

Build a complete, self-contained section in {{=stack}}.

## Concept

A reactive pavilion studio with space slider, VIP and LED layers, derived crew and capacity estimates, and a validated downloadable project brief.

## Content (verbatim configurable values)

- headline: {{=headline}}
- subheadline: {{=subheadline}}
- ctaLabel: {{=ctaLabel}}
- background: {{=background}}
- gold: {{=gold}}
- cyan: {{=cyan}}
- text: {{=text}}
- motionDuration: {{=motionDuration}}

## Layout

Build an interactive studio with seven columns of configuration and five of reactive preview. Four numbered steps: experience type, footprint, enhancements, venue. Types are Bespoke Exhibition Pavilion, Full International Conference, Government Delegation Lounge, Immersive Product Launch. Use four selectable cards with clear pressed states.

Footprint slider ranges from 50 to 1,500 sqm in 10 sqm increments, default 300. Presets: Island Stand 100 sqm, Double-Decker 300 sqm, Mega Pavilion 800 sqm. Five independent multi-select add-ons: Upper-Deck VIP Majlis (+25% Space Efficiency); Anamorphic 3D Corner LED Wall; Interactive Touch Table & Hologram Display; Barista & Emirati VIP Hospitality Crew; AI Lead Capture & Smart NFC Badges. Venue pills: DWTC, Expo City Dubai, Madinat Jumeirah, ADNEC, Other UAE Venue.

Draw a self-contained isometric SVG pavilion on a dark architectural grid. Scale footprint from .7 to 1 as area increases, add/remove the upper deck from its toggle and light the LED fascia only when selected. Use screenGlow over 3s and spring mouse tilt 150/16. Display effective area = area × 1.25 when upper deck is enabled. Estimate crew = ceil(area / 18) + 2 per add-on + 8 for conference type. Fabrication weeks = ceil(3 + area / 220 + .35 per add-on), shown as weeks through weeks+2. Simultaneous capacity = floor(effective area / space per person), with 1.6 sqm for conference, 3 for delegation lounge and 2 otherwise. Label all calculations as planning estimates requiring engineering review.

CTA uses borderBeam and opens a native modal dialog with focus trapping, Escape dismissal, backdrop dismissal and focus restoration. Collect full name, corporate email, company, phone/WhatsApp. Show field-level validation on blur and after editing touched fields. Trim text, validate email and require 7–15 phone digits, reject whitespace-only names and companies, focus the first invalid field. Generate an actual JSON download containing configuration, estimates, timestamp and contact details. Confirmation celebrates brief creation and explicitly says the request has not been transmitted. Never simulate a server success. Data stays local; production lead submission requires a configured backend. Allow closing and returning to the preserved studio configuration.

Use container queries, a 1280px content boundary, 28px mobile gutters and 48px desktop gutters. Collapse split panels below a 760px container. All content and controls must remain usable at 320px.

## Design tokens

Obsidian canvas, champagne gold and cyber cyan, violet ambient light, translucent surfaces with 1px specular borders and 24px backdrop blur. Use system sans-serif typography; no remote assets.

## Motion

reactive spring pavilion footprint 150/16; screenGlow 3s ease-in-out; borderBeam 4s linear infinite; spring telemetry and confirmation. Use springs with stiffness 150 and damping 16 (services: 160 and 18), staggerChildren 0.08. Use the custom keyframes and interactions described above. Multiply CSS loop durations by motionDuration. Scope selectors to the section. Honor prefers-reduced-motion for both CSS and Framer Motion.

## Accessibility

Semantic headings, native buttons, visible focus, labelled fields, pressed states and keyboard access. Hover content must also open on focus or click. Clean up every timer. Treat sample commercial metrics, approval statuses and venue diagrams as illustrative, not verified live data.

## Deliverable

Complete working code, no placeholder assets or inert CTAs. Deliver independent code in the target stack. For React, import only React and framer-motion; use equivalent native motion APIs for other stacks. The static library cannot send leads: the configurator must validate and download a real brief, and only show confirmation after that succeeds. Production transmission requires an explicitly configured backend.
