# Dish Orbit Carousel

Build a reusable restaurant menu in {{=stack}}. Name the demo **{{=label}}**. Use GSAP in the React reference and equivalent animation primitives in another stack.

## Layout

Build a dark 960 × 520 design canvas that scales with the host. Arrange a top-down dish cutout on the left, a light-weight title over a bold dish name in the center, and a details card on the right. Add a tapered orbit band behind the plate and headings. Put numbered or dot controls beside the plate, search and menu controls above the card, and a four-thumbnail strip with arrow buttons underneath. Below a 640px container width, stack the elements and retain the thumbnails.

Use {{=background}} for the stage, {{=surface}} for the card and selected thumbnail, {{=text}} for text, and {{=accent}} for the first dish's orbit and rating badge. Use transparent top-down WebP or PNG images showing the whole plate and leave their aspect ratio intact.

## Content and interaction

Use char-grilled ribeye and fries, garden salmon salad, sea bass with black lentils, summer melon salad, and sunny-side-up egg. Provide a rating, chef, short description, ingredients, and reactions. Make search and the menu open usable dish pickers. Allow consumers to supply play and order callbacks. In the demo, those controls open ingredients and advance to the next dish.

Drive the 50° orbital swap, opposing title wipes, content crossfade, and accent-band morph with a coordinated timeline and a {{=duration}} duration multiplier. Keep the page scroll available outside the focused carousel and at both ends. Support arrows, thumbnails, dots, touch swipes, keyboard, and reduced motion. Wrap arrows and swipes at the ends when loop is {{=loop}}.

## Deliverable

Export a component that accepts a list of dishes with images, alt text, ratings, and details, plus a complete demo. Keep the carousel accessible and localize controls when used in Arabic.
