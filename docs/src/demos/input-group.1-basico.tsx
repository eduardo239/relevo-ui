// Textos, seletor e botão
import { Button, Field, IconButton, Input, InputAddon, InputGroup, Select, Stack, useToast } from "relevo-ui";
import { Copy, Search } from "lucide-react";

export default function Demo() {
  const { toast } = useToast();
  return (
    <Stack gap={5} style={{ width: "min(440px, 100%)" }}>
      <Field label="Endereço da loja" hint="Só letras, números e hífen">
        <InputGroup>
          <InputAddon>loja.com/</InputAddon>
          <Input placeholder="sua-marca" />
        </InputGroup>
      </Field>
      <Field label="Valor da diária">
        <InputGroup>
          <Select aria-label="Moeda" defaultValue="brl" options={[{ value: "brl", label: "R$" }, { value: "usd", label: "US$" }, { value: "eur", label: "€" }]} />
          <Input inputMode="decimal" defaultValue="420,00" />
          <InputAddon>por noite</InputAddon>
        </InputGroup>
      </Field>
      <InputGroup aria-label="Busca">
        <InputAddon><Search aria-hidden="true" /></InputAddon>
        <Input type="search" aria-label="Buscar pedidos" placeholder="Buscar pedidos" />
        <Button variant="primary">Buscar</Button>
      </InputGroup>
      <Field label="Link do convite">
        <InputGroup>
          <Input readOnly value="https://exemplo.com.br/c/7K2R" />
          <IconButton aria-label="Copiar link" onClick={() => navigator.clipboard?.writeText("https://exemplo.com.br/c/7K2R").then(() => toast({ title: "Link copiado" }), () => {})}><Copy /></IconButton>
        </InputGroup>
      </Field>
    </Stack>
  );
}
