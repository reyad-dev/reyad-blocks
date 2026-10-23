# Action Buttons

## Target stack
Build this in {{=stack}}. The React version uses React, Tailwind CSS v4, framer-motion and lucide-react.

## Concept
A small, reusable website UI primitive. Ship the actual reusable component and a separate compact demo; do not turn it into a product-specific screen.

## Reusable API
Export Button separately from its demo. Accept native ButtonHTMLAttributes, children, icon, variant (primary/outline/ghost), size (sm/md/lg), state (idle/loading/success) and customizable state labels/colors. Disable interaction while loading, expose aria-busy and preserve caller events and form attributes. Icon-only buttons require an accessible name.

## Content and design tokens
Use the supplied copy and tokens verbatim. All timing values are seconds unless explicitly stated otherwise.
- Stage (stage): {{=stage}}
- Surface (surface): {{=surface}}
- Text (text): {{=text}}
- Accent (accent): {{=accent}}
- Label (label): {{=label}}
- Loading Label (loadingLabel): {{=loadingLabel}}
- Success Label (successLabel): {{=successLabel}}
- Secondary Label (secondaryLabel): {{=secondaryLabel}}
- Ghost Label (ghostLabel): {{=ghostLabel}}
- Icon Label (iconLabel): {{=iconLabel}}
- Hint (hint): {{=hint}}
- Disabled Label (disabledLabel): {{=disabledLabel}}
- Size (size): {{=size}}
- Transition duration (duration): {{=duration}}

## Layout
Use a compact, centered 380px-wide group of buttons on a 380px-minimum dark stage. Arrange controls in two wrapping rows, separated by a subtle rule. No product card, dashboard or oversized marketing heading.
Use container queries, logical spacing, inherited typography and responsive widths. Fit a 320px-wide container. Use native elements for their real behavior. Do not fetch images, fonts, remote data or extra packages.

## Interaction
Show the reusable button in primary, outline, ghost, disabled and icon-only forms. The primary demo action previews a loading state for 1000ms, then success, returning to idle at 2600ms; Cancel resets the demo immediately. Clear timers on unmount and repeated activation. This only previews states; it performs no network request or data save.

## Motion
Replace the state label with an 8px vertical movement and opacity at the configured duration. Disable this translation and the spinner rotation for reduced motion. Avoid changing button position between states.
Wrap the demo in MotionConfig reducedMotion="user" and respect reduced motion in CSS.

## Accessibility
Use visible keyboard focus, native buttons/inputs, proper labels and descriptions, meaningful disabled states and stable per-instance IDs. Preserve form behavior and caller callbacks. Keep decorative icons aria-hidden and pointer-events-none. Both English and Arabic RTL layouts must work.

## Deliverable
Return complete, typed, self-contained source with named exports for the reusable primitives and a default export for the preview. No application-specific imports, account integrations or backend assumptions. Clearly distinguish preview feedback from a real submitted operation.
