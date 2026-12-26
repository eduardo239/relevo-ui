// Lista de ajustes
import { Divider, Stack, Switch } from "relevo-ui";

export default function Demo() {
  return (
    <Stack style={{ width: "min(340px, 100%)" }}>
      <Switch side="end" label="Modo silencioso" description="Das 22h às 7h" defaultChecked />
      <Divider />
      <Switch side="end" label="Luz de presença" />
      <Divider />
      <Switch side="end" label="Atualização automática" disabled defaultChecked />
    </Stack>
  );
}
