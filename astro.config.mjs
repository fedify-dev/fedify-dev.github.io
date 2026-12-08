import { satteri } from "@astrojs/markdown-satteri";
import { satteriRuby } from "@mirrordown/sat-ruby";
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://fedify.org",
  output: "static",
  trailingSlash: "always",
  markdown: {
    processor: satteri({ mdastPlugins: [satteriRuby({ rp: ["（", "）"] })] }),
  },
  i18n: {
    defaultLocale: "en",
    locales: ["en", "ko", "ja"],
    routing: {
      prefixDefaultLocale: false,
    },
  },
});
