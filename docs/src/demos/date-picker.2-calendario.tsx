// Calendário aberto na página
import { Calendar, Surface } from "relevo-ui";

export default function Demo() {
  return (
    <Surface padding={5} level={3}>
      <Calendar defaultValue={new Date()} />
    </Surface>
  );
}
