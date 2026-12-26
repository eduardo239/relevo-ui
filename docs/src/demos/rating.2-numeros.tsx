// Números, de 0 a 10 ou de 1 a 5
import { Field, Rating, Stack } from "relevo-ui";

export default function Demo() {
  return (
    <Stack gap={7} style={{ width: "min(600px, 100%)" }}>
      <Field label="De 0 a 10, quanto você indicaria a gente para um amigo?">
        <Rating variant="number" min={0} max={10} defaultValue={9} lowLabel="Não indicaria" highLabel="Indicaria com certeza" name="nps" />
      </Field>
      <Field label="Dificuldade da receita">
        <Rating variant="number" defaultValue={2} lowLabel="Fácil" highLabel="Difícil" />
      </Field>
    </Stack>
  );
}
