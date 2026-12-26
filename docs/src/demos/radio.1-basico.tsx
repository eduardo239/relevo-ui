// Grupo de opções
import { Radio, RadioGroup } from "relevo-ui";

export default function Demo() {
  return (
    <RadioGroup label="Forma de entrega" defaultValue="retirada">
      <Radio value="retirada" label="Retirar na loja" description="Pronto em 2 horas" />
      <Radio value="padrao" label="Entrega padrão" description="De 3 a 5 dias úteis" />
      <Radio value="expressa" label="Entrega expressa" description="Amanhã, até as 18h" />
    </RadioGroup>
  );
}
