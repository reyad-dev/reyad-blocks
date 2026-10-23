# Venue Command Center

## Target stack

Build a complete, self-contained section in {{=stack}}.

## Concept

A five-venue architectural console with morphing floorplans, scanning laser, floating telemetry and inspectable production zones.

## Content (verbatim configurable values)

- headline: {{=headline}}
- subheadline: {{=subheadline}}
- background: {{=background}}
- gold: {{=gold}}
- cyan: {{=cyan}}
- text: {{=text}}
- motionDuration: {{=motionDuration}}

## Layout

Use a four-column venue list and eight-column architectural viewport. Native venue buttons use pressed states and update the SVG footprint, internal halls, marker positions and four telemetry specifications with spring transitions. At narrow container widths, stack the venue list above the viewport. Keep the floorplan vector-based, responsive and visibly marked “illustrative plan · not to scale”.

Venue choices: Dubai World Trade Centre (DWTC · Halls 1–8 & Arena); Expo City Dubai (Dubai Exhibition Centre · DEC); Madinat Jumeirah (Joharah & Arena Ballrooms); Museum of the Future (Immersion Halls & Podium); Coca-Cola Arena & Burj Park (arena & outdoor lawn scenarios). Use different geometries and subdivisions for every venue, including a rounded Museum plan. Reset the open zone when venue changes.

Show four HUD fields: Max Delegate Capacity, Total Gross Exhibition Space, Max Stand Ceiling & Rigging Height, and Delivered Event Scenario. Illustrative datasets in venue order: (25,000+ Pax / 120,000 sqm / 8.5m / 140+ projects), (18,000 / 58,000 sqm / 12m / 80+), (4,500 / 8,000 sqm / 6m / 65+), (1,000 / 3,000 sqm / 5m / 24+), (17,000 / 35,000 sqm / venue-specific rigging / 40+). These are design examples and must not be represented as certified capacities or actual agency portfolio figures.

Four labelled pulsing zone markers: Main Plenary Stage (sightlines, broadcast AV, accessible routes, show calling), Double-Decker Pavilion Zone (structural calculations, load schedules, modular footprints), VIP Majlis Suite (private hospitality, acoustic separation, protocol access), Heavy Rigging Grid (suspension points, motors, secondary safety). Clicking a marker opens an accessible detailed glass card with explicit close. laserScan travels top to bottom over 5s with cyan/gold glow; nodePulse expands zone rings over 2s; floatHUD shifts floating telemetry vertically by 8px over 5s. Decorative layers must not intercept input.

Use container queries, a 1280px content boundary, 28px mobile gutters and 48px desktop gutters. Collapse split panels below a 760px container. All content and controls must remain usable at 320px.

## Design tokens

Obsidian canvas, champagne gold and cyber cyan, violet ambient light, translucent surfaces with 1px specular borders and 24px backdrop blur. Use system sans-serif typography; no remote assets.

## Motion

laserScan 5s linear infinite; nodePulse 2s; floatHUD 5s ease-in-out; spring morphing SVG floorplans and zone details. Use springs with stiffness 150 and damping 16 (services: 160 and 18), staggerChildren 0.08. Use the custom keyframes and interactions described above. Multiply CSS loop durations by motionDuration. Scope selectors to the section. Honor prefers-reduced-motion for both CSS and Framer Motion.

## Accessibility

Semantic headings, native buttons, visible focus, labelled fields, pressed states and keyboard access. Hover content must also open on focus or click. Clean up every timer. Treat sample commercial metrics, approval statuses and venue diagrams as illustrative, not verified live data.

## Deliverable

Complete working code, no placeholder assets or inert CTAs. Deliver independent code in the target stack. For React, import only React and framer-motion; use equivalent native motion APIs for other stacks.
