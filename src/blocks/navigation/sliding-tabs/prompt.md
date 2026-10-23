# Sliding Tabs

## Target stack
Build this in {{=stack}}. The React version uses React, Tailwind CSS v4, framer-motion and lucide-react.

## Concept
A small, reusable website UI primitive. Ship the actual reusable component and a separate compact demo; do not turn it into a product-specific screen.

## Reusable API
Export Tabs with items [{value,label,content,disabled?}], controlled value/onValueChange, an accessible label and variant=pill|underline. Accept arbitrary ReactNode panels. Scope tab/panel IDs per instance, connect aria-controls and aria-labelledby, maintain roving tabIndex and keep inactive panels mounted with hidden.

## Content and design tokens
Use the supplied copy and tokens verbatim. All timing values are seconds unless explicitly stated otherwise.
- Stage (stage): {{=stage}}
- Surface (surface): {{=surface}}
- Text (text): {{=text}}
- Accent (accent): {{=accent}}
- Label (label): {{=label}}
- Tab 1 (tab1): {{=tab1}}
- Tab 2 (tab2): {{=tab2}}
- Tab 3 (tab3): {{=tab3}}
- Title 1 (title1): {{=title1}}
- Body 1 (body1): {{=body1}}
- Title 2 (title2): {{=title2}}
- Body 2 (body2): {{=body2}}
- Title 3 (title3): {{=title3}}
- Body 3 (body3): {{=body3}}
- Variant (variant): {{=variant}}
- Transition duration (duration): {{=duration}}

## Layout
Center a 370px-wide tabs group in a 380px-minimum stage. Use equal-width tabs that wrap long labels inside their own buttons. A restrained heading and paragraph represent each editable panel. Do not build an application dashboard around the tabs.
Use container queries, logical spacing, inherited typography and responsive widths. Fit a 320px-wide container. Use native elements for their real behavior. Do not fetch images, fonts, remote data or extra packages.

## Interaction
Three generic content panels: Overview, Details and Reviews. Clicking or keyboard selection updates the active panel. Left/Right arrows respect the computed reading direction; Home/End jump to the first/last enabled tab. Skip disabled tabs and choose a valid fallback if the supplied value is no longer enabled.

## Motion
Use one instance-scoped shared-layout background or underline, easing [0.22,1,0.36,1] at the configured duration. The content stays still and reading focus is predictable. Honor reduced motion.
Wrap the demo in MotionConfig reducedMotion="user" and respect reduced motion in CSS.

## Accessibility
Use visible keyboard focus, native buttons/inputs, proper labels and descriptions, meaningful disabled states and stable per-instance IDs. Preserve form behavior and caller callbacks. Keep decorative icons aria-hidden and pointer-events-none. Both English and Arabic RTL layouts must work.

## Deliverable
Return complete, typed, self-contained source with named exports for the reusable primitives and a default export for the preview. No application-specific imports, account integrations or backend assumptions. Clearly distinguish preview feedback from a real submitted operation.
