import type { ComponentType } from "react";
import { Badge, Button } from "relevo-ui";
import { ArrowLeft, ArrowRight } from "lucide-react";
import data from "./props.json";
import { pages, type ComponentPage } from "./pages";
import { Code, rich, Section } from "./ui";

type Interface = { props: { name: string; required: boolean; type: string; default?: string; doc: string }[]; native?: string };
const interfaces = data.interfaces as Record<string, Interface>;
export const summaries = data.summaries as Record<string, string>;

const mods = import.meta.glob<{ default: ComponentType }>("./demos/*.tsx", { eager: true });
const raws = import.meta.glob<string>("./demos/*.tsx", { eager: true, query: "?raw", import: "default" });
const demosOf = (id: string) =>
  Object.keys(mods)
    .filter((k) => k.startsWith(`./demos/${id}.`))
    .sort()
    .map((k) => {
      const [first, ...rest] = raws[k]!.split("\n");
      return { key: k, title: first!.replace(/^\/\/ /, ""), code: rest.join("\n").trim(), Demo: mods[k]!.default };
    });

function Props({ name }: { name: string }) {
  const it = interfaces[name];
  if (!it?.props.length) return null;
  const label = name.replace(/Props$/, "");
  return (
    <div className="props">
      <h3>{label}</h3>
      <dl>
        {it.props.map((p) => (
          <div key={p.name}>
            <dt><code>{p.name}</code>{p.required && <Badge tone="warning">obrigatória</Badge>}</dt>
            <dd>
              {p.doc && <p>{rich(p.doc)}</p>}
              <code className="type">{p.type}</code>
              {p.default && <span className="def">padrão: <code>{p.default}</code></span>}
            </dd>
          </div>
        ))}
      </dl>
      {it.native && <p className="soft">Aceita também todos os atributos nativos de <code>{it.native}</code>.</p>}
    </div>
  );
}

export function ComponentView({ page }: { page: ComponentPage }) {
  const i = pages.indexOf(page);
  const prev = pages[i - 1];
  const next = pages[i + 1];
  const summary = summaries[page.api[0]!];
  return (
    <article>
      <header className="head">
        <h1>{page.title}</h1>
        {summary && <p className="lede">{rich(summary)}</p>}
        <p className="measure"><strong>Quando usar.</strong> {rich(page.use)}</p>
      </header>

      {demosOf(page.id).map((d) => (
        <Section key={d.key} title={d.title}>
          <div className="stage"><d.Demo /></div>
          <Code code={d.code} />
        </Section>
      ))}

      {page.note && (
        <Section title={page.note.title}>
          <p className="measure">{rich(page.note.text)}</p>
          <Code code={page.note.code} />
        </Section>
      )}

      <Section title="Acessibilidade">
        <ul className="list">{page.a11y.map((t) => <li key={t}>{rich(t)}</li>)}</ul>
      </Section>

      <Section title="Propriedades">
        <Code code={`import { ${page.api.join(", ")} } from "relevo-ui";`} />
        {page.api.map((n) => <Props key={n} name={`${n}Props`} />)}
        {page.extra?.map((n) => <Props key={n} name={n} />)}
      </Section>

      <nav className="pager" aria-label="Outros componentes">
        {prev ? <Button startIcon={<ArrowLeft />} onClick={() => (location.hash = prev.id)}>{prev.title}</Button> : <span />}
        {next && <Button endIcon={<ArrowRight />} onClick={() => (location.hash = next.id)}>{next.title}</Button>}
      </nav>
    </article>
  );
}
