// Gera dist/: ESM por arquivo (tree-shaking e React Server Components), CJS em um arquivo só, tipos e CSS.
import { build, transform } from "esbuild";
import { execSync } from "node:child_process";
import { cp, mkdir, readdir, readFile, rm, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const at = (...p) => join(root, ...p);
const pkg = JSON.parse(await readFile(at("package.json"), "utf8"));

export async function buildCss(watchFile = () => {}) {
  await mkdir(at("node_modules/.tmp"), { recursive: true });
  const tmp = at("node_modules/.tmp/themes.mjs");
  await build({ entryPoints: [at("src/themes.ts")], bundle: true, format: "esm", outfile: tmp, logLevel: "error" });
  const { themesToCss } = await import(pathToFileURL(tmp).href + `?t=${Date.now()}`);
  const parts = [themesToCss()];
  for (const f of (await readdir(at("src/styles"))).sort()) {
    const path = at("src/styles", f);
    watchFile(path);
    parts.push(await readFile(path, "utf8"));
  }
  return parts.join("\n");
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  await rm(at("dist"), { recursive: true, force: true });
  const files = [];
  for (const dir of ["src", "src/components"]) for (const f of await readdir(at(dir))) if (/\.tsx?$/.test(f)) files.push(at(dir, f));
  const shared = { jsx: "automatic", target: "es2021", logLevel: "warning" };
  await build({ ...shared, entryPoints: files, outbase: at("src"), outdir: at("dist/esm"), format: "esm" });
  await build({ ...shared, entryPoints: [at("src/index.ts")], bundle: true, external: ["react", "react-dom", "react/jsx-runtime"], outfile: at("dist/cjs/index.cjs"), format: "cjs", banner: { js: '"use client";' } });

  execSync("npx tsc -p tsconfig.build.json", { cwd: root, stdio: "inherit" });
  await cp(at("dist/esm"), at("dist/cjs"), { recursive: true, filter: (s) => !s.endsWith(".js") });
  await writeFile(at("dist/cjs/package.json"), '{ "type": "commonjs" }\n');

  const css = (await transform(await buildCss(), { loader: "css", minify: true, target: ["chrome111", "safari16.4", "firefox121"] })).code;
  const banner = `/*! relevo-ui ${pkg.version} | MIT */\n`;
  await writeFile(at("dist/styles.css"), banner + css);
  await writeFile(at("dist/styles.layer.css"), `${banner}@layer relevo{${css}}`);
  await writeFile(at("dist/styles.d.ts"), "export {};\n");
  console.log(`dist pronto: ${files.length} módulos, CSS ${(css.length / 1024).toFixed(1)} kB`);
}
