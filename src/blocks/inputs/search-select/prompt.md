# Searchable Select

## Target stack
Build this in {{=stack}}. The React version uses React, Tailwind CSS v4, framer-motion and lucide-react.

## Concept
A small, reusable website UI primitive. Ship the actual reusable component and a separate compact demo; do not turn it into a product-specific screen.

## Reusable API
Export SearchSelect with items [{value,label}], controlled value/onValueChange, label, placeholder, searchLabel, emptyLabel, disabled and optional name. Preserve stable item values, instance-scoped IDs, explicit focus restoration and an optional hidden form input. Do not hardcode countries inside the reusable primitive.

## Content and design tokens
Use the supplied copy and tokens verbatim. All timing values are seconds unless explicitly stated otherwise.
- Stage (stage): {{=stage}}
- Surface (surface): {{=surface}}
- Text (text): {{=text}}
- Accent (accent): {{=accent}}
- Label (label): {{=label}}
- Placeholder (placeholder): {{=placeholder}}
- Search Label (searchLabel): {{=searchLabel}}
- Empty (empty): {{=empty}}
- Choices (choices): {{=choices}}
- Hint (hint): {{=hint}}
- Selected Label (selectedLabel): {{=selectedLabel}}
- Disabled (disabled): {{=disabled}}
- Transition duration (duration): {{=duration}}

## Layout
A 340px-wide select near the top of a 420px-minimum stage, with room below for its dropdown. The trigger has a label and a chevron; the popup includes search and a maximum 180px scrollable list. Keep selection and keyboard highlight visually distinct.
Use container queries, logical spacing, inherited typography and responsive widths. Fit a 320px-wide container. Use native elements for their real behavior. Do not fetch images, fonts, remote data or extra packages.

## Interaction
Use the editable newline-separated choices as a local country picker, assigning stable positional values within the preview. Filter case-insensitively. Arrow keys wrap; Home/End jump; Enter selects; Escape dismisses and restores trigger focus; Tab dismisses naturally. Pointer selection and outside-click dismissal work. Show an empty state and a receipt for the selected item. Disable closes any open popup.

## Motion
Reveal the popup with opacity and a 5px movement at the configured duration; rotate the chevron 180 degrees. Scroll the highlighted option into view. Reduced motion removes transforms.
Wrap the demo in MotionConfig reducedMotion="user" and respect reduced motion in CSS.

## Accessibility
Use visible keyboard focus, native buttons/inputs, proper labels and descriptions, meaningful disabled states and stable per-instance IDs. Preserve form behavior and caller callbacks. Keep decorative icons aria-hidden and pointer-events-none. Both English and Arabic RTL layouts must work.

## Deliverable
Return complete, typed, self-contained source with named exports for the reusable primitives and a default export for the preview. No application-specific imports, account integrations or backend assumptions. Clearly distinguish preview feedback from a real submitted operation.
