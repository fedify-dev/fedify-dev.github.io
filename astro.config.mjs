import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://fedify.org",
  output: "static",
  trailingSlash: "always",
  i18n: {
    defaultLocale: "en",
    locales: ["en", "ko", "ja"],
    routing: {
      prefixDefaultLocale: false,
    },
  },
});
