// Maps code/<stem>.<ext> files to a display label and a Shiki language.
// Adding a new language to the library = drop a file in a block's code/ folder.
// Only touch this file if the extension or stem is new.

export const LANG_BY_EXT: Record<string, string> = {
  html: "html", htm: "html", css: "css", js: "javascript", mjs: "javascript", ts: "typescript",
  jsx: "jsx", tsx: "tsx", vue: "vue", svelte: "svelte", astro: "astro", php: "php",
  py: "python", rb: "ruby", go: "go", rs: "rust", dart: "dart", swift: "swift",
  kt: "kotlin", java: "java", cs: "csharp", md: "markdown", json: "json", liquid: "liquid",
};

export const LABEL_BY_STEM: Record<string, string> = {
  react: "React + Framer Motion",
  html: "HTML · CSS · JS",
  vue: "Vue 3",
  svelte: "Svelte 5",
  angular: "Angular",
  astro: "Astro",
  next: "Next.js",
  flutter: "Flutter",
  swiftui: "SwiftUI",
  compose: "Jetpack Compose",
  blade: "Laravel Blade",
  liquid: "Shopify Liquid",
  wordpress: "WordPress (PHP)",
  elementor: "Elementor",
};

/** Target stacks offered in the prompt tab — fills {{=stack}} in prompt.md. */
export const STACKS = [
  "React + Tailwind CSS v4 + Framer Motion",
  "Next.js (App Router) + Tailwind CSS v4 + Framer Motion",
  "Vue 3 + Tailwind CSS + motion-v",
  "Svelte 5 + Tailwind CSS (svelte/motion)",
  "Astro + Tailwind CSS + React island",
  "Plain HTML + CSS + vanilla JavaScript (single file)",
  "Flutter (Dart)",
  "SwiftUI",
] as const;
