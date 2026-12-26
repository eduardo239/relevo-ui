"use client";
"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/index.ts
var index_exports = {};
__export(index_exports, {
  Accordion: () => Accordion,
  AccordionItem: () => AccordionItem,
  Alert: () => Alert,
  Avatar: () => Avatar,
  AvatarGroup: () => AvatarGroup,
  Badge: () => Badge,
  Breadcrumbs: () => Breadcrumbs,
  Button: () => Button,
  ButtonGroup: () => ButtonGroup,
  Calendar: () => Calendar,
  Card: () => Card,
  CardFooter: () => CardFooter,
  CardHeader: () => CardHeader,
  Checkbox: () => Checkbox,
  Chip: () => Chip,
  Combobox: () => Combobox,
  Container: () => Container,
  DatePicker: () => DatePicker,
  DateRangePicker: () => DateRangePicker,
  Dialog: () => Dialog,
  Divider: () => Divider,
  Dock: () => Dock,
  Drawer: () => Drawer,
  EmptyState: () => EmptyState,
  Field: () => Field,
  Flex: () => Flex,
  FlexItem: () => FlexItem,
  Grid: () => Grid,
  GridItem: () => GridItem,
  Heading: () => Heading,
  IconButton: () => IconButton,
  Input: () => Input,
  InputAddon: () => InputAddon,
  InputGroup: () => InputGroup,
  Knob: () => Knob,
  Link: () => Link,
  MediaCard: () => MediaCard,
  Menu: () => Menu,
  MenuItem: () => MenuItem,
  MenuSeparator: () => MenuSeparator,
  MultiCombobox: () => MultiCombobox,
  Nav: () => Nav,
  NavGroup: () => NavGroup,
  NavLink: () => NavLink,
  NavSection: () => NavSection,
  NumberInput: () => NumberInput,
  OTPInput: () => OTPInput,
  PageLayout: () => PageLayout,
  Pagination: () => Pagination,
  Progress: () => Progress,
  ProgressRing: () => ProgressRing,
  Radio: () => Radio,
  RadioGroup: () => RadioGroup,
  RangeCalendar: () => RangeCalendar,
  Rating: () => Rating,
  RelevoProvider: () => RelevoProvider,
  SegmentedControl: () => SegmentedControl,
  Select: () => Select,
  Show: () => Show,
  Skeleton: () => Skeleton,
  Slider: () => Slider,
  SocialButton: () => SocialButton,
  Spinner: () => Spinner,
  Stack: () => Stack,
  StatCard: () => StatCard,
  Stepper: () => Stepper,
  Surface: () => Surface,
  Switch: () => Switch,
  Tab: () => Tab,
  TabList: () => TabList,
  TabPanel: () => TabPanel,
  Table: () => Table,
  Tabs: () => Tabs,
  Text: () => Text,
  Textarea: () => Textarea,
  Tooltip: () => Tooltip,
  breakpoints: () => breakpoints,
  buttonClass: () => buttonClass,
  contrast: () => contrast,
  createTheme: () => createTheme,
  labelsEn: () => labelsEn,
  labelsPt: () => labelsPt,
  passwordScore: () => passwordScore,
  themeToVars: () => themeToVars,
  themes: () => themes,
  useField: () => useField,
  useRelevo: () => useRelevo,
  useToast: () => useToast
});
module.exports = __toCommonJS(index_exports);

// src/components/Provider.tsx
var import_react3 = require("react");

// src/color.ts
function parseHex(hex) {
  let h = hex.trim().replace(/^#/, "");
  if (h.length === 3) h = [...h].map((c) => c + c).join("");
  if (!/^[0-9a-f]{6}$/i.test(h)) throw new Error(`relevo-ui: cor inv\xE1lida "${hex}". Use hexadecimal, como #a5dcc6.`);
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
}
var toHex = (c) => "#" + c.map((v) => Math.round(Math.min(255, Math.max(0, v))).toString(16).padStart(2, "0")).join("");
var triplet = (hex) => parseHex(hex).join(" ");
function mix(a, b, t) {
  const x = parseHex(a);
  const y = parseHex(b);
  return toHex(x.map((v, i) => v + (y[i] - v) * t));
}
function luminance(hex) {
  const [r, g, b] = parseHex(hex).map((v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
function contrast(a, b) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}
function ensureContrast(color, grounds, ratio) {
  const ok = (c) => grounds.every((g) => contrast(c, g) >= ratio);
  const target = luminance(grounds[0]) > 0.18 ? "#000000" : "#ffffff";
  for (let t = 0; t <= 1; t += 0.04) {
    const c = mix(color, target, t);
    if (ok(c)) return c;
  }
  return target;
}

// src/themes.ts
var sans = '"Figtree", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
var porcelana = {
  colorScheme: "light",
  surface: "#e9e6e1",
  surfaceHi: "#f7f5f2",
  surfaceLo: "#ddd9d3",
  well: "#dcd8d2",
  backdrop: "#e9e6e1",
  ink: "#2b2926",
  inkSoft: "#5a564f",
  primary: "#a5dcc6",
  primaryHi: "#c0ecda",
  primaryLo: "#8accb2",
  onPrimary: "#14352a",
  primaryInk: "#14614a",
  focus: "#14785b",
  glow: "120 240 196",
  shade: "92 80 64",
  shadeAlpha: "1",
  light: "255 255 255",
  lightAlpha: "1",
  controlEdge: "rgb(92 80 64 / 0.24)",
  toneEdge: "0%",
  toneAura: "0%",
  success: "#a5dcc6",
  onSuccess: "#14352a",
  successInk: "#14614a",
  warning: "#e6d292",
  onWarning: "#3d3108",
  warningInk: "#6d5406",
  danger: "#e2918b",
  onDanger: "#3b0f0c",
  dangerInk: "#9c2b23",
  info: "#afcbe6",
  onInfo: "#132c44",
  infoInk: "#275581",
  star: "#f4bb3f",
  starEdge: "#8a5d06",
  radiusSmall: "10px",
  radiusControl: "999px",
  radiusCard: "24px",
  font: sans,
  faceOn: "none",
  faceOff: "none"
};
var nevoa = {
  colorScheme: "light",
  surface: "#e7ebf2",
  surfaceHi: "#f6f8fc",
  surfaceLo: "#d9dfe9",
  well: "#dbe1ea",
  backdrop: "#e7ebf2",
  ink: "#243442",
  inkSoft: "#4f5f70",
  primary: "#3766bf",
  primaryHi: "#4573cb",
  primaryLo: "#2a56a8",
  onPrimary: "#ffffff",
  primaryInk: "#2c58ab",
  focus: "#2f63c4",
  glow: "108 154 232",
  shade: "72 94 128",
  shadeAlpha: "0.95",
  light: "255 255 255",
  lightAlpha: "1",
  controlEdge: "rgb(72 94 128 / 0.24)",
  toneEdge: "0%",
  toneAura: "0%",
  success: "#b5dccb",
  onSuccess: "#12352a",
  successInk: "#1a6049",
  warning: "#ecdba6",
  onWarning: "#3b300c",
  warningInk: "#6b5310",
  danger: "#eaaab0",
  onDanger: "#43101a",
  dangerInk: "#9f2a3c",
  info: "#b7cdf1",
  onInfo: "#142c55",
  infoInk: "#2c58ab",
  star: "#f6bd3c",
  starEdge: "#85590a",
  radiusSmall: "10px",
  radiusControl: "16px",
  radiusCard: "20px",
  font: sans,
  faceOn: "none",
  faceOff: "none"
};
var mochi = {
  colorScheme: "light",
  surface: "#fce5ed",
  surfaceHi: "#fff6f9",
  surfaceLo: "#f6d5e1",
  well: "#f5d3df",
  backdrop: "radial-gradient(80% 60% at 0% 0%, #ffecdc 0%, rgb(255 236 220 / 0) 100%), radial-gradient(80% 70% at 100% 10%, #eadfff 0%, rgb(234 223 255 / 0) 100%), #fce5ed",
  ink: "#4d1c33",
  inkSoft: "#7d4460",
  primary: "#ff92b8",
  primaryHi: "#ffb6d0",
  primaryLo: "#f67da8",
  onPrimary: "#470b24",
  primaryInk: "#ab1c57",
  focus: "#cc2c6e",
  glow: "255 116 168",
  shade: "158 72 110",
  shadeAlpha: "0.95",
  light: "255 255 255",
  lightAlpha: "1",
  controlEdge: "rgb(158 72 110 / 0.25)",
  toneEdge: "0%",
  toneAura: "0%",
  success: "#b4ead2",
  onSuccess: "#0f3b2a",
  successInk: "#12614a",
  warning: "#ffe59c",
  onWarning: "#45340a",
  warningInk: "#74520a",
  danger: "#ff9c8c",
  onDanger: "#4a0f08",
  dangerInk: "#a82a1c",
  info: "#c6d6ff",
  onInfo: "#1c2c5e",
  infoInk: "#3a4fa6",
  star: "#ffc64a",
  starEdge: "#945c08",
  radiusSmall: "14px",
  radiusControl: "999px",
  radiusCard: "32px",
  font: '"Nunito", "Figtree", ui-rounded, "Hiragino Maru Gothic ProN", system-ui, sans-serif',
  faceOn: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 26 26'%3E%3Cg fill='%23ff9dbd'%3E%3Cellipse cx='6.2' cy='15.5' rx='2.3' ry='1.5'/%3E%3Cellipse cx='19.8' cy='15.5' rx='2.3' ry='1.5'/%3E%3C/g%3E%3Cg fill='%234d1c33'%3E%3Ccircle cx='9' cy='12' r='1.6'/%3E%3Ccircle cx='17' cy='12' r='1.6'/%3E%3C/g%3E%3Cpath d='M10.7 15.300q2.300 2.400 4.600 0' fill='none' stroke='%234d1c33' stroke-width='1.4' stroke-linecap='round'/%3E%3C/svg%3E")`,
  faceOff: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 26 26'%3E%3Cg fill='%23ff9dbd'%3E%3Cellipse cx='6.2' cy='15.5' rx='2.3' ry='1.5'/%3E%3Cellipse cx='19.8' cy='15.5' rx='2.3' ry='1.5'/%3E%3C/g%3E%3Cg fill='none' stroke='%238a4a68' stroke-width='1.4' stroke-linecap='round'%3E%3Cpath d='M7.200 12.200q1.800 1.600 3.600 0M15.200 12.200q1.800 1.600 3.600 0'/%3E%3Cpath d='M12.200 16h1.6'/%3E%3C/g%3E%3C/svg%3E")`
};
var onix = {
  colorScheme: "dark",
  surface: "#2a2c31",
  surfaceHi: "#383b42",
  surfaceLo: "#212327",
  well: "#1b1d20",
  backdrop: "radial-gradient(110% 80% at 50% -12%, #434750 0%, #2b2d32 46%, #1c1e21 100%), #26282c",
  ink: "#f1f3f6",
  inkSoft: "#b7bcc6",
  primary: "#74dcf2",
  primaryHi: "#a3ebf9",
  primaryLo: "#4cc4de",
  onPrimary: "#04262e",
  primaryInk: "#8be3f5",
  focus: "#a9edfb",
  glow: "64 200 236",
  shade: "4 5 8",
  shadeAlpha: "2",
  light: "214 226 255",
  lightAlpha: "0.13",
  controlEdge: "rgb(200 214 240 / 0.2)",
  toneEdge: "65%",
  toneAura: "22%",
  success: "#28563f",
  onSuccess: "#d5f7e3",
  successInk: "#93e2b4",
  warning: "#665124",
  onWarning: "#fdf0cc",
  warningInk: "#f2d07c",
  danger: "#7d3440",
  onDanger: "#ffe3e7",
  dangerInk: "#ffa9b5",
  info: "#374d84",
  onInfo: "#e2eaff",
  infoInk: "#afc4ff",
  star: "#ffcd5e",
  starEdge: "#ffdf97",
  radiusSmall: "8px",
  radiusControl: "14px",
  radiusCard: "22px",
  font: sans,
  faceOn: "none",
  faceOff: "none"
};
var themes = { porcelana, nevoa, mochi, onix };
function createTheme({ base = "porcelana", ...input }) {
  const from = themes[base];
  const t = { ...from };
  if (input.surface) {
    const s = input.surface;
    const dark = luminance(s) < 0.18;
    const family = dark ? onix : nevoa;
    Object.assign(t, family, {
      radiusSmall: from.radiusSmall,
      radiusControl: from.radiusControl,
      radiusCard: from.radiusCard,
      font: from.font,
      faceOn: from.faceOn,
      faceOff: from.faceOff,
      primary: from.primary,
      surface: s,
      surfaceHi: mix(s, "#ffffff", dark ? 0.09 : 0.6),
      surfaceLo: mix(s, "#000000", dark ? 0.2 : 0.06),
      well: mix(s, "#000000", dark ? 0.32 : 0.05),
      backdrop: s,
      ink: ensureContrast(mix(s, dark ? "#ffffff" : "#000000", 0.82), [s], 9),
      shade: triplet(mix(s, "#000000", dark ? 0.88 : 0.6)),
      light: "255 255 255",
      lightAlpha: dark ? "0.1" : "1"
    });
    t.inkSoft = ensureContrast(mix(t.ink, s, 0.3), [s, t.surfaceLo, t.well], 4.6);
    t.controlEdge = `rgb(${dark ? "255 255 255" : t.shade} / 0.22)`;
    for (const k of ["success", "warning", "danger", "info"]) {
      const key = `${k}Ink`;
      t[key] = ensureContrast(t[key], [t.surface, t.surfaceLo], 4.5);
    }
  }
  if (input.primary || input.surface) {
    const p = input.primary ?? t.primary;
    const grounds = [t.surface, t.surfaceLo, t.well];
    t.primary = p;
    t.primaryHi = mix(p, "#ffffff", 0.24);
    t.primaryLo = mix(p, "#000000", 0.1);
    const lightInk = Math.min(contrast("#ffffff", t.primaryHi), contrast("#ffffff", p));
    const darkInk = mix(p, "#000000", 0.82);
    t.onPrimary = lightInk >= 4.5 || lightInk > contrast(darkInk, t.primaryLo) ? "#ffffff" : darkInk;
    if (contrast(t.onPrimary, p) < 4.5) t.onPrimary = contrast("#ffffff", p) >= 4.5 ? "#ffffff" : "#000000";
    if (contrast(t.onPrimary, t.primaryHi) < 4.5) t.primaryHi = p;
    if (contrast(t.onPrimary, t.primaryLo) < 4.5) t.primaryLo = p;
    t.primaryInk = ensureContrast(p, grounds, 4.6);
    t.focus = ensureContrast(p, grounds, 3.2);
    t.glow = triplet(p);
  }
  for (const [k, v] of Object.entries(input)) {
    if (v !== void 0) t[k] = v;
  }
  return t;
}
var kebab = (k) => k.replace(/[A-Z]/g, (c) => "-" + c.toLowerCase());
function themeToVars(theme) {
  const { colorScheme, ...rest } = theme;
  const vars = { colorScheme };
  for (const [k, v] of Object.entries(rest)) vars[`--rv-${kebab(k)}`] = v;
  return vars;
}

// src/utils.ts
var import_react = require("react");

// src/cx.ts
var cx = (...parts) => parts.filter(Boolean).join(" ");

// src/utils.ts
var clamp = (v, min, max) => Math.min(max, Math.max(min, v));
var useIsoLayoutEffect = typeof window === "undefined" ? import_react.useEffect : import_react.useLayoutEffect;
function useControlled(value, defaultValue, onChange) {
  const [inner, setInner] = (0, import_react.useState)(defaultValue);
  const controlled = value !== void 0;
  const current = controlled ? value : inner;
  const set = (0, import_react.useCallback)(
    (v) => {
      if (!controlled) setInner(v);
      onChange?.(v);
    },
    [controlled, onChange]
  );
  return [current, set];
}
function mergeRefs(...refs) {
  return (node) => {
    for (const r of refs) {
      if (typeof r === "function") r(node);
      else if (r) r.current = node;
    }
  };
}
var fold = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
function useFloating(anchor, open, opts = {}) {
  const floating = (0, import_react.useRef)(null);
  const { placement = "bottom", align = "start", matchWidth = false, gap = 10 } = opts;
  const dismiss = (0, import_react.useRef)(opts.onDismiss);
  dismiss.current = opts.onDismiss;
  useIsoLayoutEffect(() => {
    const el = floating.current;
    const a = anchor.current;
    if (!open || !el || !a) return;
    try {
      if (typeof el.showPopover === "function") {
        el.setAttribute("popover", "manual");
        el.showPopover();
      }
    } catch {
    }
    const place = () => {
      const r = a.getBoundingClientRect();
      if (matchWidth) el.style.minWidth = `${r.width}px`;
      const w = el.offsetWidth;
      const h = el.offsetHeight;
      const vw = document.documentElement.clientWidth;
      const vh = window.innerHeight;
      let side = placement;
      if (side === "bottom" && r.bottom + gap + h > vh && r.top - gap - h > 0) side = "top";
      else if (side === "top" && r.top - gap - h < 0) side = "bottom";
      else if (side === "right" && r.right + gap + w > vw) side = "left";
      else if (side === "left" && r.left - gap - w < 0) side = "right";
      const along = (start, size, own) => align === "start" ? start : align === "end" ? start + size - own : start + (size - own) / 2;
      const vertical = side === "top" || side === "bottom";
      const x = vertical ? along(r.left, r.width, w) : side === "right" ? r.right + gap : r.left - gap - w;
      const y = vertical ? side === "bottom" ? r.bottom + gap : r.top - gap - h : along(r.top, r.height, h);
      const left = clamp(x, 8, Math.max(8, vw - w - 8));
      const top = clamp(y, 8, Math.max(8, vh - h - 8));
      el.style.left = `${left}px`;
      el.style.top = `${top}px`;
      el.style.setProperty("--rv-arrow", `${clamp(vertical ? r.left + r.width / 2 - left : r.top + r.height / 2 - top, 12, (vertical ? w : h) - 12)}px`);
      el.dataset.side = side;
    };
    place();
    const outside = (e) => {
      const t = e.target;
      if (!el.contains(t) && !a.contains(t)) dismiss.current?.();
    };
    window.addEventListener("resize", place);
    window.addEventListener("scroll", place, true);
    document.addEventListener("pointerdown", outside, true);
    return () => {
      window.removeEventListener("resize", place);
      window.removeEventListener("scroll", place, true);
      document.removeEventListener("pointerdown", outside, true);
      try {
        el.hidePopover?.();
      } catch {
      }
    };
  }, [open, placement, align, matchWidth, gap]);
  return floating;
}
function useThumb(list, selector, key) {
  const at = (0, import_react.useRef)(null);
  useIsoLayoutEffect(() => {
    const el = list.current;
    if (!el) return;
    const place = (animate) => {
      const on = el.querySelector(selector);
      const l = on?.offsetLeft ?? 0;
      const r = el.clientWidth - l - (on?.offsetWidth ?? 0);
      const was = at.current;
      if (was && was.l === l && was.r === r) return;
      if (animate && was) el.dataset.move = l >= was.l ? "next" : "prev";
      else delete el.dataset.move;
      el.style.setProperty("--rv-thumb-l", `${l}px`);
      el.style.setProperty("--rv-thumb-r", `${r}px`);
      at.current = { l, r };
    };
    place(true);
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(() => place(false));
    ro.observe(el);
    for (const c of Array.from(el.children)) if (!c.classList.contains("rv-thumb")) ro.observe(c);
    return () => ro.disconnect();
  }, [key, selector]);
}

// src/components/Toast.tsx
var import_react2 = require("react");

// src/icons.tsx
var import_jsx_runtime = require("react/jsx-runtime");
var make = (d, name) => {
  const Icon = (p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", { viewBox: "0 0 24 24", width: "1em", height: "1em", fill: "none", stroke: "currentColor", strokeWidth: 2.2, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", focusable: "false", ...p, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d }) });
  Icon.displayName = name;
  return Icon;
};
var CheckIcon = /* @__PURE__ */ make("M5 12.5l4.5 4.5L19 7.5", "CheckIcon");
var MinusIcon = /* @__PURE__ */ make("M6 12h12", "MinusIcon");
var PlusIcon = /* @__PURE__ */ make("M12 6v12M6 12h12", "PlusIcon");
var CloseIcon = /* @__PURE__ */ make("M7 7l10 10M17 7L7 17", "CloseIcon");
var ChevronDownIcon = /* @__PURE__ */ make("M6.5 9.5L12 15l5.5-5.5", "ChevronDownIcon");
var ChevronLeftIcon = /* @__PURE__ */ make("M14.5 6.5L9 12l5.5 5.5", "ChevronLeftIcon");
var ChevronRightIcon = /* @__PURE__ */ make("M9.5 6.5L15 12l-5.5 5.5", "ChevronRightIcon");
var CalendarIcon = /* @__PURE__ */ make("M5 7.5A1.5 1.5 0 016.5 6h11A1.5 1.5 0 0119 7.5v10a1.5 1.5 0 01-1.5 1.5h-11A1.5 1.5 0 015 17.5zM5 10.5h14M9 4v3.5M15 4v3.5", "CalendarIcon");
var SuccessIcon = /* @__PURE__ */ make("M12 21a9 9 0 100-18 9 9 0 000 18zM8.5 12.3l2.5 2.4 4.6-4.9", "SuccessIcon");
var InfoIcon = /* @__PURE__ */ make("M12 21a9 9 0 100-18 9 9 0 000 18zM12 11v5M12 7.8v.1", "InfoIcon");
var WarningIcon = /* @__PURE__ */ make("M12 4.2L2.9 19.5h18.2zM12 10v4M12 16.8v.1", "WarningIcon");
var DangerIcon = /* @__PURE__ */ make("M12 21a9 9 0 100-18 9 9 0 000 18zM12 7.5v5.5M12 16.2v.1", "DangerIcon");
var EyeIcon = /* @__PURE__ */ make("M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12zM12 14.8a2.8 2.8 0 100-5.6 2.8 2.8 0 000 5.6z", "EyeIcon");
var EyeOffIcon = /* @__PURE__ */ make("M4 4l16 16M9.9 5.8A9 9 0 0112 5.5c6 0 9.5 6.5 9.5 6.5a16 16 0 01-2.6 3.3M6.4 7.4A15.6 15.6 0 002.5 12S6 18.5 12 18.5a9.3 9.3 0 004.2-1M10 10.1a2.8 2.8 0 003.9 3.9", "EyeOffIcon");
var TrendUpIcon = /* @__PURE__ */ make("M12 19V5.5M6 11.5l6-6 6 6", "TrendUpIcon");
var TrendDownIcon = /* @__PURE__ */ make("M12 5v13.5M6 12.5l6 6 6-6", "TrendDownIcon");
var ExternalIcon = /* @__PURE__ */ make("M14 5h5v5M19 5l-8.5 8.5M10 6H7a2 2 0 00-2 2v9a2 2 0 002 2h9a2 2 0 002-2v-3", "ExternalIcon");

// src/components/Feedback.tsx
var import_jsx_runtime2 = require("react/jsx-runtime");
var toneIcon = { success: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(SuccessIcon, {}), warning: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(WarningIcon, {}), danger: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(DangerIcon, {}), info: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(InfoIcon, {}) };
function Alert({ tone = "info", title, icon, action, onClose, className, children, ...rest }) {
  const { labels } = useRelevo();
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { role: tone === "danger" || tone === "warning" ? "alert" : "status", ...rest, className: cx("rv-alert", `rv-tone--${tone}`, className), children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "rv-alert__icon", children: icon ?? toneIcon[tone] }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "rv-alert__body", children: [
      title && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("strong", { children: title }),
      children && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { children })
    ] }),
    action,
    onClose && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { type: "button", className: "rv-alert__x", "aria-label": labels.close, onClick: onClose, children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(CloseIcon, {}) })
  ] });
}
function Progress({ value, max = 100, showValue, className, style, ...rest }) {
  const p = value === void 0 ? void 0 : clamp(value / max, 0, 1);
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: cx("rv-progress", p === void 0 && "is-loop", className), style: { "--p": p ?? 0.35, ...style }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { role: "progressbar", "aria-valuemin": 0, "aria-valuemax": max, "aria-valuenow": value, ...rest, className: "rv-progress__track", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("i", {}) }),
    showValue && p !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { "aria-hidden": "true", children: [
      Math.round(p * 100),
      "%"
    ] })
  ] });
}
function ProgressRing({ value, max = 100, size = 120, className, style, children, ...rest }) {
  const p = clamp(value / max, 0, 1);
  const c = 2 * Math.PI * 42;
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { role: "progressbar", "aria-valuemin": 0, "aria-valuemax": max, "aria-valuenow": value, ...rest, className: cx("rv-ring", className), style: { "--size": `${size}px`, ...style }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("svg", { viewBox: "0 0 100 100", "aria-hidden": "true", children: p > 0 && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("circle", { cx: "50", cy: "50", r: "42", strokeDasharray: `${c * p} ${c}` }) }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: children ?? `${Math.round(p * 100)}%` })
  ] });
}
function Spinner({ size = 24, className, style, ...rest }) {
  const { labels } = useRelevo();
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { role: "status", "aria-label": labels.loading, ...rest, className: cx("rv-spinner", className), style: { fontSize: size, ...style } });
}
function Skeleton({ width = "100%", height = 16, circle, className, style, ...rest }) {
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { "aria-hidden": "true", ...rest, className: cx("rv-skeleton", className), style: { width, height: circle ? width : height, borderRadius: circle ? "50%" : void 0, ...style } });
}

// src/components/Toast.tsx
var import_jsx_runtime3 = require("react/jsx-runtime");
var EXIT = 300;
var ToastContext = /* @__PURE__ */ (0, import_react2.createContext)(null);
function useToast() {
  const api = (0, import_react2.useContext)(ToastContext);
  if (!api) throw new Error("relevo-ui: useToast precisa estar dentro de <RelevoProvider>.");
  return api;
}
function ToastCard({ item, newest, dismiss, remove }) {
  const { labels } = useRelevo();
  const [hold, setHold] = (0, import_react2.useState)(false);
  const { id, tone = "success", duration = 5e3, leaving } = item;
  (0, import_react2.useEffect)(() => {
    if (leaving) {
      const t2 = setTimeout(() => remove(id), EXIT);
      return () => clearTimeout(t2);
    }
    if (!duration || hold) return;
    const t = setTimeout(() => dismiss(id), duration);
    return () => clearTimeout(t);
  }, [id, duration, hold, leaving, dismiss, remove]);
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "rv-toast-slot", "data-state": leaving ? "out" : newest ? "in" : void 0, children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { children: /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: cx("rv-toast", `rv-tone--${tone}`), onPointerEnter: () => setHold(true), onPointerLeave: () => setHold(false), onFocus: () => setHold(true), onBlur: () => setHold(false), children: [
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "rv-alert__icon", children: toneIcon[tone] }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "rv-alert__body", children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("strong", { children: item.title }),
      item.description && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { children: item.description })
    ] }),
    item.action && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
      "button",
      {
        type: "button",
        className: "rv-toast__act",
        onClick: () => {
          item.action.onClick();
          dismiss(id);
        },
        children: item.action.label
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { type: "button", className: "rv-alert__x", "aria-label": labels.close, onClick: () => dismiss(id), children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(CloseIcon, {}) })
  ] }) }) });
}
function ToastProvider({ children }) {
  const { labels } = useRelevo();
  const [items, setItems] = (0, import_react2.useState)([]);
  const next = (0, import_react2.useRef)(1);
  const box = (0, import_react2.useRef)(null);
  const [news, setNews] = (0, import_react2.useState)(null);
  const remove = (0, import_react2.useCallback)((id) => setItems((l) => l.filter((t) => t.id !== id)), []);
  const dismiss = (0, import_react2.useCallback)((id) => setItems((l) => l.map((t) => t.id === id ? { ...t, leaving: true } : t)), []);
  const toast = (0, import_react2.useCallback)((o) => {
    const item = { ...o, id: next.current++ };
    setNews(item);
    setItems((l) => {
      const extra = l.filter((t) => !t.leaving).length - 3;
      let n = 0;
      return [...l.map((t) => !t.leaving && n++ < extra ? { ...t, leaving: true } : t), item];
    });
    return item.id;
  }, []);
  const empty2 = !items.length;
  (0, import_react2.useEffect)(() => {
    const el = box.current;
    if (!el?.showPopover) return;
    try {
      el.setAttribute("popover", "manual");
      const shown = el.matches(":popover-open");
      if (empty2) return void (shown && el.hidePopover());
      if (shown && document.querySelector("dialog:modal")) el.hidePopover();
      if (!el.matches(":popover-open")) el.showPopover();
    } catch {
    }
  }, [news?.id, empty2]);
  const say = news && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: [news.title, news.description].filter(Boolean).join(". ") }, news.id);
  const urgent = news?.tone === "danger" || news?.tone === "warning";
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(ToastContext.Provider, { value: (0, import_react2.useMemo)(() => ({ toast, dismiss }), [toast, dismiss]), children: [
    children,
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { role: "status", className: "rv-sr", children: !urgent && say }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { role: "alert", className: "rv-sr", children: urgent && say }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { ref: box, role: "region", "aria-label": labels.notifications, className: "rv-toasts", hidden: empty2, children: items.map((t) => /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(ToastCard, { item: t, newest: t.id === news?.id, dismiss, remove }, t.id)) })
  ] });
}

// src/components/Provider.tsx
var import_jsx_runtime4 = require("react/jsx-runtime");
var labelsPt = {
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
var labelsEn = {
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
var RelevoContext = /* @__PURE__ */ (0, import_react3.createContext)({ theme: "porcelana", locale: "pt-BR", labels: labelsPt, gradient: true });
var useRelevo = () => (0, import_react3.useContext)(RelevoContext);
function RelevoProvider({ theme = "porcelana", depth, gradient, contrast: contrast2 = "normal", locale = "pt-BR", labels, page = true, className, style, children, ...rest }) {
  const outer = (0, import_react3.useContext)(RelevoContext).gradient;
  const shaded = gradient ?? outer;
  const ctx = (0, import_react3.useMemo)(() => ({ theme, locale, labels: { ...labelsPt, ...labels }, gradient: shaded }), [theme, locale, labels, shaded]);
  const custom = typeof theme === "object";
  const vars = { ...custom ? themeToVars(theme) : null, ...depth !== void 0 ? { "--rv-depth": depth } : null, ...style };
  return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(RelevoContext.Provider, { value: ctx, children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { ...rest, "data-rv-theme": custom ? "custom" : theme, "data-rv-finish": shaded ? void 0 : "solid", "data-rv-contrast": contrast2 === "more" ? "more" : void 0, className: cx("rv-root", page && "rv-root--page", className), style: vars, children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(ToastProvider, { children }) }) });
}

// src/components/Layout.tsx
var import_react4 = require("react");

// src/responsive.ts
var breakpoints = { sm: 640, md: 900, lg: 1200 };
var order = ["base", "sm", "md", "lg"];
function responsive(rules) {
  const style = {};
  const marks = [];
  for (const { css, key, value, to = String, initial = "initial" } of rules) {
    if (value === void 0) continue;
    if (typeof value !== "object") {
      style[css] = to(value);
      continue;
    }
    let now = initial;
    for (const bp of order) {
      if (value[bp] !== void 0) now = to(value[bp]);
      style[`--rv-l-${key}-${bp}`] = now;
    }
    marks.push(key);
  }
  return { style, "data-rv-r": marks.length ? marks.join(" ") : void 0 };
}
var rule = (css, key, value, to, initial) => ({ css, key, value, to, initial });

// src/components/Layout.tsx
var import_jsx_runtime5 = require("react/jsx-runtime");
var gapVar = (g) => typeof g === "number" ? `${g * 4}px` : g;
var Surface = /* @__PURE__ */ (0, import_react4.forwardRef)(function Surface2({ as = "div", variant = "raised", level = 2, radius = "card", padding, className, style, ...rest }, ref) {
  return (0, import_react4.createElement)(as, {
    ref,
    ...rest,
    className: cx("rv-surface", `rv-surface--${variant}`, `rv-r-${radius}`, className),
    "data-level": level,
    style: { padding: gapVar(padding), ...style }
  });
});
var spread = { between: "space-between", around: "space-around", evenly: "space-evenly" };
var flexEdge = { start: "flex-start", end: "flex-end", ...spread };
var len = (v) => typeof v === "number" ? `${v * 4}px` : v;
var px = (v) => typeof v === "number" ? `${v}px` : v;
var Stack = /* @__PURE__ */ (0, import_react4.forwardRef)(function Stack2({ direction = "column", gap = 4, align, justify, wrap, className, style, ...rest }, ref) {
  const r = responsive([rule("flexDirection", "dir", direction), rule("gap", "gap", gap, len, "0")]);
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
    "div",
    {
      ref,
      ...rest,
      "data-rv-r": r["data-rv-r"],
      className: cx("rv-stack", className),
      style: { ...r.style, alignItems: align ?? (direction === "row" ? "center" : void 0), justifyContent: justify, flexWrap: wrap ? "wrap" : void 0, ...style }
    }
  );
});
var Flex = /* @__PURE__ */ (0, import_react4.forwardRef)(function Flex2({ as = "div", direction = "row", wrap, justify, align, gap = 4, equal, inline, className, style, ...rest }, ref) {
  const edge = (v) => flexEdge[v] ?? v;
  const r = responsive([
    rule("flexDirection", "dir", direction),
    rule("flexWrap", "wrap", wrap),
    rule("justifyContent", "justify", justify, edge),
    rule("alignItems", "align", align, edge),
    rule("gap", "gap", gap, len, "0")
  ]);
  return (0, import_react4.createElement)(as, { ref, ...rest, "data-rv-r": r["data-rv-r"], className: cx("rv-flex", inline && "rv-flex--inline", equal && "rv-flex--equal", className), style: { ...r.style, ...style } });
});
var FlexItem = /* @__PURE__ */ (0, import_react4.forwardRef)(function FlexItem2({ as = "div", grow, shrink = true, basis, order: order2, align, className, style, ...rest }, ref) {
  const r = responsive([rule("order", "order", order2, Number, "0")]);
  return (0, import_react4.createElement)(as, {
    ref,
    ...rest,
    "data-rv-r": r["data-rv-r"],
    className,
    style: { flexGrow: grow === void 0 ? void 0 : Number(grow), flexShrink: Number(shrink), flexBasis: basis === void 0 ? void 0 : px(basis), alignSelf: align && (flexEdge[align] ?? align), ...r.style, ...style }
  });
});
var Grid = /* @__PURE__ */ (0, import_react4.forwardRef)(function Grid2({ as = "div", columns, minColumn, gap = 4, rowGap, columnGap, rows, flow, align, justify, className, style, ...rest }, ref) {
  const gutter = len(columnGap ?? (typeof gap === "object" ? gap.lg ?? gap.md ?? gap.sm ?? gap.base ?? 0 : gap));
  const cols = (v) => {
    if (typeof v === "string") return v;
    if (minColumn === void 0) return `repeat(${v}, minmax(0, 1fr))`;
    return `repeat(auto-fit, minmax(min(100%, max(${px(minColumn)}, (100% - ${v - 1} * ${gutter}) / ${v})), 1fr))`;
  };
  const free = flow === "column" && columns === void 0 && minColumn === void 0;
  const auto = free ? "none" : minColumn === void 0 ? 1 : `repeat(auto-fit, minmax(min(100%, ${px(minColumn)}), 1fr))`;
  const r = responsive([
    rule("gridTemplateColumns", "cols", columns ?? auto, cols, cols(1)),
    rule("gap", "gap", gap, len, "0"),
    rule("alignItems", "align", align),
    rule("justifyItems", "jitems", justify)
  ]);
  return (0, import_react4.createElement)(as, {
    ref,
    ...rest,
    "data-rv-r": r["data-rv-r"],
    className: cx("rv-grid", className),
    style: {
      ...r.style,
      gridTemplateRows: typeof rows === "number" ? `repeat(${rows}, minmax(0, auto))` : rows,
      gridAutoFlow: flow,
      gridAutoColumns: free ? "minmax(0, 1fr)" : void 0,
      ...rowGap !== void 0 ? { rowGap: len(rowGap) } : null,
      ...columnGap !== void 0 ? { columnGap: len(columnGap) } : null,
      ...style
    }
  });
});
var GridItem = /* @__PURE__ */ (0, import_react4.forwardRef)(function GridItem2({ as = "div", span, rowSpan, start, order: order2, align, justify, className, style, ...rest }, ref) {
  const r = responsive([
    rule("gridColumn", "span", span, (v) => v === "full" ? "1 / -1" : `span ${v}`, "auto"),
    rule("gridColumnStart", "start", start, Number, "auto"),
    rule("order", "order", order2, Number, "0")
  ]);
  return (0, import_react4.createElement)(as, { ref, ...rest, "data-rv-r": r["data-rv-r"], className, style: { ...r.style, gridRow: rowSpan ? `span ${rowSpan}` : void 0, alignSelf: align, justifySelf: justify, ...style } });
});
var widths = { sm: "640px", md: "860px", lg: "1120px", xl: "1360px", full: "none" };
var Container = /* @__PURE__ */ (0, import_react4.forwardRef)(function Container2({ as = "div", size = "lg", gutter = 4, className, style, ...rest }, ref) {
  return (0, import_react4.createElement)(as, { ref, ...rest, className: cx("rv-container", className), style: { "--gutter": len(gutter), maxWidth: typeof size === "number" ? size : widths[size], ...style } });
});
var Show = ({ above, below, children }) => /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "rv-show", "data-above": above, "data-below": below, children });
function Divider({ label, labelAlign = "center", orientation = "horizontal", variant = "groove", spacing, className, style, ...rest }) {
  const space = spacing === void 0 ? void 0 : spacing * 4;
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
    "div",
    {
      role: "separator",
      "aria-orientation": orientation,
      ...rest,
      "data-align": label ? labelAlign : void 0,
      className: cx("rv-divider", `rv-divider--${orientation}`, `rv-divider--${variant}`, className),
      style: { ...orientation === "horizontal" ? { marginBlock: space } : { marginInline: space }, ...style },
      children: label && /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { children: label })
    }
  );
}
function Heading({ level = 2, size, className, ...rest }) {
  const auto = ["display", "xl", "lg", "md", "sm", "sm"][level - 1];
  return (0, import_react4.createElement)(`h${level}`, { ...rest, className: cx("rv-heading", `rv-heading--${size ?? auto}`, className) });
}
function Text({ as = "p", size = "md", tone = "default", className, ...rest }) {
  return (0, import_react4.createElement)(as, { ...rest, className: cx("rv-text", `rv-text--${size}`, tone !== "default" && `rv-tone-text--${tone}`, className) });
}

// src/components/PageLayout.tsx
var import_react5 = require("react");
var import_jsx_runtime6 = require("react/jsx-runtime");
var px2 = (v) => typeof v === "number" ? `${v}px` : v;
var PageLayout = /* @__PURE__ */ (0, import_react5.forwardRef)(function PageLayout2({ header, sidebar, aside, footer, sidebarSide = "left", sidebarWidth = 240, asideWidth = 280, maxWidth = 1360, gap = 6, padding = 4, variant = "panels", sticky, stackBelow = "md", stackedSidebar = "show", fill = true, mainAs: Main = "main", className, style, children, ...rest }, ref) {
  const root = (0, import_react5.useRef)(null);
  const top = (0, import_react5.useRef)(null);
  const hasHeader = !!header;
  (0, import_react5.useEffect)(() => {
    const h = top.current;
    if (!sticky || !hasHeader || !h || typeof ResizeObserver === "undefined") return void root.current?.style.removeProperty("--rv-page-header");
    const ro = new ResizeObserver(() => root.current?.style.setProperty("--rv-page-header", `${h.offsetHeight + gap * 4}px`));
    ro.observe(h);
    return () => ro.disconnect();
  }, [sticky, hasHeader, gap]);
  const first = sidebar && { key: "sidebar", node: sidebar, width: px2(sidebarWidth) };
  const second = aside && { key: "aside", node: aside, width: px2(asideWidth) };
  const [left, right] = sidebarSide === "left" ? [first, second] : [second, first];
  const side = (s) => s && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { "data-side": s.key, className: "rv-page__side", children: s.node }, s.key);
  const vars = {
    "--cols": [left && left.width, "minmax(0, 1fr)", right && right.width].filter(Boolean).join(" "),
    "--rows": [header && "auto", "1fr", footer && "auto"].filter(Boolean).join(" "),
    "--gap": `${gap * 4}px`,
    "--pad": `${padding * 4}px`,
    "--max": maxWidth === "full" ? "none" : `${maxWidth}px`,
    ...style
  };
  return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { ref: mergeRefs(ref, root), ...rest, "data-stack": stackBelow, "data-stacked-sidebar": stackedSidebar, className: cx("rv-page", `rv-page--${variant}`, sticky && "rv-page--sticky", fill && "rv-page--fill", className), style: vars, children: [
    header && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("header", { ref: top, className: "rv-page__header", children: header }),
    side(left),
    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Main, { className: "rv-page__main", children }),
    side(right),
    footer && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("footer", { className: "rv-page__footer", children: footer })
  ] });
});

// src/components/Button.tsx
var import_react6 = require("react");

// src/components/buttonClass.ts
var buttonClass = ({ variant = "secondary", size = "md", fullWidth = false } = {}) => cx("rv-btn", `rv-btn--${variant}`, `rv-btn--${size}`, fullWidth && "rv-btn--full");

// src/components/Button.tsx
var import_jsx_runtime7 = require("react/jsx-runtime");
var Button = /* @__PURE__ */ (0, import_react6.forwardRef)(function Button2({ variant, size, startIcon, endIcon, loading, fullWidth, disabled, className, children, type = "button", onClick, ...rest }, ref) {
  const { labels } = useRelevo();
  return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(
    "button",
    {
      ref,
      ...rest,
      type,
      disabled,
      "aria-busy": loading || void 0,
      "aria-disabled": loading || void 0,
      onClick: loading ? (e) => e.preventDefault() : onClick,
      className: cx(buttonClass({ variant, size, fullWidth }), loading && "is-loading", className),
      children: [
        startIcon && /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "rv-btn__icon", children: startIcon }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "rv-btn__label", children }),
        endIcon && /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "rv-btn__icon", children: endIcon }),
        loading && /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "rv-btn__spin rv-spinner", role: "status", "aria-label": labels.loading })
      ]
    }
  );
});
var IconButton = /* @__PURE__ */ (0, import_react6.forwardRef)(function IconButton2({ variant, size, round, pressed, className, type = "button", ...rest }, ref) {
  return /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("button", { ref, type, "aria-pressed": pressed, ...rest, className: cx(buttonClass({ variant, size }), "rv-btn--icon", round && "rv-btn--round", className) });
});
function ButtonGroup({ className, ...rest }) {
  return /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { role: "group", ...rest, className: cx("rv-btn-group", className) });
}

// src/components/Field.tsx
var import_react7 = require("react");
var import_jsx_runtime8 = require("react/jsx-runtime");
var FieldContext = /* @__PURE__ */ (0, import_react7.createContext)(null);
function useField(p) {
  const f = (0, import_react7.useContext)(FieldContext);
  const auto = (0, import_react7.useId)();
  const invalid = p.invalid ?? f?.invalid ?? false;
  return {
    // Com nome próprio, o controle é um vizinho dentro do Field (como um Select no InputGroup) e não usa o rótulo dele.
    id: p.id ?? (p["aria-label"] ? void 0 : f?.id) ?? auto,
    labelId: p["aria-label"] ? void 0 : f?.labelId,
    invalid,
    required: p.required ?? f?.required,
    disabled: p.disabled ?? f?.disabled,
    describedBy: cx(p["aria-describedby"], f?.describedBy) || void 0
  };
}
function Field({ label, hint, error, required = false, disabled = false, controlId, className, children, ...rest }) {
  const auto = (0, import_react7.useId)();
  const id = controlId ?? auto;
  const labelId = `${id}-label`;
  const hintId = `${id}-hint`;
  const errorId = `${id}-error`;
  const describedBy = cx(error ? errorId : null, hint ? hintId : null) || void 0;
  return /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(FieldContext.Provider, { value: { id, labelId, describedBy, invalid: !!error, required, disabled }, children: /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { ...rest, className: cx("rv-field", disabled && "is-disabled", className), children: [
    /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("label", { id: labelId, htmlFor: id, className: "rv-field__label", children: [
      label,
      required && /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { "aria-hidden": "true", className: "rv-field__req", children: " *" })
    ] }),
    children,
    error && /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("p", { id: errorId, role: "alert", className: "rv-field__error", children: [
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(DangerIcon, {}),
      " ",
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { children: error })
    ] }),
    hint && /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("p", { id: hintId, className: "rv-field__hint", children: hint })
  ] }) });
}

// src/components/Input.tsx
var import_react8 = require("react");

// src/password.ts
var common = /senha|password|passw0rd|qwerty|asdf|zxcv|admin|brasil|iloveyou|letmein|welcome|mudar|teste|flamengo|corinthians|palmeiras|deus|jesus|amor|abc/gi;
function passwordScore(password) {
  if (!password) return 0;
  const text = password.replace(common, "~");
  let size = 0;
  for (let i = 0; i < text.length; i++) {
    const step = i ? text.charCodeAt(i) - text.charCodeAt(i - 1) : 9;
    size += Math.abs(step) <= 1 ? 0.35 : 1;
  }
  const pool = (/[a-z]/.test(password) ? 26 : 0) + (/[A-Z]/.test(password) ? 26 : 0) + (/\d/.test(password) ? 10 : 0) + (/[^A-Za-z0-9]/.test(password) ? 33 : 0);
  const bits = size * Math.log2(pool);
  return bits < 30 ? 1 : bits < 47 ? 2 : bits < 65 ? 3 : 4;
}

// src/components/Input.tsx
var import_jsx_runtime9 = require("react/jsx-runtime");
function PasswordMeter({ id, password, strength, rules }) {
  const { labels } = useRelevo();
  const score = strength ? clamp(Math.round(typeof strength === "function" ? strength(password) : passwordScore(password)), 0, 4) : 0;
  const tests = [(p) => p.length >= 8, (p) => /[a-z]/.test(p) && /[A-Z]/.test(p), (p) => /\d/.test(p), (p) => /[^A-Za-z0-9\s]/.test(p)];
  const list = rules === true ? labels.passwordRules.map((label, i) => ({ label, test: tests[i] })) : rules || [];
  const word = score ? labels.strength[score - 1] : "";
  return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { id, className: "rv-pass__meter", "data-score": score, children: [
    strength && /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "rv-pass__bar", children: [
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "rv-pass__steps", "aria-hidden": "true", children: [1, 2, 3, 4].map((n) => /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("i", { className: n <= score ? "is-on" : void 0 }, n)) }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "rv-pass__word", "aria-hidden": "true", children: word }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { role: "status", className: "rv-sr", children: word && `${labels.passwordStrength}: ${word}` })
    ] }),
    list.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("ul", { className: "rv-pass__rules", children: list.map((r) => {
      const ok = r.test(password);
      return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("li", { className: ok ? "is-ok" : void 0, children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("i", { "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(CheckIcon, { strokeWidth: 3.2 }) }),
        r.label,
        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("span", { className: "rv-sr", children: [
          ", ",
          ok ? labels.met : labels.unmet
        ] })
      ] }, r.label);
    }) })
  ] });
}
var Input = /* @__PURE__ */ (0, import_react8.forwardRef)(function Input2({ size = "md", startIcon, endIcon, invalid, strength, rules, className, type = "text", style, onChange, ...rest }, ref) {
  const f = useField({ ...rest, invalid });
  const { labels } = useRelevo();
  const [show, setShow] = (0, import_react8.useState)(false);
  const [typed, setTyped] = (0, import_react8.useState)(String(rest.defaultValue ?? ""));
  const meterId = (0, import_react8.useId)();
  const password = type === "password";
  const metered = password && !!(strength || rules);
  const box = /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("span", { className: cx("rv-input", `rv-input--${size}`, f.invalid && "is-invalid", f.disabled && "is-disabled", !metered && className), style: metered ? void 0 : style, children: [
    startIcon && /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "rv-input__icon", children: startIcon }),
    /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
      "input",
      {
        ref,
        ...rest,
        id: f.id,
        type: password && show ? "text" : type,
        required: f.required,
        disabled: f.disabled,
        "aria-invalid": f.invalid || void 0,
        "aria-describedby": cx(f.describedBy, metered && rules && meterId) || void 0,
        onChange: (e) => {
          if (metered) setTyped(e.target.value);
          onChange?.(e);
        }
      }
    ),
    password ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("button", { type: "button", className: "rv-input__action", disabled: f.disabled, "aria-label": show ? labels.hidePassword : labels.showPassword, onClick: () => setShow(!show), children: show ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(EyeOffIcon, {}) : /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(EyeIcon, {}) }) : endIcon && /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "rv-input__icon", children: endIcon })
  ] });
  if (!metered) return box;
  return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: cx("rv-pass", className), style, children: [
    box,
    /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(PasswordMeter, { id: meterId, password: rest.value === void 0 ? typed : String(rest.value), strength, rules })
  ] });
});
var Textarea = /* @__PURE__ */ (0, import_react8.forwardRef)(function Textarea2({ invalid, className, rows = 4, ...rest }, ref) {
  const f = useField({ ...rest, invalid });
  return /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("textarea", { ref, rows, ...rest, id: f.id, required: f.required, disabled: f.disabled, "aria-invalid": f.invalid || void 0, "aria-describedby": f.describedBy, className: cx("rv-textarea", className) });
});
var NumberInput = /* @__PURE__ */ (0, import_react8.forwardRef)(function NumberInput2({ value, defaultValue = 0, onValueChange, min = -Infinity, max = Infinity, step = 1, invalid, className, style, ...rest }, ref) {
  const f = useField({ ...rest, invalid });
  const { labels } = useRelevo();
  const [v, set] = useControlled(value, defaultValue, onValueChange);
  const [draft, setDraft] = (0, import_react8.useState)(null);
  const inner = (0, import_react8.useRef)(null);
  const decimals = (String(step).split(".")[1] ?? "").length;
  const commit = (n) => set(clamp(Number(n.toFixed(decimals)), min, max));
  const bump = (dir) => {
    setDraft(null);
    commit(v + dir * step);
  };
  return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("span", { className: cx("rv-number", f.invalid && "is-invalid", f.disabled && "is-disabled", className), style, children: [
    /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("button", { type: "button", tabIndex: -1, "aria-label": labels.decrease, disabled: f.disabled || v <= min, onClick: () => bump(-1), children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(MinusIcon, {}) }),
    /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
      "input",
      {
        ref: mergeRefs(ref, inner),
        ...rest,
        id: f.id,
        inputMode: decimals ? "decimal" : "numeric",
        role: "spinbutton",
        "aria-valuenow": v,
        "aria-valuemin": Number.isFinite(min) ? min : void 0,
        "aria-valuemax": Number.isFinite(max) ? max : void 0,
        "aria-invalid": f.invalid || void 0,
        "aria-describedby": f.describedBy,
        required: f.required,
        disabled: f.disabled,
        value: draft ?? String(v),
        onChange: (e) => setDraft(e.target.value),
        onBlur: (e) => {
          if (draft !== null) {
            const n = Number(draft.replace(",", "."));
            if (draft.trim() && Number.isFinite(n)) commit(n);
            setDraft(null);
          }
          rest.onBlur?.(e);
        },
        onKeyDown: (e) => {
          if (e.key === "ArrowUp" || e.key === "ArrowDown") {
            e.preventDefault();
            bump(e.key === "ArrowUp" ? 1 : -1);
          } else if (e.key === "Enter") inner.current?.blur();
          rest.onKeyDown?.(e);
        }
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("button", { type: "button", tabIndex: -1, "aria-label": labels.increase, disabled: f.disabled || v >= max, onClick: () => bump(1), children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(PlusIcon, {}) })
  ] });
});

// src/components/OTPInput.tsx
var import_react9 = require("react");
var import_jsx_runtime10 = require("react/jsx-runtime");
var OTPInput = /* @__PURE__ */ (0, import_react9.forwardRef)(function OTPInput2({ length = 4, value, defaultValue = "", onValueChange, onComplete, type = "numeric", mask, groups, size = "md", invalid, className, style, onFocus, onBlur, onKeyDown, autoComplete, ...rest }, ref) {
  const f = useField({ ...rest, invalid });
  const [v, set] = useControlled(value, defaultValue, onValueChange);
  const [at, setAt] = (0, import_react9.useState)(null);
  const input = (0, import_react9.useRef)(null);
  const cells = (0, import_react9.useRef)(null);
  const numeric = type === "numeric";
  const clean = (s) => (numeric ? s.replace(/\D/g, "") : s.replace(/[^a-z0-9]/gi, "").toUpperCase()).slice(0, length);
  const go = (i, len2 = v.length) => {
    const to = clamp(i, 0, len2);
    input.current?.setSelectionRange(to, Math.min(to + 1, len2));
    setAt(Math.min(to, length - 1));
  };
  const change = (next, to) => {
    pending.current = to;
    if (next === v) return go(to);
    set(next);
    if (next.length === length) onComplete?.(next);
  };
  const pending = (0, import_react9.useRef)(null);
  useIsoLayoutEffect(() => {
    if (pending.current !== null && document.activeElement === input.current) go(pending.current);
    pending.current = null;
  }, [v]);
  const keys = (e) => {
    onKeyDown?.(e);
    if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey) return;
    const el = e.currentTarget;
    const s = el.selectionStart ?? 0;
    const one = (el.selectionEnd ?? 0) - s === 1;
    const move = { ArrowLeft: s - 1, ArrowRight: s + 1, Home: 0, End: length }[e.key];
    if (move !== void 0) {
      e.preventDefault();
      go(move);
    } else if ((e.key === "Backspace" || e.key === "Delete") && one) {
      e.preventDefault();
      change(v.slice(0, s) + v.slice(s + 1), e.key === "Delete" || s === v.length - 1 ? s : s - 1);
    } else if (e.key.length === 1 && !clean(e.key)) e.preventDefault();
  };
  const pick = (e) => {
    const all = Array.from(cells.current?.querySelectorAll(".rv-otp__cell") ?? []);
    const i = all.findIndex((c) => e.clientX <= c.getBoundingClientRect().right + 4);
    go(i < 0 ? length : i);
  };
  const breaks = /* @__PURE__ */ new Set();
  groups?.reduce((sum, n) => (breaks.add(sum + n), sum + n), 0);
  return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: cx("rv-otp", `rv-otp--${size}`, f.invalid && "is-invalid", f.disabled && "is-disabled", className), style, children: [
    /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { ref: cells, className: "rv-otp__cells", "aria-hidden": "true", children: Array.from({ length }, (_, i) => /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(import_react9.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: cx("rv-otp__cell", v[i] && "is-full", at === i && "is-now"), children: v[i] ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("b", { children: mask ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("i", {}) : v[i] }) : at === i && /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("em", {}) }),
      breaks.has(i + 1) && i + 1 < length && /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: "rv-otp__gap" })
    ] }, i)) }),
    /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
      "input",
      {
        ref: mergeRefs(ref, input),
        ...rest,
        id: f.id,
        type: mask ? "password" : "text",
        inputMode: numeric ? "numeric" : "text",
        autoComplete: autoComplete ?? (mask ? "off" : "one-time-code"),
        autoCapitalize: numeric ? void 0 : "characters",
        spellCheck: false,
        pattern: numeric ? `[0-9]{${length}}` : `[A-Za-z0-9]{${length}}`,
        value: v,
        required: f.required,
        disabled: f.disabled,
        "aria-invalid": f.invalid || void 0,
        "aria-describedby": f.describedBy,
        onChange: (e) => {
          const next = clean(e.target.value);
          change(next, Math.min(e.target.selectionStart ?? next.length, next.length));
        },
        onKeyDown: keys,
        onClick: pick,
        onFocus: (e) => {
          onFocus?.(e);
          go(v.length);
        },
        onBlur: (e) => {
          onBlur?.(e);
          setAt(null);
        }
      }
    )
  ] });
});

// src/components/Choice.tsx
var import_react10 = require("react");
var import_jsx_runtime11 = require("react/jsx-runtime");
var Checkbox = /* @__PURE__ */ (0, import_react10.forwardRef)(function Checkbox2({ label, description, indeterminate = false, className, style, ...rest }, ref) {
  const inner = (0, import_react10.useRef)(null);
  (0, import_react10.useEffect)(() => {
    if (inner.current) inner.current.indeterminate = indeterminate;
  });
  return /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("label", { className: cx("rv-choice", className), style, children: [
    /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("input", { ref: mergeRefs(ref, inner), type: "checkbox", ...rest }),
    /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { className: "rv-check", "aria-hidden": "true", children: indeterminate ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(MinusIcon, { strokeWidth: 3 }) : /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(CheckIcon, { strokeWidth: 3 }) }),
    (label || description) && /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("span", { className: "rv-choice__text", children: [
      label,
      description && /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("small", { children: description })
    ] })
  ] });
});
var Switch = /* @__PURE__ */ (0, import_react10.forwardRef)(function Switch2({ label, description, side = "start", className, style, ...rest }, ref) {
  return /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("label", { className: cx("rv-choice", side === "end" && "rv-choice--end", className), style, children: [
    /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("input", { ref, type: "checkbox", role: "switch", ...rest }),
    /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { className: "rv-switch", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("i", {}) }),
    (label || description) && /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("span", { className: "rv-choice__text", children: [
      label,
      description && /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("small", { children: description })
    ] })
  ] });
});
var RadioContext = /* @__PURE__ */ (0, import_react10.createContext)(null);
function RadioGroup({ label, value, defaultValue, onValueChange, name, direction = "column", disabled, className, children, ...rest }) {
  const auto = (0, import_react10.useId)();
  const [v, set] = useControlled(value, defaultValue, onValueChange);
  return /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(RadioContext.Provider, { value: { name: name ?? auto, value: v, set, disabled }, children: /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("fieldset", { role: "radiogroup", ...rest, disabled, className: cx("rv-radio-group", className), children: [
    label && /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("legend", { className: "rv-field__label", children: label }),
    /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", { className: "rv-radio-group__items", style: { flexDirection: direction }, children })
  ] }) });
}
var Radio = /* @__PURE__ */ (0, import_react10.forwardRef)(function Radio2({ value, label, description, className, style, ...rest }, ref) {
  const g = (0, import_react10.useContext)(RadioContext);
  return /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("label", { className: cx("rv-choice", className), style, children: [
    /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("input", { ref, type: "radio", value, ...rest, ...g ? { name: g.name, checked: g.value === value, onChange: () => g.set(value) } : null }),
    /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { className: "rv-check rv-check--radio", "aria-hidden": "true" }),
    (label || description) && /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("span", { className: "rv-choice__text", children: [
      label,
      description && /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("small", { children: description })
    ] })
  ] });
});
function SegmentedControl({ options, value, defaultValue, onValueChange, name, fullWidth, className, ...rest }) {
  const auto = (0, import_react10.useId)();
  const [v, set] = useControlled(value, defaultValue ?? options[0]?.value ?? "", onValueChange);
  const list = (0, import_react10.useRef)(null);
  useThumb(list, "label:has(input:checked)", v);
  return /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("fieldset", { role: "radiogroup", ref: list, ...rest, className: cx("rv-seg", fullWidth && "rv-seg--full", className), children: [
    /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { className: "rv-thumb", "aria-hidden": "true" }),
    options.map((o) => /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("label", { className: "rv-seg__item", children: [
      /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("input", { type: "radio", name: name ?? auto, value: o.value, checked: v === o.value, disabled: o.disabled, onChange: () => set(o.value) }),
      o.icon,
      /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { children: o.label })
    ] }, o.value))
  ] });
}

// src/components/Range.tsx
var import_react11 = require("react");
var import_jsx_runtime12 = require("react/jsx-runtime");
var Slider = /* @__PURE__ */ (0, import_react11.forwardRef)(function Slider2({ value, defaultValue = 0, onValueChange, min = 0, max = 100, step = 1, showValue, format = String, className, style, ...rest }, ref) {
  const f = useField(rest);
  const [v, set] = useControlled(value, defaultValue, onValueChange);
  const p = max > min ? (clamp(v, min, max) - min) / (max - min) : 0;
  return /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("span", { className: cx("rv-slider", f.disabled && "is-disabled", className), style: { "--p": p, ...style }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("input", { ref, ...rest, id: f.id, type: "range", min, max, step, value: v, disabled: f.disabled, "aria-describedby": f.describedBy, "aria-valuetext": format(v), onChange: (e) => set(Number(e.target.value)) }),
    showValue && /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("output", { htmlFor: f.id, children: format(v) })
  ] });
});
var SWEEP = 270;
var TICKS = 41;
var Knob = /* @__PURE__ */ (0, import_react11.forwardRef)(function Knob2({ value, defaultValue = 0, onValueChange, min = 0, max = 100, step = 1, size = 160, format = String, children, disabled, name, className, style, ...rest }, ref) {
  const [v, set] = useControlled(value, defaultValue, onValueChange);
  const span = max - min || 1;
  const p = clamp((v - min) / span, 0, 1);
  const drag = (0, import_react11.useRef)(null);
  const decimals = (String(step).split(".")[1] ?? "").length;
  const commit = (n) => {
    const s = Number(clamp(min + Math.round((n - min) / step) * step, min, max).toFixed(decimals));
    if (s !== v) set(s);
  };
  const angleOf = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    return Math.atan2(e.clientY - r.top - r.height / 2, e.clientX - r.left - r.width / 2) * 180 / Math.PI;
  };
  const onKeyDown = (e) => {
    const big = Math.max(step, span / 10);
    const next = { ArrowUp: v + step, ArrowRight: v + step, ArrowDown: v - step, ArrowLeft: v - step, PageUp: v + big, PageDown: v - big, Home: min, End: max }[e.key];
    if (next === void 0 || disabled) return;
    e.preventDefault();
    commit(next);
  };
  return /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: cx("rv-knob", disabled && "is-disabled", className), style: { "--size": `${size}px`, "--a": `${-SWEEP / 2 + p * SWEEP}deg`, ...style }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("svg", { viewBox: "0 0 100 100", "aria-hidden": "true", children: Array.from({ length: TICKS }, (_, i) => {
      const t = i / (TICKS - 1);
      const a = (-SWEEP / 2 + t * SWEEP - 90) * Math.PI / 180;
      return /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("circle", { className: t <= p + 1e-6 && p > 0 ? "on" : void 0, cx: (50 + 47.5 * Math.cos(a)).toFixed(2), cy: (50 + 47.5 * Math.sin(a)).toFixed(2), r: i % 10 === 0 ? 1.25 : 0.8 }, i);
    }) }),
    /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(
      "div",
      {
        ref,
        ...rest,
        role: "slider",
        tabIndex: disabled ? -1 : 0,
        "aria-valuemin": min,
        "aria-valuemax": max,
        "aria-valuenow": v,
        "aria-valuetext": format(v),
        "aria-disabled": disabled || void 0,
        className: "rv-knob__dial",
        onKeyDown,
        onPointerDown: (e) => {
          if (disabled) return;
          e.currentTarget.setPointerCapture?.(e.pointerId);
          drag.current = { last: angleOf(e), raw: v };
        },
        onPointerMove: (e) => {
          const d = drag.current;
          if (!d) return;
          const a = angleOf(e);
          const delta = (a - d.last + 540) % 360 - 180;
          d.last = a;
          d.raw = clamp(d.raw + delta / SWEEP * span, min, max);
          commit(d.raw);
        },
        onPointerUp: () => drag.current = null,
        onPointerCancel: () => drag.current = null,
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("i", { className: "rv-knob__mark", "aria-hidden": "true" }),
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { className: "rv-knob__value", "aria-hidden": "true", children: children ?? format(v) })
        ]
      }
    ),
    name && /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("input", { type: "hidden", name, value: v })
  ] });
});

// src/components/Rating.tsx
var import_react12 = require("react");
var import_jsx_runtime13 = require("react/jsx-runtime");
var shapes = {
  star: "M12 2.9l2.72 5.72 6.18.84-4.51 4.34 1.11 6.2L12 17.05 6.5 20l1.11-6.2L3.1 9.46l6.18-.84z",
  heart: "M12 20.4C5.6 15.9 3 12.7 3 9.1 3 6.3 5.1 4.3 7.7 4.3c1.7 0 3.3.9 4.3 2.4 1-1.5 2.6-2.4 4.3-2.4 2.6 0 4.7 2 4.7 4.8 0 3.6-2.6 6.8-9 11.3z"
};
var Rating = /* @__PURE__ */ (0, import_react12.forwardRef)(function Rating2({ variant = "star", value, defaultValue = null, onValueChange, max = 5, min = 1, precision = 1, readOnly, clearable, size = "md", tone = variant === "heart" ? "primary" : "gold", showValue, caption, describe, lowLabel, highLabel, name, required, disabled, className, style, "aria-label": ariaLabel, ...rest }, ref) {
  const f = useField({ ...rest, required, disabled });
  const { locale, labels } = useRelevo();
  const auto = (0, import_react12.useId)();
  const [score, set] = useControlled(value, defaultValue, onValueChange);
  const [hover, setHover] = (0, import_react12.useState)(null);
  const [picks, setPicks] = (0, import_react12.useState)(0);
  const number = variant === "number";
  const fmt = (n) => n.toLocaleString(locale, { maximumFractionDigits: 1 });
  const none = score === null || !number && score <= 0;
  const v = score ?? 0;
  const shown = readOnly ? v : hover ?? v;
  const words = !none || hover !== null ? describe?.(shown) : void 0;
  const say = (n) => {
    const text = number ? `${fmt(n)} ${labels.of} ${max}` : `${fmt(n)} ${n === 1 ? labels.star : labels.stars}`;
    const more = describe?.(n);
    return more ? `${text}, ${more}` : text;
  };
  const cls = cx("rv-rate", `rv-rate--${size}`, `rv-rate--${tone}`, number && "rv-rate--number", f.disabled && "is-disabled", f.invalid && "is-invalid", className);
  const side = (showValue || words || caption) && /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("span", { className: "rv-rate__side", children: [
    showValue && /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("strong", { children: fmt(shown) }),
    words && /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { children: words }),
    caption && /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { className: "rv-rate__cap", children: caption })
  ] });
  const draw = (i, inputs) => /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("span", { className: cx("rv-rate__item", shown > i && "is-lit", shown >= i + 1 && "is-full"), style: { "--f": clamp(shown - i, 0, 1), "--i": i }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("path", { className: "rv-rate__off", d: shapes[number ? "star" : variant] }) }),
    /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", className: "rv-rate__on", children: [
      /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("defs", { children: /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("linearGradient", { id: `${auto}-${i}`, x1: "0.2", y1: "0", x2: "0.75", y2: "1", children: [
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("stop", { className: "rv-rate__c1" }),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("stop", { className: "rv-rate__c2", offset: "0.62" })
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("path", { d: shapes[number ? "star" : variant], fill: `url(#${auto}-${i})` })
    ] }),
    inputs
  ] }, i);
  if (readOnly) {
    return /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { role: "img", "aria-label": [ariaLabel, `${fmt(v)} ${labels.of} ${max}`, describe?.(v)].filter(Boolean).join(", "), className: cls, style, children: [
      /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { className: "rv-rate__row", "aria-hidden": "true", children: number ? /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { className: "rv-rate__key is-on", children: fmt(v) }) : Array.from({ length: max }, (_, i) => draw(i)) }),
      number && /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("span", { className: "rv-rate__cap", "aria-hidden": "true", children: [
        labels.of,
        " ",
        max
      ] }),
      (words || caption || showValue && !number) && /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("span", { className: "rv-rate__side", "aria-hidden": typeof caption !== "string" || void 0, children: [
        showValue && !number && /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("strong", { children: fmt(v) }),
        words && /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { children: words }),
        caption && /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { className: "rv-rate__cap", children: caption })
      ] })
    ] });
  }
  const choose = (n) => {
    set(n);
    setPicks((p) => p + 1);
  };
  const clear = () => {
    set(null);
    setPicks(0);
    setHover(null);
  };
  const values = number ? Array.from({ length: max - min + 1 }, (_, i) => min + i) : Array.from({ length: max / precision }, (_, i) => (i + 1) * precision);
  const entry = values.includes(v) && !none ? v : values[0];
  const radio = (n, half) => /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
    "input",
    {
      id: n === entry ? f.id : void 0,
      type: "radio",
      name: name ?? auto,
      value: n,
      checked: !none && v === n,
      required: f.required,
      "aria-label": say(n),
      "data-half": half,
      onChange: () => choose(n),
      onClick: () => clearable && !none && v === n && clear(),
      onPointerEnter: (e) => e.pointerType !== "touch" && setHover(n)
    },
    n
  );
  return /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(
    "fieldset",
    {
      ref,
      role: "radiogroup",
      ...rest,
      id: void 0,
      disabled: f.disabled,
      "aria-label": ariaLabel,
      "aria-labelledby": ariaLabel ? void 0 : f.labelId,
      "aria-describedby": f.describedBy,
      "aria-invalid": f.invalid || void 0,
      "aria-required": f.required || void 0,
      className: cls,
      style: number ? { "--n": values.length, ...style } : style,
      onKeyDown: (e) => {
        rest.onKeyDown?.(e);
        if (clearable && (e.key === "Delete" || e.key === "Backspace")) {
          e.preventDefault();
          clear();
        }
      },
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("div", { className: "rv-rate__row", "data-pick": picks ? picks % 2 ? "a" : "b" : void 0, onPointerLeave: () => setHover(null), children: number ? values.map((n) => /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("label", { className: cx("rv-rate__key", !none && v === n && "is-on"), children: [
          radio(n),
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { children: n })
        ] }, n)) : Array.from({ length: max }, (_, i) => draw(i, precision === 0.5 ? [radio(i + 0.5, "left"), radio(i + 1, "right")] : radio(i + 1))) }),
        number && (lowLabel || highLabel) && /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "rv-rate__ends", "aria-hidden": "true", children: [
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { children: lowLabel }),
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { children: highLabel })
        ] }),
        side
      ]
    }
  );
});

// src/components/Select.tsx
var import_react13 = require("react");
var import_jsx_runtime14 = require("react/jsx-runtime");
var Select = /* @__PURE__ */ (0, import_react13.forwardRef)(function Select2({ options, value, defaultValue = "", onValueChange, placeholder, size = "md", name, className, style, "aria-label": ariaLabel, ...p }, ref) {
  const f = useField({ ...p, "aria-label": ariaLabel });
  const { labels } = useRelevo();
  const [v, set] = useControlled(value, defaultValue, onValueChange);
  const [open, setOpen] = (0, import_react13.useState)(false);
  const [active, setActive] = (0, import_react13.useState)(-1);
  const anchor = (0, import_react13.useRef)(null);
  const list = (0, import_react13.useId)();
  const valueId = (0, import_react13.useId)();
  const typed = (0, import_react13.useRef)({ text: "", at: 0 });
  const floating = useFloating(anchor, open, { matchWidth: true, onDismiss: () => setOpen(false) });
  const current = options.find((o) => o.value === v);
  (0, import_react13.useEffect)(() => {
    if (open) document.getElementById(`${list}-${active}`)?.scrollIntoView?.({ block: "nearest" });
  }, [open, active, list]);
  const show = () => {
    if (f.disabled) return;
    const i = options.findIndex((o) => o.value === v && !o.disabled);
    setActive(i >= 0 ? i : options.findIndex((o) => !o.disabled));
    setOpen(true);
  };
  const choose = (i) => {
    const o = options[i];
    if (!o || o.disabled) return;
    set(o.value);
    setOpen(false);
  };
  const move = (from, dir) => {
    for (let i = from; i >= 0 && i < options.length; i += dir) if (!options[i].disabled) return setActive(i);
  };
  const onKeyDown = (e) => {
    const { key } = e;
    if (!open) {
      if (["ArrowDown", "ArrowUp", "Enter", " "].includes(key)) {
        e.preventDefault();
        show();
        return;
      }
    } else if (key === "ArrowDown") return e.preventDefault(), move(active + 1, 1);
    else if (key === "ArrowUp") return e.preventDefault(), move(active - 1, -1);
    else if (key === "Home") return e.preventDefault(), move(0, 1);
    else if (key === "End") return e.preventDefault(), move(options.length - 1, -1);
    else if (key === "Escape") return e.preventDefault(), e.stopPropagation(), setOpen(false);
    else if (key === "Tab") return choose(active);
    else if (key === "Enter" || key === " " && Date.now() - typed.current.at > 600) return e.preventDefault(), choose(active);
    if (key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
      e.preventDefault();
      const t = typed.current;
      t.text = Date.now() - t.at > 600 ? key : t.text + key;
      t.at = Date.now();
      const i = options.findIndex((o) => !o.disabled && o.label.toLocaleLowerCase().startsWith(t.text.toLocaleLowerCase()));
      if (i >= 0) open ? setActive(i) : set(options[i].value);
    }
  };
  return /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("span", { ref: anchor, className: cx("rv-select", className), style, children: [
    /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)(
      "button",
      {
        ref,
        type: "button",
        id: f.id,
        role: "combobox",
        "aria-haspopup": "listbox",
        "aria-expanded": open,
        "aria-controls": list,
        "aria-activedescendant": open && active >= 0 ? `${list}-${active}` : void 0,
        "aria-label": ariaLabel ? `${ariaLabel}: ${current?.label ?? placeholder ?? labels.select}` : void 0,
        "aria-labelledby": !ariaLabel && f.labelId ? `${f.labelId} ${valueId}` : void 0,
        "aria-describedby": f.describedBy,
        "aria-invalid": f.invalid || void 0,
        "aria-required": f.required || void 0,
        disabled: f.disabled,
        className: cx("rv-select__btn", `rv-input--${size}`, f.invalid && "is-invalid"),
        onClick: () => open ? setOpen(false) : show(),
        onKeyDown,
        children: [
          current?.icon,
          /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { id: valueId, className: cx("rv-select__value", !current && "is-empty"), children: current?.label ?? placeholder ?? labels.select }),
          /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(ChevronDownIcon, { className: "rv-select__chev" })
        ]
      }
    ),
    name && /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("input", { type: "hidden", name, value: v }),
    /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("div", { ref: floating, className: "rv-pop", hidden: !open, children: /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("ul", { id: list, role: "listbox", className: "rv-list", "aria-label": ariaLabel, "aria-labelledby": ariaLabel ? void 0 : f.labelId, children: options.map((o, i) => /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)(
      "li",
      {
        id: `${list}-${i}`,
        role: "option",
        "aria-selected": o.value === v,
        "aria-disabled": o.disabled || void 0,
        className: cx("rv-item", i === active && "is-active"),
        onPointerMove: () => !o.disabled && i !== active && setActive(i),
        onPointerDown: (e) => e.preventDefault(),
        onClick: () => choose(i),
        children: [
          o.icon,
          /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("span", { className: "rv-item__text", children: [
            o.label,
            o.description && /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("small", { children: o.description })
          ] }),
          o.value === v && /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(CheckIcon, { className: "rv-item__check" })
        ]
      },
      o.value
    )) }) })
  ] });
});

// src/components/Combobox.tsx
var import_react14 = require("react");
var import_jsx_runtime15 = require("react/jsx-runtime");
var Core = /* @__PURE__ */ (0, import_react14.forwardRef)(function Core2({ multi, chosen, setChosen, clearable, max, options, placeholder, onSearch, filter = true, loading, onCreate, emptyText, size = "md", startIcon, name, className, style, "aria-label": ariaLabel, ...p }, ref) {
  const f = useField({ ...p, "aria-label": ariaLabel });
  const { labels } = useRelevo();
  const [text, setText] = (0, import_react14.useState)(null);
  const [open, setOpen] = (0, import_react14.useState)(false);
  const [active, setActive] = (0, import_react14.useState)(0);
  const anchor = (0, import_react14.useRef)(null);
  const input = (0, import_react14.useRef)(null);
  const list = (0, import_react14.useId)();
  const floating = useFloating(anchor, open, { matchWidth: true, onDismiss: () => setOpen(false) });
  const byValue = (v) => options.find((o) => o.value === v);
  const current = multi ? "" : byValue(chosen[0] ?? "")?.label ?? "";
  const typed = text ?? "";
  const needle = fold(typed.trim());
  const found = filter && needle ? options.filter((o) => fold(`${o.label} ${o.keywords ?? ""}`).includes(needle)) : options;
  const fresh = !!onCreate && !!needle && !loading && !options.some((o) => fold(o.label) === needle);
  const full = multi && max !== void 0 && chosen.length >= max;
  const blocked = (o) => !!o.disabled || full && !chosen.includes(o.value);
  const total = found.length + (fresh ? 1 : 0);
  (0, import_react14.useEffect)(() => {
    if (open) document.getElementById(`${list}-${active}`)?.scrollIntoView?.({ block: "nearest" });
  }, [open, active, list]);
  const show = () => {
    if (f.disabled || open) return;
    const at = multi ? -1 : options.findIndex((o) => o.value === chosen[0]);
    setActive(Math.max(at, 0));
    setOpen(true);
  };
  const search = (t) => {
    setText(t);
    setActive(0);
    setOpen(true);
    onSearch?.(t);
  };
  const reset = () => {
    if (text) onSearch?.("");
    setText(null);
  };
  const remove = (v) => setChosen(chosen.filter((x) => x !== v));
  const pick = (i) => {
    if (fresh && i === found.length) {
      onCreate(typed.trim());
      reset();
      return setOpen(multi);
    }
    const o = found[i];
    if (!o || blocked(o)) return;
    if (multi) {
      if (chosen.includes(o.value)) remove(o.value);
      else setChosen([...chosen, o.value]);
      if (text) {
        reset();
        setActive(options.indexOf(o));
      }
    } else {
      setChosen([o.value]);
      reset();
      setOpen(false);
    }
  };
  const move = (dir) => {
    for (let n = 1; n <= total; n++) {
      const i = (active + dir * n + total * n) % total;
      if (i === found.length || !blocked(found[i])) return setActive(i);
    }
  };
  const onKeyDown = (e) => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (!open) show();
      else if (total) move(e.key === "ArrowDown" ? 1 : -1);
    } else if (e.key === "Enter" && open) {
      e.preventDefault();
      pick(active);
    } else if (e.key === "Escape" && (open || text)) {
      e.preventDefault();
      e.stopPropagation();
      reset();
      setOpen(false);
    } else if (e.key === "Backspace" && multi && !typed && chosen.length) remove(chosen.at(-1));
  };
  const mark = (label) => {
    const at = needle ? fold(label).indexOf(needle) : -1;
    if (at < 0 || fold(label).length !== label.length) return label;
    return /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(import_jsx_runtime15.Fragment, { children: [
      label.slice(0, at),
      /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("mark", { children: label.slice(at, at + needle.length) }),
      label.slice(at + needle.length)
    ] });
  };
  const row = (o, i) => {
    const on = chosen.includes(o.value);
    return /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { id: `${list}-${i}`, role: "option", "aria-selected": on, "aria-disabled": blocked(o) || void 0, className: cx("rv-item", i === active && "is-active"), onPointerMove: () => i !== active && !blocked(o) && setActive(i), onPointerDown: (e) => e.preventDefault(), onClick: () => pick(i), children: [
      o.icon,
      /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("span", { className: "rv-item__text", children: [
        mark(o.label),
        o.description && /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("small", { children: o.description })
      ] }),
      on && /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(CheckIcon, { className: "rv-item__check" })
    ] }, o.value);
  };
  const groups = [];
  found.forEach((o, i) => {
    if (!groups.length || groups.at(-1).name !== o.group) groups.push({ name: o.group, rows: [] });
    groups.at(-1).rows.push(row(o, i));
  });
  const clear = clearable && !f.disabled && (chosen.length > 0 || typed !== "");
  return /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { ref: anchor, className: cx("rv-combo", className), style, children: [
    /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(
      "div",
      {
        className: cx("rv-input", `rv-input--${size}`, multi && "rv-combo--multi", f.invalid && "is-invalid", f.disabled && "is-disabled"),
        onPointerDown: (e) => {
          if (e.target === input.current || e.target.closest("button")) return;
          e.preventDefault();
          input.current?.focus();
          show();
        },
        children: [
          startIcon && /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("span", { className: "rv-input__icon", children: startIcon }),
          multi && chosen.map((v) => {
            const label = byValue(v)?.label ?? v;
            return /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("span", { className: "rv-chip rv-combo__chip", children: [
              /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("span", { children: label }),
              /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("button", { type: "button", tabIndex: -1, disabled: f.disabled, className: "rv-chip__x", "aria-label": `${labels.remove} ${label}`, onClick: () => {
                remove(v);
                input.current?.focus();
              }, children: /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(CloseIcon, {}) })
            ] }, v);
          }),
          /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(
            "input",
            {
              ref: mergeRefs(ref, input),
              id: f.id,
              type: "text",
              role: "combobox",
              autoComplete: "off",
              spellCheck: false,
              "aria-autocomplete": "list",
              "aria-expanded": open,
              "aria-controls": list,
              "aria-activedescendant": open && total ? `${list}-${active}` : void 0,
              "aria-label": ariaLabel,
              "aria-describedby": f.describedBy,
              "aria-invalid": f.invalid || void 0,
              required: f.required && !chosen.length,
              disabled: f.disabled,
              placeholder: multi && chosen.length ? void 0 : placeholder ?? labels.select,
              value: text ?? current,
              onChange: (e) => search(e.target.value),
              onClick: show,
              onFocus: (e) => !multi && e.target.select(),
              onBlur: () => {
                if (!multi && clearable && text === "" && chosen.length) setChosen([]);
                reset();
                setOpen(false);
              },
              onKeyDown
            }
          ),
          clear && /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(
            "button",
            {
              type: "button",
              tabIndex: -1,
              className: "rv-input__action rv-combo__clear",
              "aria-label": labels.clear,
              onPointerDown: (e) => e.preventDefault(),
              onClick: () => {
                setChosen([]);
                reset();
                input.current?.focus();
              },
              children: /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(CloseIcon, {})
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(ChevronDownIcon, { className: cx("rv-select__chev rv-combo__chev", open && "is-open") })
        ]
      }
    ),
    name && (multi ? chosen.map((v) => /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("input", { type: "hidden", name, value: v }, v)) : /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("input", { type: "hidden", name, value: chosen[0] ?? "" })),
    /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { ref: floating, className: "rv-pop", hidden: !open, children: [
      /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { id: list, role: "listbox", "aria-multiselectable": multi || void 0, "aria-label": ariaLabel, "aria-labelledby": ariaLabel ? void 0 : f.labelId, "aria-busy": loading || void 0, className: "rv-list", children: [
        !loading && groups.map((g, i) => g.name ? /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { role: "group", "aria-labelledby": `${list}-g${i}`, children: [
          /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("div", { id: `${list}-g${i}`, role: "presentation", className: "rv-list__head", children: g.name }),
          g.rows
        ] }, g.name) : /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(import_react14.Fragment, { children: g.rows }, i)),
        fresh && /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { id: `${list}-${found.length}`, role: "option", "aria-selected": false, className: cx("rv-item", active === found.length && "is-active"), onPointerMove: () => setActive(found.length), onPointerDown: (e) => e.preventDefault(), onClick: () => pick(found.length), children: [
          /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(PlusIcon, {}),
          /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("span", { className: "rv-item__text", children: [
            labels.create,
            " \u201C",
            typed.trim(),
            "\u201D"
          ] })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("div", { role: "status", className: cx("rv-list__note", !loading && total > 0 && "rv-sr"), children: loading ? /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(import_jsx_runtime15.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("span", { className: "rv-spinner", "aria-hidden": "true" }),
        " ",
        labels.loading
      ] }) : open && !total && (emptyText ?? labels.noResults) })
    ] })
  ] });
});
var Combobox = /* @__PURE__ */ (0, import_react14.forwardRef)(function Combobox2({ value, defaultValue = null, onValueChange, clearable = true, ...rest }, ref) {
  const [v, set] = useControlled(value, defaultValue, onValueChange);
  return /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(Core, { ref, ...rest, multi: false, clearable, chosen: v === null ? [] : [v], setChosen: (l) => set(l[0] ?? null) });
});
var empty = [];
var MultiCombobox = /* @__PURE__ */ (0, import_react14.forwardRef)(function MultiCombobox2({ value, defaultValue = empty, onValueChange, clearable = true, ...rest }, ref) {
  const [v, set] = useControlled(value, defaultValue, onValueChange);
  return /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(Core, { ref, ...rest, multi: true, clearable, chosen: v, setChosen: set });
});

// src/components/InputGroup.tsx
var import_react15 = require("react");
var import_jsx_runtime16 = require("react/jsx-runtime");
var InputGroup = /* @__PURE__ */ (0, import_react15.forwardRef)(function InputGroup2({ className, ...rest }, ref) {
  return /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("div", { ref, role: "group", ...rest, className: cx("rv-igroup", className) });
});
function InputAddon({ className, ...rest }) {
  return /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("span", { ...rest, className: cx("rv-igroup__addon", className) });
}

// src/components/Calendar.tsx
var import_react16 = require("react");
var import_jsx_runtime17 = require("react/jsx-runtime");
var day = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
var add = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
var addMonths = (d, n) => {
  const last = new Date(d.getFullYear(), d.getMonth() + n + 1, 0).getDate();
  return new Date(d.getFullYear(), d.getMonth() + n, Math.min(d.getDate(), last));
};
var same = (a, b) => !!a && !!b && a.toDateString() === b.toDateString();
var iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
function useFormats(locale) {
  return (0, import_react16.useMemo)(
    () => ({
      month: new Intl.DateTimeFormat(locale, { month: "long", year: "numeric" }),
      short: new Intl.DateTimeFormat(locale, { weekday: "short" }),
      long: new Intl.DateTimeFormat(locale, { weekday: "long" }),
      full: new Intl.DateTimeFormat(locale, { dateStyle: "full" })
    }),
    [locale]
  );
}
function dateFromKey(e, focus, weekStartsOn) {
  const col = (focus.getDay() - weekStartsOn + 7) % 7;
  return {
    ArrowLeft: () => add(focus, -1),
    ArrowRight: () => add(focus, 1),
    ArrowUp: () => add(focus, -7),
    ArrowDown: () => add(focus, 7),
    Home: () => add(focus, -col),
    End: () => add(focus, 6 - col),
    PageUp: () => addMonths(focus, e.shiftKey ? -12 : -1),
    PageDown: () => addMonths(focus, e.shiftKey ? 12 : 1)
  }[e.key]?.();
}
var outOf = (d, min, max) => min && d < day(min) || max && d > day(max) || false;
function Month({ month, focus, weekStartsOn, outside, off, state, onPick, onHover, prev, next }) {
  const { locale } = useRelevo();
  const fmt = useFormats(locale);
  const title = (0, import_react16.useId)();
  const today = /* @__PURE__ */ new Date();
  const first = new Date(month.getFullYear(), month.getMonth(), 1);
  const start = add(first, -((first.getDay() - weekStartsOn + 7) % 7));
  const weeks = Array.from({ length: 6 }, (_, w) => Array.from({ length: 7 }, (_2, d) => add(start, w * 7 + d)));
  return /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "rv-cal__month", children: [
    /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "rv-cal__head", children: [
      prev || /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", {}),
      /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("strong", { id: title, "aria-live": "polite", children: fmt.month.format(first) }),
      next || /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", {})
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("table", { role: "grid", "aria-labelledby": title, onPointerLeave: onHover && (() => onHover(null)), children: [
      /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("tr", { children: weeks[0].map((d) => /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("th", { scope: "col", abbr: fmt.long.format(d), children: fmt.short.format(d).replace(".", "").slice(0, 3) }, d.getDay())) }) }),
      /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("tbody", { children: weeks.map((w) => /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("tr", { children: w.map((d) => {
        const out = d.getMonth() !== first.getMonth();
        if (out && !outside) return /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "rv-cal__blank" }) }, iso(d));
        const s = state(d);
        return /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("td", { role: "gridcell", "aria-selected": s.selected, "data-part": s.part, children: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
          "button",
          {
            type: "button",
            tabIndex: same(d, focus) ? 0 : -1,
            disabled: off(d),
            "aria-label": s.note ? `${fmt.full.format(d)}, ${s.note}` : fmt.full.format(d),
            "aria-current": same(d, today) ? "date" : void 0,
            "aria-pressed": s.pressed,
            className: out ? "is-out" : void 0,
            onClick: () => onPick(d),
            onPointerEnter: onHover && (() => onHover(d)),
            onFocus: onHover && (() => onHover(d)),
            children: d.getDate()
          }
        ) }, iso(d));
      }) }, iso(w[0]))) })
    ] })
  ] });
}
function Arrow({ dir, onClick }) {
  const { labels } = useRelevo();
  return /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("button", { type: "button", className: "rv-btn rv-btn--secondary rv-btn--sm rv-btn--icon", "aria-label": dir === "next" ? labels.nextMonth : labels.previousMonth, onClick, children: dir === "next" ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(ChevronRightIcon, {}) : /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(ChevronLeftIcon, {}) });
}
function useDayFocus(focus, autoFocus) {
  const box = (0, import_react16.useRef)(null);
  const move = (0, import_react16.useRef)(!!autoFocus);
  (0, import_react16.useEffect)(() => {
    if (!move.current) return;
    move.current = false;
    box.current?.querySelector('td [tabindex="0"]')?.focus();
  }, [focus]);
  return { box, move };
}
function Calendar({ value, defaultValue = null, onValueChange, min, max, weekStartsOn = 0, autoFocus, className, style }) {
  const [v, set] = useControlled(value, defaultValue, onValueChange);
  const [focus, setFocus] = (0, import_react16.useState)(() => day(v ?? /* @__PURE__ */ new Date()));
  const { box, move } = useDayFocus(focus, autoFocus);
  return /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
    "div",
    {
      ref: box,
      className: cx("rv-cal", className),
      style,
      onKeyDown: (e) => {
        const next = e.target.closest("td") && dateFromKey(e, focus, weekStartsOn);
        if (!next) return;
        e.preventDefault();
        move.current = true;
        setFocus(next);
      },
      children: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
        Month,
        {
          month: focus,
          focus,
          weekStartsOn,
          outside: true,
          off: (d) => outOf(d, min, max),
          state: (d) => ({ selected: same(d, v), pressed: same(d, v) }),
          onPick: (d) => {
            setFocus(d);
            set(d);
          },
          prev: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(Arrow, { dir: "previous", onClick: () => setFocus(addMonths(focus, -1)) }),
          next: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(Arrow, { dir: "next", onClick: () => setFocus(addMonths(focus, 1)) })
        }
      )
    }
  );
}
function DatePicker({ value, defaultValue = null, onValueChange, placeholder, size = "md", name, className, style, "aria-label": ariaLabel, id, disabled, required, invalid, ...cal }) {
  const f = useField({ id, disabled, required, invalid });
  const { locale, labels } = useRelevo();
  const [v, set] = useControlled(value, defaultValue, onValueChange);
  const [open, setOpen] = (0, import_react16.useState)(false);
  const anchor = (0, import_react16.useRef)(null);
  const btn = (0, import_react16.useRef)(null);
  const valueId = (0, import_react16.useId)();
  const floating = useFloating(anchor, open, { onDismiss: () => setOpen(false) });
  const text = v ? new Intl.DateTimeFormat(locale, { dateStyle: "medium" }).format(v) : placeholder ?? labels.selectDate;
  const close = () => {
    setOpen(false);
    btn.current?.focus();
  };
  return /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("span", { ref: anchor, className: cx("rv-select", className), style, children: [
    /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(
      "button",
      {
        ref: btn,
        type: "button",
        id: f.id,
        "aria-haspopup": "dialog",
        "aria-expanded": open,
        "aria-label": ariaLabel ? `${ariaLabel}: ${text}` : void 0,
        "aria-labelledby": !ariaLabel && f.labelId ? `${f.labelId} ${valueId}` : void 0,
        "aria-describedby": f.describedBy,
        disabled: f.disabled,
        className: cx("rv-select__btn", `rv-input--${size}`, f.invalid && "is-invalid"),
        onClick: () => setOpen(!open),
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(CalendarIcon, {}),
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { id: valueId, className: cx("rv-select__value", !v && "is-empty"), children: text })
        ]
      }
    ),
    name && /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("input", { type: "hidden", name, value: v ? iso(v) : "" }),
    /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
      "div",
      {
        ref: floating,
        role: "dialog",
        "aria-label": labels.selectDate,
        className: "rv-pop rv-pop--cal",
        hidden: !open,
        onKeyDown: (e) => {
          if (e.key === "Escape") {
            e.preventDefault();
            e.stopPropagation();
            close();
          }
        },
        children: open && /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
          Calendar,
          {
            ...cal,
            autoFocus: true,
            value: v,
            onValueChange: (d) => {
              set(d);
              close();
            }
          }
        )
      }
    )
  ] });
}
var NARROW = "(max-width: 760px)";
var useNarrow = () => (0, import_react16.useSyncExternalStore)(
  (cb) => {
    const m = typeof matchMedia === "function" ? matchMedia(NARROW) : null;
    m?.addEventListener("change", cb);
    return () => m?.removeEventListener("change", cb);
  },
  () => typeof matchMedia === "function" && matchMedia(NARROW).matches,
  () => false
);
var countDays = (r) => Math.round((+day(r.end) - +day(r.start)) / 864e5) + 1;
var monthIndex = (d) => d.getFullYear() * 12 + d.getMonth();
function RangeCalendar({ value, defaultValue = null, onValueChange, min, max, months = 2, presets, weekStartsOn = 0, autoFocus, className, style }) {
  const { labels } = useRelevo();
  const [v, set] = useControlled(value, defaultValue, onValueChange);
  const [anchor, setAnchor] = (0, import_react16.useState)(null);
  const [hover, setHover] = (0, import_react16.useState)(null);
  const [focus, setFocus] = (0, import_react16.useState)(() => day(v?.start ?? /* @__PURE__ */ new Date()));
  const { box, move } = useDayFocus(focus, autoFocus);
  const count = useNarrow() ? 1 : months;
  const frame = (d) => {
    const over = max ? monthIndex(d) + count - 1 - monthIndex(max) : 0;
    return new Date(d.getFullYear(), d.getMonth() - clamp(over, 0, count - 1), 1);
  };
  const [view, setView] = (0, import_react16.useState)(() => frame(focus));
  const off = (d) => outOf(d, min, max);
  const go = (d) => {
    setFocus(d);
    const i = monthIndex(d) - monthIndex(view);
    if (i < 0) setView(frame(d));
    else if (i >= count) setView(new Date(d.getFullYear(), d.getMonth() - count + 1, 1));
  };
  const shift = (n) => {
    setView(new Date(view.getFullYear(), view.getMonth() + n, 1));
    setFocus(addMonths(focus, n));
  };
  const pick = (d) => {
    setFocus(d);
    if (!anchor) return setAnchor(d);
    setAnchor(null);
    set(d < anchor ? { start: d, end: anchor } : { start: anchor, end: d });
  };
  const tip = hover && !off(hover) ? hover : anchor;
  const shown = anchor && tip ? tip < anchor ? { start: tip, end: anchor } : { start: anchor, end: tip } : v && { start: day(v.start), end: day(v.end) };
  const days = shown ? countDays(shown) : 0;
  const total = `${days} ${days === 1 ? labels.day : labels.days}`;
  const state = (d) => {
    if (!shown || d < shown.start || d > shown.end) return { selected: false, pressed: false };
    const start = same(d, shown.start);
    const end = same(d, shown.end);
    const fixed = anchor ? same(d, anchor) : start || end;
    return {
      selected: true,
      pressed: fixed,
      part: start && end ? "single" : start ? "start" : end ? "end" : "mid",
      note: anchor ? void 0 : start ? labels.rangeStart : end ? labels.rangeEnd : void 0
    };
  };
  return /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(
    "div",
    {
      ref: box,
      className: cx("rv-range", className),
      style,
      "data-picking": anchor ? "" : void 0,
      onKeyDown: (e) => {
        if (e.key === "Escape" && anchor) {
          e.preventDefault();
          e.stopPropagation();
          return setAnchor(null);
        }
        const next = e.target.closest("td") && dateFromKey(e, focus, weekStartsOn);
        if (!next) return;
        e.preventDefault();
        move.current = true;
        go(next);
      },
      children: [
        presets && presets.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { className: "rv-range__presets", role: "group", "aria-label": labels.shortcuts, children: presets.map((p) => {
          const on = !anchor && !!v && same(v.start, p.range.start) && same(v.end, p.range.end);
          return /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
            "button",
            {
              type: "button",
              className: cx("rv-chip", on && "is-on"),
              "aria-pressed": on,
              disabled: off(day(p.range.start)) || off(day(p.range.end)),
              onClick: () => {
                setAnchor(null);
                go(day(p.range.start));
                set({ start: day(p.range.start), end: day(p.range.end) });
              },
              children: p.label
            },
            p.label
          );
        }) }),
        /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "rv-range__main", children: [
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { className: "rv-range__months", children: Array.from({ length: count }, (_, i) => /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { className: "rv-cal", children: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
            Month,
            {
              month: new Date(view.getFullYear(), view.getMonth() + i, 1),
              focus,
              weekStartsOn,
              outside: false,
              off,
              state,
              onPick: pick,
              onHover: setHover,
              prev: i === 0 && /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(Arrow, { dir: "previous", onClick: () => shift(-1) }),
              next: i === count - 1 && /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(Arrow, { dir: "next", onClick: () => shift(1) })
            }
          ) }, i)) }),
          /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "rv-range__foot", children: [
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { role: "status", children: anchor ? labels.pickEnd : v ? total : labels.pickStart }),
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
              "button",
              {
                type: "button",
                className: "rv-btn rv-btn--ghost rv-btn--sm",
                disabled: !v && !anchor,
                onClick: () => {
                  setAnchor(null);
                  if (v) set(null);
                },
                children: labels.clear
              }
            )
          ] })
        ] })
      ]
    }
  );
}
var DateRangePicker = /* @__PURE__ */ (0, import_react16.forwardRef)(function DateRangePicker2({ value, defaultValue = null, onValueChange, placeholder, size = "md", startName, endName, className, style, "aria-label": ariaLabel, id, disabled, required, invalid, ...cal }, ref) {
  const f = useField({ id, disabled, required, invalid });
  const { locale, labels } = useRelevo();
  const [v, set] = useControlled(value, defaultValue, onValueChange);
  const [open, setOpen] = (0, import_react16.useState)(false);
  const anchor = (0, import_react16.useRef)(null);
  const btn = (0, import_react16.useRef)(null);
  const valueId = (0, import_react16.useId)();
  const floating = useFloating(anchor, open, { onDismiss: () => setOpen(false) });
  const text = v ? new Intl.DateTimeFormat(locale, { dateStyle: "medium" }).formatRange(day(v.start), day(v.end)) : placeholder ?? labels.selectRange;
  const close = () => {
    setOpen(false);
    btn.current?.focus();
  };
  return /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("span", { ref: anchor, className: cx("rv-select", className), style, children: [
    /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(
      "button",
      {
        ref: mergeRefs(ref, btn),
        type: "button",
        id: f.id,
        "aria-haspopup": "dialog",
        "aria-expanded": open,
        "aria-label": ariaLabel ? `${ariaLabel}: ${text}` : void 0,
        "aria-labelledby": !ariaLabel && f.labelId ? `${f.labelId} ${valueId}` : void 0,
        "aria-describedby": f.describedBy,
        disabled: f.disabled,
        className: cx("rv-select__btn", `rv-input--${size}`, f.invalid && "is-invalid"),
        onClick: () => setOpen(!open),
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(CalendarIcon, {}),
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { id: valueId, className: cx("rv-select__value", !v && "is-empty"), children: text })
        ]
      }
    ),
    startName && /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("input", { type: "hidden", name: startName, value: v ? iso(v.start) : "" }),
    endName && /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("input", { type: "hidden", name: endName, value: v ? iso(v.end) : "" }),
    /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
      "div",
      {
        ref: floating,
        role: "dialog",
        "aria-label": labels.selectRange,
        className: "rv-pop rv-pop--cal",
        hidden: !open,
        onKeyDown: (e) => {
          if (e.key === "Escape" && !e.defaultPrevented) {
            e.preventDefault();
            e.stopPropagation();
            close();
          }
        },
        children: open && /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
          RangeCalendar,
          {
            ...cal,
            autoFocus: true,
            value: v,
            onValueChange: (r) => {
              set(r);
              if (r) close();
            }
          }
        )
      }
    )
  ] });
});

// src/components/Menu.tsx
var import_react17 = require("react");
var import_jsx_runtime18 = require("react/jsx-runtime");
var MenuContext = /* @__PURE__ */ (0, import_react17.createContext)(() => {
});
function Menu({ trigger, children, placement = "bottom", align = "start" }) {
  const [open, setOpen] = (0, import_react17.useState)(false);
  const anchor = (0, import_react17.useRef)(null);
  const id = (0, import_react17.useId)();
  const floating = useFloating(anchor, open, { placement, align, onDismiss: () => setOpen(false) });
  const items = () => Array.from(floating.current?.querySelectorAll('[role="menuitem"]:not(:disabled)') ?? []);
  const close = (refocus = true) => {
    setOpen(false);
    if (refocus) anchor.current?.querySelector("button,a,[tabindex]")?.focus();
  };
  (0, import_react17.useEffect)(() => {
    if (open) items()[0]?.focus();
  }, [open]);
  const onKeyDown = (e) => {
    const all = items();
    const i = all.indexOf(document.activeElement);
    const go = (n) => {
      e.preventDefault();
      all[(n + all.length) % all.length]?.focus();
    };
    if (e.key === "ArrowDown") go(i + 1);
    else if (e.key === "ArrowUp") go(i - 1);
    else if (e.key === "Home") go(0);
    else if (e.key === "End") go(all.length - 1);
    else if (e.key === "Tab") close();
    else if (e.key === "Escape") {
      e.preventDefault();
      e.stopPropagation();
      close();
    } else if (e.key.length === 1) {
      const next = [...all.slice(i + 1), ...all.slice(0, i + 1)].find((el) => el.textContent?.trim().toLowerCase().startsWith(e.key.toLowerCase()));
      next?.focus();
    }
  };
  return /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("span", { ref: anchor, className: "rv-anchor", children: [
    (0, import_react17.cloneElement)(trigger, {
      "aria-haspopup": "menu",
      "aria-expanded": open,
      "aria-controls": id,
      onClick: (e) => {
        trigger.props.onClick?.(e);
        setOpen((o) => !o);
      }
    }),
    /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("div", { ref: floating, className: "rv-pop", hidden: !open, children: /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("div", { id, role: "menu", className: "rv-list", onKeyDown, children: /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(MenuContext.Provider, { value: close, children }) }) })
  ] });
}
function MenuItem({ onSelect, icon, shortcut, danger, className, children, ...rest }) {
  const close = (0, import_react17.useContext)(MenuContext);
  return /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)(
    "button",
    {
      type: "button",
      role: "menuitem",
      tabIndex: -1,
      ...rest,
      className: cx("rv-item", danger && "rv-item--danger", className),
      onClick: (e) => {
        rest.onClick?.(e);
        close();
        onSelect?.();
      },
      children: [
        icon,
        /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("span", { className: "rv-item__text", children }),
        shortcut && /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("kbd", { children: shortcut })
      ]
    }
  );
}
var MenuSeparator = () => /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("div", { role: "separator", className: "rv-divider rv-divider--horizontal rv-divider--menu" });
function Tooltip({ content, title, shortcut, children, placement = "top", delay = 250 }) {
  const [open, setOpen] = (0, import_react17.useState)(false);
  const anchor = (0, import_react17.useRef)(null);
  const id = (0, import_react17.useId)();
  const timer = (0, import_react17.useRef)(void 0);
  const floating = useFloating(anchor, open, { placement, align: "center" });
  const show = (wait) => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setOpen(true), wait);
  };
  const hide = () => {
    clearTimeout(timer.current);
    setOpen(false);
  };
  (0, import_react17.useEffect)(() => () => clearTimeout(timer.current), []);
  return /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)(
    "span",
    {
      ref: anchor,
      className: "rv-anchor",
      onPointerEnter: (e) => e.pointerType !== "touch" && show(delay),
      onPointerLeave: hide,
      onFocus: () => show(0),
      onBlur: hide,
      onKeyDown: (e) => {
        if (e.key === "Escape" && open) {
          e.stopPropagation();
          hide();
        }
      },
      children: [
        (0, import_react17.cloneElement)(children, { "aria-describedby": open ? id : void 0 }),
        /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("div", { ref: floating, id, role: "tooltip", className: "rv-tip", hidden: !open, children: [
          title && /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("strong", { children: title }),
          /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("span", { children: content }),
          shortcut && /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("kbd", { children: shortcut })
        ] })
      ]
    }
  );
}

// src/components/Navigation.tsx
var import_react18 = require("react");
var import_jsx_runtime19 = require("react/jsx-runtime");
var TabsContext = /* @__PURE__ */ (0, import_react18.createContext)({ id: "", value: "", set: () => {
}, variant: "pill" });
function Tabs({ value, defaultValue = "", onValueChange, variant = "pill", className, ...rest }) {
  const id = (0, import_react18.useId)();
  const [v, set] = useControlled(value, defaultValue, onValueChange);
  return /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(TabsContext.Provider, { value: { id, value: v, set, variant }, children: /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("div", { ...rest, className: cx("rv-tabs", className) }) });
}
function TabList({ className, children, ...rest }) {
  const { value, variant } = (0, import_react18.useContext)(TabsContext);
  const list = (0, import_react18.useRef)(null);
  useThumb(list, '[aria-selected="true"]', value);
  const onKeyDown = (e) => {
    const tabs = Array.from(list.current?.querySelectorAll('[role="tab"]:not(:disabled)') ?? []);
    const i = tabs.indexOf(document.activeElement);
    const n = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
    if (n === void 0 || i < 0) return;
    e.preventDefault();
    const t = tabs[(n + tabs.length) % tabs.length];
    t?.focus();
    t?.click();
  };
  return /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("div", { ref: list, role: "tablist", ...rest, onKeyDown, className: cx(variant === "pill" ? "rv-seg" : "rv-tabline", className), children: [
    /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("span", { className: "rv-thumb", "aria-hidden": "true" }),
    children
  ] });
}
function Tab({ value, icon, className, children, ...rest }) {
  const t = (0, import_react18.useContext)(TabsContext);
  const on = t.value === value;
  return /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("button", { type: "button", ...rest, role: "tab", id: `${t.id}-t-${value}`, "aria-selected": on, "aria-controls": on ? `${t.id}-p-${value}` : void 0, tabIndex: on ? 0 : -1, className: cx("rv-seg__item", className), onClick: () => t.set(value), children: [
    icon,
    /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("span", { children })
  ] });
}
function TabPanel({ value, className, ...rest }) {
  const t = (0, import_react18.useContext)(TabsContext);
  if (t.value !== value) return null;
  return /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("div", { ...rest, role: "tabpanel", id: `${t.id}-p-${value}`, "aria-labelledby": `${t.id}-t-${value}`, tabIndex: 0, className: cx("rv-tabs__panel", className) });
}
function Breadcrumbs({ items, renderLink = (p) => /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("a", { ...p }), className, ...rest }) {
  const { labels } = useRelevo();
  return /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("nav", { "aria-label": labels.breadcrumbs, ...rest, className: cx("rv-crumbs", className), children: /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("ol", { children: items.map((it, i) => /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("li", { children: [
    i > 0 && /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(ChevronRightIcon, {}),
    i === items.length - 1 || !it.href ? /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("span", { "aria-current": i === items.length - 1 ? "page" : void 0, children: it.label }) : renderLink({ href: it.href, children: it.label })
  ] }, i)) }) });
}
function Pagination({ count, page, defaultPage = 1, onPageChange, siblings = 1, className, ...rest }) {
  const { labels } = useRelevo();
  const [p, set] = useControlled(page, defaultPage, onPageChange);
  const pages = [];
  for (let i = 1; i <= count; i++) {
    const near = Math.abs(i - p) <= siblings || i === 1 || i === count;
    const single = i === 2 && p - siblings === 3 || i === count - 1 && p + siblings === count - 2;
    if (near || single) pages.push(i);
    else if (pages.at(-1) !== "gap") pages.push("gap");
  }
  const key = "rv-btn rv-btn--icon rv-btn--sm";
  return /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("nav", { "aria-label": labels.pagination, ...rest, className: cx("rv-pages", className), children: [
    /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("button", { type: "button", className: `${key} rv-btn--secondary`, "aria-label": labels.previous, disabled: p <= 1, onClick: () => set(p - 1), children: /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(ChevronLeftIcon, {}) }),
    pages.map(
      (n, i) => n === "gap" ? /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("span", { "aria-hidden": "true", children: "\u2026" }, `g${i}`) : /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("button", { type: "button", className: cx(key, n === p ? "rv-btn--primary" : "rv-btn--ghost"), "aria-label": `${labels.page} ${n}`, "aria-current": n === p ? "page" : void 0, onClick: () => set(n), children: n }, n)
    ),
    /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("button", { type: "button", className: `${key} rv-btn--secondary`, "aria-label": labels.next, disabled: p >= count, onClick: () => set(p + 1), children: /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(ChevronRightIcon, {}) })
  ] });
}
function Stepper({ steps, active, className, ...rest }) {
  const was = (0, import_react18.useRef)(active);
  const move = (0, import_react18.useRef)(void 0);
  if (active !== was.current) {
    move.current = active > was.current ? "next" : "prev";
    was.current = active;
  }
  return /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("ol", { ...rest, "data-step": move.current, className: cx("rv-steps", className), children: steps.map((s, i) => /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("li", { className: i < active ? "is-done" : i === active ? "is-now" : void 0, "aria-current": i === active ? "step" : void 0, children: [
    /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("i", { children: i < active ? /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(CheckIcon, { strokeWidth: 3 }) : i + 1 }),
    /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("span", { children: [
      s.label,
      s.description && /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("small", { children: s.description })
    ] })
  ] }, i)) });
}
function Dock({ items, value, defaultValue, onValueChange, showLabels, className, ...rest }) {
  const [v, set] = useControlled(value, defaultValue ?? items[0]?.value ?? "", onValueChange);
  const list = (0, import_react18.useRef)(null);
  useThumb(list, '[aria-current="page"]', v);
  return /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("nav", { ref: list, ...rest, className: cx("rv-dock", className), children: [
    /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("span", { className: "rv-thumb", "aria-hidden": "true" }),
    items.map((it) => /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("button", { type: "button", "aria-current": it.value === v ? "page" : void 0, onClick: () => set(it.value), children: [
      /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("span", { className: "rv-dock__icon", children: [
        it.icon,
        it.badge !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("span", { className: "rv-dock__badge", children: it.badge })
      ] }),
      showLabels ? /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("small", { children: it.label }) : /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("span", { className: "rv-sr", children: it.label })
    ] }, it.value))
  ] });
}

// src/components/Nav.tsx
var import_react19 = require("react");
var import_jsx_runtime20 = require("react/jsx-runtime");
var NavContext = /* @__PURE__ */ (0, import_react19.createContext)({ horizontal: false, collapsed: false, panel: false });
var Nav = /* @__PURE__ */ (0, import_react19.forwardRef)(function Nav2({ current, orientation = "vertical", collapsed = false, renderLink, className, children, ...rest }, ref) {
  const horizontal = orientation === "horizontal";
  const list = (0, import_react19.useRef)(null);
  useThumb(list, ':scope > li:has([aria-current="page"]) > *', `${orientation}${current}`);
  return /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(NavContext.Provider, { value: { current, horizontal, collapsed: collapsed && !horizontal, panel: false, renderLink }, children: /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("nav", { ref, ...rest, className: cx("rv-nav", `rv-nav--${orientation}`, collapsed && !horizontal && "is-collapsed", className), children: /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("ul", { ref: list, className: "rv-nav__list", children: [
    horizontal && /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("li", { className: "rv-thumb", "aria-hidden": "true" }),
    children
  ] }) }) });
});
function NavSection({ title, className, children, ...rest }) {
  const id = (0, import_react19.useId)();
  return /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("li", { ...rest, title: void 0, className: cx("rv-nav__section", className), children: [
    /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("span", { id, className: "rv-nav__title", children: title }),
    /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("ul", { "aria-labelledby": id, className: "rv-nav__list", children })
  ] });
}
function NavLink({ icon, badge, active, className, children, ...rest }) {
  const nav = (0, import_react19.useContext)(NavContext);
  const on = active ?? (nav.current !== void 0 && rest.href === nav.current);
  const slim = nav.collapsed && !nav.panel;
  const props = {
    ...rest,
    "aria-current": on ? "page" : void 0,
    className: cx("rv-nav__link", className),
    children: /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)(import_jsx_runtime20.Fragment, { children: [
      icon && /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("span", { className: "rv-nav__icon", "aria-hidden": "true", children: icon }),
      /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("span", { className: slim ? "rv-sr" : "rv-nav__text", children }),
      badge !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("span", { className: "rv-nav__badge", children: badge })
    ] })
  };
  const link = nav.renderLink ? nav.renderLink(props) : /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("a", { ...props });
  return /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("li", { children: slim ? /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(Tooltip, { placement: "right", content: children, children: link }) : link });
}
function NavGroup({ label, icon, defaultOpen = false, children }) {
  const nav = (0, import_react19.useContext)(NavContext);
  const flies = (nav.horizontal || nav.collapsed) && !nav.panel;
  const [open, setOpen] = (0, import_react19.useState)(defaultOpen && !flies);
  const item = (0, import_react19.useRef)(null);
  const id = (0, import_react19.useId)();
  const floating = useFloating(item, flies && open, { placement: nav.collapsed ? "right" : "bottom", onDismiss: () => setOpen(false) });
  (0, import_react19.useEffect)(() => setOpen(!flies && (defaultOpen || !!item.current?.querySelector('[aria-current="page"]'))), [flies, nav.current, defaultOpen]);
  const slim = nav.collapsed && !nav.panel;
  const button = /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("button", { type: "button", className: "rv-nav__link", "aria-expanded": open, "aria-controls": id, onClick: () => setOpen(!open), children: [
    icon && /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("span", { className: "rv-nav__icon", "aria-hidden": "true", children: icon }),
    /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("span", { className: slim ? "rv-sr" : "rv-nav__text", children: label }),
    !slim && /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(ChevronDownIcon, { className: "rv-nav__chev" })
  ] });
  const body = /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("ul", { className: "rv-nav__list", children });
  return /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)(
    "li",
    {
      ref: item,
      className: "rv-nav__group",
      onKeyDown: (e) => {
        if (e.key !== "Escape" || !flies || !open) return;
        e.preventDefault();
        e.stopPropagation();
        setOpen(false);
        item.current?.querySelector("button")?.focus();
      },
      onBlur: (e) => flies && !e.currentTarget.contains(e.relatedTarget) && e.relatedTarget && setOpen(false),
      children: [
        button,
        flies ? /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(NavContext.Provider, { value: { ...nav, panel: true }, children: /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("div", { ref: floating, id, className: "rv-pop rv-nav__panel", hidden: !open, onClick: (e) => e.target.closest("a") && setOpen(false), children: body }) }) : /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("div", { id, className: "rv-nav__fold", "data-open": open || void 0, inert: !open, children: /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("div", { children: body }) })
      ]
    }
  );
}

// src/components/Link.tsx
var import_react20 = require("react");
var import_jsx_runtime21 = require("react/jsx-runtime");
var Link = /* @__PURE__ */ (0, import_react20.forwardRef)(function Link2({ variant = "inline", external, startIcon, endIcon, renderLink, className, children, ...rest }, ref) {
  const { labels } = useRelevo();
  const props = {
    ...external ? { target: "_blank", rel: "noopener noreferrer" } : null,
    ...rest,
    className: cx("rv-link", `rv-link--${variant}`, className),
    children: /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)(import_jsx_runtime21.Fragment, { children: [
      startIcon && /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("span", { "aria-hidden": "true", className: "rv-link__icon", children: startIcon }),
      /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("span", { className: "rv-link__text", children }),
      endIcon && /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("span", { "aria-hidden": "true", className: "rv-link__icon rv-link__icon--end", children: endIcon }),
      external && /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)(import_jsx_runtime21.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(ExternalIcon, { className: "rv-link__ext" }),
        /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("span", { className: "rv-sr", children: [
          " (",
          labels.newTab,
          ")"
        ] })
      ] })
    ] })
  };
  return renderLink ? /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(import_jsx_runtime21.Fragment, { children: renderLink(props) }) : /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("a", { ref, ...props });
});

// src/components/SocialButton.tsx
var import_react21 = require("react");
var import_jsx_runtime22 = require("react/jsx-runtime");
var names = { google: "Google", apple: "Apple", github: "GitHub", gitlab: "GitLab", microsoft: "Microsoft", facebook: "Facebook", linkedin: "LinkedIn", discord: "Discord", slack: "Slack", x: "X" };
function initials(name) {
  const heads = name.match(/\p{Lu}|(?<=\s)\p{L}/gu) ?? [];
  return heads.length > 1 ? heads.slice(0, 2).join("").toUpperCase() : name.slice(0, 2);
}
var SocialButton = /* @__PURE__ */ (0, import_react21.forwardRef)(function SocialButton2({ provider, icon, action = "continue", iconOnly, label, fullWidth = !iconOnly, className, ...rest }, ref) {
  const { labels } = useRelevo();
  const name = names[provider] ?? provider;
  const text = label ?? `${{ continue: labels.continueWith, signin: labels.signInWith, signup: labels.signUpWith }[action]} ${name}`;
  const mark = /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("span", { className: "rv-social__mark", "aria-hidden": "true", "data-initials": icon ? void 0 : initials(name), children: icon });
  return /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(Button, { ref, fullWidth, "aria-label": iconOnly ? text : void 0, ...rest, startIcon: iconOnly ? void 0 : mark, endIcon: iconOnly || !fullWidth ? void 0 : /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("span", {}), className: cx("rv-social", iconOnly && "rv-btn--icon", className), children: iconOnly ? mark : text });
});

// src/components/Display.tsx
var import_react22 = require("react");
var import_jsx_runtime23 = require("react/jsx-runtime");
var Card = /* @__PURE__ */ (0, import_react22.forwardRef)(function Card2({ level = 2, stacked, interactive, className, ...rest }, ref) {
  return /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("div", { ref, ...rest, "data-level": level, className: cx("rv-surface rv-surface--raised rv-r-card rv-card", stacked && "rv-card--stacked", interactive && "rv-card--hover", className) });
});
function CardHeader({ title, description, icon, action, level = 3, className, ...rest }) {
  const H = `h${level}`;
  return /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("div", { ...rest, className: cx("rv-card__head", className), children: [
    icon && /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("span", { className: "rv-card__icon", children: icon }),
    /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("div", { children: [
      /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(H, { children: title }),
      description && /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("p", { children: description })
    ] }),
    action && /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("div", { className: "rv-card__action", children: action })
  ] });
}
function CardFooter({ className, ...rest }) {
  return /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("div", { ...rest, className: cx("rv-card__foot", className) });
}
var MediaCard = /* @__PURE__ */ (0, import_react22.forwardRef)(function MediaCard2({ media, title, meta, description, badge, footer, orientation = "vertical", href, renderLink = (p) => /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("a", { ...p }), level = 2, headingLevel = 3, className, children, ...rest }, ref) {
  const H = `h${headingLevel}`;
  return /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("article", { ref, ...rest, "data-level": level, className: cx("rv-surface rv-surface--raised rv-r-card rv-card rv-mcard", `rv-mcard--${orientation}`, href && "rv-card--hover", className), children: [
    /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("div", { className: "rv-mcard__media", children: media }),
    badge && /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("div", { className: "rv-mcard__badge", children: badge }),
    /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("div", { className: "rv-mcard__body", children: [
      meta && /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("p", { className: "rv-mcard__meta", children: meta }),
      /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(H, { children: href ? renderLink({ href, children: title }) : title }),
      description && /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("p", { children: description }),
      children,
      footer && /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("div", { className: "rv-mcard__foot", children: footer })
    ] })
  ] });
});
var StatCard = /* @__PURE__ */ (0, import_react22.forwardRef)(function StatCard2({ label, value, icon, change, trend = "flat", invert, hint, data, format = String, level = 2, className, children, ...rest }, ref) {
  const id = (0, import_react22.useId)();
  const tone = trend === "flat" ? "neutral" : trend === "up" !== !!invert ? "success" : "danger";
  return /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("div", { ref, role: "group", "aria-labelledby": id, ...rest, "data-level": level, className: cx("rv-surface rv-surface--raised rv-r-card rv-card rv-stat", className), children: [
    /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("div", { className: "rv-stat__top", children: [
      /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("span", { id, children: label }),
      icon && /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("span", { className: "rv-card__icon", children: icon })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("strong", { className: "rv-stat__value", children: value }),
    (change || hint) && /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("div", { className: "rv-stat__delta", children: [
      change && /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)(Badge, { tone, children: [
        trend === "up" ? /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(TrendUpIcon, {}) : trend === "down" ? /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(TrendDownIcon, {}) : /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(MinusIcon, {}),
        change
      ] }),
      hint && /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("span", { children: hint })
    ] }),
    data && data.length > 1 && /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(Spark, { data, format }),
    children
  ] });
});
function Spark({ data, format }) {
  const [at, setAt] = (0, import_react22.useState)(null);
  const grad = (0, import_react22.useId)();
  const values = data.map((d) => d.value);
  const min = Math.min(...values);
  const span = Math.max(...values) - min || 1;
  const last = data.length - 1;
  const x = (i) => i / last * 100;
  const y = (v) => 88 - (v - min) / span * 76;
  const line = data.map((d, i) => `${x(i).toFixed(2)},${y(d.value).toFixed(2)}`).join(" L");
  const on = at ?? last;
  const point = data[on];
  return /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("div", { className: "rv-spark", children: [
    /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("div", { className: "rv-spark__well", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)(
      "div",
      {
        className: "rv-spark__plot",
        onPointerMove: (e) => {
          const r = e.currentTarget.getBoundingClientRect();
          setAt(Math.min(last, Math.max(0, Math.round((e.clientX - r.left) / r.width * last))));
        },
        onPointerLeave: () => setAt(null),
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("svg", { viewBox: "0 0 100 100", preserveAspectRatio: "none", children: [
            /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("defs", { children: /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("linearGradient", { id: grad, x2: "0", y2: "1", children: [
              /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("stop", { className: "rv-spark__fill" }),
              /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("stop", { className: "rv-spark__fade", offset: "1" })
            ] }) }),
            /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("path", { d: `M${line} L100,100 L0,100Z`, fill: `url(#${grad})` }),
            /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("path", { className: "rv-spark__line", d: `M${line}` })
          ] }),
          at !== null && /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("i", { className: "rv-spark__cross", style: { left: `${x(on)}%` } }),
          /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("i", { className: "rv-spark__dot", style: { left: `${x(on)}%`, top: `${y(point.value)}%` } })
        ]
      }
    ) }),
    /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("div", { className: "rv-spark__cap", "aria-hidden": "true", children: at === null ? /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)(import_jsx_runtime23.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("span", { children: data[0].label }),
      /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("span", { children: data[last].label })
    ] }) : /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("span", { children: [
      point.label,
      ": ",
      /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("b", { children: format(point.value) })
    ] }) }),
    /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("span", { className: "rv-sr", children: data.map((d) => `${d.label}: ${format(d.value)}`).join("; ") })
  ] });
}
function Badge({ tone = "neutral", dot, className, children, ...rest }) {
  return /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("span", { ...rest, className: cx("rv-badge", `rv-tone--${tone}`, className), children: [
    dot && /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("i", { "aria-hidden": "true" }),
    children
  ] });
}
function Chip({ selected, icon, onRemove, className, style, children, disabled, ...rest }) {
  const { labels } = useRelevo();
  const cls = cx("rv-chip", selected && "is-on", className);
  if (onRemove) {
    return /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("span", { className: cx(cls, disabled && "is-disabled"), style, children: [
      icon,
      /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("span", { children }),
      /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("button", { type: "button", disabled, className: "rv-chip__x", "aria-label": `${labels.remove} ${typeof children === "string" ? children : ""}`.trim(), onClick: onRemove, children: /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(CloseIcon, {}) })
    ] });
  }
  return /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("button", { type: "button", ...rest, style, disabled, "aria-pressed": selected, className: cls, children: [
    selected ? /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(CheckIcon, {}) : icon,
    /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("span", { children })
  ] });
}
function Avatar({ name, src, size = 44, status, className, style, ...rest }) {
  const [broken, setBroken] = (0, import_react22.useState)(false);
  const words = name.trim().split(/\s+/);
  const initials2 = ((words[0]?.[0] ?? "") + (words.length > 1 ? words.at(-1)[0] : "")).toUpperCase();
  return /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("span", { role: "img", "aria-label": name, ...rest, className: cx("rv-avatar", className), style: { "--size": `${size}px`, ...style }, children: [
    src && !broken ? /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("img", { src, alt: "", onError: () => setBroken(true) }) : /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("span", { "aria-hidden": "true", children: initials2 }),
    status && /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("i", { className: `rv-avatar__dot rv-avatar__dot--${status}`, "aria-hidden": "true" })
  ] });
}
function AvatarGroup({ max, className, children, ...rest }) {
  const all = import_react22.Children.toArray(children);
  const shown = max ? all.slice(0, max) : all;
  const more = all.length - shown.length;
  return /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("div", { ...rest, className: cx("rv-avatars", className), children: [
    shown,
    more > 0 && /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("span", { className: "rv-avatar", style: { "--size": "44px" }, children: /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("span", { children: [
      "+",
      more
    ] }) })
  ] });
}
function Table({ caption, header = "neutral", dense, className, style, children, ...rest }) {
  return /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("div", { className: cx("rv-table", `rv-table--${header}`, dense && "rv-table--dense", className), style, children: /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("div", { className: "rv-table__scroll", tabIndex: 0, role: "region", "aria-label": typeof caption === "string" ? caption : rest["aria-label"], children: /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("table", { ...rest, children: [
    caption && /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("caption", { children: caption }),
    children
  ] }) }) });
}
function Accordion({ className, ...rest }) {
  return /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("div", { ...rest, className: cx("rv-accordion", className) });
}
function AccordionItem({ title, icon, defaultOpen, className, children, ...rest }) {
  return /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("details", { open: defaultOpen, ...rest, className: cx("rv-acc", className), children: [
    /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("summary", { children: [
      icon && /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("span", { className: "rv-acc__icon", children: icon }),
      /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("span", { className: "rv-acc__title", children: title }),
      /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("span", { className: "rv-acc__key", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2.6, strokeLinecap: "round", children: [
        /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("path", { d: "M6 12h12" }),
        /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("path", { d: "M12 6v12" })
      ] }) })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("div", { className: "rv-acc__body", children })
  ] });
}
function EmptyState({ icon, title, description, action, className, ...rest }) {
  return /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("div", { ...rest, className: cx("rv-empty", className), children: [
    icon && /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("span", { className: "rv-empty__icon", children: icon }),
    /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("strong", { children: title }),
    description && /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("p", { children: description }),
    action
  ] });
}

// src/components/Dialog.tsx
var import_react23 = require("react");
var import_jsx_runtime24 = require("react/jsx-runtime");
function Modal({ open, onClose, persistent, ...props }) {
  const kept = (0, import_react23.useRef)(props);
  if (open) kept.current = props;
  const { title, description, footer, className, children, ...rest } = kept.current;
  const ref = (0, import_react23.useRef)(null);
  const id = (0, import_react23.useId)();
  const { labels } = useRelevo();
  (0, import_react23.useEffect)(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal ? d.showModal() : d.setAttribute("open", "");
    else if (!open && d.open) d.close ? d.close() : d.removeAttribute("open");
  }, [open]);
  return /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(
    "dialog",
    {
      ref,
      "aria-labelledby": id,
      "aria-describedby": description ? `${id}-d` : void 0,
      ...rest,
      className: cx("rv-dialog", className),
      onCancel: (e) => {
        if (e.target !== ref.current) return;
        e.preventDefault();
        if (!persistent) onClose();
      },
      onClose: (e) => e.target === ref.current && open && onClose(),
      onPointerDown: (e) => e.target === ref.current && !persistent && onClose(),
      children: /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("div", { className: "rv-dialog__box", children: [
        /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("header", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("h2", { id, children: title }),
            description && /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("p", { id: `${id}-d`, children: description })
          ] }),
          !persistent && /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("button", { type: "button", className: "rv-btn rv-btn--ghost rv-btn--sm rv-btn--icon", "aria-label": labels.close, onClick: onClose, children: /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(CloseIcon, {}) })
        ] }),
        children && /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("div", { className: "rv-dialog__body", children }),
        footer && /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("footer", { children: footer })
      ] })
    }
  );
}
function Dialog({ size = "md", className, ...rest }) {
  return /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(Modal, { ...rest, className: cx(`rv-dialog--${size}`, className) });
}
function Drawer({ side = "right", className, ...rest }) {
  return /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(Modal, { ...rest, className: cx("rv-drawer", `rv-drawer--${side}`, className) });
}
