# Floating Fields

## Target stack
Build this in {{=stack}}. The React version uses React, Tailwind CSS v4, framer-motion and lucide-react.

## Concept
A small, reusable website UI primitive. Ship the actual reusable component and a separate compact demo; do not turn it into a product-specific screen.

## Reusable API
Export FloatingField separately from the demo. Extend native InputHTMLAttributes with label, hint, error and color props. Support controlled value/onChange and uncontrolled defaultValue, disabled, required, native form names, autocomplete, caller focus/blur handlers and custom IDs. Associate labels and descriptions, expose aria-invalid and provide a named password reveal control when type=password.

## Content and design tokens
Use the supplied copy and tokens verbatim. All timing values are seconds unless explicitly stated otherwise.
- Stage (stage): {{=stage}}
- Surface (surface): {{=surface}}
- Text (text): {{=text}}
- Accent (accent): {{=accent}}
- Email Label (emailLabel): {{=emailLabel}}
- Password Label (passwordLabel): {{=passwordLabel}}
- Hint (hint): {{=hint}}
- Error (error): {{=error}}
- Submit Label (submitLabel): {{=submitLabel}}
- Valid (valid): {{=valid}}
- Reveal (reveal): {{=reveal}}
- Conceal (conceal): {{=conceal}}
- Disabled (disabled): {{=disabled}}
- Transition duration (duration): {{=duration}}

## Layout
Center a 340px-wide form on a 380px-minimum stage. Use two 60px-high fields with 12px radii, compact helper/error text and a full-width submit button. Keep labels visible in both empty and filled states.
Use container queries, logical spacing, inherited typography and responsive widths. Fit a 320px-wide container. Use native elements for their real behavior. Do not fetch images, fonts, remote data or extra packages.

## Interaction
A compact two-field form with email and password. Validate the email and a minimum password length of eight characters on local submission, show field errors and a local validation receipt when valid. Password reveal changes visibility without submitting. No values are stored or transmitted.

## Motion
Move the label from top 22px / 13px font to top 10px / 10px font on focus or a filled value; transition using the configured duration. Highlight the border and a 3px focus ring. Respect reduced-motion preferences for CSS transitions as well as Motion.
Wrap the demo in MotionConfig reducedMotion="user" and respect reduced motion in CSS.

## Accessibility
Use visible keyboard focus, native buttons/inputs, proper labels and descriptions, meaningful disabled states and stable per-instance IDs. Preserve form behavior and caller callbacks. Keep decorative icons aria-hidden and pointer-events-none. Both English and Arabic RTL layouts must work.

## Deliverable
Return complete, typed, self-contained source with named exports for the reusable primitives and a default export for the preview. No application-specific imports, account integrations or backend assumptions. Clearly distinguish preview feedback from a real submitted operation.
