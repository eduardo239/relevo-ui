// Barra de ferramentas
import { Button, Chip, Flex, FlexItem, Input } from "relevo-ui";
import { Plus, Search } from "lucide-react";

export default function Demo() {
  return (
    <Flex align="center" gap={3} wrap="wrap">
      <FlexItem grow basis={220}>
        <Input type="search" aria-label="Buscar cliente" placeholder="Buscar cliente" endIcon={<Search />} />
      </FlexItem>
      <Chip selected>Ativos</Chip>
      <Chip>Arquivados</Chip>
      <Button variant="primary" startIcon={<Plus />}>Novo cliente</Button>
    </Flex>
  );
}
