# Mudanças

## Em desenvolvimento

- O `Select` encontra “São Paulo” ao digitar `sao`. O `Combobox` conserva o rótulo da escolha após a busca remota e ignora resultados antigos durante o carregamento.
- Campos desabilitados deixam de enviar valores ocultos. `NumberInput` e `OTPInput` respeitam `readOnly` também nos atalhos e botões.
- `Link`, `NavLink`, `ListItem`, `MediaCard` e `Breadcrumbs` descartam endereços `javascript:` antes de chamar o roteador. O `Link` externo mantém `noopener noreferrer` quando recebe um `rel` personalizado.
- `Pagination` gera apenas as páginas visíveis e ajusta a página atual quando o total diminui.
- A biblioteca e a documentação compilam em diretórios com espaços e acentos.

## 0.12.0

- Componente novo: `List`, com `ListItem` e `ListSection`. Quatro aparências, linhas clicáveis, controles independentes, item selecionado e marcadores para texto.
- Documentação no ar em https://eduardo239.github.io/relevo-ui/.

## 0.11.1

- Autor, repositório e endereço para relatar problemas no `package.json`.
- Publicação automática pelo GitHub Actions. Nenhum componente mudou.

## 0.11.0

- Componentes novos: `Combobox`, `MultiCombobox`, `InputGroup`, `Nav`, `Link` e `SocialButton`.
- `Input` com `type="password"` ganha `strength` e `rules`. `passwordScore` também pode ser usado sozinho.
- **`PinInput` agora se chama `OTPInput`.** As classes `rv-pin` viraram `rv-otp`.
- Degradê das peças bem mais suave. A face nunca fica mais escura que o material.
- `Tooltip` com seta, título e atalho. `Divider` com fio, tracejado, alinhamento do texto e margem.
- Um controle com `aria-label` próprio dentro de um `Field` não disputa mais o rótulo dele.
- Documentação: exemplo completo de login e cadastro.

## 0.10.0

- Componente novo: `Rating`, com estrelas, corações ou números, meia nota, leitura com decimais e descrição em palavras.
- `RelevoTheme` tem dois valores novos: `star` e `starEdge`.

## 0.9.0

- `gradient={false}` no `RelevoProvider` remove o degradê de dentro das peças. O atributo `data-rv-finish="solid"` faz o mesmo em uma peça só ou em um trecho.
- Componente novo: `PinInput`, para PIN e códigos de verificação, com máscara, blocos, colagem e preenchimento automático.
- Calendar: os dias do mês vizinho agora passam no contraste mínimo.
- Field: a mensagem de erro é anunciada na hora por leitores de tela.

## 0.8.0

- Layout: `PageLayout`, `Grid`, `GridItem`, `Flex`, `FlexItem`, `Container` e `Show`, com valores por faixa de tela resolvidos em CSS.
- `Stack` aceita `direction` e `gap` por faixa de tela.
- Documentação: guia Layout com configurador visual que gera o código.

## 0.7.0

- Movimento novo em Accordion, Toast, Dialog, Drawer, Dock, Stepper, Tabs, SegmentedControl, botões, chips e cartões.
- Dialog, Drawer e Toast agora também animam a saída.
- As peças deslizantes esticam no sentido do movimento. Nada anima ao carregar a página.
- Variáveis `--rv-speed` e `--rv-speed-slow` ajustam o ritmo.
- Toast: fechar um aviso não faz mais o leitor de tela repetir o anterior.

## 0.6.0

- Dois layouts novos de cartão: `MediaCard`, com imagem na vertical ou na horizontal, e `StatCard`, com indicador, variação e minigráfico.

## 0.5.0

- Sombras, brilhos e reflexos mais suaves em todos os temas. O relevo continua ajustável com `depth` no `RelevoProvider`.
- Contorno de campos e trilhos um pouco mais definido, para compensar a sombra menor.
- Slider: some o ponto aceso no fim do trilho.

## 0.4.0

- Componentes novos: `DateRangePicker`, campo para escolher um período, e `RangeCalendar`, o mesmo calendário aberto na página. Com atalhos, prévia, limites e um ou dois meses.

## 0.3.0

- Tema novo: Mochi, rosa-chiclete e arredondado, com um rostinho no `Switch`.
- O tema Brasa saiu. Troque `theme="brasa"` por `"mochi"` ou `"onix"`.
- `theme="auto"` passa a usar Ônix no modo escuro.
- Cada tema define a própria fonte. `RelevoTheme` ganha `font`, `faceOn` e `faceOff`.

## 0.2.0

- Tema novo: Ônix, grafite neutro com luz ciano.
- Brasa: destaques passam de coral para âmbar. Os fundos não mudaram.
- Accordion: redesenhado como uma bandeja escavada. O item aberto sobe como uma placa e a tecla dele acende.
- Avisos ganham contorno colorido em qualquer tema escuro, inclusive `auto` e os criados com `createTheme`.
- `RelevoTheme` tem dois valores novos: `toneEdge` e `toneAura`. Quem monta o objeto à mão, sem `createTheme`, precisa incluí-los.

## 0.1.0

Primeira versão: componentes essenciais, temas Porcelana, Névoa e Brasa, `createTheme` e documentação interativa.
