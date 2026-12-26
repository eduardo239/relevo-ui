// Gera docs/dist/index.html: um único arquivo, que abre até com dois cliques.
import { build } from "vite";
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { fileURLToPath, pathToFileURL } from "node:url";

const docs = fileURLToPath(new URL("../docs", import.meta.url));
const out = `${docs}/dist`;
const common = { root: docs, logLevel: "error", configFile: `${docs}/vite.config.ts` };
process.env.NODE_ENV = "production";

await build({ ...common, build: { outDir: `${out}/.tmp`, emptyOutDir: true, cssCodeSplit: false, minify: true, lib: { entry: `${docs}/src/main.tsx`, formats: ["iife"], name: "RelevoDocs", fileName: () => "app.js", cssFileName: "app" } } });
await build({ ...common, build: { ssr: `${docs}/src/prerender.tsx`, outDir: `${out}/.ssr`, emptyOutDir: true } });

const { render } = await import(pathToFileURL(`${out}/.ssr/prerender.js`).href);
const js = (await readFile(`${out}/.tmp/app.js`, "utf8")).replaceAll("</script", "<\\/script").replaceAll("<!--", "<\\!--");
const css = await readFile(`${out}/.tmp/app.css`, "utf8");
const html = (await readFile(`${docs}/index.html`, "utf8"))
  .replace(/<script type="module"[^>]*><\/script>/, "")
  .replace("</head>", () => `<style>${css}</style></head>`)
  .replace('<div id="root"></div>', () => `<div id="root">${render()}</div><script>${js}</script>`);
await mkdir(out, { recursive: true });
await writeFile(`${out}/index.html`, html);
for (const d of [".tmp", ".ssr"]) await rm(`${out}/${d}`, { recursive: true, force: true });
console.log(`docs/dist/index.html: ${(html.length / 1024).toFixed(0)} kB`);
