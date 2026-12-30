export interface ComponentPage {
  id: string;
  title: string;
  group: string;
  /** Nomes exportados mostrados na linha de importação e na API. */
  api: string[];
  /** Interfaces extras que não seguem o padrão NomeProps. */
  extra?: string[];
  use: string;
  a11y: string[];
  /** Seção extra, com código, depois dos exemplos. */
  note?: { title: string; text: string; code: string };
}

export const groups = ["Ações", "Formulários", "Navegação", "Conteúdo", "Avisos", "Layout", "Base"];

export const pages: ComponentPage[] = [
  { id: "button", title: "Button", group: "Ações", api: ["Button"], use: "Para ações. Se o clique leva a outra página, use um link com `buttonClass()`.", a11y: ["É um `<button>` nativo, com `type=\"button\"` por padrão, então não envia formulários sem querer.", "Durante `loading`, o botão continua focável e avisa que está ocupado."] },
  { id: "icon-button", title: "IconButton", group: "Ações", api: ["IconButton", "ButtonGroup"], use: "Para ações conhecidas por um ícone. Em caso de dúvida, use `Button` com texto.", a11y: ["`aria-label` é obrigatório no TypeScript.", "Com `pressed`, leitores de tela anunciam a tecla como ligada ou desligada."] },
  { id: "social-button", title: "SocialButton", group: "Ações", api: ["SocialButton"], use: "Na tela de entrada, acima do formulário de e-mail. Ofereça de 1 a 3 opções.", a11y: ["O nome do serviço está sempre no texto lido, mesmo com `iconOnly`."], note: { title: "Ícones oficiais", text: "A biblioteca não inclui logotipos: eles pertencem a cada marca, que define como podem aparecer em botões de login. Passe o oficial em `icon`, por exemplo de um pacote como o `react-icons`, e confira as regras da marca antes de publicar. O componente cuida do visual; o login em si é do seu serviço de autenticação.", code: `// npm install react-icons\nimport { FaApple, FaGithub, FaGoogle } from "react-icons/fa6";\nimport { SocialButton } from "relevo-ui";\n\n<SocialButton provider="google" icon={<FaGoogle />} onClick={() => signIn("google")} />\n<SocialButton provider="apple" icon={<FaApple />} onClick={() => signIn("apple")} />\n<SocialButton provider="github" icon={<FaGithub />} onClick={() => signIn("github")} />` } },
  { id: "menu", title: "Menu", group: "Ações", api: ["Menu", "MenuItem", "MenuSeparator"], use: "Para ações secundárias que não cabem na tela. Para escolher um valor, use `Select`.", a11y: ["Setas, Home e End percorrem os itens; letras pulam para o item que começa com elas.", "Esc fecha e devolve o foco ao botão."] },

  { id: "input", title: "Input", group: "Formulários", api: ["Input", "Field"], extra: ["PasswordRule"], use: "Sempre com um `Field` em volta, ou com `aria-label` quando o contexto já explica o campo.", a11y: ["`Field` liga rótulo, ajuda e erro ao controle com `aria-describedby`.", "O erro muda a cor, mostra um ícone e marca `aria-invalid`: nunca depende só da cor.", "A força da senha é uma estimativa feita no navegador, sem enviar nada. Ela é anunciada em palavras, e cada regra diz se foi cumprida."] },
  { id: "textarea", title: "Textarea", group: "Formulários", api: ["Textarea"], use: "Para respostas com mais de uma linha.", a11y: ["Funciona dentro de `Field` como o `Input`."] },
  {
    id: "upload", title: "Upload", group: "Formulários", api: ["Upload"], extra: ["UploadRejection"],
    use: "Para anexar fotos ou documentos. Os arquivos ficam no navegador até a aplicação enviar o formulário. Com `multiple`, novas escolhas se somam às anteriores.",
    a11y: [
      "Tab leva ao campo nativo. Enter ou Espaço abre o seletor de arquivos.",
      "Cada miniatura tem o nome do arquivo. Esc fecha a imagem ampliada. Remover um item devolve o foco ao campo.",
      "Os arquivos recusados são anunciados com o motivo. Os aceitos continuam na lista.",
    ],
    note: {
      title: "Enviar pelo formulário",
      text: "Use `name` para incluir os arquivos no formulário. Em JavaScript, `new FormData(form).getAll(\"fotos\")` devolve os anexos. Confira o conteúdo e os limites também no servidor.",
      code: `<form action="/fotos" method="post" encType="multipart/form-data">
  <Field label="Fotos" required>
    <Upload name="fotos" multiple accept="image/png,image/jpeg" maxFiles={4} />
  </Field>
  <Button type="submit">Enviar fotos</Button>
</form>`,
    },
  },
  { id: "input-group", title: "InputGroup", group: "Formulários", api: ["InputGroup", "InputAddon"], use: "Quando o campo só faz sentido com o vizinho: moeda e valor, endereço e domínio, busca e botão.", a11y: ["O rótulo do `Field` vale para o campo principal. Dê um `aria-label` aos outros controles do grupo."] },
  { id: "number-input", title: "NumberInput", group: "Formulários", api: ["NumberInput"], use: "Para quantidades pequenas, ajustadas aos poucos. Para CPF ou telefone, use `Input`.", a11y: ["Setas para cima e para baixo mudam o valor.", "Aceita vírgula como separador decimal ao digitar."] },
  { id: "otp-input", title: "OTPInput", group: "Formulários", api: ["OTPInput"], use: "Para PIN de 4 a 8 casas e códigos de verificação. Para senhas comuns, use `Input` com `type=\"password\"`.", a11y: ["É um campo só: o leitor de tela lê um campo de texto, não várias caixas soltas.", "Com `autoComplete=\"one-time-code\"`, que já vem ligado sem `mask`, o celular sugere o código recebido por mensagem.", "Setas andam pelas casas e digitar substitui a atual. Colar aceita espaços e traços."] },
  { id: "select", title: "Select", group: "Formulários", api: ["Select"], extra: ["SelectOption"], use: "Para escolher uma entre 5 ou mais opções. Com menos, `RadioGroup` ou `SegmentedControl` mostram tudo de uma vez.", a11y: ["Segue o padrão combobox com listbox da WAI-ARIA.", "Digitar as primeiras letras encontra a opção, mesmo com a lista fechada."] },
  { id: "combobox", title: "Combobox", group: "Formulários", api: ["Combobox", "MultiCombobox"], extra: ["ComboboxBaseProps", "ComboboxOption"], use: "Para listas com mais de 10 opções, ou quando elas vêm do servidor. Com poucas, `Select` é mais direto.", a11y: ["Segue o padrão combobox com lista da WAI-ARIA: setas percorrem, Enter escolhe, Esc desfaz a busca.", "No `MultiCombobox`, Backspace com o texto vazio remove a última etiqueta.", "Resultados vazios e carregamento são anunciados."] },
  { id: "date-picker", title: "DatePicker", group: "Formulários", api: ["DatePicker", "Calendar"], use: "`DatePicker` para formulários; `Calendar` quando o mês precisa ficar à vista.", a11y: ["Setas andam por dia, Home e End vão ao início e ao fim da semana, Page Up e Page Down trocam o mês.", "Cada dia é lido por extenso, no idioma do `locale`."] },
  { id: "date-range-picker", title: "DateRangePicker", group: "Formulários", api: ["DateRangePicker", "RangeCalendar"], extra: ["DateRange", "DateRangePreset"], use: "Para hospedagem, férias, relatórios e tudo que tem começo e fim. Para um dia só, use `DatePicker`.", a11y: ["Enter marca o início e depois o fim; as setas mostram a prévia do período enquanto andam.", "Os dois extremos são lidos como “início do período” e “fim do período”, e o total de dias é anunciado.", "Esc cancela a escolha em andamento; um segundo Esc fecha o calendário."] },
  { id: "checkbox", title: "Checkbox", group: "Formulários", api: ["Checkbox"], use: "Para marcar vários itens ou aceitar algo que só vale ao enviar.", a11y: ["É um `<input type=\"checkbox\">` nativo: funciona com formulários e com o teclado sem código extra."] },
  { id: "radio", title: "RadioGroup", group: "Formulários", api: ["RadioGroup", "Radio"], use: "Para uma escolha entre 2 e 5 opções que merecem explicação.", a11y: ["O `label` vira a legenda do grupo.", "As setas trocam a opção, como em todo radio nativo."] },
  { id: "switch", title: "Switch", group: "Formulários", api: ["Switch"], use: "Para ajustes que valem na hora. Se precisa de um botão Salvar, prefira `Checkbox`.", a11y: ["Anunciado como interruptor, ligado ou desligado."] },
  { id: "segmented-control", title: "SegmentedControl", group: "Formulários", api: ["SegmentedControl"], use: "Para alternar entre 2 e 5 opções curtas, como período ou visualização.", a11y: ["São radios nativos: uma parada de Tab e setas para trocar."] },
  { id: "slider", title: "Slider", group: "Formulários", api: ["Slider"], use: "Quando a sensação importa mais que o número exato.", a11y: ["`format` também define o texto lido: 65% em vez de 65."] },
  { id: "rating", title: "Rating", group: "Formulários", api: ["Rating"], use: "Estrelas para opinião sobre produtos e serviços; números quando a escala é maior ou precisa ser comparada. Com `readOnly`, serve para mostrar médias.", a11y: ["São radios nativos: uma parada de Tab, e as setas mudam a nota.", "Cada nota é lida por extenso, como “4 estrelas, Muito bom”.", "Com `readOnly`, é lida como uma imagem só: “4,3 de 5”."] },
  { id: "knob", title: "Knob", group: "Formulários", api: ["Knob"], use: "Para um ajuste protagonista, como volume ou temperatura. Um ou dois por tela.", a11y: ["Funciona como slider: setas mudam um passo, Page Up e Page Down mudam 10%.", "Tudo que o arraste faz, o teclado também faz."] },

  { id: "tabs", title: "Tabs", group: "Navegação", api: ["Tabs", "TabList", "Tab", "TabPanel"], use: "Para alternar conteúdos da mesma página. Para trocar de página, use links.", a11y: ["Setas trocam de aba; Tab entra no painel."] },
  { id: "nav", title: "Nav", group: "Navegação", api: ["Nav", "NavLink", "NavGroup", "NavSection"], use: "Para a navegação principal: na lateral de aplicativos ou no topo de sites. No celular, coloque-a em um `Drawer` ou use o `Dock`.", a11y: ["São links de verdade dentro de um `<nav>`; a página atual tem `aria-current=\"page\"`.", "Recolhida, cada ícone mantém o nome e ganha uma dica.", "Esc fecha o painel de um grupo e devolve o foco."] },
  { id: "link", title: "Link", group: "Navegação", api: ["Link"], use: "Para ir a outro lugar. Se algo acontece na própria página, use `Button`.", a11y: ["Dentro de um texto, o sublinhado fica sempre visível: a cor sozinha não basta.", "`external` avisa que abre em nova aba."] },
  { id: "breadcrumbs", title: "Breadcrumbs", group: "Navegação", api: ["Breadcrumbs"], use: "A partir de três níveis de profundidade.", a11y: ["O último item é marcado como página atual.", "`renderLink` recebe `href` e `children` para usar o link do seu roteador."] },
  { id: "pagination", title: "Pagination", group: "Navegação", api: ["Pagination"], use: "Para tabelas e resultados de busca com muitas páginas.", a11y: ["Cada número é lido como “Página 4”, e a atual é indicada."] },
  { id: "stepper", title: "Stepper", group: "Navegação", api: ["Stepper"], use: "Para processos de 3 a 5 etapas em ordem fixa.", a11y: ["É uma lista ordenada; a etapa atual tem `aria-current=\"step\"`."] },
  { id: "dock", title: "Dock", group: "Navegação", api: ["Dock"], use: "Para a navegação principal no celular, com 3 a 5 destinos.", a11y: ["Sem `showLabels`, o nome de cada item continua disponível para leitores de tela."] },

  { id: "card", title: "Card", group: "Conteúdo", api: ["Card", "CardHeader", "CardFooter"], use: "Para agrupar o que pertence ao mesmo assunto. Evite um card dentro de outro.", a11y: ["`interactive` é só visual: coloque um link ou botão de verdade dentro."] },
  { id: "media-card", title: "MediaCard", group: "Conteúdo", api: ["MediaCard"], use: "Quando a imagem ajuda a escolher: lugares, produtos, cursos, notícias. Sem imagem, use `Card`.", a11y: ["Descreva a imagem no `alt`, ou deixe `alt=\"\"` se o título já diz tudo.", "Com `href`, o link é o título, então é ele que o leitor de tela anuncia. A área clicável cobre o cartão inteiro."] },
  { id: "stat-card", title: "StatCard", group: "Conteúdo", api: ["StatCard"], extra: ["StatPoint"], use: "Para o número principal de um painel, em grupos de 2 a 4. Use `invert` quando subir for ruim.", a11y: ["A variação tem seta e texto, além da cor.", "Os pontos do minigráfico são lidos em texto por leitores de tela."] },
  { id: "list", title: "List", group: "Conteúdo", api: ["List", "ListItem", "ListSection"], use: "Para itens do mesmo tipo, lidos de cima para baixo: arquivos, pessoas, ajustes, passos. Se a pessoa precisa comparar colunas, use `Table`; para navegar entre páginas do app, `Nav`.", a11y: ["É uma `<ul>` (ou `<ol>` com `marker=\"number\"`), então o leitor de tela diz quantos itens há.", "Com `href` ou `onClick`, só o título é o link ou botão, e a descrição é lida como complemento. A área clicável cobre a linha.", "Os controles em `action` ficam fora do link: cada um recebe foco e precisa do próprio nome.", "O item com `selected` leva `aria-current`."] },
  { id: "table", title: "Table", group: "Conteúdo", api: ["Table"], use: "Para comparar linhas e colunas. Você escreve o HTML da tabela; o componente cuida do material.", a11y: ["A área de rolagem recebe foco, para rolar com o teclado."] },
  {
    id: "data-table", title: "DataTable", group: "Conteúdo", api: ["DataTable"], extra: ["DataTableColumn", "DataTableSort"],
    use: "Para explorar dados que já estão no navegador. Use `Table` quando quiser escrever as linhas à mão. A busca ignora acentos e combina todos os filtros antes de ordenar e paginar.",
    a11y: [
      "Use Tab para chegar aos cabeçalhos. Enter ou Espaço alternam entre ordem crescente, decrescente e original.",
      "A coluna ordenada indica a direção com `aria-sort`. O intervalo de linhas visíveis é anunciado ao mudar a página ou os filtros.",
      "Em telas estreitas, a área da tabela recebe foco para rolar na horizontal.",
    ],
    note: {
      title: "Controlar a página e a ordem",
      text: "A página começa em 1. Ao buscar, filtrar ou ordenar, a tabela pede a primeira página. Use `value` para manter números e datas na ordem correta e `render` para escolher a apresentação.",
      code: `import { useState } from "react";
import { DataTable, type DataTableSort } from "relevo-ui";

// Use invoices e columns do primeiro exemplo.
function Faturas() {
  const [page, setPage] = useState(1);
  const [sort, setSort] = useState<DataTableSort | null>(null);
  return (
    <DataTable
      caption="Faturas recentes"
      rows={invoices}
      columns={columns}
      rowKey={(r) => r.id}
      pageSize={4}
      page={page}
      onPageChange={setPage}
      sort={sort}
      onSortChange={setSort}
    />
  );
}`,
    },
  },
  { id: "badge", title: "Badge", group: "Conteúdo", api: ["Badge"], use: "Para estados e contagens que não são clicáveis.", a11y: ["Escreva o estado no texto. O ponto e a cor só reforçam."] },
  { id: "chip", title: "Chip", group: "Conteúdo", api: ["Chip"], use: "Para filtros de liga e desliga e etiquetas que podem ser removidas.", a11y: ["O botão de remover é lido com o nome da etiqueta: “Remover design”."] },
  { id: "avatar", title: "Avatar", group: "Conteúdo", api: ["Avatar", "AvatarGroup"], use: "Para pessoas. Se a foto falhar, as iniciais entram no lugar.", a11y: ["O nome é o texto alternativo. O ponto de presença é visual: escreva o estado ao lado se ele for importante."] },
  { id: "accordion", title: "Accordion", group: "Conteúdo", api: ["Accordion", "AccordionItem"], use: "Para perguntas frequentes e detalhes opcionais.", a11y: ["É um `<details>` nativo: a busca do navegador encontra o texto fechado e abre a seção em navegadores compatíveis."] },
  { id: "empty-state", title: "EmptyState", group: "Conteúdo", api: ["EmptyState"], use: "Em listas sem itens e buscas sem resultado, sempre com um próximo passo.", a11y: ["O ícone é decorativo; o título diz tudo sozinho."] },

  { id: "alert", title: "Alert", group: "Avisos", api: ["Alert"], use: "Para mensagens que precisam ficar na página até serem resolvidas.", a11y: ["`danger` e `warning` são anunciados na hora; `success` e `info` esperam uma pausa."] },
  { id: "toast", title: "Toast", group: "Avisos", api: ["useToast"], extra: ["ToastOptions"], use: "Para confirmar algo que acabou de acontecer. Erros que travam a pessoa pedem `Alert`.", a11y: ["A contagem para enquanto o cursor ou o foco está sobre a notificação.", "`duration: 0` mantém a mensagem até a pessoa fechar."] },
  { id: "dialog", title: "Dialog", group: "Avisos", api: ["Dialog"], use: "Para decisões que interrompem. O botão repete o verbo da ação: Excluir projeto, não OK.", a11y: ["Usa o `<dialog>` nativo: o foco fica preso dentro e volta ao botão que abriu.", "Esc e clique fora fecham, a menos que seja `persistent`.", "Mantenha o componente montado e controle por `open`: é isso que permite a animação de saída."] },
  { id: "drawer", title: "Drawer", group: "Avisos", api: ["Drawer"], use: "Para filtros, detalhes e menus no celular.", a11y: ["Mesmo comportamento do `Dialog`."] },
  { id: "tooltip", title: "Tooltip", group: "Avisos", api: ["Tooltip"], use: "Para complementar um rótulo curto. Não aparece ao toque, então nada essencial pode morar só aqui.", a11y: ["Abre com o foco do teclado e fecha com Esc."] },
  { id: "progress", title: "Progress", group: "Avisos", api: ["Progress", "ProgressRing"], use: "Quando dá para medir quanto falta. Sem `value`, a barra indica só que algo está em andamento.", a11y: ["`aria-label` é obrigatório: diga o que está progredindo."] },
  { id: "spinner", title: "Spinner e Skeleton", group: "Avisos", api: ["Spinner", "Skeleton"], use: "`Skeleton` para conteúdo com formato conhecido; `Spinner` para esperas curtas.", a11y: ["`Skeleton` é ignorado por leitores de tela. Marque a região com `aria-busy`."] },

  { id: "page-layout", title: "PageLayout", group: "Layout", api: ["PageLayout"], use: "Uma vez por página, como estrutura externa. Sem `sidebar` e sem `aside`, a página tem uma coluna só.", a11y: ["Usa `<header>`, `<main>` e `<footer>`. Coloque um `<nav>` com `aria-label` dentro da `sidebar`.", "A ordem de leitura acompanha a ordem visual, também com o menu à direita."] },
  { id: "grid", title: "Grid", group: "Layout", api: ["Grid", "GridItem"], use: "Para itens que precisam se alinhar em linhas e colunas. Para uma linha só, use `Flex`.", a11y: ["`order` muda só o visual. Se a sequência importa, mude a ordem no código."] },
  { id: "flex", title: "Flex", group: "Layout", api: ["Flex", "FlexItem"], use: "Para barras, cabeçalhos e grupos em que um item ocupa a sobra.", a11y: ["Evite `row-reverse` e `column-reverse` com botões e links: o teclado segue a ordem do código."] },
  { id: "container", title: "Container e Show", group: "Layout", api: ["Container", "Show"], use: "`Container` limita a largura de um trecho. `Show` troca conteúdos conforme a tela.", a11y: ["O que `Show` esconde também some para leitores de tela."] },
  { id: "stack", title: "Stack", group: "Layout", api: ["Stack"], use: "Para espaçar itens em linha ou coluna sem escrever CSS.", a11y: ["Não muda a ordem de leitura."] },
  { id: "divider", title: "Divider", group: "Layout", api: ["Divider"], use: "Para separar grupos quando o espaço sozinho não basta. Se quase tudo tem linha, tire algumas.", a11y: ["É anunciado como separador, na orientação certa."] },

  { id: "surface", title: "Surface", group: "Base", api: ["Surface"], use: "O bloco de construção. Use para criar as suas próprias peças com a mesma luz.", a11y: ["É só material: escolha a tag certa com `as`."] },
  { id: "heading", title: "Heading e Text", group: "Base", api: ["Heading", "Text"], use: "Para textos na escala do tema. `level` define a semântica; `size`, a aparência.", a11y: ["Não pule níveis: um h3 vem dentro de um h2."] },
];
