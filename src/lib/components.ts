// Client-side lazy loader for block components. Keys match BlockData.componentPath.
import type { ComponentType } from "react";

type Loader = () => Promise<{ default: ComponentType<Record<string, unknown>> }>;
export const componentLoaders = import.meta.glob("/src/blocks/*/*/block.tsx") as Record<string, Loader>;
