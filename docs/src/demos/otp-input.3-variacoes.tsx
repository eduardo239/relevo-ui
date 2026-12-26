// Letras, tamanhos e desabilitado
import { OTPInput, Stack } from "relevo-ui";

export default function Demo() {
  return (
    <Stack gap={5} align="center">
      <OTPInput size="sm" length={5} type="alphanumeric" aria-label="Código do convite" defaultValue="R7K2" />
      <OTPInput size="lg" aria-label="PIN do cofre" defaultValue="19" />
      <OTPInput aria-label="PIN bloqueado" mask defaultValue="1234" disabled />
    </Stack>
  );
}
