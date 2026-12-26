// Com ação de desfazer
import { Button, useToast } from "relevo-ui";

export default function Demo() {
  const { toast } = useToast();
  return (
    <>
      <Button
        variant="primary"
        onClick={() =>
          toast({
            title: "Fatura arquivada",
            action: { label: "Desfazer", onClick: () => toast({ title: "Fatura restaurada", tone: "info" }) },
          })
        }
      >
        Arquivar fatura
      </Button>
      <Button onClick={() => toast({ tone: "danger", title: "Envio falhou", description: "O arquivo passa de 10 MB.", duration: 0 })}>
        Simular erro
      </Button>
    </>
  );
}
