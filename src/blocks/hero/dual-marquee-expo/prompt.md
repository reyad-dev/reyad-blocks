# Dual Marquee Expo

## Target stack

Build a complete, self-contained section in {{=stack}}.

## Concept

An asymmetric exhibition hero with counter-scrolling event columns, Dubai time, magnetic actions and spring-morphing event metrics.

## Content (verbatim configurable values)

- brand: {{=brand}}
- headline: {{=headline}}
- subheadline: {{=subheadline}}
- background: {{=background}}
- gold: {{=gold}}
- cyan: {{=cyan}}
- text: {{=text}}
- motionDuration: {{=motionDuration}}

## Layout

Use a 12-column asymmetric split: seven columns for the conversion panel, five for two vertical event columns. A pointer-following radial spotlight uses radial-gradient(650px circle at var(--mouse-x) var(--mouse-y), rgba(212,175,55,.10), transparent 40%). Show live Dubai time using Intl.DateTimeFormat with Asia/Dubai, ticking every second; label GST UTC+4. Include “Peak Exhibition Season Active” and authority approval coordination copy; do not imply a real approval certificate.

Four selectable glass pills update a three-metric strip with spring transitions: Mega Exhibitions (15,000+, 8–12 weeks, 30,000 visits), Global Congresses (5,000 delegates, 10–16 weeks, 95% attendance target), Bespoke Pavilions (300–1,500 sqm, 4–8 weeks, 2,000 lead target), Luxury Brand Galas (500 guests, 6–10 weeks, 100% invited). Clearly label these as illustrative planning metrics, not reported results.

Primary magnetic CTA “Configure Your Pavilion” opens a functional footprint selector and planning summary. Secondary “Download 2026 Dubai Capabilities Deck” generates a complete, styled, printable HTML deck covering services, delivery stages and brief requirements. Escape interpolated content and revoke the download Blob URL.

Each event card contains a unique CSS architectural illustration, event title, venue, area and delegates: Future FinTech Summit (DWTC, 1,200 sqm, 15,000+), Arab Health Bespoke Pavilion (DWTC, 800 sqm, 8,500+), GITEX AI Mainstage (Expo City, 2,400 sqm, 20,000+), COP Legacy Expo Forum (Madinat Jumeirah, 1,600 sqm, 6,000+), Tomorrow, Reimagined (Museum of the Future, 600 sqm, 1,200+). Mark all as concept showcases. Duplicate each column's exact card group for a seamless loop, hide duplicated groups from accessibility APIs, and pause both columns on hover/focus. marqueeUp translates 0% to -50% in 28s; marqueeDown -50% to 0% in 32s. Mask top/bottom with transparent, black 12%, black 88%, transparent. Apply shimmerSweep to the primary CTA every 3.5s and statusPing to telemetry.

Use container queries, a 1280px content boundary, 28px mobile gutters and 48px desktop gutters. Collapse split panels below a 760px container. All content and controls must remain usable at 320px.

## Design tokens

Obsidian canvas, champagne gold and cyber cyan, violet ambient light, translucent surfaces with 1px specular borders and 24px backdrop blur. Use system sans-serif typography; no remote assets.

## Motion

marqueeUp 28s linear infinite; marqueeDown 32s linear infinite; shimmerSweep 3.5s; statusPing 2s; spring metric morph and magnetic CTAs. Use springs with stiffness 150 and damping 16 (services: 160 and 18), staggerChildren 0.08. Use the custom keyframes and interactions described above. Multiply CSS loop durations by motionDuration. Scope selectors to the section. Honor prefers-reduced-motion for both CSS and Framer Motion.

## Accessibility

Semantic headings, native buttons, visible focus, labelled fields, pressed states and keyboard access. Hover content must also open on focus or click. Clean up every timer. Treat sample commercial metrics, approval statuses and venue diagrams as illustrative, not verified live data.

## Deliverable

Complete working code, no placeholder assets or inert CTAs. Deliver independent code in the target stack. For React, import only React and framer-motion; use equivalent native motion APIs for other stacks.
