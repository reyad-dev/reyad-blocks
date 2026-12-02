// shadcn registry items, so blocks install with:  npx shadcn@latest add <site>/r/<slug>.json
import type { BlockData } from "./types";
import { defaultsOf } from "./types";
import { exportReact } from "./react-export";

export function registryItem(b: BlockData) {
  return {
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    name: b.slug,
    type: "registry:block",
    title: b.meta.name,
    description: b.meta.description,
    dependencies: b.meta.dependencies,
    categories: [b.category],
    files: [
      {
        path: `registry/blocks/${b.slug}.tsx`,
        type: "registry:component",
        target: `components/blocks/${b.slug}.tsx`,
        content: exportReact(b.variants[0].source, defaultsOf(b.meta)),
      },
    ],
  };
}

export function registryIndex(blocks: BlockData[], homepage: string) {
  return {
    $schema: "https://ui.shadcn.com/schema/registry.json",
    name: "reyad-blocks",
    homepage,
    items: blocks.map((b) => {
      const { files, ...rest } = registryItem(b);
      return { ...rest, files: files.map(({ content: _c, ...f }) => f) };
    }),
  };
}
