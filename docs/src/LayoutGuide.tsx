import { useState, type ReactNode } from "react";
import { Badge, Field, Flex, FlexItem, Grid, GridItem, NumberInput, PageLayout, SegmentedControl, Select, Slider, Surface, Switch, Table, type FlexProps, type GridProps, type LayoutAlign, type LayoutJustify } from "relevo-ui";
import { Monitor, Smartphone, Tablet } from "lucide-react";
import { Code, rich, Section } from "./ui";

type Device = "base" | "sm" | "lg";
const devices = [
  { value: "base", label: "Celular", icon: <Smartphone />, width: 360 },
  { value: "sm", label: "Tablet", icon: <Tablet />, width: 640 },
  { value: "lg", label: "Computador", icon: <Monitor />, width: 0 },
] as const;
const rank = { base: 0, sm: 1, md: 2, lg: 3 };

const opts = <T extends string>(o: Record<T, string>) => (Object.keys(o) as T[]).map((value) => ({ value, label: o[value] }));
/** Escreve uma tag JSX só com o que foge do padrão. */
function tag(name: string, props: [string, unknown, unknown?][], body: string) {
  const list = props.filter(([, v, def]) => v !== undefined && v !== def).map(([k, v]) => (v === true ? k : typeof v === "string" ? `${k}="${v}"` : v instanceof Raw ? `${k}={${v.code}}` : `${k}={${typeof v === "object" ? JSON.stringify(v).replace(/"(\w+)":/g, " $1: ").replace(/,/g, ",").replace(/}$/, " }") : String(v)}}`));
  const inline = `<${name}${list.map((p) => " " + p).join("")}>`;
  const open = inline.length < 76 ? inline : `<${name}\n${list.map((p) => "  " + p).join("\n")}\n>`;
  return `${open}\n${body.split("\n").map((l) => "  " + l).join("\n")}\n</${name}>`;
}
class Raw {
  constructor(public code: string) {}
}

const Block = ({ n, tall, children }: { n?: number; tall?: boolean; children?: ReactNode }) => (
  <Surface level={2} radius="small" className="lay-block" style={{ minHeight: tall ? 92 : 58 }}>{children ?? n}</Surface>
);
const Seg = <T extends string>({ label, value, set, options }: { label: string; value: T; set: (v: T) => void; options: Record<T, string> }) => (
  <Field label={label}><SegmentedControl aria-label={label} fullWidth value={value} onValueChange={(v) => set(v as T)} options={opts(options)} /></Field>
);
const Pick = <T extends string>({ label, value, set, options }: { label: string; value: T; set: (v: T) => void; options: Record<T, string> }) => (
  <Field label={label}><Select value={value} onValueChange={(v) => set(v as T)} options={opts(options)} /></Field>
);
const Gap = ({ value, set }: { value: number; set: (v: number) => void }) => (
  <Field label="Espaço"><Slider min={0} max={10} value={value} onValueChange={set} showValue format={(v) => `${v * 4} px`} /></Field>
);
const Items = ({ value, set }: { value: number; set: (v: number) => void }) => <Field label="Itens no exemplo"><NumberInput min={1} max={12} value={value} onValueChange={set} /></Field>;

const alignments = { stretch: "Esticar", start: "Início", center: "Centro", end: "Fim" } as const;

function usePage(device: Device) {
  const [cols, setCols] = useState<"1" | "2" | "3">("3");
  const [side, setSide] = useState<"left" | "right">("left");
  const [header, setHeader] = useState(true);
  const [footer, setFooter] = useState(true);
  const [sticky, setSticky] = useState(true);
  const [width, setWidth] = useState(200);
  const [gap, setGap] = useState(5);
  const [max, setMax] = useState<"1120" | "1360" | "full">("1360");
  const [variant, setVariant] = useState<"panels" | "flat">("panels");
  const [stack, setStack] = useState<"sm" | "md" | "lg" | "never">("md");
  const [phone, setPhone] = useState<"show" | "hide">("show");
  const n = Number(cols);
  const stacked = stack !== "never" && rank[device] < rank[stack];
  return {
    controls: (
      <>
        <Seg label="Colunas" value={cols} set={setCols} options={{ "1": "Sem", "2": "Duas", "3": "Três" }} />
        {n > 1 && (
          <>
            <Seg label="Lado do menu" value={side} set={setSide} options={{ left: "Esquerda", right: "Direita" }} />
            <Field label="Largura do menu"><Slider min={140} max={320} step={10} value={width} onValueChange={setWidth} showValue format={(v) => `${v} px`} /></Field>
            <Pick label="Empilhar as colunas" value={stack} set={setStack} options={{ sm: "Abaixo de 640 px", md: "Abaixo de 900 px", lg: "Abaixo de 1200 px", never: "Nunca" }} />
            {stack !== "never" && <Seg label="Menu quando empilha" value={phone} set={setPhone} options={{ show: "Mostrar", hide: "Esconder" }} />}
          </>
        )}
        <Switch side="end" label="Topo" checked={header} onChange={(e) => setHeader(e.target.checked)} />
        <Switch side="end" label="Rodapé" checked={footer} onChange={(e) => setFooter(e.target.checked)} />
        <Switch side="end" label="Fixar topo e laterais" checked={sticky} onChange={(e) => setSticky(e.target.checked)} />
        <Seg label="Acabamento" value={variant} set={setVariant} options={{ panels: "Placas", flat: "Plano" }} />
        <Gap value={gap} set={setGap} />
        <Pick label="Largura máxima" value={max} set={setMax} options={{ "1120": "1120 px", "1360": "1360 px", full: "Tela inteira" }} />
      </>
    ),
    preview: (
      <PageLayout
        mainAs="div" fill={false} padding={0} maxWidth="full" variant={variant} gap={gap}
        header={header && "Topo"} footer={footer && "Rodapé"} sidebar={n > 1 && <div className="lay-side">Menu</div>} aside={n > 2 && <div className="lay-side">Lateral</div>}
        sidebarSide={side} sidebarWidth={`min(${width}px, 34%)`} asideWidth="24%" stackBelow={stacked ? "always" : "never"} stackedSidebar={phone}
      >
        <Surface variant="pressed" className="lay-main">Conteúdo</Surface>
      </PageLayout>
    ),
    code: tag("PageLayout", [
      ["header", header ? new Raw("<Topo />") : undefined], ["sidebar", n > 1 ? new Raw("<Menu />") : undefined], ["aside", n > 2 ? new Raw("<Lateral />") : undefined], ["footer", footer ? new Raw("<Rodape />") : undefined],
      ["sidebarSide", n > 1 ? side : undefined, "left"], ["sidebarWidth", n > 1 ? width : undefined, 240], ["stackBelow", n > 1 ? stack : undefined, "md"], ["stackedSidebar", n > 1 && stack !== "never" ? phone : undefined, "show"],
      ["sticky", sticky || undefined], ["variant", variant, "panels"], ["gap", gap, 6], ["maxWidth", max === "full" ? "full" : Number(max), 1360],
    ], "<Conteudo />"),
    names: "PageLayout",
  };
}

function useGrid(device: Device) {
  const [mode, setMode] = useState<"faixa" | "auto">("faixa");
  const [n, setN] = useState({ base: 1, sm: 2, lg: 4 });
  const [min, setMin] = useState(140);
  const [max, setMax] = useState(4);
  const [items, setItems] = useState(7);
  const [wide, setWide] = useState(true);
  const [gap, setGap] = useState(4);
  const [flow, setFlow] = useState<NonNullable<GridProps["flow"]>>("row");
  const [align, setAlign] = useState<"stretch" | "start" | "center" | "end">("stretch");
  const same = n.base === n.sm && n.sm === n.lg;
  const auto = mode === "auto";
  const fits = !auto && wide;
  const span = { base: Math.min(2, n.base), sm: Math.min(2, n.sm), lg: Math.min(2, n.lg) };
  const spanCode = span.base === span.sm && span.sm === span.lg ? span.base : span.sm === span.lg ? { base: span.base, sm: span.sm } : span;
  const item = fits && Math.max(span.base, span.sm, span.lg) > 1 ? tag("GridItem", [["span", spanCode]], "<Destaque />") + "\n" : "";
  return {
    controls: (
      <>
        <Seg label="Quantas colunas" value={mode} set={setMode} options={{ faixa: "Eu escolho", auto: "As que couberem" }} />
        {auto ? (
          <>
            <Field label="Largura mínima de cada coluna"><Slider min={80} max={320} step={10} value={min} onValueChange={setMin} showValue format={(v) => `${v} px`} /></Field>
            <Field label="No máximo"><NumberInput min={1} max={8} value={max} onValueChange={setMax} /></Field>
          </>
        ) : (
          <div className="lay-three">
            {([["base", "Celular"], ["sm", "Tablet"], ["lg", "Computador"]] as const).map(([k, l]) => <Field key={k} label={l}><NumberInput min={1} max={8} value={n[k]} onValueChange={(v) => setN({ ...n, [k]: v })} style={{ width: "100%" }} /></Field>)}
          </div>
        )}
        <Pick label="Direção do preenchimento" value={flow} set={setFlow} options={{ row: "Por linha", column: "Por coluna, em 2 linhas", dense: "Por linha, tapando buracos" }} />
        <Pick label="Alinhamento vertical" value={align} set={setAlign} options={alignments} />
        <Gap value={gap} set={setGap} />
        {!auto && <Switch side="end" label="Primeiro item em 2 colunas" checked={wide} onChange={(e) => setWide(e.target.checked)} />}
        <Items value={items} set={setItems} />
      </>
    ),
    preview: (
      <Grid columns={auto ? max : flow === "column" ? undefined : n[device]} minColumn={auto ? min : undefined} rows={flow === "column" ? 2 : undefined} flow={flow} gap={gap} align={align}>
        {Array.from({ length: items }, (_, i) => <GridItem key={i} span={i === 0 && fits && flow !== "column" ? span[device] : undefined}><Block n={i + 1} tall={i % 3 === 1} /></GridItem>)}
      </Grid>
    ),
    code: tag("Grid", [
      ["columns", flow === "column" ? undefined : auto ? max : same ? n.base : n.sm === n.lg ? { base: n.base, sm: n.sm } : n], ["minColumn", auto && flow !== "column" ? min : undefined], ["rows", flow === "column" ? 2 : undefined], ["flow", flow, "row"], ["align", align, "stretch"], ["gap", gap, 4],
    ], `${flow === "column" ? "" : item}<Cartao />\n<Cartao />`),
    names: item && flow !== "column" ? "Grid, GridItem" : "Grid",
  };
}

function useFlex() {
  const [direction, setDirection] = useState<"row" | "column" | "row-reverse" | "column-reverse">("row");
  const [wrap, setWrap] = useState<"nowrap" | "wrap" | "wrap-reverse">("wrap");
  const [justify, setJustify] = useState<LayoutJustify>("between");
  const [align, setAlign] = useState<LayoutAlign>("center");
  const [gap, setGap] = useState(4);
  const [items, setItems] = useState(4);
  const [size, setSize] = useState<"conteudo" | "igual" | "cresce">("conteudo");
  const vertical = direction.startsWith("column");
  const p: FlexProps = { direction, wrap, justify, align, gap, equal: size === "igual" };
  return {
    controls: (
      <>
        <Pick label="Direção" value={direction} set={setDirection} options={{ row: "Linha", "row-reverse": "Linha invertida", column: "Coluna", "column-reverse": "Coluna invertida" }} />
        <Pick label={vertical ? "Distribuição vertical" : "Distribuição horizontal"} value={justify} set={setJustify} options={{ start: "No início", center: "No centro", end: "No fim", between: "Espaço entre", around: "Espaço em volta", evenly: "Espaço igual", stretch: "Esticar" }} />
        <Pick label={vertical ? "Alinhamento horizontal" : "Alinhamento vertical"} value={align} set={setAlign} options={{ stretch: "Esticar", start: "No início", center: "No centro", end: "No fim", baseline: "Pela linha do texto" }} />
        <Seg label="Tamanho dos itens" value={size} set={setSize} options={{ conteudo: "Natural", igual: "Iguais", cresce: "1º cresce" }} />
        <Seg label="Quando não couber" value={wrap} set={setWrap} options={{ nowrap: "Apertar", wrap: "Quebrar", "wrap-reverse": "Inverter" }} />
        <Gap value={gap} set={setGap} />
        <Items value={items} set={setItems} />
      </>
    ),
    preview: (
      <Flex {...p} style={{ minHeight: 300 }}>
        {Array.from({ length: items }, (_, i) => <FlexItem key={i} grow={size === "igual" ? 1 : size === "cresce" && i === 0 ? true : undefined} basis={size === "igual" ? 0 : undefined}><Block tall={i % 3 === 1}><span style={{ padding: "0 22px" }}>{"Item " + (i + 1)}</span></Block></FlexItem>)}
      </Flex>
    ),
    code: tag("Flex", [["direction", direction, "row"], ["wrap", wrap, "nowrap"], ["justify", justify], ["align", align], ["equal", size === "igual" || undefined], ["gap", gap, 4]], size === "cresce" ? "<FlexItem grow>\n  <Campo />\n</FlexItem>\n<Botao />" : "<Item />\n<Item />"),
    names: size === "cresce" ? "Flex, FlexItem" : "Flex",
  };
}

function Builder() {
  const [kind, setKind] = useState<"pagina" | "grade" | "flex">("pagina");
  const [device, setDevice] = useState<Device>("lg");
  const all = { pagina: usePage(device), grade: useGrid(device), flex: useFlex() };
  const now = all[kind];
  const width = devices.find((d) => d.value === device)!.width;
  return (
    <>
      <div className="maker lay">
        <div className="maker-form">
          <SegmentedControl aria-label="O que configurar" fullWidth value={kind} onValueChange={(v) => setKind(v as typeof kind)} options={opts({ pagina: "Página", grade: "Grade", flex: "Flex" })} />
          {now.controls}
        </div>
        <div className="lay-view">
          <SegmentedControl aria-label="Tamanho da tela" value={device} onValueChange={(v) => setDevice(v as Device)} options={devices.map(({ value, label, icon }) => ({ value, label, icon }))} />
          <div className="lay-frame" style={{ maxWidth: width || "100%" }}>{now.preview}</div>
        </div>
      </div>
      <Code label="Seu layout" code={`import { ${now.names} } from "relevo-ui";\n\n${now.code}`} />
    </>
  );
}

export function LayoutGuide() {
  return (
    <article>
      <header className="head">
        <h1>Layout</h1>
        <p className="lede">Monte a estrutura da página: com ou sem colunas, quantas, em que direção e como cada parte se ajusta à tela.</p>
      </header>

      <Section title="Configurador">
        <Builder />
      </Section>

      <Section title="Qual usar">
        <Grid minColumn={250} gap={7} className="lay-which">
          {[["PageLayout", "page-layout", "A página inteira: topo, menu, conteúdo, lateral e rodapé."], ["Grid", "grid", "Itens em colunas alinhadas, como cartões e formulários."], ["Flex", "flex", "Uma linha ou coluna que distribui a sobra, como barras de ferramentas."], ["Stack", "stack", "Empilhar com espaço uniforme, sem pensar em mais nada."], ["Container", "container", "Centralizar e limitar a largura de um trecho."], ["Show", "container", "Mostrar algo só no celular ou só no computador."]].map(([n, id, t]) => (
            <a key={n} href={`#${id}`}><strong>{n}</strong><span>{t}</span></a>
          ))}
        </Grid>
      </Section>

      <Section title="Faixas de tela">
        <p className="measure">{rich("Colunas, direção, alinhamento, espaço e ordem aceitam um valor único ou um por faixa. Cada faixa vale da largura indicada para cima, e as que você omite repetem a anterior.")}</p>
        <Table dense aria-label="Faixas de tela">
          <thead><tr><th>Faixa</th><th>A partir de</th><th>Em geral</th></tr></thead>
          <tbody>
            {[["base", "0 px", "Celular"], ["sm", "640 px", "Celular deitado e tablet"], ["md", "900 px", "Tablet deitado e janela menor"], ["lg", "1200 px", "Computador"]].map(([a, b, c]) => <tr key={a}><th scope="row"><Badge>{a}</Badge></th><td>{b}</td><td>{c}</td></tr>)}
          </tbody>
        </Table>
        <Code code={`<Grid columns={{ base: 1, sm: 2, lg: 4 }} gap={{ base: 3, md: 6 }}>…</Grid>\n<Flex direction={{ base: "column", md: "row" }}>…</Flex>\n<Stack direction={{ base: "column", sm: "row" }}>…</Stack>`} />
        <p className="measure">A troca acontece no CSS. A página já chega certa do servidor, sem piscar.</p>
      </Section>
    </article>
  );
}
