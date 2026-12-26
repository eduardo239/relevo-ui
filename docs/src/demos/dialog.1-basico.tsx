// Confirmação
import { useState } from "react";
import { Button, Dialog, useToast } from "relevo-ui";

export default function Demo() {
  const [open, setOpen] = useState(false);
  const { toast } = useToast();

  return (
    <>
      <Button variant="danger" onClick={() => setOpen(true)}>Excluir projeto</Button>
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        size="sm"
        title="Excluir “Loja virtual”?"
        description="Os 14 arquivos do projeto serão apagados. Não dá para desfazer."
        footer={
          <>
            <Button variant="ghost" onClick={() => setOpen(false)}>Manter</Button>
            <Button variant="danger" onClick={() => { setOpen(false); toast({ title: "Projeto excluído" }); }}>Excluir projeto</Button>
          </>
        }
      />
    </>
  );
}
