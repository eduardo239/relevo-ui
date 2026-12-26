// Conteúdo por tamanho de tela
import { Badge, Flex, Show } from "relevo-ui";

export default function Demo() {
  return (
    <Flex justify="center" gap={3} wrap="wrap">
      <Show below="sm"><Badge tone="info">Você está em uma tela estreita</Badge></Show>
      <Show above="sm"><Badge tone="success">Aparece a partir de 640 px</Badge></Show>
      <Show above="lg"><Badge tone="primary">Aparece a partir de 1200 px</Badge></Show>
    </Flex>
  );
}
