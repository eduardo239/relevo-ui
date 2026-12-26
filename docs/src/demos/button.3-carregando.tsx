// Carregando
import { useState } from "react";
import { Button } from "relevo-ui";

export default function Demo() {
  const [saving, setSaving] = useState(false);

  function save() {
    setSaving(true);
    setTimeout(() => setSaving(false), 1800);
  }

  return (
    <Button variant="primary" loading={saving} onClick={save}>
      Salvar alterações
    </Button>
  );
}
