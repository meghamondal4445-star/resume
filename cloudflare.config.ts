import { defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "megha-mondal-portfolio",
    compatibilityDate: "2026-09-21",
    observability: {
      enabled: true,
    },
    assets: {
      notFoundHandling: "single-page-application",
    },
  },
});
