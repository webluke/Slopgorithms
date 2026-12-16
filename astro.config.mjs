import { defineConfig } from "astro/config";
export default defineConfig({
  site: process.env.SITE_URL || "https://slopgorithms.com",
  devToolbar: { enabled: false },
});
