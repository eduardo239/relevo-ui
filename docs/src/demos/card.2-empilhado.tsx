// Empilhado e interativo
import { Card, CardHeader, Text } from "relevo-ui";
import { Images, NotebookPen } from "lucide-react";

export default function Demo() {
  return (
    <>
      <Card stacked style={{ width: 260 }}>
        <CardHeader icon={<Images />} title="Viagem ao Jalapão" description="48 fotos" />
        <Text size="sm" tone="soft">Atualizado ontem</Text>
      </Card>
      <Card interactive style={{ width: 260 }}>
        <CardHeader icon={<NotebookPen />} title="Diário de bordo" description="12 páginas" />
        <Text size="sm" tone="soft">Passe o cursor para levantar</Text>
      </Card>
    </>
  );
}
