import { defineConfig } from "astro/config";

const site = process.env.SITE_URL ?? "https://stack-notes.example.com";

export default defineConfig({
  site,
});
