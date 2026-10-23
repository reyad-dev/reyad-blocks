# Turnkey Execution Timeline

## Target stack

Build a complete, self-contained section in {{=stack}}.

## Concept

A keyboard-operable five-stage production timeline with flowing energy, expandable command views and a unique animated schematic for each delivery phase.

## Content (verbatim configurable values)

- headline: {{=headline}}
- subheadline: {{=subheadline}}
- background: {{=background}}
- gold: {{=gold}}
- cyan: {{=cyan}}
- text: {{=text}}
- motionDuration: {{=motionDuration}}

## Layout

Five sequential stage tabs connect across a gold/cyan fiber-optic track with energyFlow, 3s linear infinite. The active numbered circle glows; activeGlow breathes behind the expanded command view over 4s. Stage controls remain horizontally scrollable on narrow containers. Implement full tablist semantics, roving tabIndex, linked tabpanel and ArrowLeft/Right/Up/Down, Home and End navigation. Previous and Next buttons disable at boundaries. Focus moves to the selected tab when using keyboard arrows.

Each selection expands a spring command view with name, period, three staggered deliverables, quality checkpoint and a unique schematic:

1. Spatial Architecture & 3D Unreal Rendering — Weeks 1–2. Spatial strategy and visitor journey; architectural renders and materials; floorplan, access and sightlines. Checkpoint: every perspective reviewed before fabrication. Visual: animated 3D CAD wireframe cube with blueprintRotate.
2. Structural Engineering & Dubai Authority Permits — Weeks 3–4. Load calculations; authority submissions; fire safety and accessibility review. Checkpoint: engineering reviewed against venue requirements. Visual: engineering document with scanner and verification stamp.
3. In-House CNC Fabrication & Custom Millwork — Weeks 5–7. CNC structure and custom joinery; assembly QA; packing and installation sequence. Checkpoint: Dubai Industrial City warehouse production scenario. Visual: isometric CNC bed with moving cutter and laser.
4. On-Site Rigging, AV Calibration & Stand Assembly — 72 Hours Pre-Show. Structural assembly; LED mapping and audio; technical rehearsal and safety sign-off. Checkpoint: coordinated technical readiness checklist. Visual: suspended lighting truss and four animated spotlights.
5. Live Show Command, VIP Hospitality & Dismantling — Show Days. Show calling and monitoring; delegate hospitality; lead reporting, dismantling and handover. Checkpoint: first arrival to final venue handover. Visual: animated crowd telemetry nodes.

Use animated gold checkmarks, .08s deliverable stagger, stiffness 150 and damping 16. Keep the programme explicitly indicative; do not claim certified approvals or guaranteed delivery dates.

Use container queries, a 1280px content boundary, 28px mobile gutters and 48px desktop gutters. Collapse split panels below a 760px container. All content and controls must remain usable at 320px.

## Design tokens

Obsidian canvas, champagne gold and cyber cyan, violet ambient light, translucent surfaces with 1px specular borders and 24px backdrop blur. Use system sans-serif typography; no remote assets.

## Motion

energyFlow 3s linear infinite; activeGlow 4s ease-in-out; blueprintRotate 16s linear; stage command spring 150/16; deliverable stagger .08s. Use springs with stiffness 150 and damping 16 (services: 160 and 18), staggerChildren 0.08. Use the custom keyframes and interactions described above. Multiply CSS loop durations by motionDuration. Scope selectors to the section. Honor prefers-reduced-motion for both CSS and Framer Motion.

## Accessibility

Semantic headings, native buttons, visible focus, labelled fields, pressed states and keyboard access. Hover content must also open on focus or click. Clean up every timer. Treat sample commercial metrics, approval statuses and venue diagrams as illustrative, not verified live data.

## Deliverable

Complete working code, no placeholder assets or inert CTAs. Deliver independent code in the target stack. For React, import only React and framer-motion; use equivalent native motion APIs for other stacks.
