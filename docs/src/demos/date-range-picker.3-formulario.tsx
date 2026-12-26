// Um mês, dentro de um formulário
import { Button, DateRangePicker, Field, Stack, useToast } from "relevo-ui";

export default function Demo() {
  const { toast } = useToast();
  return (
    <form
      style={{ width: "min(320px, 100%)" }}
      onSubmit={(e) => {
        e.preventDefault();
        const { inicio, fim } = Object.fromEntries(new FormData(e.currentTarget));
        toast(inicio ? { title: "Férias pedidas", description: `De ${inicio} a ${fim}` } : { title: "Escolha o período", tone: "warning" });
      }}
    >
      <Stack>
        <Field label="Férias" required>
          <DateRangePicker months={1} min={new Date()} startName="inicio" endName="fim" placeholder="Início e fim" />
        </Field>
        <Button type="submit" variant="primary">Pedir férias</Button>
      </Stack>
    </form>
  );
}
