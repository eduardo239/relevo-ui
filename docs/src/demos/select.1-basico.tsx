// Lista de opções
import { Field, Select } from "relevo-ui";

const plans = [
  { value: "solo", label: "Solo", description: "1 pessoa, 3 projetos" },
  { value: "time", label: "Time", description: "Até 10 pessoas" },
  { value: "empresa", label: "Empresa", description: "Pessoas ilimitadas" },
  { value: "legado", label: "Legado", description: "Não aceita novas contas", disabled: true },
];

export default function Demo() {
  return (
    <>
      <Field label="Plano" style={{ width: 260 }}>
        <Select options={plans} defaultValue="time" name="plano" />
      </Field>
      <Field label="Estado" error="Escolha um estado." style={{ width: 220 }}>
        <Select
          placeholder="Selecione"
          options={["Bahia", "Ceará", "Minas Gerais", "Paraná", "Pernambuco", "São Paulo"].map((e) => ({ value: e, label: e }))}
        />
      </Field>
    </>
  );
}
