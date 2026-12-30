// Documento obrigatório e seleção controlada
import { useState } from "react";
import { Button, Field, Stack, Upload } from "relevo-ui";

export default function Demo() {
  const [files, setFiles] = useState<File[]>([]);
  return (
    <Stack style={{ width: "min(100%, 420px)" }}>
      <Field label="Comprovante" required>
        <Upload name="comprovante" accept=".pdf" maxSize={2 * 1024 * 1024} value={files} onValueChange={setFiles} />
      </Field>
      <Button disabled={!files.length} onClick={() => setFiles([])}>Limpar seleção</Button>
    </Stack>
  );
}
