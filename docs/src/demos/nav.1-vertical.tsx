// Lateral, inteira ou só com ícones
import { useState } from "react";
import { Nav, NavGroup, NavLink, NavSection, Stack, Surface, Switch } from "relevo-ui";
import { BarChart3, House, Package, Settings2, ShoppingBag, Users } from "lucide-react";

export default function Demo() {
  const [slim, setSlim] = useState(false);
  const [page, setPage] = useState("#pedidos");

  return (
    <Stack gap={5}>
      <Surface padding={3} level={3} style={{ width: slim ? "max-content" : 270 }}>
        <Nav
          aria-label="Loja"
          collapsed={slim}
          current={page}
          onClick={(e) => {
            // Em um app, o roteador cuida disto; aqui só marcamos o item.
            const link = (e.target as HTMLElement).closest("a");
            if (!link) return;
            e.preventDefault();
            setPage(link.getAttribute("href")!);
          }}
        >
          <NavLink href="#painel" icon={<House />}>Painel</NavLink>
          <NavLink href="#pedidos" icon={<ShoppingBag />} badge={8}>Pedidos</NavLink>
          <NavGroup label="Catálogo" icon={<Package />}>
            <NavLink href="#produtos">Produtos</NavLink>
            <NavLink href="#categorias">Categorias</NavLink>
            <NavLink href="#estoque">Estoque</NavLink>
          </NavGroup>
          <NavSection title="Gestão">
            <NavLink href="#clientes" icon={<Users />}>Clientes</NavLink>
            <NavLink href="#relatorios" icon={<BarChart3 />}>Relatórios</NavLink>
            <NavLink href="#ajustes" icon={<Settings2 />}>Ajustes</NavLink>
          </NavSection>
        </Nav>
      </Surface>
      <Switch label="Só ícones" checked={slim} onChange={(e) => setSlim(e.target.checked)} />
    </Stack>
  );
}
