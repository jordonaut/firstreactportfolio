// @ts-check
import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import mdx from "@astrojs/mdx";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://jordankgreen.com",
  // Every page is a folder with index.html, e.g. /projects/gay-city/index.html.
  // GitHub Pages serves these directly, so direct links work.
  trailingSlash: "always",
  integrations: [react(), mdx()],
  vite: {
    plugins: [tailwindcss()],
  },
});
