// Escala tipográfica
import { Heading, Stack, Text } from "relevo-ui";

export default function Demo() {
  return (
    <Stack gap={3}>
      <Heading level={3} size="display">Display</Heading>
      <Heading level={3} size="xl">Título de página</Heading>
      <Heading level={3} size="lg">Título de seção</Heading>
      <Heading level={3} size="md">Título de cartão</Heading>
      <Text>Texto corrido, para leitura.</Text>
      <Text size="sm" tone="soft">Texto de apoio, em tom suave.</Text>
      <Text size="sm" tone="danger">Texto que pede atenção.</Text>
    </Stack>
  );
}
