# Material & Light Lab

## Target stack
Build a full, independent interactive section in {{=stack}}.

## Concept
A sculptural sample room that makes surface and light selection tangible. A large architectural arch, a suspended ring light and an isometric plinth share a material palette. Three swatches alter the sculpture; a kelvin slider changes the illumination. Download the actual current selection as JSON.

## Content
- Heading: {{=headline}}
- Introduction: {{=subheadline}}
- Download button: {{=downloadLabel}}
- Initial material: {{=defaultMaterial}}
- Initial light temperature: {{=temperature}} kelvin, clamped to 2700–6500.
- Champagne metal: satin anodised aluminium, satin surface, warm metallic finish.
- Pearl ceramic: fine textured porcelain, soft matte surface, diffuse mineral character.
- Graphite carbon: woven composite surface, textured surface, dark tactile character.
- Label the light slider Light temperature and the switch Architectural lighting.
- Warm / 2700 K and Cool / 6500 K label the endpoints. Describe light scenes as Ambient only when switched off, Warm hospitality below 3500 K, Balanced gallery below 5000 K, and Cool exhibition otherwise.
- The preview is illustrative; physical samples and photometric specifications are required for production. Fixed sample descriptions and technical labels stay English in the Arabic version.

## Layout
Use a 1400px content boundary, 24px mobile and 48px desktop gutters, and container queries. Above an 800px container width, use a 1.4:1 sculpture/control split with a vertical divider; stack the preview above controls otherwise. Heading and introduction also split at this breakpoint. Draw the sculpture as local SVG paths, using viewBox 0 0 660 570. Use unique IDs for each gradient, pattern, filter and control. Keep all controls usable at 320px.

The sculpture is a thick arch with rounded inner and outer tops, an elliptical suspended light, a softly illuminated floor and a matching isometric sample plinth. Make the chosen material update highlights, shadows, edges and plinth; overlay a woven pattern for carbon. Show three circular textured material swatches, selected name and description, a temperature slider, a lighting switch, surface/scene metadata and a real save button.

## Design tokens
Canvas {{=background}}, text {{=text}}, selection accent {{=accent}}, technical marker color {{=secondary}}. Inherit typography. Use satin metal gradients, ceramic diffuse shading and a carbon weave created in SVG/CSS. Warm light interpolates from rgb(255,191,124) at 2700 K to rgb(190,230,255) at 6500 K. The same light color drives the halo, pool, beam and inner architectural edge.

## Motion
Base duration {{=motionDuration}} seconds. Material changes fade the new sculpture from opacity 0.4 to 1. Light toggle fades all emitted-light elements to 0 or their configured intensity. The switch thumb translates 19px over base duration × 0.35. Temperature updates illumination immediately. Disable the temperature slider while lighting is off, preserving its value. Remove all animation duration under reduced motion. No autonomous loops.

## Interaction and export
Initial material and temperature props must keep updating the live preview even after a visitor has used the internal controls. Any selection change clears the prior saved confirmation. Save a JSON Blob as material-light-specification.json with title, material, finish, surface, temperatureKelvin, lightingEnabled, palette (background, accent, secondary, text), and an illustrative-appearance disclaimer. Trigger a real browser download through a temporary anchor; revoke the object URL after it starts. Show a role=status confirmation. No network submission or backend dependency.

## Accessibility
Native material buttons with descriptive aria-label, title and aria-pressed. Group swatches under a visible label. Announce material name/description politely. Connect the temperature label and output to a uniquely identified native range; step 100 K and expose aria-valuetext in kelvin. Use a button with role=switch, aria-checked and a visible associated label. Visible focus, inherited Arabic font, logical text alignment, RTL compatibility; keep the temperature endpoints and control consistently LTR. Decorative artwork is aria-hidden and does not intercept input.

## Deliverable
Complete component with responsive preview, all interactions and a working specification download. React imports only react and framer-motion. All visuals are local SVG/CSS; no external fonts/images or additional packages.
