// Lê as interfaces *Props e os comentários do código-fonte e gera docs/src/props.json.
import { readdir, readFile, writeFile } from "node:fs/promises";

const dir = new URL("../src/components/", import.meta.url);
const clean = (s) => s.replace(/^\s*\/?\*+\/?/gm, "").replace(/\*\/\s*$/, "").trim();
const alias = {
  ButtonVariant: '"primary" | "secondary" | "ghost" | "danger"',
  Size: '"sm" | "md" | "lg"',
  Placement: '"top" | "bottom" | "left" | "right"',
  Tone: '"neutral" | "primary" | "success" | "warning" | "danger" | "info"',
  AlertTone: '"success" | "warning" | "danger" | "info"',
};
const interfaces = {};
const summaries = {};

for (const f of [...(await readdir(dir)).map((n) => new URL(n, dir)), new URL("../src/themes.ts", import.meta.url)]) {
  const src = await readFile(f, "utf8");
  for (const m of src.matchAll(/\/\*\*((?:(?!\*\/)[\s\S])*)\*\/\s*\nexport (?:const|function) (\w+)/g)) summaries[m[2]] = clean(m[1]).replace(/\s*\n\s*/g, " ");
  for (const m of src.matchAll(/export interface (\w+)([^{]*)\{/g)) {
    let depth = 1;
    let i = m.index + m[0].length;
    const start = i;
    while (depth) depth += { "{": 1, "}": -1 }[src[i++]] ?? 0;
    const body = src.slice(start, i - 1);
    const props = [];
    for (const p of body.matchAll(/(?:\/\*\*((?:(?!\*\/)[\s\S])*)\*\/\s*)?^ {2}("?[\w-]+"?)(\?)?: (.+);$/gm)) {
      const doc = clean(p[1] ?? "");
      const def = doc.match(/@default (.+)/)?.[1]?.trim();
      props.push({ name: p[2].replaceAll('"', ""), required: !p[3], type: alias[p[4]] ?? p[4], default: def, doc: doc.replace(/@default .+/, "").replace(/\s*\n\s*/g, " ").trim() });
    }
    const ext = m[2].match(/(\w*HTMLAttributes)<(\w+)>/)?.[2];
    interfaces[m[1]] = { props, native: ext };
  }
}
await writeFile(new URL("../docs/src/props.json", import.meta.url), JSON.stringify({ interfaces, summaries }, null, 1));
console.log(`props.json: ${Object.keys(interfaces).length} interfaces, ${Object.keys(summaries).length} resumos`);
