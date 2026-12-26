// Um aberto por vez
import { Accordion, AccordionItem } from "relevo-ui";

export default function Demo() {
  return (
    <Accordion style={{ width: "min(520px, 100%)" }}>
      <AccordionItem name="faq" title="Posso trocar de plano depois?" defaultOpen>
        Pode, a qualquer momento. A diferença entra na próxima fatura.
      </AccordionItem>
      <AccordionItem name="faq" title="Como convido a minha equipe?">
        Abra Equipe, escolha Convidar e cole os e-mails.
      </AccordionItem>
      <AccordionItem name="faq" title="Os dados ficam comigo se eu cancelar?">
        Você tem 30 dias para exportar tudo em CSV.
      </AccordionItem>
    </Accordion>
  );
}
