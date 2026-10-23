# Action Dropdown

## Target stack
Build this in {{=stack}}. The React version uses React, Tailwind CSS v4, framer-motion and lucide-react.

## Concept
A small, reusable website UI primitive. Ship the actual reusable component and a separate compact demo; do not turn it into a product-specific screen.

## Reusable API
Export DropdownMenu with items [{id,label,icon?,destructive?,disabled?,onSelect}], label, disabled and visual tokens. Each item invokes the caller's callback. Use a native trigger with aria-haspopup=menu, an instance-scoped menu and role=menuitem buttons. Keep all item content and callbacks caller-owned.

## Content and design tokens
Use the supplied copy and tokens verbatim. All timing values are seconds unless explicitly stated otherwise.
- Stage (stage): {{=stage}}
- Surface (surface): {{=surface}}
- Text (text): {{=text}}
- Accent (accent): {{=accent}}
- Trigger (trigger): {{=trigger}}
- Edit (edit): {{=edit}}
- Duplicate (duplicate): {{=duplicate}}
- Archive (archive): {{=archive}}
- Remove (remove): {{=remove}}
- Selected (selected): {{=selected}}
- Hint (hint): {{=hint}}
- Disabled (disabled): {{=disabled}}
- Transition duration (duration): {{=duration}}

## Layout
Place a compact trigger near the top of a 380px-minimum stage, with space for a 210px-wide menu below it. Show four action rows with small icons. Keep the menu within narrow containers. No surrounding dashboard or fake user account.
Use container queries, logical spacing, inherited typography and responsive widths. Fit a 320px-wide container. Use native elements for their real behavior. Do not fetch images, fonts, remote data or extra packages.

## Interaction
Use editable Edit, Duplicate, Archive and Delete labels and local selection receipts only. The trigger opens via click or Up/Down; focus the first or last enabled item accordingly. Support Up/Down wrapping, Home/End, Escape with trigger focus restoration, outside-click dismissal and natural Tab dismissal. Disabled items cannot activate. Clicking an open trigger closes the menu.

## Motion
Reveal the menu with a 5px vertical move and opacity at the configured duration; rotate the trigger chevron 180 degrees. Reduced motion removes the translations. Keyboard focus has an explicit visible background.
Wrap the demo in MotionConfig reducedMotion="user" and respect reduced motion in CSS.

## Accessibility
Use visible keyboard focus, native buttons/inputs, proper labels and descriptions, meaningful disabled states and stable per-instance IDs. Preserve form behavior and caller callbacks. Keep decorative icons aria-hidden and pointer-events-none. Both English and Arabic RTL layouts must work.

## Deliverable
Return complete, typed, self-contained source with named exports for the reusable primitives and a default export for the preview. No application-specific imports, account integrations or backend assumptions. Clearly distinguish preview feedback from a real submitted operation.
