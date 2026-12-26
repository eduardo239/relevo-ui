import { useEffect, useState, type ComponentType } from "react";
import { Badge, Button, Card, CardHeader, Checkbox, contrast, createTheme, Field, Knob, Progress, RelevoProvider, SegmentedControl, Slider, Stack, Stepper, Surface, Switch, Tab, TabList, TabPanel, Tabs, themes, type ThemeName } from "relevo-ui";
import { Sparkles } from "lucide-react";
import { Code, rich, Section } from "./ui";

export function HowTo() {
  return (
    <article>
      <header className="head">
        <h1>Como usar</h1>
        <p className="lede">Instale o pacote, importe um arquivo CSS e envolva o app. Funciona com React 18 e 19, em qualquer ferramenta que rode React na web.</p>
      </header>

      <Section title="1. Instale">
        <Tabs defaultValue="npm">
          <TabList aria-label="Gerenciador de pacotes"><Tab value="npm">npm</Tab><Tab value="pnpm">pnpm</Tab><Tab value="yarn">yarn</Tab></TabList>
          <TabPanel value="npm"><Code plain label="Terminal" code="npm install relevo-ui" /></TabPanel>
          <TabPanel value="pnpm"><Code plain label="Terminal" code="pnpm add relevo-ui" /></TabPanel>
          <TabPanel value="yarn"><Code plain label="Terminal" code="yarn add relevo-ui" /></TabPanel>
        </Tabs>
      </Section>

      <Section title="2. Importe o CSS e envolva o app">
        <p className="measure">{rich("O `RelevoProvider` define o tema, o idioma e a área de notificações. Coloque um só, na raiz.")}</p>
        <Tabs defaultValue="vite">
          <TabList aria-label="Ferramenta"><Tab value="vite">Vite</Tab><Tab value="next">Next.js</Tab><Tab value="rr">React Router</Tab><Tab value="tw">Com Tailwind</Tab></TabList>
          <TabPanel value="vite">
            <Code label="src/main.tsx" code={`import { StrictMode } from "react";\nimport { createRoot } from "react-dom/client";\nimport "relevo-ui/styles.css";\nimport { RelevoProvider } from "relevo-ui";\nimport App from "./App";\n\ncreateRoot(document.getElementById("root")!).render(\n  <StrictMode>\n    <RelevoProvider theme="porcelana">\n      <App />\n    </RelevoProvider>\n  </StrictMode>\n);`} />
            <p className="measure">{rich("Ao gerar a versão final, o Vite 8 pode listar avisos `MODULE_LEVEL_DIRECTIVE`. São inofensivos: a diretiva `\"use client\"` só importa para o Next.js.")}</p>
          </TabPanel>
          <TabPanel value="next">
            <Code label="app/layout.tsx" code={`import type { ReactNode } from "react";\nimport "relevo-ui/styles.css";\nimport { RelevoProvider } from "relevo-ui";\n\nexport default function RootLayout({ children }: { children: ReactNode }) {\n  return (\n    <html lang="pt-BR">\n      <body style={{ margin: 0 }}>\n        <RelevoProvider theme="auto">{children}</RelevoProvider>\n      </body>\n    </html>\n  );\n}`} />
            <p className="measure">{rich("Os componentes interativos já trazem `\"use client\"`. Você pode usá-los em páginas de servidor; só os trechos com estado ou `onClick` precisam da diretiva no seu arquivo.")}</p>
          </TabPanel>
          <TabPanel value="rr">
            <Code label="app/root.tsx" code={`import "relevo-ui/styles.css";\nimport { RelevoProvider } from "relevo-ui";\nimport { Outlet, Scripts } from "react-router";\n\nexport default function Root() {\n  return (\n    <html lang="pt-BR">\n      <body style={{ margin: 0 }}>\n        <RelevoProvider theme="porcelana">\n          <Outlet />\n        </RelevoProvider>\n        <Scripts />\n      </body>\n    </html>\n  );\n}`} />
          </TabPanel>
          <TabPanel value="tw">
            <p className="measure">{rich("Use `styles.layer.css`, que coloca tudo na camada `relevo`. Assim as classes do Tailwind sempre vencem.")}</p>
            <Code label="app.css" plain code={`@layer theme, base, relevo, components, utilities;\n@import "tailwindcss";\n@import "relevo-ui/styles.layer.css";`} />
            <Code label="Exemplo" code={`<Button variant="primary" className="mt-6 w-full">Continuar</Button>`} />
          </TabPanel>
        </Tabs>
      </Section>

      <Section title="3. Carregue a fonte (opcional)">
        <p className="measure">{rich("Porcelana, Névoa e Ônix foram pensados para a Figtree; o Mochi, para a Nunito. Sem elas, vale a fonte do sistema. Para usar outra, passe `font` em `createTheme`.")}</p>
        <Code label="index.html" code={`<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Figtree:wght@400..800&family=Nunito:wght@400..800&display=swap" />`} />
      </Section>

      <Section title="4. Monte a primeira tela">
        <Code label="App.tsx" code={`import { useState } from "react";\nimport { Button, Card, CardHeader, Field, Input, Stack, useToast } from "relevo-ui";\n\nexport default function App() {\n  const [name, setName] = useState("");\n  const { toast } = useToast();\n\n  return (\n    <Card style={{ maxWidth: 380, margin: "64px auto" }}>\n      <CardHeader title="Boas-vindas" description="Como podemos chamar você?" />\n      <Stack>\n        <Field label="Nome">\n          <Input value={name} onChange={(e) => setName(e.target.value)} />\n        </Field>\n        <Button variant="primary" disabled={!name} onClick={() => toast({ title: \`Olá, \${name}\` })}>\n          Continuar\n        </Button>\n      </Stack>\n    </Card>\n  );\n}`} />
      </Section>

      <Section title="Valores e eventos">
        <p className="measure">{rich("Peças que são campos nativos (`Input`, `Textarea`, `Checkbox`, `Switch`) usam `onChange` com o evento, como no HTML. Peças próprias (`Select`, `Slider`, `Knob`, `NumberInput`, `DatePicker`, `DateRangePicker`, `Tabs`, `RadioGroup`, `SegmentedControl`, `Combobox`, `OTPInput`, `Rating`) usam `onValueChange` e entregam o valor direto.")}</p>
        <Code code={`<Input value={name} onChange={(e) => setName(e.target.value)} />\n<Select options={plans} value={plan} onValueChange={setPlan} />\n\n// Sem estado próprio: o valor inicial basta, e o formulário recebe pelo name\n<Slider name="brilho" defaultValue={65} />`} />
      </Section>

      <Section title="Com React Hook Form">
        <Code code={`import { Controller, useForm } from "react-hook-form";\nimport { Button, Field, Input, Select } from "relevo-ui";\n\nexport function ProfileForm({ plans, onSave }) {\n  const { register, control, handleSubmit, formState } = useForm();\n\n  return (\n    <form onSubmit={handleSubmit(onSave)}>\n      <Field label="Nome" error={formState.errors.name?.message}>\n        <Input {...register("name", { required: "Digite o seu nome." })} />\n      </Field>\n      <Controller\n        name="plan"\n        control={control}\n        render={({ field }) => (\n          <Field label="Plano">\n            <Select options={plans} value={field.value} onValueChange={field.onChange} />\n          </Field>\n        )}\n      />\n      <Button type="submit" variant="primary">Salvar perfil</Button>\n    </form>\n  );\n}`} />
      </Section>

      <Section title="Links que parecem botões">
        <Code code={`import Link from "next/link";\nimport { buttonClass } from "relevo-ui";\n\n<Link href="/planos" className={buttonClass({ variant: "primary", size: "lg" })}>\n  Ver planos\n</Link>`} />
      </Section>

      <Section title="Ajustar uma peça">
        <p className="measure">{rich("Todo componente aceita `className` e `style`. Para mudar um valor em um trecho inteiro, troque a variável CSS em volta dele.")}</p>
        <Code code={`<div style={{ "--rv-radius-control": "6px" } as React.CSSProperties}>\n  <Button>Cantos retos só aqui</Button>\n</div>`} />
      </Section>
    </article>
  );
}

const tokens = [
  ["surface", "Material de tudo"], ["surface-hi", "Face iluminada"], ["surface-lo", "Face na sombra"], ["well", "Áreas escavadas"],
  ["ink", "Texto"], ["ink-soft", "Texto de apoio"], ["primary", "Ação e estado ativo"], ["primary-ink", "Destaque em texto"],
  ["focus", "Anel de foco"], ["success", "Sucesso"], ["warning", "Atenção"], ["danger", "Erro"], ["info", "Informação"],
] as const;

export function Foundations() {
  const [depth, setDepth] = useState(1);
  const [values, setValues] = useState<Record<string, string>>({});
  useEffect(() => {
    const el = document.querySelector("[data-rv-theme]")!;
    const read = () => {
      const s = getComputedStyle(el);
      setValues(Object.fromEntries(tokens.map(([t]) => [t, s.getPropertyValue(`--rv-${t}`).trim()])));
    };
    read();
    const mo = new MutationObserver(read);
    mo.observe(el, { attributes: true, attributeFilter: ["data-rv-theme"] });
    return () => mo.disconnect();
  }, []);
  return (
    <article>
      <header className="head">
        <h1>Fundamentos</h1>
        <p className="lede">Tudo é feito do mesmo material e iluminado por uma única luz, no alto à esquerda. É isso que faz peças diferentes parecerem parte do mesmo objeto.</p>
      </header>

      <Section title="Uma luz, três estados">
        <div className="stage">
          <Scoped depth={depth} />
        </div>
        <ul className="list">
          <li><strong>Em relevo</strong> é o que dá para acionar ou o que contém algo: botões, cartões, menus.</li>
          <li><strong>Plano</strong> é o fundo. Quanto mais área plana, mais o relevo aparece.</li>
          <li><strong>Escavado</strong> é o que recebe algo: campos de texto, trilhos e teclas pressionadas.</li>
        </ul>
        <Field label="Intensidade do relevo" hint={`<RelevoProvider depth={${depth}}>`} style={{ maxWidth: 420 }}>
          <Slider min={0} max={1.6} step={0.1} value={depth} onValueChange={setDepth} showValue format={(v) => v.toLocaleString("pt-BR")} />
        </Field>
      </Section>

      <Section title="Altura">
        <p className="measure">Cinco níveis. A altura diz quão perto da pessoa a peça está, não quão importante ela é.</p>
        <div className="levels">
          {([[1, "Chips, itens de lista"], [2, "Botões, campos de escolha, cartões"], [3, "Cartões em destaque, botão sob o cursor"], [4, "Knob, dock, cartão levantado"], [5, "Menus e listas abertas"]] as const).map(([n, t]) => (
            <div key={n}><Surface level={n}>{n}</Surface><span>{t}</span></div>
          ))}
        </div>
      </Section>

      <Section title="Cor">
        <p className="measure">Uma cor de material, uma cor de ação. A cor de ação também é luz: só acende no que está ativo ou pede o próximo passo. Troque o tema no topo para ver os valores mudarem.</p>
        <div className="tokens">
          {tokens.map(([t, d]) => (
            <div key={t}><Surface level={2} style={{ background: `var(--rv-${t})` }} /><div><strong>{d}</strong><code>--rv-{t}</code><span>{values[t] ?? ""}</span></div></div>
          ))}
        </div>
      </Section>

      <Section title="Tipografia">
        <div className="types">
          {[["display", "Display", "40 a 64 px"], ["2xl", "Título de página", "32 px"], ["xl", "Título de seção", "24 px"], ["lg", "Título de cartão", "18 px"], ["md", "Texto corrido", "16 px"], ["sm", "Apoio e rótulos", "14 px"], ["xs", "Selos e notas", "13 px"]].map(([k, n, s]) => (
            <div key={k}><span style={{ fontSize: `var(--rv-text-${k})`, fontWeight: ["md", "sm", "xs"].includes(k!) ? 400 : 700, lineHeight: 1.15, letterSpacing: k === "display" ? "-0.035em" : undefined }}>{n}</span><code>--rv-text-{k}</code><span>{s}</span></div>
          ))}
        </div>
      </Section>

      <Section title="Espaço">
        <div className="spaces">
          {[4, 8, 12, 16, 24, 32, 48, 64].map((n, i) => <div key={n}><Surface level={1} radius="none" style={{ width: n, height: 34, borderRadius: Math.min(6, n / 2), background: "var(--rv-fill-primary)" }} /><code>--rv-space-{i + 1}</code><span>{n} px</span></div>)}
        </div>
      </Section>

      <Section title="Movimento">
        <p className="measure">Nada se mexe sozinho: o movimento responde a uma ação e mostra o que mudou. Passe o cursor, clique e troque as opções abaixo.</p>
        <MotionDemo />
        <ul className="list">
          <li><strong>Teclas</strong> descem rápido e voltam devagar, como uma mola.</li>
          <li><strong>Peças deslizantes</strong> esticam no sentido do movimento e assentam no destino.</li>
          <li><strong>Janelas e avisos</strong> entram com calma e saem mais rápido, porque a decisão já foi tomada.</li>
          <li><strong>Ao carregar a página</strong>, tudo já aparece no lugar.</li>
        </ul>
        <p className="measure">{rich("Ajuste o ritmo com duas variáveis. Se o sistema pedir menos movimento, as animações são desligadas.")}</p>
        <Code code={`<RelevoProvider style={{ "--rv-speed": "120ms", "--rv-speed-slow": "240ms" } as React.CSSProperties}>\n  <App />\n</RelevoProvider>`} />
      </Section>

      <Section title="Cantos">
        <p className="measure">O arredondamento faz parte da personalidade do tema: cápsulas na Porcelana, cantos macios na Névoa e no Ônix, bem redondos no Mochi.</p>
        <div className="levels three">
          {(["small", "control", "card"] as const).map((r) => <div key={r}><Surface level={3} radius={r} /><code>--rv-radius-{r}</code></div>)}
        </div>
      </Section>
    </article>
  );
}

function MotionDemo() {
  const [step, setStep] = useState(1);
  const last = 3;
  return (
    <div className="stage motion">
      <SegmentedControl aria-label="Período" options={[{ value: "d", label: "Dia" }, { value: "s", label: "Semana" }, { value: "m", label: "Mês" }, { value: "a", label: "Ano" }]} />
      <Stepper steps={[{ label: "Carrinho" }, { label: "Entrega" }, { label: "Revisão" }]} active={step} />
      <div className="row">
        <Button disabled={step === 0} onClick={() => setStep(step - 1)}>Voltar</Button>
        <Button variant="primary" disabled={step === last} onClick={() => setStep(step + 1)}>Avançar</Button>
      </div>
    </div>
  );
}

/** As variáveis de sombra são recalculadas em cada provider, por isso o exemplo de profundidade usa um só dele. */
function Scoped({ depth }: { depth: number }) {
  const theme = useDocsTheme();
  return (
    <RelevoProvider theme={theme} depth={depth} page={false} className="light-row">
      <figure><Surface level={4} /><figcaption>Em relevo</figcaption></figure>
      <figure><Surface variant="flat" /><figcaption>Plano</figcaption></figure>
      <figure><Surface variant="pressed" level={4} /><figcaption>Escavado</figcaption></figure>
    </RelevoProvider>
  );
}
function useDocsTheme() {
  const [t, set] = useState<ThemeName>("porcelana");
  useEffect(() => {
    const el = document.querySelector("[data-rv-theme]")!;
    const read = () => set(el.getAttribute("data-rv-theme") as ThemeName);
    read();
    const mo = new MutationObserver(read);
    mo.observe(el, { attributes: true, attributeFilter: ["data-rv-theme"] });
    return () => mo.disconnect();
  }, []);
  return t;
}

const starts = [
  { name: "Lavanda", surface: "#e9e6f0", primary: "#7a5bd0" },
  { name: "Areia", surface: "#ece4d6", primary: "#d9673a" },
  { name: "Grafite", surface: "#2b2d31", primary: "#f2c14e" },
  { name: "Oceano", surface: "#12303f", primary: "#4fd1c5" },
];

function ThemeSample() {
  return (
    <>
      <Card level={3}>
        <CardHeader icon={<Sparkles />} title="Assinatura anual" description="Renova em 12 de março" action={<Badge tone="success" dot>Ativa</Badge>} />
        <Slider aria-label="Uso" defaultValue={60} />
        <SegmentedControl aria-label="Ciclo" fullWidth options={[{ value: "m", label: "Mensal" }, { value: "a", label: "Anual" }]} defaultValue="a" />
        <Checkbox label="Avisar antes de renovar" defaultChecked />
        <Switch side="end" label="Renovação automática" defaultChecked />
        <Stack direction="row" gap={3} wrap><Button variant="primary">Renovar agora</Button><Button>Ver recibos</Button></Stack>
      </Card>
      <Stack align="center" gap={5}><Knob aria-label="Nível" defaultValue={60} size={170} /><Progress aria-label="Progresso" value={60} /></Stack>
    </>
  );
}

function FinishSample() {
  return (
    <>
      <Button variant="primary">Continuar</Button>
      <Button>Voltar</Button>
      <Switch aria-label="Exemplo" defaultChecked />
      <Badge tone="success" dot>No ar</Badge>
      <Knob aria-label="Exemplo" defaultValue={60} size={130} />
    </>
  );
}

export function Themes() {
  const docsTheme = useDocsTheme();
  const [surface, setSurface] = useState("#e9e6f0");
  const [primary, setPrimary] = useState("#7a5bd0");
  const [radius, setRadius] = useState<string>("14px");
  const [depth, setDepth] = useState(1);
  const [shaded, setShaded] = useState(true);
  const theme = createTheme({ surface, primary, radiusControl: radius, radiusCard: radius === "4px" ? "8px" : radius === "14px" ? "20px" : "28px" });
  const checks = [
    ["Texto", contrast(theme.ink, theme.surface), 4.5],
    ["Texto de apoio", contrast(theme.inkSoft, theme.well), 4.5],
    ["Botão principal", contrast(theme.onPrimary, theme.primary), 4.5],
    ["Foco", contrast(theme.focus, theme.surface), 3],
  ] as const;
  const code = `import { createTheme, RelevoProvider } from "relevo-ui";\n\nconst theme = createTheme({\n  surface: "${surface}",\n  primary: "${primary}",\n  radiusControl: "${theme.radiusControl}",\n  radiusCard: "${theme.radiusCard}",\n});\n\n<RelevoProvider theme={theme}${depth !== 1 ? ` depth={${depth}}` : ""}${shaded ? "" : " gradient={false}"}>\n  <App />\n</RelevoProvider>`;
  return (
    <article>
      <header className="head">
        <h1>Temas</h1>
        <p className="lede">Quatro prontos, três claros e um escuro, e quantos você quiser criar. Duas cores bastam: luz, sombra, texto e foco são calculados.</p>
      </header>

      <Section title="Crie o seu">
        <div className="maker">
          <div className="maker-form">
            <div className="row">{starts.map((s) => <Button key={s.name} size="sm" onClick={() => { setSurface(s.surface); setPrimary(s.primary); }}>{s.name}</Button>)}</div>
            <label className="swatch"><input id="tema-material" type="color" value={surface} onChange={(e) => setSurface(e.target.value)} /><span><strong>Material</strong><code>{surface}</code></span></label>
            <label className="swatch"><input id="tema-acao" type="color" value={primary} onChange={(e) => setPrimary(e.target.value)} /><span><strong>Ação</strong><code>{primary}</code></span></label>
            <SegmentedControl aria-label="Cantos" fullWidth value={radius} onValueChange={setRadius} options={[{ value: "4px", label: "Retos" }, { value: "14px", label: "Macios" }, { value: "999px", label: "Cápsula" }]} />
            <Field label="Relevo"><Slider min={0} max={1.6} step={0.1} value={depth} onValueChange={setDepth} showValue format={(v) => v.toLocaleString("pt-BR")} /></Field>
            <Switch side="end" label="Degradê nas peças" checked={shaded} onChange={(e) => setShaded(e.target.checked)} />
            <ul className="checks">{checks.map(([n, r, min]) => <li key={n}><span>{n}</span><Badge tone={r >= min ? "success" : "danger"}>{r.toLocaleString("pt-BR", { maximumFractionDigits: 1 })}:1</Badge></li>)}</ul>
          </div>
          <RelevoProvider theme={theme} depth={depth} gradient={shaded} page={false} className="maker-view" style={{ background: theme.backdrop }}><ThemeSample /></RelevoProvider>
        </div>
        <Code label="theme.tsx" code={code} />
      </Section>

      <Section title="Temas prontos">
        {(["porcelana", "nevoa", "mochi", "onix"] as const).map((n) => (
          <div key={n} className="ready">
            <div><h3>{{ porcelana: "Porcelana", nevoa: "Névoa", mochi: "Mochi", onix: "Ônix" }[n]}</h3><p>{{ porcelana: "Cerâmica clara e quente, com brilho menta e cantos em cápsula.", nevoa: "Branco azulado e tinta profunda. O mais neutro para produtos de trabalho.", mochi: "Rosa-chiclete macio, letra redondinha e um rostinho no interruptor, que dorme desligado e acorda ligado.", onix: "Grafite neutro com luz ciano, como o visor de um aparelho de som." }[n]}</p><code>theme="{n}"</code></div>
            <RelevoProvider theme={n} page={false} className="maker-view" style={{ background: themes[n].backdrop }}><ThemeSample /></RelevoProvider>
          </div>
        ))}
      </Section>

      <Section title="Com ou sem degradê">
        <p className="measure">{rich("Por padrão, cada peça clareia de leve onde a luz bate. Com `gradient={false}`, a face fica com uma cor só, e o volume vem apenas da borda e da sombra. O botão Degradê, no topo, muda a documentação inteira.")}</p>
        <div className="pair">
          {[true, false].map((g) => (
            <figure key={String(g)}>
              <RelevoProvider theme={docsTheme} gradient={g} page={false} className="stage"><FinishSample /></RelevoProvider>
              <figcaption>{g ? "Com degradê" : "Sem degradê"}</figcaption>
            </figure>
          ))}
        </div>
        <Code code={`<RelevoProvider gradient={false}>\n  <App />\n</RelevoProvider>\n\n// Só em uma peça, ou em um trecho\n<Card data-rv-finish="solid">…</Card>`} />
      </Section>

      <Section title="Seguir o sistema">
        <p className="measure">{rich("`theme=\"auto\"` usa Porcelana no modo claro e Ônix no escuro, sem piscar ao carregar: a troca acontece no CSS.")}</p>
        <Code code={`<RelevoProvider theme="auto">\n  <App />\n</RelevoProvider>`} />
      </Section>

      <Section title="Mudar só um valor">
        <p className="measure">{rich("Parta de um tema com `base` e troque o que precisar.")}</p>
        <Code code={`const theme = createTheme({ base: "nevoa", primary: "#0f766e", radiusControl: "8px" });`} />
      </Section>
    </article>
  );
}

export function Accessibility() {
  return (
    <article>
      <header className="head">
        <h1>Acessibilidade</h1>
        <p className="lede">Interfaces em relevo costumam falhar por falta de contraste. Aqui o volume é um reforço: nenhuma informação depende só da sombra.</p>
      </header>
      <Section title="O que já vem resolvido">
        <ul className="list">
          <li><strong>Contraste de texto</strong> de pelo menos 4,5:1 nos quatro temas, verificado por testes a cada build.</li>
          <li><strong>Foco visível</strong> com um anel de pelo menos 3:1 em toda peça que recebe teclado.</li>
          <li><strong>Teclado</strong> completo, inclusive no Knob, no calendário e nos menus.</li>
          <li><strong>Movimento reduzido</strong> respeitado: as animações somem quando o sistema pede.</li>
          <li><strong>Alto contraste do Windows</strong> com contornos e estados nas cores do sistema.</li>
          <li><strong>Idioma</strong> dos textos internos em português, com inglês pronto em <code>labelsEn</code>.</li>
        </ul>
      </Section>
      <Section title="Contornos nítidos">
        <p className="measure">{rich("No visual padrão, a borda dos controles é suave e fica abaixo de 3:1. Com `contrast=\"more\"`, cada controle ganha um contorno forte. Isso também liga sozinho para quem pede mais contraste no sistema. Em serviços públicos ou de uso essencial, deixe sempre ligado.")}</p>
        <ContrastDemo />
        <Code code={`<RelevoProvider contrast="more">\n  <App />\n</RelevoProvider>`} />
      </Section>
      <Section title="O que fica com você">
        <ul className="list">
          <li>Dê um rótulo a cada campo, com <code>Field</code> ou <code>aria-label</code>.</li>
          <li>Mantenha a ordem dos títulos com <code>level</code>, mesmo quando mudar o <code>size</code>.</li>
          <li>Não comunique um estado só pela cor: escreva “Atrasada”, não apenas pinte de vermelho.</li>
          <li>Ao criar um tema com cores próprias, confira os números no criador de temas.</li>
        </ul>
      </Section>
    </article>
  );
}

function ContrastDemo() {
  const theme = useDocsTheme();
  return (
    <RelevoProvider theme={theme} contrast="more" page={false} className="stage">
      <Button variant="primary">Continuar</Button>
      <Button>Voltar</Button>
      <Switch label="Avisos" defaultChecked />
      <Checkbox label="Lembrar de mim" />
    </RelevoProvider>
  );
}

const mods = import.meta.glob<{ default: ComponentType }>("./examples/*.tsx", { eager: true });
const raws = import.meta.glob<string>("./examples/*.tsx", { eager: true, query: "?raw", import: "default" });
const about: Record<string, string> = {
  acesso: "Tema Ônix. Entrar, criar conta com força da senha, recuperar acesso e confirmar com código. Nada é enviado: as respostas do servidor são simuladas.",
  casa: "Tema Névoa. Mostra Knob, Slider, Switch, Dock e estados de reprodução.",
  faturas: "Tema Porcelana. Busca, filtros, paginação, criação em Dialog e aviso de confirmação, tudo funcionando com dados de exemplo.",
  cadastro: "Tema Mochi. Etapas, validação com mensagens e escolha de data.",
};

export function Examples() {
  return (
    <article>
      <header className="head">
        <h1>Exemplos</h1>
        <p className="lede">Quatro telas completas, para usar como ponto de partida. Copie o arquivo inteiro: só depende de relevo-ui e lucide-react.</p>
      </header>
      {["acesso", "casa", "faturas", "cadastro"].map((id) => {
        const [first, ...rest] = raws[`./examples/${id}.tsx`]!.split("\n");
        const Demo = mods[`./examples/${id}.tsx`]!.default;
        return (
          <Section key={id} title={first!.slice(3)}>
            <p className="measure">{about[id]}</p>
            <div className="screen"><Demo /></div>
            <details className="source"><summary>Ver o código</summary><Code code={rest.join("\n").trim()} /></details>
          </Section>
        );
      })}
    </article>
  );
}
