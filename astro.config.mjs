import sitemap from "@astrojs/sitemap";
import { defineConfig } from "astro/config";

const site = process.env.SITE_URL ?? "https://stack-notes.example.com";

export default defineConfig({
  site,
  integrations: [sitemap()],
});
