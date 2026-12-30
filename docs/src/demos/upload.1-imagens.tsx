// Galeria com pré-visualização
import { Field, Upload } from "relevo-ui";

export default function Demo() {
  return (
    <Field label="Fotos do imóvel" hint="Clique em uma miniatura para ampliar." style={{ width: "min(100%, 480px)" }}>
      <Upload name="fotos" multiple accept="image/jpeg,image/png,image/webp" maxFiles={4} maxSize={5 * 1024 * 1024} />
    </Field>
  );
}
