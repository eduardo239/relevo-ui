// Senha com força e regras
import { Field, Input, Stack } from "relevo-ui";
import { Lock } from "lucide-react";

export default function Demo() {
  return (
    <Stack gap={6} style={{ width: "min(460px, 100%)" }}>
      <Field label="Nova senha">
        <Input type="password" autoComplete="new-password" startIcon={<Lock />} strength rules defaultValue="girassol7" />
      </Field>
      <Field label="Senha do cofre" hint="Uma frase longa vale mais que símbolos.">
        <Input type="password" autoComplete="new-password" strength />
      </Field>
    </Stack>
  );
}
