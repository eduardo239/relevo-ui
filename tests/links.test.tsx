import { render, screen } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { expect, it, vi } from "vitest";
import { Breadcrumbs, Link, List, ListItem, MediaCard, Nav, NavLink } from "relevo-ui";

it("descarta o protocolo javascript antes de renderizar ou chamar o roteador", () => {
  const href = " \tJaVa\nScRiPt:";
  const renderLink = vi.fn(() => null);
  const tree = <>
    <Link href={href} renderLink={renderLink}>Guia</Link>
    <Nav aria-label="Menu" renderLink={renderLink}><NavLink href={href}>Início</NavLink></Nav>
    <List><ListItem href={href} title="Contrato" renderLink={renderLink} /></List>
    <MediaCard href={href} media={null} title="Foto" renderLink={renderLink} />
    <Breadcrumbs items={[{ label: "Raiz", href }, { label: "Aqui" }]} renderLink={renderLink} />
  </>;
  expect(renderToString(tree)).not.toContain("href=");
  const { container } = render(tree);
  expect(renderLink).not.toHaveBeenCalled();
  expect(container.querySelector("[href]")).toBeNull();
  for (const label of ["Guia", "Início", "Contrato", "Foto", "Raiz"]) expect(screen.getByText(label)).toBeTruthy();
});

it("preserva endereços de navegação e os atributos de links externos", () => {
  const destinations = ["/guia", "#topo", "mailto:contato@example.org", "tel:123", "https://example.org/?q=javascript:"];
  const { container } = render(<>
    {destinations.map((href) => <Link key={href} href={href}>{href}</Link>)}
    <Link external href="https://example.org" rel="nofollow OPENER noopener">Externo</Link>
  </>);
  expect(Array.from(container.querySelectorAll("a"), (a) => a.getAttribute("href"))).toEqual([...destinations, "https://example.org"]);
  const link = screen.getByRole("link", { name: /Externo/ });
  expect(link.getAttribute("target")).toBe("_blank");
  expect(link.getAttribute("rel")?.split(" ").sort()).toEqual(["nofollow", "noopener", "noreferrer"]);
});
