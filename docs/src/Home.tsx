import { useState } from "react";
import { Alert, Avatar, Badge, Button, buttonClass, Calendar, Chip, Dock, IconButton, Input, Knob, Progress, ProgressRing, SegmentedControl, Select, Slider, Surface, Switch } from "relevo-ui";
import { Bell, Heart, House, Pause, Play, Search, SkipBack, SkipForward, User } from "lucide-react";
import { Code } from "./ui";
import { groups, pages } from "./pages";
import { summaries } from "./ComponentView";

const colors = [["Principal", "--rv-fill-primary"], ["Superfície", "--rv-fill"], ["Escavado", "--rv-well"], ["Alerta", "--rv-warning"], ["Erro", "--rv-danger"]] as const;

function Board() {
  const [play, setPlay] = useState(true);
  const [vol, setVol] = useState(64);
  return (
    <div className="board" aria-label="Amostra de componentes em funcionamento">
      <div className="b-knob"><Knob aria-label="Volume" size={216} value={vol} onValueChange={setVol}>{vol}<small>volume</small></Knob></div>
      <div className="b-player">
        <IconButton aria-label="Faixa anterior" round><SkipBack /></IconButton>
        <IconButton aria-label={play ? "Pausar" : "Tocar"} round size="lg" variant="primary" onClick={() => setPlay(!play)}>{play ? <Pause /> : <Play />}</IconButton>
        <IconButton aria-label="Próxima faixa" round><SkipForward /></IconButton>
      </div>
      <div className="b-levels" aria-hidden="true">
        {[1, 2, 3, 4, 5].map((n) => <span key={n}>Nível {n}</span>)}
      </div>
      <div className="b-colors">
        {colors.map(([n, v]) => <figure key={n}><Surface level={3} style={{ background: `var(${v})` }} /><figcaption>{n}</figcaption></figure>)}
      </div>
      <div className="b-cal"><Surface level={3} padding={4}><Calendar defaultValue={new Date()} /></Surface></div>
      <div className="b-form">
        <Input type="search" aria-label="Buscar" placeholder="Buscar faturas" endIcon={<Search />} />
        <Select aria-label="Plano" defaultValue="time" options={[{ value: "solo", label: "Plano Solo" }, { value: "time", label: "Plano Time" }, { value: "empresa", label: "Plano Empresa" }]} />
        <Slider aria-label="Brilho" value={vol} onValueChange={setVol} />
        <div className="row"><Switch aria-label="Wi-Fi" defaultChecked /><Switch aria-label="Bluetooth" /><IconButton aria-label="Favorito" pressed><Heart /></IconButton><Avatar name="Marina Duarte" status="online" /></div>
      </div>
      <div className="b-actions">
        <Button variant="primary">Ação principal</Button>
        <Button>Secundária</Button>
        <Button disabled>Indisponível</Button>
      </div>
      <div className="b-tabs">
        <SegmentedControl aria-label="Seção" options={[{ value: "a", label: "Geral" }, { value: "b", label: "Cobrança" }, { value: "c", label: "Equipe" }]} />
        <div className="row"><Chip selected>Pagas</Chip><Chip>Atrasadas</Chip><Badge tone="success" dot>No ar</Badge></div>
      </div>
      <div className="b-alerts">
        <Alert tone="success" title="Pagamento confirmado" />
        <Alert tone="warning" title="Cartão vence este mês" />
        <Alert tone="danger" title="Não foi possível salvar" />
      </div>
      <div className="b-ring"><ProgressRing aria-label="Volume em porcentagem" value={vol} size={132} /></div>
      <div className="b-dock">
        <Dock aria-label="Exemplo de navegação" items={[{ value: "a", label: "Início", icon: <House /> }, { value: "b", label: "Busca", icon: <Search /> }, { value: "c", label: "Avisos", icon: <Bell />, badge: 2 }, { value: "d", label: "Perfil", icon: <User /> }]} />
        <Progress aria-label="Envio" value={vol} />
      </div>
    </div>
  );
}

export function Home() {
  return (
    <article className="home">
      <header className="hero">
        <h1>Relevo</h1>
        <div>
          <p className="lede">Componentes React com volume: saltam da tela, afundam ao toque e acendem quando estão ativos.</p>
          <div className="row">
            <a className={buttonClass({ variant: "primary", size: "lg" })} href="#como-usar">Começar a usar</a>
            <a className={buttonClass({ size: "lg" })} href="#exemplos">Ver exemplos</a>
          </div>
        </div>
      </header>
      <Board />
      <section className="sec">
        <h2>Para começar</h2>
        <Code label="Terminal" code="npm install relevo-ui" plain />
        <Code label="App.tsx" code={`import "relevo-ui/styles.css";\nimport { Button, RelevoProvider } from "relevo-ui";\n\nexport default function App() {\n  return (\n    <RelevoProvider theme="porcelana">\n      <Button variant="primary">Salvar alterações</Button>\n    </RelevoProvider>\n  );\n}`} />
      </section>
      <section className="sec">
        <h2>Componentes</h2>
        <Catalog />
      </section>
    </article>
  );
}

export function Catalog({ as: H = "h3" }: { as?: "h2" | "h3" }) {
  return (
    <div className="catalog">
      {groups.map((g) => (
        <div key={g}>
          <H>{g}</H>
          <ul>
            {pages.filter((p) => p.group === g).map((p) => (
              <li key={p.id}><a href={`#${p.id}`}><strong>{p.title}</strong><span>{(summaries[p.api[0]!] ?? "").split(/[.:;]/)[0]!.replaceAll("`", "")}</span></a></li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
