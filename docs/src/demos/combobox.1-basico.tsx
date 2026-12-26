// Buscar e escolher, com grupos
import { Combobox, Field, type ComboboxOption } from "relevo-ui";

const cities: ComboboxOption[] = [
  { value: "ssa", label: "Salvador", description: "Bahia", group: "Nordeste" },
  { value: "rec", label: "Recife", description: "Pernambuco", group: "Nordeste" },
  { value: "for", label: "Fortaleza", description: "Ceará", group: "Nordeste" },
  { value: "sao", label: "São Paulo", description: "São Paulo", group: "Sudeste", keywords: "sampa" },
  { value: "bhz", label: "Belo Horizonte", description: "Minas Gerais", group: "Sudeste", keywords: "bh" },
  { value: "vix", label: "Vitória", description: "Espírito Santo", group: "Sudeste" },
  { value: "cwb", label: "Curitiba", description: "Paraná", group: "Sul" },
  { value: "fln", label: "Florianópolis", description: "Santa Catarina", group: "Sul", keywords: "floripa" },
];

export default function Demo() {
  return (
    <Field label="Cidade de partida" hint="Digite sem se preocupar com acentos. “Floripa” e “BH” também funcionam." style={{ width: "min(340px, 100%)" }}>
      <Combobox options={cities} placeholder="Para onde vamos?" name="cidade" />
    </Field>
  );
}
