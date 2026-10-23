# Checkbox & Switch

## Target stack
Build this in {{=stack}}. The React version uses React, Tailwind CSS v4, framer-motion and lucide-react.

## Concept
A small, reusable website UI primitive. Ship the actual reusable component and a separate compact demo; do not turn it into a product-specific screen.

## Reusable API
Export Checkbox and Switch as separate primitives. Extend native checkbox input attributes with label, hint and color props. Both support controlled checked/onChange and uncontrolled defaultChecked, name/value, required and disabled. Switch uses role=switch on a native checkbox input. Preserve real form submission behavior and native Space-key interaction. Give icon artwork no accessible name.

## Content and design tokens
Use the supplied copy and tokens verbatim. All timing values are seconds unless explicitly stated otherwise.
- Stage (stage): {{=stage}}
- Surface (surface): {{=surface}}
- Text (text): {{=text}}
- Accent (accent): {{=accent}}
- Checkbox Label (checkboxLabel): {{=checkboxLabel}}
- Checkbox Hint (checkboxHint): {{=checkboxHint}}
- Switch Label (switchLabel): {{=switchLabel}}
- Switch Hint (switchHint): {{=switchHint}}
- On Label (onLabel): {{=onLabel}}
- Off Label (offLabel): {{=offLabel}}
- Disabled (disabled): {{=disabled}}
- Transition duration (duration): {{=duration}}

## Layout
Center a 350px-wide group on a 380px-minimum stage. A checkbox row and a switch row are separated by a simple divider. Use a 20px checkbox and a 46x26px switch with an 18px thumb. Make the whole label clickable.
Use container queries, logical spacing, inherited typography and responsive widths. Fit a 320px-wide container. Use native elements for their real behavior. Do not fetch images, fonts, remote data or extra packages.

## Interaction
Show a consent checkbox and a notification switch with short helper descriptions. Toggle them independently and show the switch's current status. A configurable disabled setting applies to both. This is local state and does not alter account settings or accept any agreement.

## Motion
Scale and fade the checkbox tick between zero and one. Move the switch thumb between left 3px and 23px using easing [0.22,1,0.36,1] at the configured duration. Honor reduced motion. Provide visible focus rings on the visual controls when their native inputs are focused.
Wrap the demo in MotionConfig reducedMotion="user" and respect reduced motion in CSS.

## Accessibility
Use visible keyboard focus, native buttons/inputs, proper labels and descriptions, meaningful disabled states and stable per-instance IDs. Preserve form behavior and caller callbacks. Keep decorative icons aria-hidden and pointer-events-none. Both English and Arabic RTL layouts must work.

## Deliverable
Return complete, typed, self-contained source with named exports for the reusable primitives and a default export for the preview. No application-specific imports, account integrations or backend assumptions. Clearly distinguish preview feedback from a real submitted operation.
