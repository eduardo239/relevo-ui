import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import { buildCss } from "../scripts/build.mjs";

const src = (p: string) => fileURLToPath(new URL(p, import.meta.url));

export default defineConfig({
  root: src("."),
  base: "./",
  define: { "process.env.NODE_ENV": JSON.stringify(process.env.NODE_ENV ?? "development") },
  resolve: { alias: { "relevo-ui": src("../src/index.ts") } },
  plugins: [
    {
      name: "relevo-css",
      resolveId: (id) => (id === "virtual:relevo.css" ? "\0relevo.css" : null),
      load(id) {
        if (id !== "\0relevo.css") return null;
        // O Vite não detecta as folhas lidas diretamente pelo script de build.
        return buildCss((file: string) => this.addWatchFile(file));
      },
    },
  ],
});
