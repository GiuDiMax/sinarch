import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";

// Il dominio si puo' cambiare senza toccare il codice: SITE_URL=https://sin-arch.it npm run build
export default defineConfig({
  site: process.env.SITE_URL ?? "https://test.sin-arch.it",
  integrations: [mdx(), sitemap()],
  image: {
    // Le foto sono gia' in WebP: qualita' di default piu' bassa, differenza non visibile.
    service: { entrypoint: "astro/assets/services/sharp", config: { limitInputPixels: false } },
  },
  build: { inlineStylesheets: "auto" },
});
