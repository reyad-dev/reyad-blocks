# Toast Notifications

## Target stack
Build this in {{=stack}}. The React version uses React, Tailwind CSS v4, framer-motion and lucide-react.

## Concept
A small, reusable website UI primitive. Ship the actual reusable component and a separate compact demo; do not turn it into a product-specific screen.

## Reusable API
Export ToastMessage and ToastStack separately from the demo. Accept messages [{id,title,description?,tone?,action?:{label,onClick}}], onDismiss and dismissAfter (seconds, zero disables automatic dismissal). Keep placement under the application's control. Announce success/info through status and errors through alert. Provide named dismiss buttons and caller-owned optional actions.

## Content and design tokens
Use the supplied copy and tokens verbatim. All timing values are seconds unless explicitly stated otherwise.
- Stage (stage): {{=stage}}
- Surface (surface): {{=surface}}
- Text (text): {{=text}}
- Accent (accent): {{=accent}}
- Success Button (successButton): {{=successButton}}
- Error Button (errorButton): {{=errorButton}}
- Success Title (successTitle): {{=successTitle}}
- Success Body (successBody): {{=successBody}}
- Error Title (errorTitle): {{=errorTitle}}
- Error Body (errorBody): {{=errorBody}}
- Close Label (closeLabel): {{=closeLabel}}
- Region Label (regionLabel): {{=regionLabel}}
- Hint (hint): {{=hint}}
- Dismiss after (0 keeps open) (dismissAfter): {{=dismissAfter}}
- Transition duration (duration): {{=duration}}

## Layout
Use a 360px-wide compact button row above a flow-based toast stack in a 380px-minimum stage. Stack cards with 8px gaps, a status icon, short title, description and close control. Keep each toast responsive and avoid a global overlay in the gallery demo.
Use container queries, logical spacing, inherited typography and responsive widths. Fit a 320px-wide container. Use native elements for their real behavior. Do not fetch images, fonts, remote data or extra packages.

## Interaction
Show success and error preview buttons that append local notifications, capped at three in the demo. Let each notification be dismissed manually or automatically after the configured interval. Pointer hover and keyboard focus pause dismissal; leaving restarts the interval. Clear timers when unmounted. These are preview messages, not evidence of a remote save.

## Motion
Enter each toast with opacity, a 12px rise and scale 0.97; exit 20px sideways. Reflow the stack using layout animations at the configured duration. Honor reduced motion and keep focus/hover pauses functional without animations.
Wrap the demo in MotionConfig reducedMotion="user" and respect reduced motion in CSS.

## Accessibility
Use visible keyboard focus, native buttons/inputs, proper labels and descriptions, meaningful disabled states and stable per-instance IDs. Preserve form behavior and caller callbacks. Keep decorative icons aria-hidden and pointer-events-none. Both English and Arabic RTL layouts must work.

## Deliverable
Return complete, typed, self-contained source with named exports for the reusable primitives and a default export for the preview. No application-specific imports, account integrations or backend assumptions. Clearly distinguish preview feedback from a real submitted operation.
