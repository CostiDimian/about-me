import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // Site-ul e servit de GitHub Pages din rădăcina domeniului https://costidimian.me/
  base: "/",
  // GitHub Pages publică folderul `docs/` de pe branch-ul main.
  // Build-ul golește `docs/`, așa că CNAME stă în `public/` și e copiat la fiecare build.
  build: {
    outDir: "docs",
  },
});
