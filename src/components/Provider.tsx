"use client";
import { createContext, useContext, useMemo, type CSSProperties, type HTMLAttributes } from "react";
import { themeToVars, type RelevoTheme, type ThemeName } from "../themes.js";
import { cx } from "../utils.js";
import { ToastProvider } from "./Toast.js";

/** Textos internos da biblioteca (botões de fechar, paginação, leitor de tela). */
export interface RelevoLabels {
  close: string;
  remove: string;
  loading: string;
  previous: string;
  next: string;
  increase: string;
  decrease: string;
  showPassword: string;
  hidePassword: string;
  select: string;
  selectDate: string;
  selectRange: string;
  pickStart: string;
  pickEnd: string;
  rangeStart: string;
  rangeEnd: string;
  shortcuts: string;
  clear: string;
  day: string;
  days: string;
  of: string;
  star: string;
  stars: string;
  noResults: string;
  create: string;
  newTab: string;
  continueWith: string;
  signInWith: string;
  signUpWith: string;
  /** Da mais fraca à mais forte. */
  strength: [string, string, string, string];
  passwordStrength: string;
  /** Regras padrão da senha: tamanho, maiúsculas e minúsculas, número e símbolo. */
  passwordRules: [string, string, string, string];
  met: string;
  unmet: string;
  previousMonth: string;
  nextMonth: string;
  page: string;
  pagination: string;
  search?: string;
  allValues?: string;
  clearFilters?: string;
  sortAscending?: string;
  sortDescending?: string;
  clearSort?: string;
  dropFiles?: string;
  chooseFile?: string;
  chooseFiles?: string;
  previewFile?: string;
  maxFiles?: string;
  maxFileSize?: string;
  fileTypeError?: string;
  breadcrumbs: string;
  notifications: string;
}

export const labelsPt: Required<RelevoLabels> = {
  close: "Fechar",
  remove: "Remover",
  loading: "Carregando",
  previous: "Anterior",
  next: "Próxima",
  increase: "Aumentar",
  decrease: "Diminuir",
  showPassword: "Mostrar senha",
  hidePassword: "Ocultar senha",
  select: "Selecione",
  selectDate: "Escolha uma data",
  selectRange: "Escolha um período",
  pickStart: "Escolha o primeiro dia",
  pickEnd: "Agora escolha o último dia",
  rangeStart: "início do período",
  rangeEnd: "fim do período",
  shortcuts: "Atalhos",
  clear: "Limpar",
  day: "dia",
  days: "dias",
  of: "de",
  star: "estrela",
  stars: "estrelas",
  noResults: "Nada encontrado",
  create: "Criar",
  newTab: "abre em nova aba",
  continueWith: "Continuar com",
  signInWith: "Entrar com",
  signUpWith: "Cadastrar com",
  strength: ["Fraca", "Razoável", "Boa", "Forte"],
  passwordStrength: "Força da senha",
  passwordRules: ["Pelo menos 8 caracteres", "Letras maiúsculas e minúsculas", "Um número", "Um símbolo, como ! ou #"],
  met: "cumprida",
  unmet: "pendente",
  previousMonth: "Mês anterior",
  nextMonth: "Próximo mês",
  page: "Página",
  pagination: "Paginação",
  search: "Buscar",
  allValues: "Todos",
  clearFilters: "Limpar filtros",
  sortAscending: "Ordenar em ordem crescente",
  sortDescending: "Ordenar em ordem decrescente",
  clearSort: "Restaurar ordem original",
  dropFiles: "Arraste e solte aqui",
  chooseFile: "Escolher arquivo",
  chooseFiles: "Escolher arquivos",
  previewFile: "Visualizar",
  maxFiles: "Limite de arquivos:",
  maxFileSize: "Tamanho máximo:",
  fileTypeError: "Tipo de arquivo não permitido",
  breadcrumbs: "Você está em",
  notifications: "Notificações",
};

export const labelsEn: Required<RelevoLabels> = {
  close: "Close",
  remove: "Remove",
  loading: "Loading",
  previous: "Previous",
  next: "Next",
  increase: "Increase",
  decrease: "Decrease",
  showPassword: "Show password",
  hidePassword: "Hide password",
  select: "Select",
  selectDate: "Pick a date",
  selectRange: "Pick a date range",
  pickStart: "Pick the first day",
  pickEnd: "Now pick the last day",
  rangeStart: "start of range",
  rangeEnd: "end of range",
  shortcuts: "Shortcuts",
  clear: "Clear",
  day: "day",
  days: "days",
  of: "of",
  star: "star",
  stars: "stars",
  noResults: "No results",
  create: "Create",
  newTab: "opens in a new tab",
  continueWith: "Continue with",
  signInWith: "Sign in with",
  signUpWith: "Sign up with",
  strength: ["Weak", "Fair", "Good", "Strong"],
  passwordStrength: "Password strength",
  passwordRules: ["At least 8 characters", "Upper and lower case letters", "A number", "A symbol, like ! or #"],
  met: "met",
  unmet: "not met",
  previousMonth: "Previous month",
  nextMonth: "Next month",
  page: "Page",
  pagination: "Pagination",
  search: "Search",
  allValues: "All",
  clearFilters: "Clear filters",
  sortAscending: "Sort ascending",
  sortDescending: "Sort descending",
  clearSort: "Restore original order",
  dropFiles: "Drag and drop here",
  chooseFile: "Choose file",
  chooseFiles: "Choose files",
  previewFile: "Preview",
  maxFiles: "File limit:",
  maxFileSize: "Maximum size:",
  fileTypeError: "File type not allowed",
  breadcrumbs: "Breadcrumbs",
  notifications: "Notifications",
};

interface Ctx {
  theme: ThemeName | "auto" | RelevoTheme;
  locale: string;
  labels: Required<RelevoLabels>;
  gradient: boolean;
}

const RelevoContext = /* @__PURE__ */ createContext<Ctx>({ theme: "porcelana", locale: "pt-BR", labels: labelsPt, gradient: true });

/** Lê tema, idioma e textos do `RelevoProvider` mais próximo. */
export const useRelevo = () => useContext(RelevoContext);

export interface RelevoProviderProps extends HTMLAttributes<HTMLDivElement> {
  /**
   * Tema pronto, `auto` (segue o sistema: Porcelana de dia, Ônix à noite) ou um objeto de `createTheme`.
   * @default "porcelana"
   */
  theme?: ThemeName | "auto" | RelevoTheme;
  /**
   * Intensidade do relevo. 0 é plano; 1 é o padrão; até 1.6 para peças bem altas.
   * @default 1
   */
  depth?: number;
  /**
   * Degradê dentro das peças. Com `false`, cada face tem uma cor só, e o volume vem apenas da borda e da sombra. Sem valor, acompanha o provider de fora.
   * @default true
   */
  gradient?: boolean;
  /**
   * `more` desenha contornos nítidos em todos os controles. Também liga sozinho quando o sistema pede mais contraste.
   * @default "normal"
   */
  contrast?: "normal" | "more";
  /**
   * Idioma das datas.
   * @default "pt-BR"
   */
  locale?: string;
  /** Troca os textos internos. Use `labelsEn` ou passe só os que quiser mudar. */
  labels?: Partial<RelevoLabels>;
  /**
   * Pinta o fundo do tema e ocupa a altura da tela. Desligue em trechos dentro de outra página.
   * @default true
   */
  page?: boolean;
}

export function RelevoProvider({ theme = "porcelana", depth, gradient, contrast = "normal", locale = "pt-BR", labels, page = true, className, style, children, ...rest }: RelevoProviderProps) {
  const outer = useContext(RelevoContext).gradient;
  const shaded = gradient ?? outer;
  const ctx = useMemo<Ctx>(() => ({ theme, locale, labels: { ...labelsPt, ...labels }, gradient: shaded }), [theme, locale, labels, shaded]);
  const custom = typeof theme === "object";
  const vars = { ...(custom ? themeToVars(theme) : null), ...(depth !== undefined ? { "--rv-depth": depth } : null), ...style } as CSSProperties;
  return (
    <RelevoContext.Provider value={ctx}>
      <div {...rest} data-rv-theme={custom ? "custom" : theme} data-rv-finish={shaded ? undefined : "solid"} data-rv-contrast={contrast === "more" ? "more" : undefined} className={cx("rv-root", page && "rv-root--page", className)} style={vars}>
        <ToastProvider>{children}</ToastProvider>
      </div>
    </RelevoContext.Provider>
  );
}
