// Horizontal, com e sem texto
import { Badge, Divider, Stack } from "relevo-ui";

export default function Demo() {
  return (
    <Stack gap={6} style={{ width: "min(440px, 100%)" }}>
      <Divider />
      <Divider label="ou" />
      <Divider label="Dados de entrega" labelAlign="start" />
      <Divider variant="line" label={<Badge tone="info">Hoje</Badge>} />
      <Divider variant="dashed" />
    </Stack>
  );
}
