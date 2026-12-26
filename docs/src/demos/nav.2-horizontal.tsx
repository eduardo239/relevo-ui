// No topo, com painel
import { useState } from "react";
import { Button, Flex, Heading, Nav, NavGroup, NavLink, Surface } from "relevo-ui";

export default function Demo() {
  const [page, setPage] = useState("#planos");
  return (
    <Surface level={3} padding={3} style={{ width: "100%" }}>
      <Flex align="center" justify="between" gap={4} wrap="wrap">
        <Heading level={3} size="md" style={{ paddingLeft: 10 }}>Marola</Heading>
        <Nav
          aria-label="Site"
          orientation="horizontal"
          current={page}
          onClick={(e) => {
            const link = (e.target as HTMLElement).closest("a");
            if (!link) return;
            e.preventDefault();
            setPage(link.getAttribute("href")!);
          }}
        >
          <NavLink href="#inicio">Início</NavLink>
          <NavGroup label="Aulas">
            <NavLink href="#iniciante">Iniciante</NavLink>
            <NavLink href="#avancado">Avançado</NavLink>
            <NavLink href="#particular">Particular</NavLink>
          </NavGroup>
          <NavLink href="#planos">Planos</NavLink>
          <NavLink href="#contato">Contato</NavLink>
        </Nav>
        <Button variant="primary" size="sm">Agendar aula</Button>
      </Flex>
    </Surface>
  );
}
