// Com rótulo, ajuda e erro
import { useState } from "react";
import { Field, Input, Stack } from "relevo-ui";
import { Mail } from "lucide-react";

export default function Demo() {
  const [email, setEmail] = useState("marina@estudio");
  const invalid = email !== "" && !/^\S+@\S+\.\S+$/.test(email);

  return (
    <Stack style={{ width: "min(360px, 100%)" }} gap={5}>
      <Field label="E-mail" required error={invalid && "Falta o domínio completo, como estudio.com.br."}>
        <Input type="email" startIcon={<Mail />} value={email} onChange={(e) => setEmail(e.target.value)} />
      </Field>
      <Field label="Senha" hint="Use pelo menos 8 caracteres.">
        <Input type="password" autoComplete="new-password" />
      </Field>
    </Stack>
  );
}
