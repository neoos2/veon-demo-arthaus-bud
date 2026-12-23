// VEON demo base: technical setup only. Visual design comes from design/concept.md of each client.
import { defineConfig } from "astro/config";

// CSS stays external so relative font paths work under any base path (GitHub Pages subpath).
export default defineConfig({
  build: { inlineStylesheets: "never" },
  compressHTML: true,
});
