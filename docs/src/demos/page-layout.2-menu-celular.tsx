// Menu em gaveta no celular
import { useState } from "react";
import { Button, Drawer, Flex, Heading, IconButton, PageLayout, Show, Stack, Surface } from "relevo-ui";
import { Menu } from "lucide-react";

const links = ["Início", "Projetos", "Equipe", "Ajustes"];

export default function Demo() {
  const [open, setOpen] = useState(false);
  const nav = (
    <Stack gap={2}>
      {links.map((l) => <Button key={l} variant="ghost" size="sm" style={{ justifyContent: "start" }} onClick={() => setOpen(false)}>{l}</Button>)}
    </Stack>
  );

  return (
    <PageLayout
      fill={false}
      mainAs="div"
      padding={0}
      sidebar={nav}
      sidebarWidth={180}
      stackedSidebar="hide"
      header={
        <Flex align="center" gap={3}>
          <Show below="md"><IconButton size="sm" aria-label="Abrir menu" onClick={() => setOpen(true)}><Menu /></IconButton></Show>
          <Heading level={3} size="md">Projetos</Heading>
        </Flex>
      }
    >
      <Surface variant="pressed" padding={8}>Diminua a janela: o menu dá lugar ao botão no topo.</Surface>
      <Drawer side="left" open={open} onClose={() => setOpen(false)} title="Menu">{nav}</Drawer>
    </PageLayout>
  );
}
