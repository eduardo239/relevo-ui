import { useEffect, useMemo, useState } from "react";
import { Drawer, IconButton, Input, RelevoProvider, SegmentedControl, Switch, type ThemeName } from "relevo-ui";
import { Menu as MenuIcon, Search } from "lucide-react";
import { Accessibility, Examples, Foundations, HowTo, Themes } from "./Guides";
import { Catalog, Home } from "./Home";
import { LayoutGuide } from "./LayoutGuide";
import { ComponentView } from "./ComponentView";
import { groups, pages } from "./pages";

const guides = [
  { id: "inicio", title: "Início", View: Home },
  { id: "como-usar", title: "Como usar", View: HowTo },
  { id: "fundamentos", title: "Fundamentos", View: Foundations },
  { id: "layout", title: "Layout", View: LayoutGuide },
  { id: "temas", title: "Temas", View: Themes },
  { id: "acessibilidade", title: "Acessibilidade", View: Accessibility },
  { id: "exemplos", title: "Exemplos", View: Examples },
  { id: "componentes", title: "Todos os componentes", View: () => <article><header className="head"><h1>Componentes</h1></header><Catalog as="h2" /></article> },
];

const current = () => (typeof location === "undefined" ? "" : location.hash.slice(1));
const KEY = "relevo-docs-theme";

function systemTheme(): ThemeName {
  if (typeof window === "undefined") return "porcelana";
  try {
    const saved = localStorage.getItem(KEY);
    if (saved === "porcelana" || saved === "nevoa" || saved === "mochi" || saved === "onix") return saved;
  } catch {
    /* sem armazenamento: segue o sistema */
  }
  const forced = document.documentElement.dataset.theme;
  return (forced ? forced === "dark" : matchMedia("(prefers-color-scheme: dark)").matches) ? "onix" : "porcelana";
}

const FINISH = "relevo-docs-degrade";
const savedGradient = () => {
  try {
    return typeof window === "undefined" || localStorage.getItem(FINISH) !== "nao";
  } catch {
    return true;
  }
};

const norm = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

function Nav({ route, onGo }: { route: string; onGo?: () => void }) {
  const [q, setQ] = useState("");
  const found = useMemo(() => pages.filter((p) => norm([p.title, p.group, ...p.api].join(" ")).includes(norm(q))), [q]);
  const link = (id: string, title: string) => <li key={id}><a href={`#${id}`} aria-current={route === id ? "page" : undefined} onClick={onGo}>{title}</a></li>;
  return (
    <nav className="nav" aria-label="Documentação">
      <Input type="search" size="sm" id={onGo ? "busca-gaveta" : "busca"} aria-label="Buscar componente" placeholder="Buscar componente" endIcon={<Search />} value={q} onChange={(e) => setQ(e.target.value)} />
      {!q && <ul>{guides.map((g) => link(g.id, g.title))}</ul>}
      {groups.map((g) => {
        const items = found.filter((p) => p.group === g);
        return items.length > 0 && <div key={g}><h2>{g}</h2><ul>{items.map((p) => link(p.id, p.title))}</ul></div>;
      })}
      {!found.length && <p className="soft">Nenhum componente com “{q}”.</p>}
    </nav>
  );
}

export function App() {
  const [route, setRoute] = useState(current() || "inicio");
  const [theme, setTheme] = useState<ThemeName>(systemTheme);
  const [gradient, setGradient] = useState(savedGradient);
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    const go = () => {
      setRoute(current() || "inicio");
      setMenu(false);
      window.scrollTo(0, 0);
    };
    addEventListener("hashchange", go);
    return () => removeEventListener("hashchange", go);
  }, []);

  const pick = (t: string) => {
    setTheme(t as ThemeName);
    try {
      localStorage.setItem(KEY, t);
    } catch {
      /* sem armazenamento: vale só nesta visita */
    }
  };

  const finish = (id: string) => (
    <Switch
      id={id}
      label="Degradê"
      checked={gradient}
      onChange={(e) => {
        setGradient(e.target.checked);
        try {
          localStorage.setItem(FINISH, e.target.checked ? "sim" : "nao");
        } catch {
          /* sem armazenamento: vale só nesta visita */
        }
      }}
    />
  );

  const page = pages.find((p) => p.id === route);
  const View = guides.find((g) => g.id === route)?.View ?? Home;

  return (
    <RelevoProvider theme={theme} gradient={gradient} className="docs">
      <header className="top">
        <IconButton className="burger" aria-label="Abrir navegação" onClick={() => setMenu(true)}><MenuIcon /></IconButton>
        <a className="brand" href="#inicio"><i aria-hidden="true" />Relevo</a>
        <span className="finish">{finish("degrade")}</span>
        <SegmentedControl aria-label="Tema da documentação" value={theme} onValueChange={pick} options={[{ value: "porcelana", label: "Porcelana" }, { value: "nevoa", label: "Névoa" }, { value: "mochi", label: "Mochi" }, { value: "onix", label: "Ônix" }]} />
      </header>
      <div className="frame">
        <aside><Nav route={page ? route : guides.some((g) => g.id === route) ? route : "inicio"} /></aside>
        <main key={route}>{page ? <ComponentView page={page} /> : <View />}</main>
      </div>
      <Drawer side="left" open={menu} onClose={() => setMenu(false)} title="Relevo"><div className="finish-in">{finish("degrade-gaveta")}</div><Nav route={route} onGo={() => setMenu(false)} /></Drawer>
    </RelevoProvider>
  );
}
