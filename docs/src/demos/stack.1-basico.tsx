// Empilhar e separar
import { Button, Divider, Stack, Text } from "relevo-ui";

export default function Demo() {
  return (
    <Stack style={{ width: "min(320px, 100%)" }}>
      <Button variant="primary" fullWidth>Entrar com e-mail</Button>
      <Divider label="ou" />
      <Stack direction="row" gap={3}>
        <Button fullWidth>Criar conta</Button>
        <Button fullWidth>Ver planos</Button>
      </Stack>
      <Text size="sm" tone="soft">Não pedimos cartão para começar.</Text>
    </Stack>
  );
}
