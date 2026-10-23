# Confirmation Dialog

## Target stack
Build this in {{=stack}}. The React version uses React, Tailwind CSS v4, framer-motion and lucide-react.

## Concept
A small, reusable website UI primitive. Ship the actual reusable component and a separate compact demo; do not turn it into a product-specific screen.

## Reusable API
Export ConfirmDialog with controlled open/onOpenChange, title, children, cancelLabel, confirmLabel, closeLabel, onConfirm and a destructive option. Use native HTMLDialogElement.showModal()/close() so the dialog renders in the top layer, makes the background inert, traps focus and restores the trigger after closure. Keep the actual application action in the caller's onConfirm callback.

## Content and design tokens
Use the supplied copy and tokens verbatim. All timing values are seconds unless explicitly stated otherwise.
- Stage (stage): {{=stage}}
- Surface (surface): {{=surface}}
- Text (text): {{=text}}
- Accent (accent): {{=accent}}
- Trigger (trigger): {{=trigger}}
- Title (title): {{=title}}
- Description (description): {{=description}}
- Cancel Label (cancelLabel): {{=cancelLabel}}
- Confirm Label (confirmLabel): {{=confirmLabel}}
- Close Label (closeLabel): {{=closeLabel}}
- Hint (hint): {{=hint}}
- Done (done): {{=done}}
- Destructive (destructive): {{=destructive}}
- Transition duration (duration): {{=duration}}

## Layout
Show a small trigger on a 380px-minimum stage. The native modal is centered in the viewport, maximum 420px wide, limited to viewport height with internal scrolling. Use a title, concise body, named close icon and wrapping end-aligned actions. Use a red-toned confirm action only for destructive mode.
Use container queries, logical spacing, inherited typography and responsive widths. Fit a 320px-wide container. Use native elements for their real behavior. Do not fetch images, fonts, remote data or extra packages.

## Interaction
A single trigger opens an explicitly illustrative removal dialog. Start focus on Cancel. Explicitly wrap Tab from the last focusable control to the first, and Shift+Tab in reverse, so focus cannot leave the dialog at either edge. Support Cancel, close icon, Escape, genuine outside-backdrop clicks and Confirm. Confirm only shows a local receipt and removes no real data. Clicking dialog padding must not dismiss it. The demo can be reopened.

## Motion
Reveal the dialog content from opacity zero and scale 0.96 to one at the configured duration. The backdrop dims and softly blurs the page. Remove scale motion for reduced motion. Close immediately when requested rather than leaving an invisible focus trap.
Wrap the demo in MotionConfig reducedMotion="user" and respect reduced motion in CSS.

## Accessibility
Use visible keyboard focus, native buttons/inputs, proper labels and descriptions, meaningful disabled states and stable per-instance IDs. Preserve form behavior and caller callbacks. Keep decorative icons aria-hidden and pointer-events-none. Both English and Arabic RTL layouts must work.

## Deliverable
Return complete, typed, self-contained source with named exports for the reusable primitives and a default export for the preview. No application-specific imports, account integrations or backend assumptions. Clearly distinguish preview feedback from a real submitted operation.
