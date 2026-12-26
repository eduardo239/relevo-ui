// Título, atalho e posições
import { Button, IconButton, Tooltip } from "relevo-ui";
import { CircleHelp, Save } from "lucide-react";

export default function Demo() {
  return (
    <>
      <Tooltip content="Copia o endereço da página"><Button>Em cima</Button></Tooltip>
      <Tooltip placement="bottom" title="Fechamento mensal" content="Reúne tudo o que entrou até o dia 25."><Button>Com título</Button></Tooltip>
      <Tooltip content="Salvar" shortcut="Ctrl S"><IconButton aria-label="Salvar"><Save /></IconButton></Tooltip>
      <Tooltip placement="right" content="O fechamento é sempre no dia 25."><IconButton aria-label="Ajuda sobre o fechamento" round><CircleHelp /></IconButton></Tooltip>
    </>
  );
}
