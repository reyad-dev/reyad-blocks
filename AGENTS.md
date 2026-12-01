# Instructions for adding a block

- Treat a new section or component prompt, code sample, or reference image as a request for that one block. Use the closest existing category under `src/blocks/` and follow the existing `block.tsx`, `block.json`, and `prompt.md` structure.
- Preserve the supplied design and interaction. Apply requested copy, palette, typography, and animation changes inside the new block. Scope its styles and event handlers to its preview.
- Keep existing blocks, global colors and styles, the gallery layout and ordering, the header and footer, Studio and its Reset behavior, Page Builder, and site-wide SEO as they are. A change to any of these needs an explicit request from Reyad.
- Use the existing registry and Studio integration. If the new block needs a dependency, keep package changes limited to that dependency and its lockfile entries. Surface any other required shared change before making it.
- Before finishing, run the build and review the Git diff. Confirm that the new block works through the gallery and playground and that the diff stays within the requested scope.
