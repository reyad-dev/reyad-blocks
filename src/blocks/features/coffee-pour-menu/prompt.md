# Build the Coffee Pour Menu

## Target stack
{{=stack}}

Create a self-contained section titled “{{=title}}” with a drink picker and a hand-drawn SVG coffee stage. Set the panel background to {{=background}}, the center of the stage gradient to {{=surface}}, the text to {{=text}}, and the accent to {{=accent}}. Use two columns when the section is at least 640px wide. At narrower sizes, put a two-by-two drink picker above the stage.

## Menu and recipes

| Label | Subtitle | Vessel and pour |
| --- | --- | --- |
| {{=espressoName}} | {{=espressoDetail}} | Terracotta demitasse and saucer with espresso and golden crema |
| {{=americanoName}} | {{=americanoDetail}} | Glass mug with hot water followed by espresso |
| {{=cappuccinoName}} | {{=cappuccinoDetail}} | Wide ceramic cup and saucer with espresso, steamed milk and heart-shaped foam art |
| {{=latteName}} | {{=latteDetail}} | Tall glass with visible espresso and milk layers and a thin foam cap |

Select the cappuccino initially. Change the selection on mouse hover, tap, click or keyboard focus. Move a shared highlight between choices. With each new selection, tip the old cup offstage with a splash, spring the new cup in from the right, then pour its recipe from above. Clip liquid to the vessel and animate rising levels, mixing, ripples and settling foam. Use {{=motionDuration}}× as the animation duration multiplier. Keep liquid inside the illustration, handle rapid reselection, and clean up the animation loop on unmount.

Use radio semantics with arrow keys, Home, End and a visible focus outline. Announce the selected drink in a polite live region. With reduced motion, show filled cups using a brief opacity transition. Support right-to-left reading and keyboard navigation. Use unique IDs for the SVG definitions and highlight in every instance.

Credit the original Coffee Pour Menu by [Aakash Mehra](https://aakashmehra.com/ref/coffeepourmenu).
