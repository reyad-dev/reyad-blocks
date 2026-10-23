# Expo Services Bento

## Target stack

Build a complete, self-contained section in {{=stack}}.

## Concept

Five asymmetric architectural service cards with an exploded pavilion blueprint, AV equalizer, Dubai radar, holographic NFC pass and sequenced approval checks.

## Content (verbatim configurable values)

- headline: {{=headline}}
- subheadline: {{=subheadline}}
- scanLabel: {{=scanLabel}}
- background: {{=background}}
- gold: {{=gold}}
- cyan: {{=cyan}}
- text: {{=text}}
- motionDuration: {{=motionDuration}}

## Layout

Build a 12-column asymmetric bento with five glass cards, spans 7/5 then 4/4/4, collapsing to a single column on small containers. Track the pointer relative to every card to illuminate nearby borders using gold and cyan radial gradients, masked to a 1px edge. Keep inner content above the decorative illumination. Use springs stiffness 160 and damping 18 throughout.

1. “Bespoke Double-Decker Pavilions & Architectural Stands”: four isometric blueprint layers named Base Platform, Main Structure, LED Fascia and Upper VIP Deck. Hover or the explicit expand button separates the four layers vertically with springs; dimensions read “12m × 18m · 6m height limit”. Preserve rotation while animating translation. Button supports touch and keyboard.
2. “Immersive Keynote Stages & AV Production”: exactly 20 staggered bars, equalizerPulse with .09s stagger and varying .6–1.2s durations, plus stageBeam sweeping over 6s. Three toggle chips: Anamorphic 3D LED, Dolby Spatial Audio, Kinetic Winches. Show pressed states and update the visualizer from selection; pause it when all are off.
3. “VIP Protocol, Royal Majlis & Delegate Logistics”: stylized Dubai radar linking DXB Airport, Downtown Dubai, DWTC and Expo City, with dashed trajectory and glowing nodes. radarSweep rotates a conic beam continuously through 360deg over 7s.
4. “Smart Event Tech, AI Badging & Lead Telemetry”: holographic NFC VIP pass using floatCard over 5s; hover/focus emits cyan concentric waves. A scan simulation starts at 14,820 and increments periodically, plus one on pressing the NFC pass. Explicitly label the counter as a simulation.
5. “Turnkey Dubai Authority Approvals & Engineering”: DWTC Engineering, Dubai Municipality, Civil Defense Safety, DET Event Permits. Illuminate emerald status marks and gold/cyan progress sequentially every .85s, progress transitions .65s. Provide a replay button. Clearly mark it as an illustrative workflow, not a live authority check.

Use container queries, a 1280px content boundary, 28px mobile gutters and 48px desktop gutters. Collapse split panels below a 760px container. All content and controls must remain usable at 320px.

## Design tokens

Obsidian canvas, champagne gold and cyber cyan, violet ambient light, translucent surfaces with 1px specular borders and 24px backdrop blur. Use system sans-serif typography; no remote assets.

## Motion

spring layer expansion 160/18; equalizerPulse stagger .09s; stageBeam 6s alternate; radarSweep 7s linear; floatCard 5s ease-in-out; sequential approval progress .85s. Use springs with stiffness 150 and damping 16 (services: 160 and 18), staggerChildren 0.08. Use the custom keyframes and interactions described above. Multiply CSS loop durations by motionDuration. Scope selectors to the section. Honor prefers-reduced-motion for both CSS and Framer Motion.

## Accessibility

Semantic headings, native buttons, visible focus, labelled fields, pressed states and keyboard access. Hover content must also open on focus or click. Clean up every timer. Treat sample commercial metrics, approval statuses and venue diagrams as illustrative, not verified live data.

## Deliverable

Complete working code, no placeholder assets or inert CTAs. Deliver independent code in the target stack. For React, import only React and framer-motion; use equivalent native motion APIs for other stacks.
