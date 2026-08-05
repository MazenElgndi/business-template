import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { siteMetaPlugin } from "./site-meta-plugin.js";

export default defineConfig({
  plugins: [react(), tailwindcss(), siteMetaPlugin()],
  // Vitest reads its config from this same file under the `test` key —
  // this shares Vite's existing transform pipeline, so there's no second
  // build tool to maintain. None of this affects `vite build`/`vite dev`.
  test: {
    environment: "jsdom",
    setupFiles: ["./test/setup.js"],
    globals: true,
  },
});
