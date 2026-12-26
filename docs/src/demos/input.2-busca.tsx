// Busca e tamanhos
import { Input, Stack } from "relevo-ui";
import { Search } from "lucide-react";

export default function Demo() {
  return (
    <Stack style={{ width: "min(360px, 100%)" }}>
      <Input size="sm" aria-label="Cupom" placeholder="Cupom de desconto" />
      <Input type="search" aria-label="Buscar faturas" placeholder="Buscar faturas" endIcon={<Search />} />
      <Input size="lg" aria-label="Valor" placeholder="0,00" startIcon="R$" inputMode="decimal" />
    </Stack>
  );
}
