# Relevo UI

Design system 3D para React. Os componentes saltam da tela, afundam ao toque e acendem quando estão ativos.

- 40+ componentes em TypeScript, sem dependências além do React
- Quatro temas prontos (`porcelana`, `nevoa`, `mochi`, `onix`) e `createTheme` para criar os seus
- Teclado completo, contraste de texto AA verificado por testes, suporte a movimento reduzido
- Funciona com React 18 e 19 na web: Vite, Next.js (inclusive Server Components), React Router

## Instalar

```bash
npm install relevo-ui
```

## Usar

```tsx
import "relevo-ui/styles.css";
import { Button, Card, CardHeader, Field, Input, RelevoProvider, Stack } from "relevo-ui";

export default function App() {
  return (
    <RelevoProvider theme="porcelana">
      <Card style={{ maxWidth: 380, margin: "64px auto" }}>
        <CardHeader title="Boas-vindas" description="Como podemos chamar você?" />
        <Stack>
          <Field label="Nome">
            <Input placeholder="Seu nome" />
          </Field>
          <Button variant="primary">Continuar</Button>
        </Stack>
      </Card>
    </RelevoProvider>
  );
}
```

O `RelevoProvider` vai uma vez só, na raiz. Ele define tema, idioma e a área de notificações.

| Propriedade | Valores | Padrão |
| --- | --- | --- |
| `theme` | `"porcelana"`, `"nevoa"`, `"mochi"`, `"onix"`, `"auto"` ou o retorno de `createTheme` | `"porcelana"` |
| `depth` | de `0` (plano) a `1.6` (bem alto) | `1` |
| `gradient` | `true` ou `false` (cada peça com uma cor só) | `true` |
| `contrast` | `"normal"` ou `"more"` (contornos nítidos) | `"normal"` |
| `locale` | idioma das datas | `"pt-BR"` |
| `labels` | textos internos; `labelsEn` já vem pronto | português |
| `page` | pinta o fundo e ocupa a altura da tela | `true` |

### Fonte

Porcelana, Névoa e Ônix foram pensados para a [Figtree](https://fonts.google.com/specimen/Figtree); o Mochi, para a [Nunito](https://fonts.google.com/specimen/Nunito). Carregue a do seu tema no HTML ou passe outra em `createTheme({ font })`. Sem elas, vale a fonte do sistema.

### Next.js

Importe o CSS e coloque o provider em `app/layout.tsx`. Os componentes interativos já trazem `"use client"`.

### Vite 8

Ao gerar a versão final, o Vite 8 pode listar avisos `MODULE_LEVEL_DIRECTIVE` sobre `"use client"`. São inofensivos: a diretiva só importa para o Next.js.

### Tailwind CSS v4

Use a versão em camada, para que as classes utilitárias vençam:

```css
@layer theme, base, relevo, components, utilities;
@import "tailwindcss";
@import "relevo-ui/styles.layer.css";
```

## Montar a página

```tsx
<PageLayout header={<Topo />} sidebar={<Menu />} sticky stackBelow="md">
  <Grid columns={{ base: 1, sm: 2, lg: 4 }} gap={5}>
    <Cartao />
  </Grid>
</PageLayout>
```

Sem `sidebar` e `aside`, a página tem uma coluna só. Colunas, direção, alinhamento e espaço aceitam um valor por faixa: `base`, `sm` (640 px), `md` (900 px) e `lg` (1200 px). O guia Layout da documentação tem um configurador que gera o código.

## Criar um tema

```tsx
import { createTheme, RelevoProvider } from "relevo-ui";

const theme = createTheme({ surface: "#e9e6f0", primary: "#7a5bd0", radiusControl: "14px" });

<RelevoProvider theme={theme}>…</RelevoProvider>;
```

Luz, sombra, texto e foco são derivados das duas cores e ajustados até passar no contraste.

## Componentes

| Grupo | Peças |
| --- | --- |
| Ações | `Button` `IconButton` `ButtonGroup` `SocialButton` `Menu` |
| Formulários | `Field` `Input` `InputGroup` `Textarea` `Upload` `NumberInput` `OTPInput` `Select` `Combobox` `MultiCombobox` `DatePicker` `Calendar` `DateRangePicker` `RangeCalendar` `Checkbox` `RadioGroup` `Switch` `SegmentedControl` `Slider` `Knob` `Rating` |
| Navegação | `Nav` `Link` `Tabs` `Breadcrumbs` `Pagination` `Stepper` `Dock` |
| Conteúdo | `Card` `MediaCard` `StatCard` `List` `Table` `DataTable` `Badge` `Chip` `Avatar` `Accordion` `EmptyState` |
| Avisos | `Alert` `useToast` `Dialog` `Drawer` `Tooltip` `Progress` `ProgressRing` `Spinner` `Skeleton` |
| Layout | `PageLayout` `Grid` `GridItem` `Flex` `FlexItem` `Container` `Show` `Stack` `Divider` |
| Base | `Surface` `Heading` `Text` |

Campos nativos (`Input`, `Textarea`, `Checkbox`, `Switch`) usam `onChange` com o evento. As demais peças usam `onValueChange` e entregam o valor direto.

No `Select`, digite o começo do nome com ou sem acentos. Para buscas no servidor, use `Combobox` com `filter={false}`, `onSearch` e `loading`. Enquanto a busca estiver em andamento, o teclado não seleciona resultados antigos.

A documentação interativa, com exemplos e todas as propriedades, está em [eduardo239.github.io/relevo-ui](https://eduardo239.github.io/relevo-ui/). O código dela fica em `docs/`: rode `npm run docs:dev` para editar. Cada push na `main` atualiza a página.

### Anexar arquivos

Arraste os arquivos ou abra o seletor com um clique ou pelo teclado. Clique na miniatura de uma imagem para ampliá-la. Os arquivos ficam no navegador até o envio do formulário pela aplicação.

```tsx
import { Field, Upload } from "relevo-ui";

<Field label="Fotos do imóvel">
  <Upload name="fotos" multiple accept="image/png,image/jpeg" maxFiles={4} maxSize={5 * 1024 * 1024} />
</Field>;
```

`onValueChange` recebe a lista completa de arquivos. `onReject` informa o motivo de cada recusa. Para enviar, use um formulário com `encType="multipart/form-data"` ou leia os arquivos com `new FormData(form).getAll("fotos")`. Valide o conteúdo e os limites também no servidor.

### Tabela com busca, filtros e paginação

Passe todas as linhas ao `DataTable`. Ele filtra e ordena no navegador antes de exibir a página atual. A busca ignora acentos. Clique no cabeçalho para alternar entre ordem crescente, decrescente e original.

```tsx
import { DataTable } from "relevo-ui";

<DataTable
  caption="Produtos"
  rows={produtos}
  rowKey={(p) => p.id}
  pageSize={10}
  columns={[
    { id: "nome", header: "Nome", value: (p) => p.nome },
    { id: "categoria", header: "Categoria", value: (p) => p.categoria, filter: "select" },
    { id: "estoque", header: "Estoque", value: (p) => p.estoque, align: "end" },
  ]}
/>;
```

Use `filter: "text"` para buscar um trecho em uma coluna. Para formatar uma célula sem mudar o valor usado na ordenação, passe `render` na coluna. Veja os exemplos de [faturas](docs/src/demos/data-table.1-faturas.tsx) e [equipe](docs/src/demos/data-table.2-filtros.tsx).

### Dados externos

Os componentes de navegação descartam endereços `javascript:` antes de chamar `renderLink`. Quando o endereço vier de terceiros, confira também os protocolos e destinos permitidos pela aplicação.

Campos desabilitados ficam fora do `FormData`. Valide os dados e as permissões novamente no servidor, inclusive para campos ocultos ou somente leitura.

## Navegadores

Chrome e Edge 111+, Safari 16.4+, Firefox 121+. Menus e listas usam a Popover API quando ela existe (Safari 17+, Firefox 125+) e `position: fixed` quando não. Animações de saída e de altura dependem de recursos mais novos; sem eles, a peça só abre e fecha direto.

## Desenvolver

```bash
npm install
npm run docs:dev     # documentação com recarga automática
npm test             # contraste, teclado, formulários e SSR
npm run build        # gera dist/
npm run docs:build   # gera docs/dist/index.html, um arquivo só
```

As cores ficam em `src/themes.ts`, a luz em `src/styles/1-tokens.css` e cada família de componentes em `src/components/`. As tabelas de propriedades da documentação são geradas dos comentários do código.

### Publicar no npm

```bash
npm version patch            # ou minor, major: muda o package.json e cria a tag
git push --follow-tags
```

A tag aciona o `.github/workflows/publish.yml`, que confere os tipos, roda os testes, gera o `dist/` e publica. Ele usa trusted publishing, então não há token guardado no GitHub. O cadastro fica em npmjs.com, nas configurações do pacote.

## Licença

MIT
