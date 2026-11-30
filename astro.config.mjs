// @ts-check
import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

// SITE_URL / BASE_PATH let the same build target any host:
//   Vercel / Cloudflare Pages / cPanel root  -> SITE_URL=https://your-domain, BASE_PATH unset ("/")
//   GitHub Pages project site                -> set automatically by the workflow
export default defineConfig({
  site: process.env.SITE_URL || "https://reyad-dev.github.io",
  base: process.env.BASE_PATH || "/",
  output: "static",
  devToolbar: { enabled: false },
  trailingSlash: "ignore",
  integrations: [react(), sitemap({ filter: (page) => !/\/(builder|og)\/?$/.test(page) })],
  vite: {
    plugins: [tailwindcss()],
    // Blocks are loaded lazily; pre-bundling avoids mid-session dep re-optimization reloads.
    optimizeDeps: { include: ["react", "react-dom", "react-dom/client", "framer-motion", "lucide-react"] },
  },
});
