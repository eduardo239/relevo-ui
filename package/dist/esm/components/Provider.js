"use client";
import { jsx } from "react/jsx-runtime";
import { createContext, useContext, useMemo } from "react";
import { themeToVars } from "../themes.js";
import { cx } from "../utils.js";
import { ToastProvider } from "./Toast.js";
const labelsPt = {
  close: "Fechar",
  remove: "Remover",
  loading: "Carregando",
  previous: "Anterior",
  next: "Pr\xF3xima",
  increase: "Aumentar",
  decrease: "Diminuir",
  showPassword: "Mostrar senha",
  hidePassword: "Ocultar senha",
  select: "Selecione",
  selectDate: "Escolha uma data",
  selectRange: "Escolha um per\xEDodo",
  pickStart: "Escolha o primeiro dia",
  pickEnd: "Agora escolha o \xFAltimo dia",
  rangeStart: "in\xEDcio do per\xEDodo",
  rangeEnd: "fim do per\xEDodo",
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
  strength: ["Fraca", "Razo\xE1vel", "Boa", "Forte"],
  passwordStrength: "For\xE7a da senha",
  passwordRules: ["Pelo menos 8 caracteres", "Letras mai\xFAsculas e min\xFAsculas", "Um n\xFAmero", "Um s\xEDmbolo, como ! ou #"],
  met: "cumprida",
  unmet: "pendente",
  previousMonth: "M\xEAs anterior",
  nextMonth: "Pr\xF3ximo m\xEAs",
  page: "P\xE1gina",
  pagination: "Pagina\xE7\xE3o",
  breadcrumbs: "Voc\xEA est\xE1 em",
  notifications: "Notifica\xE7\xF5es"
};
const labelsEn = {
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
  breadcrumbs: "Breadcrumbs",
  notifications: "Notifications"
};
const RelevoContext = /* @__PURE__ */ createContext({ theme: "porcelana", locale: "pt-BR", labels: labelsPt, gradient: true });
const useRelevo = () => useContext(RelevoContext);
function RelevoProvider({ theme = "porcelana", depth, gradient, contrast = "normal", locale = "pt-BR", labels, page = true, className, style, children, ...rest }) {
  const outer = useContext(RelevoContext).gradient;
  const shaded = gradient ?? outer;
  const ctx = useMemo(() => ({ theme, locale, labels: { ...labelsPt, ...labels }, gradient: shaded }), [theme, locale, labels, shaded]);
  const custom = typeof theme === "object";
  const vars = { ...custom ? themeToVars(theme) : null, ...depth !== void 0 ? { "--rv-depth": depth } : null, ...style };
  return /* @__PURE__ */ jsx(RelevoContext.Provider, { value: ctx, children: /* @__PURE__ */ jsx("div", { ...rest, "data-rv-theme": custom ? "custom" : theme, "data-rv-finish": shaded ? void 0 : "solid", "data-rv-contrast": contrast === "more" ? "more" : void 0, className: cx("rv-root", page && "rv-root--page", className), style: vars, children: /* @__PURE__ */ jsx(ToastProvider, { children }) }) });
}
export {
  RelevoProvider,
  labelsEn,
  labelsPt,
  useRelevo
};
