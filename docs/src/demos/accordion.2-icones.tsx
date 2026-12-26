// Com ícones, vários abertos
import { Accordion, AccordionItem, Slider, Stack, Switch } from "relevo-ui";
import { Bell, Moon, Volume2 } from "lucide-react";

export default function Demo() {
  return (
    <Accordion style={{ width: "min(520px, 100%)" }}>
      <AccordionItem icon={<Volume2 />} title="Som">
        <Slider aria-label="Volume" defaultValue={55} showValue format={(v) => `${v}%`} />
      </AccordionItem>
      <AccordionItem icon={<Bell />} title="Avisos" defaultOpen>
        <Stack gap={3}>
          <Switch side="end" label="Mensagens" defaultChecked />
          <Switch side="end" label="Novidades" />
        </Stack>
      </AccordionItem>
      <AccordionItem icon={<Moon />} title="Modo noturno">
        <Switch side="end" label="Ligar das 22h às 7h" />
      </AccordionItem>
    </Accordion>
  );
}
