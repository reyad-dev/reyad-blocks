# Holographic Portal

## Target stack

Build a complete, self-contained section in {{=stack}}.

## Concept

A center-stage architectural pavilion with spring tilt, orbiting portal rings, four inspectable hotspots and a live season countdown.

## Content (verbatim configurable values)

- brand: {{=brand}}
- headline: {{=headline}}
- highlight: {{=highlight}}
- badge: {{=badge}}
- seasonDate: {{=seasonDate}}
- allocation: {{=allocation}}
- background: {{=background}}
- gold: {{=gold}}
- cyan: {{=cyan}}
- text: {{=text}}
- motionDuration: {{=motionDuration}}

## Layout

Center the eyebrow capsule, oversized headline, supporting copy and dual CTAs. Animate the capsule's conic gold/cyan border beam from 0deg to 360deg over 4s. Reveal words with 0.08s stagger, stiffness 150 and damping 16. Apply textShimmer to the entire highlighted phrase: background-position 0% 50% to 200% 50%, 5s ease-in-out infinite, metallic gold/white gradient.

Place a horizontal countdown console below the CTAs. Parse the configured ISO timestamp including its timezone; tick every second and display Days, Hours, Minutes and Seconds. Clamp expired dates to zero and show the season-open state. Handle invalid timestamps with an actionable message. Clamp allocation to 0–100 and pair its capacity bar with “% of DWTC & Expo City Pavilion Slots Allocated”; label this as illustrative data.

Bottom center: a wide mouse-tilting glass stage containing a self-drawn isometric pavilion with a raised deck, transparent columns and illuminated LED fascia. Surround it with counter-rotating gold/cyan geometric orbit rings, 20s linear infinite. Add a bottom architectural grid using perspective(600px) rotateX(60deg), 64px cells, background-position 0 0 to 0 64px over 3s linear infinite. Add subtle violet ambient light.

Four numbered, keyboard-accessible hotspots reveal spring glass HUDs on hover, focus or click: “Anamorphic 3D LED Fascia (8K Pixel Pitch)”, “Double-Decker VIP Majlis & Sky Lounge”, “Spatial Audio & Kinetic Stage Lighting Rig”, and “AI Crowd Telemetry & NFC Lead Capture”. hotspotPulse scales rings from 1 to 2.4, opacity .8 to 0, over 2s cubic-bezier(.16,1,.3,1), infinite. Include an explicit close button. “Explore the pavilion” reveals the first system and scrolls to the showcase; “Our turnkey approach” expands delivery information. Both actions must work independently of other blocks.

Use container queries, a 1280px content boundary, 28px mobile gutters and 48px desktop gutters. Collapse split panels below a 760px container. All content and controls must remain usable at 320px.

## Design tokens

Obsidian canvas, champagne gold and cyber cyan, violet ambient light, translucent surfaces with 1px specular borders and 24px backdrop blur. Use system sans-serif typography; no remote assets.

## Motion

perspectiveGrid 3s linear infinite; borderBeam 4s linear infinite; textShimmer 5s ease-in-out infinite; orbitRing 20s linear infinite; hotspotPulse 2s cubic-bezier(0.16,1,0.3,1); spring mouse tilt and word reveal. Use springs with stiffness 150 and damping 16 (services: 160 and 18), staggerChildren 0.08. Use the custom keyframes and interactions described above. Multiply CSS loop durations by motionDuration. Scope selectors to the section. Honor prefers-reduced-motion for both CSS and Framer Motion.

## Accessibility

Semantic headings, native buttons, visible focus, labelled fields, pressed states and keyboard access. Hover content must also open on focus or click. Clean up every timer. Treat sample commercial metrics, approval statuses and venue diagrams as illustrative, not verified live data.

## Deliverable

Complete working code, no placeholder assets or inert CTAs. Deliver independent code in the target stack. For React, import only React and framer-motion; use equivalent native motion APIs for other stacks.
