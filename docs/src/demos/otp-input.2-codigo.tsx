// Código por mensagem, em dois blocos
import { Button, Field, OTPInput, Stack } from "relevo-ui";

export default function Demo() {
  return (
    <Stack gap={5} align="start">
      <Field label="Código de verificação" hint="Enviado para o número com final 42. Você pode colar o código inteiro.">
        <OTPInput length={6} groups={[3, 3]} defaultValue="481" name="codigo" />
      </Field>
      <Button variant="ghost" size="sm">Enviar outro código</Button>
    </Stack>
  );
}
